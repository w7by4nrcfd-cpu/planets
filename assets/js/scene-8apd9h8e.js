import{i,t,e,s,r}from"./main-8qnc838v.js";var Wl="187",zn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},un={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Vl=0,ma=1,Xl=2;var ss=1,ql=2,Fi=3,kn=0,ke=1,tn=2,ii=0,rs=1,Oi=2,ga=3,_a=4,Yl=5;var Bi=100,Zl=101,Jl=102,$l=103,Kl=104,jl=200,Ql=201,tc=202,ec=203,nc=204,ic=205,sc=206,rc=207,ac=208,oc=209,lc=210,cc=211,hc=212,uc=213,dc=214,fc=0,pc=1,mc=2,xa=3,gc=4,_c=5,xc=6,vc=7,yc=0,Sc=1,Mc=2,gn=0,va=1,ya=2,Sa=3,as=4,Ma=5,ba=6,Ea=7;var os=301,zi=302,ar=303,or=304,bc=1000,lr=1001,Ec=1002,Gn=1003,Tc=1004;var ls=1005;var en=1006,cr=1007;var Hn=1008;var dn=1009,wc=1010,Ac=1011,cs=1012,Ta=1013,Wn=1014,In=1015,_n=1016,wa=1017,Aa=1018,si=1020,Rc=35902,Cc=35899,Pc=1021,Ic=1022,Ln=1023,ki=1026,Vn=1027,Lc=1028,Ra=1029,ri=1030,Ca=1031;var Pa=1033,hr=33776,ur=33777,dr=33778,fr=33779,Ia=35840,La=35841,Da=35842,Na=35843,Ua=36196,Fa=37492,Oa=37496,Ba=37488,za=37489,pr=37490,ka=37491,Ga=37808,Ha=37809,Wa=37810,Va=37811,Xa=37812,qa=37813,Ya=37814,Za=37815,Ja=37816,$a=37817,Ka=37818,ja=37819,Qa=37820,to=37821,eo=36492,no=36494,io=36495,so=36283,ro=36284,mr=36285,ao=36286;var oo=0,Dc=1,ai="",oi="srgb",lo="srgb-linear",co="linear",fe="srgb";var Nc=512,Uc=513,Fc=514,ho=515,Oc=516,Bc=517,uo=518,fo=519;var po="300 es",mo=2000;function Zh(n){for(let a=n.length-1;a>=0;--a)if(n[a]>=65535)return!0;return!1}function Jh(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Di(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function zc(){let n=Di("canvas");return n.style.display="block",n}var cl={},Ni=null;function ns(...n){let a="THREE."+n.shift();if(Ni)Ni("log",a,...n);else console.log(a,...n)}function kc(n){let a=n[0];if(typeof a==="string"&&a.startsWith("TSL:")){let o=n[1];if(o&&o.isStackTrace)n[0]+=" "+o.getLocation();else n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function zt(...n){n=kc(n);let a="THREE."+n.shift();if(Ni)Ni("warn",a,...n);else{let o=n[0];if(o&&o.isStackTrace)console.warn(o.getError(a));else console.warn(a,...n)}}function Gt(...n){n=kc(n);let a="THREE."+n.shift();if(Ni)Ni("error",a,...n);else{let o=n[0];if(o&&o.isStackTrace)console.error(o.getError(a));else console.error(a,...n)}}function Qi(...n){let a=n.join(" ");if(a in cl)return;cl[a]=!0,zt(...n)}function Gc(n,a,o){return new Promise(function(l,c){function h(){switch(n.clientWaitSync(a,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:c();break;case n.TIMEOUT_EXPIRED:setTimeout(h,o);break;default:l()}}setTimeout(h,o)})}var Hc={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class xn{addEventListener(n,a){if(this._listeners===void 0)this._listeners={};let o=this._listeners;if(o[n]===void 0)o[n]=[];if(o[n].indexOf(a)===-1)o[n].push(a)}hasEventListener(n,a){let o=this._listeners;if(o===void 0)return!1;return o[n]!==void 0&&o[n].indexOf(a)!==-1}removeEventListener(n,a){let o=this._listeners;if(o===void 0)return;let l=o[n];if(l!==void 0){let c=l.indexOf(a);if(c!==-1)l.splice(c,1)}}dispatchEvent(n){let a=this._listeners;if(a===void 0)return;let o=a[n.type];if(o!==void 0){n.target=this;let l=o.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,n);n.target=null}}}var Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hl=1234567,ts=Math.PI/180,Ui=180/Math.PI;function Xn(){let n=Math.random()*4294967295|0,a=Math.random()*4294967295|0,o=Math.random()*4294967295|0,l=Math.random()*4294967295|0;return(Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]+"-"+Be[a&255]+Be[a>>8&255]+"-"+Be[a>>16&15|64]+Be[a>>24&255]+"-"+Be[o&63|128]+Be[o>>8&255]+"-"+Be[o>>16&255]+Be[o>>24&255]+Be[l&255]+Be[l>>8&255]+Be[l>>16&255]+Be[l>>24&255]).toLowerCase()}function Qt(n,a,o){return Math.max(a,Math.min(o,n))}function go(n,a){return(n%a+a)%a}function $h(n,a,o,l,c){return l+(n-a)*(c-l)/(o-a)}function Kh(n,a,o){if(n!==a)return(o-n)/(a-n);else return 0}function es(n,a,o){return(1-o)*n+o*a}function jh(n,a,o,l){return es(n,a,1-Math.exp(-o*l))}function Qh(n,a=1){return a-Math.abs(go(n,a*2)-a)}function tu(n,a,o){if(n<=a)return 0;if(n>=o)return 1;return n=(n-a)/(o-a),n*n*(3-2*n)}function eu(n,a,o){if(n<=a)return 0;if(n>=o)return 1;return n=(n-a)/(o-a),n*n*n*(n*(n*6-15)+10)}function nu(n,a){return n+Math.floor(Math.random()*(a-n+1))}function iu(n,a){return n+Math.random()*(a-n)}function su(n){return n*(0.5-Math.random())}function ru(n){if(n!==void 0)hl=n;let a=hl+=1831565813;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296}function au(n){return n*ts}function ou(n){return n*Ui}function lu(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function cu(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function _o(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function hu(n,a,o,l,c){let{cos:h,sin:u}=Math,d=h(o/2),f=u(o/2),p=h((a+l)/2),_=u((a+l)/2),g=h((a-l)/2),m=u((a-l)/2),y=h((l-a)/2),E=u((l-a)/2);switch(c){case"XYX":n.set(d*_,f*g,f*m,d*p);break;case"YZY":n.set(f*m,d*_,f*g,d*p);break;case"ZXZ":n.set(f*g,f*m,d*_,d*p);break;case"XZX":n.set(d*_,f*E,f*y,d*p);break;case"YXY":n.set(f*y,d*_,f*E,d*p);break;case"ZYZ":n.set(f*E,f*y,d*_,d*p);break;default:zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+c)}}function gr(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xo(n,a){if(a.constructor===Float32Array)return n;let o=gr(a);if(o===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(n/o,-1)}function vo(n,a){if(a.constructor===Float32Array)return n;let o=gr(a);if(o===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(n*o)}var yo={DEG2RAD:ts,RAD2DEG:Ui,generateUUID:Xn,clamp:Qt,euclideanModulo:go,mapLinear:$h,inverseLerp:Kh,lerp:es,damp:jh,pingpong:Qh,smoothstep:tu,smootherstep:eu,randInt:nu,randFloat:iu,randFloatSpread:su,seededRandom:ru,degToRad:au,radToDeg:ou,isPowerOfTwo:lu,ceilPowerOfTwo:cu,floorPowerOfTwo:_o,setQuaternionFromProperEuler:hu,normalize:vo,denormalize:xo};class Ut{static{this.prototype.isVector2=!0}constructor(n=0,a=0){this.x=n,this.y=a}get width(){return this.x}set width(n){this.x=n}get height(){return this.y}set height(n){this.y=n}set(n,a){return this.x=n,this.y=a,this}setScalar(n){return this.x=n,this.y=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;default:throw Error("THREE.Vector2: index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y)}copy(n){return this.x=n.x,this.y=n.y,this}add(n){return this.x+=n.x,this.y+=n.y,this}addScalar(n){return this.x+=n,this.y+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this}subScalar(n){return this.x-=n,this.y-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this}multiply(n){return this.x*=n.x,this.y*=n.y,this}multiplyScalar(n){return this.x*=n,this.y*=n,this}divide(n){return this.x/=n.x,this.y/=n.y,this}divideScalar(n){return this.multiplyScalar(1/n)}applyMatrix3(n){let a=this.x,o=this.y,l=n.elements;return this.x=l[0]*a+l[3]*o+l[6],this.y=l[1]*a+l[4]*o+l[7],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this}clamp(n,a){return this.x=Qt(this.x,n.x,a.x),this.y=Qt(this.y,n.y,a.y),this}clampScalar(n,a){return this.x=Qt(this.x,n,a),this.y=Qt(this.y,n,a),this}clampLength(n,a){let o=this.length();return this.divideScalar(o||1).multiplyScalar(Qt(o,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(n){return this.x*n.x+this.y*n.y}cross(n){return this.x*n.y-this.y*n.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(n){let a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;let o=this.dot(n)/a;return Math.acos(Qt(o,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){let a=this.x-n.x,o=this.y-n.y;return a*a+o*o}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this}lerpVectors(n,a,o){return this.x=n.x+(a.x-n.x)*o,this.y=n.y+(a.y-n.y)*o,this}equals(n){return n.x===this.x&&n.y===this.y}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this}rotateAround(n,a){let o=Math.cos(a),l=Math.sin(a),c=this.x-n.x,h=this.y-n.y;return this.x=c*o-h*l+n.x,this.y=c*l+h*o+n.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class nn{constructor(n=0,a=0,o=0,l=1){this.isQuaternion=!0,this._x=n,this._y=a,this._z=o,this._w=l}static slerpFlat(n,a,o,l,c,h,u){let d=o[l+0],f=o[l+1],p=o[l+2],_=o[l+3],g=c[h+0],m=c[h+1],y=c[h+2],E=c[h+3];if(_!==E||d!==g||f!==m||p!==y){let A=d*g+f*m+p*y+_*E;if(A<0)g=-g,m=-m,y=-y,E=-E,A=-A;let x=1-u;if(A<0.9995){let v=Math.acos(A),w=Math.sin(v);x=Math.sin(x*v)/w,u=Math.sin(u*v)/w,d=d*x+g*u,f=f*x+m*u,p=p*x+y*u,_=_*x+E*u}else{d=d*x+g*u,f=f*x+m*u,p=p*x+y*u,_=_*x+E*u;let v=1/Math.sqrt(d*d+f*f+p*p+_*_);d*=v,f*=v,p*=v,_*=v}}n[a]=d,n[a+1]=f,n[a+2]=p,n[a+3]=_}static multiplyQuaternionsFlat(n,a,o,l,c,h){let u=o[l],d=o[l+1],f=o[l+2],p=o[l+3],_=c[h],g=c[h+1],m=c[h+2],y=c[h+3];return n[a]=u*y+p*_+d*m-f*g,n[a+1]=d*y+p*g+f*_-u*m,n[a+2]=f*y+p*m+u*g-d*_,n[a+3]=p*y-u*_-d*g-f*m,n}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get w(){return this._w}set w(n){this._w=n,this._onChangeCallback()}set(n,a,o,l){return this._x=n,this._y=a,this._z=o,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(n){return this._x=n.x,this._y=n.y,this._z=n.z,this._w=n.w,this._onChangeCallback(),this}setFromEuler(n,a=!0){let{_x:o,_y:l,_z:c,_order:h}=n,{cos:u,sin:d}=Math,f=u(o/2),p=u(l/2),_=u(c/2),g=d(o/2),m=d(l/2),y=d(c/2);switch(h){case"XYZ":this._x=g*p*_+f*m*y,this._y=f*m*_-g*p*y,this._z=f*p*y+g*m*_,this._w=f*p*_-g*m*y;break;case"YXZ":this._x=g*p*_+f*m*y,this._y=f*m*_-g*p*y,this._z=f*p*y-g*m*_,this._w=f*p*_+g*m*y;break;case"ZXY":this._x=g*p*_-f*m*y,this._y=f*m*_+g*p*y,this._z=f*p*y+g*m*_,this._w=f*p*_-g*m*y;break;case"ZYX":this._x=g*p*_-f*m*y,this._y=f*m*_+g*p*y,this._z=f*p*y-g*m*_,this._w=f*p*_+g*m*y;break;case"YZX":this._x=g*p*_+f*m*y,this._y=f*m*_+g*p*y,this._z=f*p*y-g*m*_,this._w=f*p*_-g*m*y;break;case"XZY":this._x=g*p*_-f*m*y,this._y=f*m*_-g*p*y,this._z=f*p*y+g*m*_,this._w=f*p*_+g*m*y;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+h)}if(a===!0)this._onChangeCallback();return this}setFromAxisAngle(n,a){let o=a/2,l=Math.sin(o);return this._x=n.x*l,this._y=n.y*l,this._z=n.z*l,this._w=Math.cos(o),this._onChangeCallback(),this}setFromRotationMatrix(n){let a=n.elements,o=a[0],l=a[4],c=a[8],h=a[1],u=a[5],d=a[9],f=a[2],p=a[6],_=a[10],g=o+u+_;if(g>0){let m=0.5/Math.sqrt(g+1);this._w=0.25/m,this._x=(p-d)*m,this._y=(c-f)*m,this._z=(h-l)*m}else if(o>u&&o>_){let m=2*Math.sqrt(1+o-u-_);this._w=(p-d)/m,this._x=0.25*m,this._y=(l+h)/m,this._z=(c+f)/m}else if(u>_){let m=2*Math.sqrt(1+u-o-_);this._w=(c-f)/m,this._x=(l+h)/m,this._y=0.25*m,this._z=(d+p)/m}else{let m=2*Math.sqrt(1+_-o-u);this._w=(h-l)/m,this._x=(c+f)/m,this._y=(d+p)/m,this._z=0.25*m}return this._onChangeCallback(),this}setFromUnitVectors(n,a){let o=n.dot(a)+1;if(o<0.00000001)if(o=0,Math.abs(n.x)>Math.abs(n.z))this._x=-n.y,this._y=n.x,this._z=0,this._w=o;else this._x=0,this._y=-n.z,this._z=n.y,this._w=o;else this._x=n.y*a.z-n.z*a.y,this._y=n.z*a.x-n.x*a.z,this._z=n.x*a.y-n.y*a.x,this._w=o;return this.normalize()}angleTo(n){return 2*Math.acos(Math.abs(Qt(this.dot(n),-1,1)))}rotateTowards(n,a){let o=this.angleTo(n);if(o===0)return this;let l=Math.min(1,a/o);return this.slerp(n,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(n){return this._x*n._x+this._y*n._y+this._z*n._z+this._w*n._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let n=this.length();if(n===0)this._x=0,this._y=0,this._z=0,this._w=1;else n=1/n,this._x=this._x*n,this._y=this._y*n,this._z=this._z*n,this._w=this._w*n;return this._onChangeCallback(),this}multiply(n){return this.multiplyQuaternions(this,n)}premultiply(n){return this.multiplyQuaternions(n,this)}multiplyQuaternions(n,a){let{_x:o,_y:l,_z:c,_w:h}=n,{_x:u,_y:d,_z:f,_w:p}=a;return this._x=o*p+h*u+l*f-c*d,this._y=l*p+h*d+c*u-o*f,this._z=c*p+h*f+o*d-l*u,this._w=h*p-o*u-l*d-c*f,this._onChangeCallback(),this}slerp(n,a){let{_x:o,_y:l,_z:c,_w:h}=n,u=this.dot(n);if(u<0)o=-o,l=-l,c=-c,h=-h,u=-u;let d=1-a;if(u<0.9995){let f=Math.acos(u),p=Math.sin(f);d=Math.sin(d*f)/p,a=Math.sin(a*f)/p,this._x=this._x*d+o*a,this._y=this._y*d+l*a,this._z=this._z*d+c*a,this._w=this._w*d+h*a,this._onChangeCallback()}else this._x=this._x*d+o*a,this._y=this._y*d+l*a,this._z=this._z*d+c*a,this._w=this._w*d+h*a,this.normalize();return this}slerpQuaternions(n,a,o){return this.copy(n).slerp(a,o)}random(){let n=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),o=Math.random(),l=Math.sqrt(1-o),c=Math.sqrt(o);return this.set(l*Math.sin(n),l*Math.cos(n),c*Math.sin(a),c*Math.cos(a))}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._w===this._w}fromArray(n,a=0){return this._x=n[a],this._y=n[a+1],this._z=n[a+2],this._w=n[a+3],this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._w,n}fromBufferAttribute(n,a){return this._x=n.getX(a),this._y=n.getY(a),this._z=n.getZ(a),this._w=n.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{static{this.prototype.isVector3=!0}constructor(n=0,a=0,o=0){this.x=n,this.y=a,this.z=o}set(n,a,o){if(o===void 0)o=this.z;return this.x=n,this.y=a,this.z=o,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw Error("THREE.Vector3: index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this}multiplyVectors(n,a){return this.x=n.x*a.x,this.y=n.y*a.y,this.z=n.z*a.z,this}applyEuler(n){return this.applyQuaternion(ul.setFromEuler(n))}applyAxisAngle(n,a){return this.applyQuaternion(ul.setFromAxisAngle(n,a))}applyMatrix3(n){let a=this.x,o=this.y,l=this.z,c=n.elements;return this.x=c[0]*a+c[3]*o+c[6]*l,this.y=c[1]*a+c[4]*o+c[7]*l,this.z=c[2]*a+c[5]*o+c[8]*l,this}applyNormalMatrix(n){return this.applyMatrix3(n).normalize()}applyMatrix4(n){let a=this.x,o=this.y,l=this.z,c=n.elements,h=1/(c[3]*a+c[7]*o+c[11]*l+c[15]);return this.x=(c[0]*a+c[4]*o+c[8]*l+c[12])*h,this.y=(c[1]*a+c[5]*o+c[9]*l+c[13])*h,this.z=(c[2]*a+c[6]*o+c[10]*l+c[14])*h,this}applyQuaternion(n){let a=this.x,o=this.y,l=this.z,{x:c,y:h,z:u,w:d}=n,f=2*(h*l-u*o),p=2*(u*a-c*l),_=2*(c*o-h*a);return this.x=a+d*f+h*_-u*p,this.y=o+d*p+u*f-c*_,this.z=l+d*_+c*p-h*f,this}project(n){return this.applyMatrix4(n.matrixWorldInverse).applyMatrix4(n.projectionMatrix)}unproject(n){return this.applyMatrix4(n.projectionMatrixInverse).applyMatrix4(n.matrixWorld)}transformDirection(n){let a=this.x,o=this.y,l=this.z,c=n.elements;return this.x=c[0]*a+c[4]*o+c[8]*l,this.y=c[1]*a+c[5]*o+c[9]*l,this.z=c[2]*a+c[6]*o+c[10]*l,this.normalize()}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this}divideScalar(n){return this.multiplyScalar(1/n)}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this}clamp(n,a){return this.x=Qt(this.x,n.x,a.x),this.y=Qt(this.y,n.y,a.y),this.z=Qt(this.z,n.z,a.z),this}clampScalar(n,a){return this.x=Qt(this.x,n,a),this.y=Qt(this.y,n,a),this.z=Qt(this.z,n,a),this}clampLength(n,a){let o=this.length();return this.divideScalar(o||1).multiplyScalar(Qt(o,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this}lerpVectors(n,a,o){return this.x=n.x+(a.x-n.x)*o,this.y=n.y+(a.y-n.y)*o,this.z=n.z+(a.z-n.z)*o,this}cross(n){return this.crossVectors(this,n)}crossVectors(n,a){let{x:o,y:l,z:c}=n,{x:h,y:u,z:d}=a;return this.x=l*d-c*u,this.y=c*h-o*d,this.z=o*u-l*h,this}projectOnVector(n){let a=n.lengthSq();if(a===0)return this.set(0,0,0);let o=n.dot(this)/a;return this.copy(n).multiplyScalar(o)}projectOnPlane(n){return Xr.copy(this).projectOnVector(n),this.sub(Xr)}reflect(n){return this.sub(Xr.copy(n).multiplyScalar(2*this.dot(n)))}angleTo(n){let a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;let o=this.dot(n)/a;return Math.acos(Qt(o,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){let a=this.x-n.x,o=this.y-n.y,l=this.z-n.z;return a*a+o*o+l*l}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)+Math.abs(this.z-n.z)}setFromSpherical(n){return this.setFromSphericalCoords(n.radius,n.phi,n.theta)}setFromSphericalCoords(n,a,o){let l=Math.sin(a)*n;return this.x=l*Math.sin(o),this.y=Math.cos(a)*n,this.z=l*Math.cos(o),this}setFromCylindrical(n){return this.setFromCylindricalCoords(n.radius,n.theta,n.y)}setFromCylindricalCoords(n,a,o){return this.x=n*Math.sin(a),this.y=o,this.z=n*Math.cos(a),this}setFromMatrixPosition(n){let a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(n){let a=this.setFromMatrixColumn(n,0).length(),o=this.setFromMatrixColumn(n,1).length(),l=this.setFromMatrixColumn(n,2).length();return this.x=a,this.y=o,this.z=l,this}setFromMatrixColumn(n,a){return this.fromArray(n.elements,a*4)}setFromMatrix3Column(n,a){return this.fromArray(n.elements,a*3)}setFromEuler(n){return this.x=n._x,this.y=n._y,this.z=n._z,this}setFromColor(n){return this.x=n.r,this.y=n.g,this.z=n.b,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let n=Math.random()*Math.PI*2,a=Math.random()*2-1,o=Math.sqrt(1-a*a);return this.x=o*Math.cos(n),this.y=a,this.z=o*Math.sin(n),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Xr=new z,ul=new nn;class Wt{static{this.prototype.isMatrix3=!0}constructor(n,a,o,l,c,h,u,d,f){if(this.elements=[1,0,0,0,1,0,0,0,1],n!==void 0)this.set(n,a,o,l,c,h,u,d,f)}set(n,a,o,l,c,h,u,d,f){let p=this.elements;return p[0]=n,p[1]=l,p[2]=u,p[3]=a,p[4]=c,p[5]=d,p[6]=o,p[7]=h,p[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(n){let a=this.elements,o=n.elements;return a[0]=o[0],a[1]=o[1],a[2]=o[2],a[3]=o[3],a[4]=o[4],a[5]=o[5],a[6]=o[6],a[7]=o[7],a[8]=o[8],this}extractBasis(n,a,o){return n.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),o.setFromMatrix3Column(this,2),this}setFromMatrix4(n){let a=n.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){let o=n.elements,l=a.elements,c=this.elements,h=o[0],u=o[3],d=o[6],f=o[1],p=o[4],_=o[7],g=o[2],m=o[5],y=o[8],E=l[0],A=l[3],x=l[6],v=l[1],w=l[4],I=l[7],R=l[2],P=l[5],N=l[8];return c[0]=h*E+u*v+d*R,c[3]=h*A+u*w+d*P,c[6]=h*x+u*I+d*N,c[1]=f*E+p*v+_*R,c[4]=f*A+p*w+_*P,c[7]=f*x+p*I+_*N,c[2]=g*E+m*v+y*R,c[5]=g*A+m*w+y*P,c[8]=g*x+m*I+y*N,this}multiplyScalar(n){let a=this.elements;return a[0]*=n,a[3]*=n,a[6]*=n,a[1]*=n,a[4]*=n,a[7]*=n,a[2]*=n,a[5]*=n,a[8]*=n,this}determinant(){let n=this.elements,a=n[0],o=n[1],l=n[2],c=n[3],h=n[4],u=n[5],d=n[6],f=n[7],p=n[8];return a*h*p-a*u*f-o*c*p+o*u*d+l*c*f-l*h*d}invert(){let n=this.elements,a=n[0],o=n[1],l=n[2],c=n[3],h=n[4],u=n[5],d=n[6],f=n[7],p=n[8],_=p*h-u*f,g=u*d-p*c,m=f*c-h*d,y=a*_+o*g+l*m;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/y;return n[0]=_*E,n[1]=(l*f-p*o)*E,n[2]=(u*o-l*h)*E,n[3]=g*E,n[4]=(p*a-l*d)*E,n[5]=(l*c-u*a)*E,n[6]=m*E,n[7]=(o*d-f*a)*E,n[8]=(h*a-o*c)*E,this}transpose(){let n,a=this.elements;return n=a[1],a[1]=a[3],a[3]=n,n=a[2],a[2]=a[6],a[6]=n,n=a[5],a[5]=a[7],a[7]=n,this}getNormalMatrix(n){return this.setFromMatrix4(n).invert().transpose()}transposeIntoArray(n){let a=this.elements;return n[0]=a[0],n[1]=a[3],n[2]=a[6],n[3]=a[1],n[4]=a[4],n[5]=a[7],n[6]=a[2],n[7]=a[5],n[8]=a[8],this}setUvTransform(n,a,o,l,c,h,u){let d=Math.cos(c),f=Math.sin(c);return this.set(o*d,o*f,-o*(d*h+f*u)+h+n,-l*f,l*d,-l*(-f*h+d*u)+u+a,0,0,1),this}scale(n,a){return Qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qr.makeScale(n,a)),this}rotate(n){return Qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qr.makeRotation(-n)),this}translate(n,a){return Qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qr.makeTranslation(n,a)),this}makeTranslation(n,a){if(n.isVector2)this.set(1,0,n.x,0,1,n.y,0,0,1);else this.set(1,0,n,0,1,a,0,0,1);return this}makeRotation(n){let a=Math.cos(n),o=Math.sin(n);return this.set(a,-o,0,o,a,0,0,0,1),this}makeScale(n,a){return this.set(n,0,0,0,a,0,0,0,1),this}equals(n){let a=this.elements,o=n.elements;for(let l=0;l<9;l++)if(a[l]!==o[l])return!1;return!0}fromArray(n,a=0){for(let o=0;o<9;o++)this.elements[o]=n[o+a];return this}toArray(n=[],a=0){let o=this.elements;return n[a]=o[0],n[a+1]=o[1],n[a+2]=o[2],n[a+3]=o[3],n[a+4]=o[4],n[a+5]=o[5],n[a+6]=o[6],n[a+7]=o[7],n[a+8]=o[8],n}clone(){return new this.constructor().fromArray(this.elements)}}var qr=new Wt,dl=new Wt().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),fl=new Wt().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function uu(){let n={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(c,h,u){if(this.enabled===!1||h===u||!h||!u)return c;if(this.spaces[h].transfer==="srgb")c.r=Cn(c.r),c.g=Cn(c.g),c.b=Cn(c.b);if(this.spaces[h].primaries!==this.spaces[u].primaries)c.applyMatrix3(this.spaces[h].toXYZ),c.applyMatrix3(this.spaces[u].fromXYZ);if(this.spaces[u].transfer==="srgb")c.r=Li(c.r),c.g=Li(c.g),c.b=Li(c.b);return c},workingToColorSpace:function(c,h){return this.convert(c,this.workingColorSpace,h)},colorSpaceToWorking:function(c,h){return this.convert(c,h,this.workingColorSpace)},getPrimaries:function(c){return this.spaces[c].primaries},getTransfer:function(c){if(c==="")return"linear";return this.spaces[c].transfer},getToneMappingMode:function(c){return this.spaces[c].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(c,h=this.workingColorSpace){return c.fromArray(this.spaces[h].luminanceCoefficients)},define:function(c){Object.assign(this.spaces,c)},_getMatrix:function(c,h,u){return c.copy(this.spaces[u].fromXYZ).multiply(this.spaces[h].toXYZ)},_getDrawingBufferColorSpace:function(c){return this.spaces[c].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(c=this.workingColorSpace){return this.spaces[c].workingColorSpaceConfig.unpackColorSpace}},a=[0.64,0.33,0.3,0.6,0.15,0.06],o=[0.2126,0.7152,0.0722],l=[0.3127,0.329];return n.define({["srgb-linear"]:{primaries:a,whitePoint:l,transfer:"linear",toXYZ:dl,fromXYZ:fl,luminanceCoefficients:o,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:a,whitePoint:l,transfer:"srgb",toXYZ:dl,fromXYZ:fl,luminanceCoefficients:o,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),n}var ne=uu();function Cn(n){return n<0.04045?n*0.0773993808:Math.pow(n*0.9478672986+0.0521327014,2.4)}function Li(n){return n<0.0031308?n*12.92:1.055*Math.pow(n,0.41666)-0.055}var pi;class So{static getDataURL(n,a="image/png"){if(/^data:/i.test(n.src))return n.src;if(typeof HTMLCanvasElement>"u")return n.src;let o;if(n instanceof HTMLCanvasElement)o=n;else{if(pi===void 0)pi=Di("canvas");pi.width=n.width,pi.height=n.height;let l=pi.getContext("2d");if(n instanceof ImageData)l.putImageData(n,0,0);else l.drawImage(n,0,0,n.width,n.height);o=pi}return o.toDataURL(a)}static sRGBToLinear(n){if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap){let a=Di("canvas");a.width=n.width,a.height=n.height;let o=a.getContext("2d");o.drawImage(n,0,0,n.width,n.height);let l=o.getImageData(0,0,n.width,n.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=Cn(c[h]/255)*255;return o.putImageData(l,0,0),a}else if(n.data){let a=n.data.slice(0);for(let o=0;o<a.length;o++)if(a instanceof Uint8Array||a instanceof Uint8ClampedArray)a[o]=Math.floor(Cn(a[o]/255)*255);else a[o]=Cn(a[o]);return{data:a,width:n.width,height:n.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),n}}var du=0;class hs{constructor(n=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=Xn(),this.data=n,this.dataReady=!0,this.version=0}getSize(n){let a=this.data;if(typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement)n.set(a.videoWidth,a.videoHeight,0);else if(typeof VideoFrame<"u"&&a instanceof VideoFrame)n.set(a.displayWidth,a.displayHeight,0);else if(a!==null)n.set(a.width||0,a.height||0,a.depth||0);else n.set(0,0,0);return n}set needsUpdate(n){if(n===!0)this.version++}toJSON(n){let a=n===void 0||typeof n==="string";if(!a&&n.images[this.uuid]!==void 0)return n.images[this.uuid];let o={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,u=l.length;h<u;h++)if(l[h].isDataTexture)c.push(Yr(l[h].image));else c.push(Yr(l[h]))}else c=Yr(l);o.url=c}if(!a)n.images[this.uuid]=o;return o}}function Yr(n){if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap)return So.getDataURL(n);else if(n.data)return{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name};else return zt("Texture: Unable to serialize Texture."),{}}var fu=0,Zr=new z;class Pe extends xn{constructor(n=Pe.DEFAULT_IMAGE,a=Pe.DEFAULT_MAPPING,o=1001,l=1001,c=1006,h=1008,u=1023,d=1009,f=Pe.DEFAULT_ANISOTROPY,p=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=Xn(),this.name="",this.source=new hs(n),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=o,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=n&&n.depth&&n.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zr).x}get height(){return this.source.getSize(Zr).y}get depth(){return this.source.getSize(Zr).z}get image(){return this.source.data}set image(n){this.source.data=n}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(n){return this.name=n.name,this.source=n.source,this.mipmaps=n.mipmaps.slice(0),this.mapping=n.mapping,this.channel=n.channel,this.wrapS=n.wrapS,this.wrapT=n.wrapT,this.magFilter=n.magFilter,this.minFilter=n.minFilter,this.anisotropy=n.anisotropy,this.format=n.format,this.internalFormat=n.internalFormat,this.type=n.type,this.normalized=n.normalized,this.offset.copy(n.offset),this.repeat.copy(n.repeat),this.center.copy(n.center),this.rotation=n.rotation,this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrix.copy(n.matrix),this.generateMipmaps=n.generateMipmaps,this.mipmapsAutoUpdate=n.mipmapsAutoUpdate,this.premultiplyAlpha=n.premultiplyAlpha,this.flipY=n.flipY,this.unpackAlignment=n.unpackAlignment,this.colorSpace=n.colorSpace,this.renderTarget=n.renderTarget,this.isRenderTargetTexture=n.isRenderTargetTexture,this.isPMREMTexture=n.isPMREMTexture,this.isArrayTexture=n.isArrayTexture,this.userData=JSON.parse(JSON.stringify(n.userData)),this.needsUpdate=!0,this}setValues(n){for(let a in n){let o=n[a];if(o===void 0){zt(`Texture.setValues(): parameter '${a}' has value of undefined.`);continue}let l=this[a];if(l===void 0){zt(`Texture.setValues(): property '${a}' does not exist.`);continue}if(l&&o&&(l.isVector2&&o.isVector2))l.copy(o);else if(l&&o&&(l.isVector3&&o.isVector3))l.copy(o);else if(l&&o&&(l.isMatrix3&&o.isMatrix3))l.copy(o);else this[a]=o}}toJSON(n){let a=n===void 0||typeof n==="string";if(!a&&n.textures[this.uuid]!==void 0)return n.textures[this.uuid];let o={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(n).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)o.userData=this.userData;if(!a)n.textures[this.uuid]=o;return o}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(n){if(this.mapping!==300)return n;if(n.applyMatrix3(this.matrix),n.x<0||n.x>1)switch(this.wrapS){case 1000:n.x=n.x-Math.floor(n.x);break;case 1001:n.x=n.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(n.x)%2)===1)n.x=Math.ceil(n.x)-n.x;else n.x=n.x-Math.floor(n.x);break}if(n.y<0||n.y>1)switch(this.wrapT){case 1000:n.y=n.y-Math.floor(n.y);break;case 1001:n.y=n.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(n.y)%2)===1)n.y=Math.ceil(n.y)-n.y;else n.y=n.y-Math.floor(n.y);break}if(this.flipY)n.y=1-n.y;return n}set needsUpdate(n){if(n===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(n){if(n===!0)this.pmremVersion++}}Pe.DEFAULT_IMAGE=null;Pe.DEFAULT_MAPPING=300;Pe.DEFAULT_ANISOTROPY=1;class ye{static{this.prototype.isVector4=!0}constructor(n=0,a=0,o=0,l=1){this.x=n,this.y=a,this.z=o,this.w=l}get width(){return this.z}set width(n){this.z=n}get height(){return this.w}set height(n){this.w=n}set(n,a,o,l){return this.x=n,this.y=a,this.z=o,this.w=l,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this.w=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setW(n){return this.w=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw Error("THREE.Vector4: index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this.w=n.w!==void 0?n.w:1,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this.w+=n.w,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this.w+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this.w=n.w+a.w,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this.w+=n.w*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this.w-=n.w,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this.w-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this.w=n.w-a.w,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this.w*=n.w,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this.w*=n,this}applyMatrix4(n){let a=this.x,o=this.y,l=this.z,c=this.w,h=n.elements;return this.x=h[0]*a+h[4]*o+h[8]*l+h[12]*c,this.y=h[1]*a+h[5]*o+h[9]*l+h[13]*c,this.z=h[2]*a+h[6]*o+h[10]*l+h[14]*c,this.w=h[3]*a+h[7]*o+h[11]*l+h[15]*c,this}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this.w/=n.w,this}divideScalar(n){return this.multiplyScalar(1/n)}setAxisAngleFromQuaternion(n){this.w=2*Math.acos(n.w);let a=Math.sqrt(1-n.w*n.w);if(a<0.0001)this.x=1,this.y=0,this.z=0;else this.x=n.x/a,this.y=n.y/a,this.z=n.z/a;return this}setAxisAngleFromRotationMatrix(n){let a,o,l,c,h=0.01,u=0.1,d=n.elements,f=d[0],p=d[4],_=d[8],g=d[1],m=d[5],y=d[9],E=d[2],A=d[6],x=d[10];if(Math.abs(p-g)<0.01&&Math.abs(_-E)<0.01&&Math.abs(y-A)<0.01){if(Math.abs(p+g)<0.1&&Math.abs(_+E)<0.1&&Math.abs(y+A)<0.1&&Math.abs(f+m+x-3)<0.1)return this.set(1,0,0,0),this;a=Math.PI;let w=(f+1)/2,I=(m+1)/2,R=(x+1)/2,P=(p+g)/4,N=(_+E)/4,S=(y+A)/4;if(w>I&&w>R)if(w<0.01)o=0,l=0.707106781,c=0.707106781;else o=Math.sqrt(w),l=P/o,c=N/o;else if(I>R)if(I<0.01)o=0.707106781,l=0,c=0.707106781;else l=Math.sqrt(I),o=P/l,c=S/l;else if(R<0.01)o=0.707106781,l=0.707106781,c=0;else c=Math.sqrt(R),o=N/c,l=S/c;return this.set(o,l,c,a),this}let v=Math.sqrt((A-y)*(A-y)+(_-E)*(_-E)+(g-p)*(g-p));if(Math.abs(v)<0.001)v=1;return this.x=(A-y)/v,this.y=(_-E)/v,this.z=(g-p)/v,this.w=Math.acos((f+m+x-1)/2),this}setFromMatrixPosition(n){let a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this.w=Math.min(this.w,n.w),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this.w=Math.max(this.w,n.w),this}clamp(n,a){return this.x=Qt(this.x,n.x,a.x),this.y=Qt(this.y,n.y,a.y),this.z=Qt(this.z,n.z,a.z),this.w=Qt(this.w,n.w,a.w),this}clampScalar(n,a){return this.x=Qt(this.x,n,a),this.y=Qt(this.y,n,a),this.z=Qt(this.z,n,a),this.w=Qt(this.w,n,a),this}clampLength(n,a){let o=this.length();return this.divideScalar(o||1).multiplyScalar(Qt(o,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z+this.w*n.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this.w+=(n.w-this.w)*a,this}lerpVectors(n,a,o){return this.x=n.x+(a.x-n.x)*o,this.y=n.y+(a.y-n.y)*o,this.z=n.z+(a.z-n.z)*o,this.w=n.w+(a.w-n.w)*o,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z&&n.w===this.w}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this.w=n[a+3],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n[a+3]=this.w,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this.w=n.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Mo extends xn{constructor(n=1,a=1,o={}){super();o=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},o),this.isRenderTarget=!0,this.width=n,this.height=a,this.depth=o.depth,this.scissor=new ye(0,0,n,a),this.scissorTest=!1,this.viewport=new ye(0,0,n,a),this.textures=[];let l=o.count;for(let c=0;c<l;c++)this.textures[c]=new Pe({width:n,height:a,depth:o.depth}),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(o),this.depthBuffer=o.depthBuffer,this.stencilBuffer=o.stencilBuffer,this.resolveColorBuffer=o.resolveColorBuffer,this.resolveDepthBuffer=o.resolveDepthBuffer,this.resolveStencilBuffer=o.resolveStencilBuffer,this.storeMultisampledColorBuffer=o.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=o.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=o.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=o.depthTexture,this.samples=o.samples,this.multiview=o.multiview,this.useArrayDepthTexture=o.useArrayDepthTexture}_setTextureOptions(n={}){let a={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(n.mapping!==void 0)a.mapping=n.mapping;if(n.wrapS!==void 0)a.wrapS=n.wrapS;if(n.wrapT!==void 0)a.wrapT=n.wrapT;if(n.wrapR!==void 0)a.wrapR=n.wrapR;if(n.magFilter!==void 0)a.magFilter=n.magFilter;if(n.minFilter!==void 0)a.minFilter=n.minFilter;if(n.format!==void 0)a.format=n.format;if(n.type!==void 0)a.type=n.type;if(n.anisotropy!==void 0)a.anisotropy=n.anisotropy;if(n.colorSpace!==void 0)a.colorSpace=n.colorSpace;if(n.flipY!==void 0)a.flipY=n.flipY;if(n.generateMipmaps!==void 0)a.generateMipmaps=n.generateMipmaps;if(n.mipmapsAutoUpdate!==void 0)a.mipmapsAutoUpdate=n.mipmapsAutoUpdate;if(n.internalFormat!==void 0)a.internalFormat=n.internalFormat;for(let o=0;o<this.textures.length;o++)this.textures[o].setValues(a)}get texture(){return this.textures[0]}set texture(n){this.textures[0]=n}set depthTexture(n){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(n!==null&&n.renderTarget===null)n.renderTarget=this;this._depthTexture=n}get depthTexture(){return this._depthTexture}setSize(n,a,o=1){if(this.width!==n||this.height!==a||this.depth!==o){this.width=n,this.height=a,this.depth=o;for(let l=0,c=this.textures.length;l<c;l++)if(this.textures[l].image.width=n,this.textures[l].image.height=a,this.textures[l].image.depth=o,this.textures[l].isData3DTexture!==!0)this.textures[l].isArrayTexture=this.textures[l].image.depth>1;this.dispose()}this.viewport.set(0,0,n,a),this.scissor.set(0,0,n,a)}clone(){return new this.constructor().copy(this)}copy(n){this.width=n.width,this.height=n.height,this.depth=n.depth,this.scissor.copy(n.scissor),this.scissorTest=n.scissorTest,this.viewport.copy(n.viewport),this.textures.length=0;for(let a=0,o=n.textures.length;a<o;a++){this.textures[a]=n.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;let l=Object.assign({},n.textures[a].image);this.textures[a].source=new hs(l)}if(this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,n.depthTexture!==null)if(n.depthTexture.renderTarget===n){let a=n.depthTexture.clone();a.renderTarget=null,this.depthTexture=a}else this.depthTexture=n.depthTexture;else this.depthTexture=null;return this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sn extends Mo{constructor(n=1,a=1,o={}){super(n,a,o);this.isWebGLRenderTarget=!0}}class _r extends Pe{constructor(n=null,a=1,o=1,l=1){super(null);this.isDataArrayTexture=!0,this.image={data:n,width:a,height:o,depth:l},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(n){return super.copy(n),this.wrapR=n.wrapR,this}addLayerUpdate(n){this.layerUpdates.add(n)}clearLayerUpdates(){this.layerUpdates.clear()}}class bo extends Pe{constructor(n=null,a=1,o=1,l=1){super(null);this.isData3DTexture=!0,this.image={data:n,width:a,height:o,depth:l},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(n){return super.copy(n),this.wrapR=n.wrapR,this}}class ue{static{this.prototype.isMatrix4=!0}constructor(n,a,o,l,c,h,u,d,f,p,_,g,m,y,E,A){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],n!==void 0)this.set(n,a,o,l,c,h,u,d,f,p,_,g,m,y,E,A)}set(n,a,o,l,c,h,u,d,f,p,_,g,m,y,E,A){let x=this.elements;return x[0]=n,x[4]=a,x[8]=o,x[12]=l,x[1]=c,x[5]=h,x[9]=u,x[13]=d,x[2]=f,x[6]=p,x[10]=_,x[14]=g,x[3]=m,x[7]=y,x[11]=E,x[15]=A,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ue().fromArray(this.elements)}copy(n){let a=this.elements,o=n.elements;return a[0]=o[0],a[1]=o[1],a[2]=o[2],a[3]=o[3],a[4]=o[4],a[5]=o[5],a[6]=o[6],a[7]=o[7],a[8]=o[8],a[9]=o[9],a[10]=o[10],a[11]=o[11],a[12]=o[12],a[13]=o[13],a[14]=o[14],a[15]=o[15],this}copyPosition(n){let a=this.elements,o=n.elements;return a[12]=o[12],a[13]=o[13],a[14]=o[14],this}setFromMatrix3(n){let a=n.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(n,a,o){if(this.determinantAffine()===0)return n.set(1,0,0),a.set(0,1,0),o.set(0,0,1),this;return n.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),o.setFromMatrixColumn(this,2),this}makeBasis(n,a,o){return this.set(n.x,a.x,o.x,0,n.y,a.y,o.y,0,n.z,a.z,o.z,0,0,0,0,1),this}extractRotation(n){if(n.determinantAffine()===0)return this.identity();let a=this.elements,o=n.elements,l=1/mi.setFromMatrixColumn(n,0).length(),c=1/mi.setFromMatrixColumn(n,1).length(),h=1/mi.setFromMatrixColumn(n,2).length();return a[0]=o[0]*l,a[1]=o[1]*l,a[2]=o[2]*l,a[3]=0,a[4]=o[4]*c,a[5]=o[5]*c,a[6]=o[6]*c,a[7]=0,a[8]=o[8]*h,a[9]=o[9]*h,a[10]=o[10]*h,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(n){let a=this.elements,{x:o,y:l,z:c}=n,h=Math.cos(o),u=Math.sin(o),d=Math.cos(l),f=Math.sin(l),p=Math.cos(c),_=Math.sin(c);if(n.order==="XYZ"){let g=h*p,m=h*_,y=u*p,E=u*_;a[0]=d*p,a[4]=-d*_,a[8]=f,a[1]=m+y*f,a[5]=g-E*f,a[9]=-u*d,a[2]=E-g*f,a[6]=y+m*f,a[10]=h*d}else if(n.order==="YXZ"){let g=d*p,m=d*_,y=f*p,E=f*_;a[0]=g+E*u,a[4]=y*u-m,a[8]=h*f,a[1]=h*_,a[5]=h*p,a[9]=-u,a[2]=m*u-y,a[6]=E+g*u,a[10]=h*d}else if(n.order==="ZXY"){let g=d*p,m=d*_,y=f*p,E=f*_;a[0]=g-E*u,a[4]=-h*_,a[8]=y+m*u,a[1]=m+y*u,a[5]=h*p,a[9]=E-g*u,a[2]=-h*f,a[6]=u,a[10]=h*d}else if(n.order==="ZYX"){let g=h*p,m=h*_,y=u*p,E=u*_;a[0]=d*p,a[4]=y*f-m,a[8]=g*f+E,a[1]=d*_,a[5]=E*f+g,a[9]=m*f-y,a[2]=-f,a[6]=u*d,a[10]=h*d}else if(n.order==="YZX"){let g=h*d,m=h*f,y=u*d,E=u*f;a[0]=d*p,a[4]=E-g*_,a[8]=y*_+m,a[1]=_,a[5]=h*p,a[9]=-u*p,a[2]=-f*p,a[6]=m*_+y,a[10]=g-E*_}else if(n.order==="XZY"){let g=h*d,m=h*f,y=u*d,E=u*f;a[0]=d*p,a[4]=-_,a[8]=f*p,a[1]=g*_+E,a[5]=h*p,a[9]=m*_-y,a[2]=y*_-m,a[6]=u*p,a[10]=E*_+g}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(n){return this.compose(pu,n,mu)}lookAt(n,a,o){let l=this.elements;if(Ze.subVectors(n,a),Ze.lengthSq()===0)Ze.z=1;if(Ze.normalize(),Nn.crossVectors(o,Ze),Nn.lengthSq()===0){if(Math.abs(o.z)===1)Ze.x+=0.0001;else Ze.z+=0.0001;Ze.normalize(),Nn.crossVectors(o,Ze)}return Nn.normalize(),Ps.crossVectors(Ze,Nn),l[0]=Nn.x,l[4]=Ps.x,l[8]=Ze.x,l[1]=Nn.y,l[5]=Ps.y,l[9]=Ze.y,l[2]=Nn.z,l[6]=Ps.z,l[10]=Ze.z,this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){let o=n.elements,l=a.elements,c=this.elements,h=o[0],u=o[4],d=o[8],f=o[12],p=o[1],_=o[5],g=o[9],m=o[13],y=o[2],E=o[6],A=o[10],x=o[14],v=o[3],w=o[7],I=o[11],R=o[15],P=l[0],N=l[4],S=l[8],T=l[12],B=l[1],q=l[5],O=l[9],X=l[13],st=l[2],L=l[6],j=l[10],Z=l[14],H=l[3],ut=l[7],J=l[11],nt=l[15];return c[0]=h*P+u*B+d*st+f*H,c[4]=h*N+u*q+d*L+f*ut,c[8]=h*S+u*O+d*j+f*J,c[12]=h*T+u*X+d*Z+f*nt,c[1]=p*P+_*B+g*st+m*H,c[5]=p*N+_*q+g*L+m*ut,c[9]=p*S+_*O+g*j+m*J,c[13]=p*T+_*X+g*Z+m*nt,c[2]=y*P+E*B+A*st+x*H,c[6]=y*N+E*q+A*L+x*ut,c[10]=y*S+E*O+A*j+x*J,c[14]=y*T+E*X+A*Z+x*nt,c[3]=v*P+w*B+I*st+R*H,c[7]=v*N+w*q+I*L+R*ut,c[11]=v*S+w*O+I*j+R*J,c[15]=v*T+w*X+I*Z+R*nt,this}multiplyScalar(n){let a=this.elements;return a[0]*=n,a[4]*=n,a[8]*=n,a[12]*=n,a[1]*=n,a[5]*=n,a[9]*=n,a[13]*=n,a[2]*=n,a[6]*=n,a[10]*=n,a[14]*=n,a[3]*=n,a[7]*=n,a[11]*=n,a[15]*=n,this}determinant(){let n=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],g=n[10],m=n[14],y=n[3],E=n[7],A=n[11],x=n[15],v=d*m-f*g,w=u*m-f*_,I=u*g-d*_,R=h*m-f*p,P=h*g-d*p,N=h*_-u*p;return a*(E*v-A*w+x*I)-o*(y*v-A*R+x*P)+l*(y*w-E*R+x*N)-c*(y*I-E*P+A*N)}determinantAffine(){let n=this.elements,a=n[0],o=n[4],l=n[8],c=n[1],h=n[5],u=n[9],d=n[2],f=n[6],p=n[10];return a*(h*p-u*f)-o*(c*p-u*d)+l*(c*f-h*d)}transpose(){let n=this.elements,a;return a=n[1],n[1]=n[4],n[4]=a,a=n[2],n[2]=n[8],n[8]=a,a=n[6],n[6]=n[9],n[9]=a,a=n[3],n[3]=n[12],n[12]=a,a=n[7],n[7]=n[13],n[13]=a,a=n[11],n[11]=n[14],n[14]=a,this}setPosition(n,a,o){let l=this.elements;if(n.isVector3)l[12]=n.x,l[13]=n.y,l[14]=n.z;else l[12]=n,l[13]=a,l[14]=o;return this}invert(){let n=this.elements,a=n[0],o=n[1],l=n[2],c=n[3],h=n[4],u=n[5],d=n[6],f=n[7],p=n[8],_=n[9],g=n[10],m=n[11],y=n[12],E=n[13],A=n[14],x=n[15],v=a*u-o*h,w=a*d-l*h,I=a*f-c*h,R=o*d-l*u,P=o*f-c*u,N=l*f-c*d,S=p*E-_*y,T=p*A-g*y,B=p*x-m*y,q=_*A-g*E,O=_*x-m*E,X=g*x-m*A,st=v*X-w*O+I*q+R*B-P*T+N*S;if(st===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/st;return n[0]=(u*X-d*O+f*q)*L,n[1]=(l*O-o*X-c*q)*L,n[2]=(E*N-A*P+x*R)*L,n[3]=(g*P-_*N-m*R)*L,n[4]=(d*B-h*X-f*T)*L,n[5]=(a*X-l*B+c*T)*L,n[6]=(A*I-y*N-x*w)*L,n[7]=(p*N-g*I+m*w)*L,n[8]=(h*O-u*B+f*S)*L,n[9]=(o*B-a*O-c*S)*L,n[10]=(y*P-E*I+x*v)*L,n[11]=(_*I-p*P-m*v)*L,n[12]=(u*T-h*q-d*S)*L,n[13]=(a*q-o*T+l*S)*L,n[14]=(E*w-y*R-A*v)*L,n[15]=(p*R-_*w+g*v)*L,this}scale(n){let a=this.elements,{x:o,y:l,z:c}=n;return a[0]*=o,a[4]*=l,a[8]*=c,a[1]*=o,a[5]*=l,a[9]*=c,a[2]*=o,a[6]*=l,a[10]*=c,a[3]*=o,a[7]*=l,a[11]*=c,this}getMaxScaleOnAxis(){let n=this.elements,a=n[0]*n[0]+n[1]*n[1]+n[2]*n[2],o=n[4]*n[4]+n[5]*n[5]+n[6]*n[6],l=n[8]*n[8]+n[9]*n[9]+n[10]*n[10];return Math.sqrt(Math.max(a,o,l))}makeTranslation(n,a,o){if(n.isVector3)this.set(1,0,0,n.x,0,1,0,n.y,0,0,1,n.z,0,0,0,1);else this.set(1,0,0,n,0,1,0,a,0,0,1,o,0,0,0,1);return this}makeRotationX(n){let a=Math.cos(n),o=Math.sin(n);return this.set(1,0,0,0,0,a,-o,0,0,o,a,0,0,0,0,1),this}makeRotationY(n){let a=Math.cos(n),o=Math.sin(n);return this.set(a,0,o,0,0,1,0,0,-o,0,a,0,0,0,0,1),this}makeRotationZ(n){let a=Math.cos(n),o=Math.sin(n);return this.set(a,-o,0,0,o,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(n,a){let o=Math.cos(a),l=Math.sin(a),c=1-o,{x:h,y:u,z:d}=n,f=c*h,p=c*u;return this.set(f*h+o,f*u-l*d,f*d+l*u,0,f*u+l*d,p*u+o,p*d-l*h,0,f*d-l*u,p*d+l*h,c*d*d+o,0,0,0,0,1),this}makeScale(n,a,o){return this.set(n,0,0,0,0,a,0,0,0,0,o,0,0,0,0,1),this}makeShear(n,a,o,l,c,h){return this.set(1,o,c,0,n,1,h,0,a,l,1,0,0,0,0,1),this}compose(n,a,o){let l=this.elements,{_x:c,_y:h,_z:u,_w:d}=a,f=c+c,p=h+h,_=u+u,g=c*f,m=c*p,y=c*_,E=h*p,A=h*_,x=u*_,v=d*f,w=d*p,I=d*_,{x:R,y:P,z:N}=o;return l[0]=(1-(E+x))*R,l[1]=(m+I)*R,l[2]=(y-w)*R,l[3]=0,l[4]=(m-I)*P,l[5]=(1-(g+x))*P,l[6]=(A+v)*P,l[7]=0,l[8]=(y+w)*N,l[9]=(A-v)*N,l[10]=(1-(g+E))*N,l[11]=0,l[12]=n.x,l[13]=n.y,l[14]=n.z,l[15]=1,this}decompose(n,a,o){let l=this.elements;n.x=l[12],n.y=l[13],n.z=l[14];let c=this.determinantAffine();if(c===0)return o.set(1,1,1),a.identity(),this;let h=mi.set(l[0],l[1],l[2]).length(),u=mi.set(l[4],l[5],l[6]).length(),d=mi.set(l[8],l[9],l[10]).length();if(c<0)h=-h;on.copy(this);let f=1/h,p=1/u,_=1/d;return on.elements[0]*=f,on.elements[1]*=f,on.elements[2]*=f,on.elements[4]*=p,on.elements[5]*=p,on.elements[6]*=p,on.elements[8]*=_,on.elements[9]*=_,on.elements[10]*=_,a.setFromRotationMatrix(on),o.x=h,o.y=u,o.z=d,this}makePerspective(n,a,o,l,c,h,u=2000,d=!1){let f=this.elements,p=2*c/(a-n),_=2*c/(o-l),g=(a+n)/(a-n),m=(o+l)/(o-l),y,E;if(d)y=c/(h-c),E=h*c/(h-c);else if(u===2000)y=-(h+c)/(h-c),E=-2*h*c/(h-c);else if(u===2001)y=-h/(h-c),E=-h*c/(h-c);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return f[0]=p,f[4]=0,f[8]=g,f[12]=0,f[1]=0,f[5]=_,f[9]=m,f[13]=0,f[2]=0,f[6]=0,f[10]=y,f[14]=E,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(n,a,o,l,c,h,u=2000,d=!1){let f=this.elements,p=2/(a-n),_=2/(o-l),g=-(a+n)/(a-n),m=-(o+l)/(o-l),y,E;if(d)y=1/(h-c),E=h/(h-c);else if(u===2000)y=-2/(h-c),E=-(h+c)/(h-c);else if(u===2001)y=-1/(h-c),E=-c/(h-c);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return f[0]=p,f[4]=0,f[8]=0,f[12]=g,f[1]=0,f[5]=_,f[9]=0,f[13]=m,f[2]=0,f[6]=0,f[10]=y,f[14]=E,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(n){let a=this.elements,o=n.elements;for(let l=0;l<16;l++)if(a[l]!==o[l])return!1;return!0}fromArray(n,a=0){for(let o=0;o<16;o++)this.elements[o]=n[o+a];return this}toArray(n=[],a=0){let o=this.elements;return n[a]=o[0],n[a+1]=o[1],n[a+2]=o[2],n[a+3]=o[3],n[a+4]=o[4],n[a+5]=o[5],n[a+6]=o[6],n[a+7]=o[7],n[a+8]=o[8],n[a+9]=o[9],n[a+10]=o[10],n[a+11]=o[11],n[a+12]=o[12],n[a+13]=o[13],n[a+14]=o[14],n[a+15]=o[15],n}}var mi=new z,on=new ue,pu=new z(0,0,0),mu=new z(1,1,1),Nn=new z,Ps=new z,Ze=new z,pl=new ue,ml=new nn;class Pn{constructor(n=0,a=0,o=0,l=Pn.DEFAULT_ORDER){this.isEuler=!0,this._x=n,this._y=a,this._z=o,this._order=l}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get order(){return this._order}set order(n){this._order=n,this._onChangeCallback()}set(n,a,o,l=this._order){return this._x=n,this._y=a,this._z=o,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(n){return this._x=n._x,this._y=n._y,this._z=n._z,this._order=n._order,this._onChangeCallback(),this}setFromRotationMatrix(n,a=this._order,o=!0){let l=n.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],g=l[6],m=l[10];switch(a){case"XYZ":if(this._y=Math.asin(Qt(u,-1,1)),Math.abs(u)<0.9999999)this._x=Math.atan2(-p,m),this._z=Math.atan2(-h,c);else this._x=Math.atan2(g,f),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Qt(p,-1,1)),Math.abs(p)<0.9999999)this._y=Math.atan2(u,m),this._z=Math.atan2(d,f);else this._y=Math.atan2(-_,c),this._z=0;break;case"ZXY":if(this._x=Math.asin(Qt(g,-1,1)),Math.abs(g)<0.9999999)this._y=Math.atan2(-_,m),this._z=Math.atan2(-h,f);else this._y=0,this._z=Math.atan2(d,c);break;case"ZYX":if(this._y=Math.asin(-Qt(_,-1,1)),Math.abs(_)<0.9999999)this._x=Math.atan2(g,m),this._z=Math.atan2(d,c);else this._x=0,this._z=Math.atan2(-h,f);break;case"YZX":if(this._z=Math.asin(Qt(d,-1,1)),Math.abs(d)<0.9999999)this._x=Math.atan2(-p,f),this._y=Math.atan2(-_,c);else this._x=0,this._y=Math.atan2(u,m);break;case"XZY":if(this._z=Math.asin(-Qt(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(g,f),this._y=Math.atan2(u,c);else this._x=Math.atan2(-p,m),this._y=0;break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}if(this._order=a,o===!0)this._onChangeCallback();return this}setFromQuaternion(n,a,o){return pl.makeRotationFromQuaternion(n),this.setFromRotationMatrix(pl,a,o)}setFromVector3(n,a=this._order){return this.set(n.x,n.y,n.z,a)}reorder(n){return ml.setFromEuler(this),this.setFromQuaternion(ml,n)}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._order===this._order}fromArray(n){if(this._x=n[0],this._y=n[1],this._z=n[2],n[3]!==void 0)this._order=n[3];return this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._order,n}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pn.DEFAULT_ORDER="XYZ";class us{constructor(){this.mask=1}set(n){this.mask=(1<<n|0)>>>0}enable(n){this.mask|=1<<n|0}enableAll(){this.mask=-1}toggle(n){this.mask^=1<<n|0}disable(n){this.mask&=~(1<<n|0)}disableAll(){this.mask=0}test(n){return(this.mask&n.mask)!==0}isEnabled(n){return(this.mask&(1<<n|0))!==0}}var gu=0,gl=new z,gi=new nn,En=new ue,Is=new z,Xi=new z,_u=new z,xu=new nn,_l=new z(1,0,0),xl=new z(0,1,0),vl=new z(0,0,1),yl={type:"added"},vu={type:"removed"},_i={type:"childadded",child:null},Jr={type:"childremoved",child:null};class Ie extends xn{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ie.DEFAULT_UP.clone();let n=new z,a=new Pn,o=new nn,l=new z(1,1,1);function c(){o.setFromEuler(a,!1)}function h(){a.setFromQuaternion(o,void 0,!1)}a._onChange(c),o._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:n},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:o},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new ue},normalMatrix:{value:new Wt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=Ie.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new us,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(n){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(n),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(n){return this.quaternion.premultiply(n),this}setRotationFromAxisAngle(n,a){this.quaternion.setFromAxisAngle(n,a)}setRotationFromEuler(n){this.quaternion.setFromEuler(n,!0)}setRotationFromMatrix(n){this.quaternion.setFromRotationMatrix(n)}setRotationFromQuaternion(n){this.quaternion.copy(n)}rotateOnAxis(n,a){return gi.setFromAxisAngle(n,a),this.quaternion.multiply(gi),this}rotateOnWorldAxis(n,a){return gi.setFromAxisAngle(n,a),this.quaternion.premultiply(gi),this}rotateX(n){return this.rotateOnAxis(_l,n)}rotateY(n){return this.rotateOnAxis(xl,n)}rotateZ(n){return this.rotateOnAxis(vl,n)}translateOnAxis(n,a){return gl.copy(n).applyQuaternion(this.quaternion),this.position.add(gl.multiplyScalar(a)),this}translateX(n){return this.translateOnAxis(_l,n)}translateY(n){return this.translateOnAxis(xl,n)}translateZ(n){return this.translateOnAxis(vl,n)}localToWorld(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(this.matrixWorld)}worldToLocal(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(n,a,o){if(n.isVector3)Is.copy(n);else Is.set(n,a,o);let l=this.parent;if(this.updateWorldMatrix(!0,!1),Xi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)En.lookAt(Xi,Is,this.up);else En.lookAt(Is,Xi,this.up);if(this.quaternion.setFromRotationMatrix(En),l)En.extractRotation(l.matrixWorld),gi.setFromRotationMatrix(En),this.quaternion.premultiply(gi.invert())}add(n){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}if(n===this)return Gt("Object3D.add: object can't be added as a child of itself.",n),this;if(n&&n.isObject3D)n.removeFromParent(),n.parent=this,this.children.push(n),n.dispatchEvent(yl),_i.child=n,this.dispatchEvent(_i),_i.child=null;else Gt("Object3D.add: object not an instance of THREE.Object3D.",n);return this}remove(n){if(arguments.length>1){for(let o=0;o<arguments.length;o++)this.remove(arguments[o]);return this}let a=this.children.indexOf(n);if(a!==-1)n.parent=null,this.children.splice(a,1),n.dispatchEvent(vu),Jr.child=n,this.dispatchEvent(Jr),Jr.child=null;return this}removeFromParent(){let n=this.parent;if(n!==null)n.remove(this);return this}clear(){return this.remove(...this.children)}attach(n){if(this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),n.parent!==null)n.parent.updateWorldMatrix(!0,!1),En.multiply(n.parent.matrixWorld);return n.applyMatrix4(En),n.removeFromParent(),n.parent=this,this.children.push(n),n.updateWorldMatrix(!1,!0),n.dispatchEvent(yl),_i.child=n,this.dispatchEvent(_i),_i.child=null,this}getObjectById(n){return this.getObjectByProperty("id",n)}getObjectByName(n){return this.getObjectByProperty("name",n)}getObjectByProperty(n,a){if(this[n]===a)return this;for(let o=0,l=this.children.length;o<l;o++){let h=this.children[o].getObjectByProperty(n,a);if(h!==void 0)return h}return}getObjectsByProperty(n,a,o=[]){if(this[n]===a)o.push(this);let l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(n,a,o);return o}getWorldPosition(n){return this.updateWorldMatrix(!0,!1),n.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xi,n,_u),n}getWorldScale(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xi,xu,n),n}getWorldDirection(n){this.updateWorldMatrix(!0,!1);let a=this.matrixWorld.elements;return n.set(a[8],a[9],a[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(n){n(this);let a=this.children;for(let o=0,l=a.length;o<l;o++)a[o].traverse(n)}traverseVisible(n){if(this.visible===!1)return;n(this);let a=this.children;for(let o=0,l=a.length;o<l;o++)a[o].traverseVisible(n)}traverseAncestors(n){let a=this.parent;if(a!==null)n(a),a.traverseAncestors(n)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let n=this.pivot;if(n!==null){let{x:a,y:o,z:l}=n,c=this.matrix.elements;c[12]+=a-c[0]*a-c[4]*o-c[8]*l,c[13]+=o-c[1]*a-c[5]*o-c[9]*l,c[14]+=l-c[2]*a-c[6]*o-c[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(n){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}let a=this.children;for(let o=0,l=a.length;o<l;o++)a[o].updateMatrixWorld(n)}updateWorldMatrix(n,a,o=!1){let l=this.parent;if(n===!0&&l!==null)l.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||o){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,o=!0}if(a===!0){let c=this.children;for(let h=0,u=c.length;h<u;h++)c[h].updateWorldMatrix(!1,!0,o)}}toJSON(n){let a=n===void 0||typeof n==="string",o={};if(a)n={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},o.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let l={};if(l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)l.userData=this.userData;if(l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null)l.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)l.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)l.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map((u)=>({...u,boundingBox:u.boundingBox?u.boundingBox.toJSON():void 0,boundingSphere:u.boundingSphere?u.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map((u)=>({...u})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(n),l.indirectTexture=this._indirectTexture.toJSON(n),this._colorsTexture!==null)l.colorsTexture=this._colorsTexture.toJSON(n);if(this.boundingSphere!==null)l.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)l.boundingBox=this.boundingBox.toJSON()}function c(u,d){if(u[d.uuid]===void 0)u[d.uuid]=d.toJSON(n);return d.uuid}if(this.isScene){if(this.background){if(this.background.isColor)l.background=this.background.toJSON();else if(this.background.isTexture)l.background=this.background.toJSON(n).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)l.environment=this.environment.toJSON(n).uuid}else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(n.geometries,this.geometry);let u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){let d=u.shapes;if(Array.isArray(d))for(let f=0,p=d.length;f<p;f++){let _=d[f];c(n.shapes,_)}else c(n.shapes,d)}}if(this.isSkinnedMesh){if(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)c(n.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let u=[];for(let d=0,f=this.material.length;d<f;d++)u.push(c(n.materials,this.material[d]));l.material=u}else l.material=c(n.materials,this.material);if(this.children.length>0){l.children=[];for(let u=0;u<this.children.length;u++)l.children.push(this.children[u].toJSON(n).object)}if(this.animations.length>0){l.animations=[];for(let u=0;u<this.animations.length;u++){let d=this.animations[u];l.animations.push(c(n.animations,d))}}if(a){let u=h(n.geometries),d=h(n.materials),f=h(n.textures),p=h(n.images),_=h(n.shapes),g=h(n.skeletons),m=h(n.animations),y=h(n.nodes);if(u.length>0)o.geometries=u;if(d.length>0)o.materials=d;if(f.length>0)o.textures=f;if(p.length>0)o.images=p;if(_.length>0)o.shapes=_;if(g.length>0)o.skeletons=g;if(m.length>0)o.animations=m;if(y.length>0)o.nodes=y}return o.object=l,o;function h(u){let d=[];for(let f in u){let p=u[f];delete p.metadata,d.push(p)}return d}}clone(n){return new this.constructor().copy(this,n)}copy(n,a=!0){if(this.name=n.name,this.up.copy(n.up),this.position.copy(n.position),this.rotation.order=n.rotation.order,this.quaternion.copy(n.quaternion),this.scale.copy(n.scale),this.pivot=n.pivot!==null?n.pivot.clone():null,this.matrix.copy(n.matrix),this.matrixWorld.copy(n.matrixWorld),this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrixWorldAutoUpdate=n.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=n.matrixWorldNeedsUpdate,this.layers.mask=n.layers.mask,this.visible=n.visible,this.castShadow=n.castShadow,this.receiveShadow=n.receiveShadow,this.frustumCulled=n.frustumCulled,this.renderOrder=n.renderOrder,this.static=n.static,this.animations=n.animations.slice(),this.userData=JSON.parse(JSON.stringify(n.userData)),a===!0)for(let o=0;o<n.children.length;o++){let l=n.children[o];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ie.DEFAULT_UP=new z(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class hn extends Ie{constructor(){super();this.isGroup=!0,this.type="Group"}}var yu={type:"move"};class ds{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(n){if(this._targetRay!==null)this._targetRay.dispatchEvent(n);if(this._grip!==null)this._grip.dispatchEvent(n);if(this._hand!==null)this._hand.dispatchEvent(n);return this}connect(n){if(n&&n.hand){let a=this._hand;if(a)for(let o of n.hand.values())this._getHandJoint(a,o)}return this.dispatchEvent({type:"connected",data:n}),this}disconnect(n){if(this.dispatchEvent({type:"disconnected",data:n}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(n,a,o){let l=null,c=null,h=null,u=this._targetRay,d=this._grip,f=this._hand;if(n&&a.session.visibilityState!=="visible-blurred"){if(f&&n.hand){h=!0;for(let E of n.hand.values()){let A=a.getJointPose(E,o),x=this._getHandJoint(f,E);if(A!==null)x.matrix.fromArray(A.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=A.radius;x.visible=A!==null}let p=f.joints["index-finger-tip"],_=f.joints["thumb-tip"],g=p.position.distanceTo(_.position),m=0.02,y=0.005;if(f.inputState.pinching&&g>m+y)f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:n.handedness,target:this});else if(!f.inputState.pinching&&g<=m-y)f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:n.handedness,target:this})}else if(d!==null&&n.gripSpace){if(c=a.getPose(n.gripSpace,o),c!==null){if(d.matrix.fromArray(c.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,c.linearVelocity)d.hasLinearVelocity=!0,d.linearVelocity.copy(c.linearVelocity);else d.hasLinearVelocity=!1;if(c.angularVelocity)d.hasAngularVelocity=!0,d.angularVelocity.copy(c.angularVelocity);else d.hasAngularVelocity=!1;if(d.eventsEnabled)d.dispatchEvent({type:"gripUpdated",data:n,target:this})}}if(u!==null){if(l=a.getPose(n.targetRaySpace,o),l===null&&c!==null)l=c;if(l!==null){if(u.matrix.fromArray(l.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,l.linearVelocity)u.hasLinearVelocity=!0,u.linearVelocity.copy(l.linearVelocity);else u.hasLinearVelocity=!1;if(l.angularVelocity)u.hasAngularVelocity=!0,u.angularVelocity.copy(l.angularVelocity);else u.hasAngularVelocity=!1;this.dispatchEvent(yu)}}}if(u!==null)u.visible=l!==null;if(d!==null)d.visible=c!==null;if(f!==null)f.visible=h!==null;return this}_getHandJoint(n,a){if(n.joints[a.jointName]===void 0){let o=new hn;o.matrixAutoUpdate=!1,o.visible=!1,n.joints[a.jointName]=o,n.add(o)}return n.joints[a.jointName]}}var Wc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function $r(n,a,o){if(o<0)o+=1;if(o>1)o-=1;if(o<0.16666666666666666)return n+(a-n)*6*o;if(o<0.5)return a;if(o<0.6666666666666666)return n+(a-n)*6*(0.6666666666666666-o);return n}class Yt{constructor(n,a,o){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(n,a,o)}set(n,a,o){if(a===void 0&&o===void 0){let l=n;if(l&&l.isColor)this.copy(l);else if(typeof l==="number")this.setHex(l);else if(typeof l==="string")this.setStyle(l)}else this.setRGB(n,a,o);return this}setScalar(n){return this.r=n,this.g=n,this.b=n,this}setHex(n,a="srgb"){return n=Math.floor(n),this.r=(n>>16&255)/255,this.g=(n>>8&255)/255,this.b=(n&255)/255,ne.colorSpaceToWorking(this,a),this}setRGB(n,a,o,l=ne.workingColorSpace){return this.r=n,this.g=a,this.b=o,ne.colorSpaceToWorking(this,l),this}setHSL(n,a,o,l=ne.workingColorSpace){if(n=go(n,1),a=Qt(a,0,1),o=Qt(o,0,1),a===0)this.r=this.g=this.b=o;else{let c=o<=0.5?o*(1+a):o+a-o*a,h=2*o-c;this.r=$r(h,c,n+0.3333333333333333),this.g=$r(h,c,n),this.b=$r(h,c,n-0.3333333333333333)}return ne.colorSpaceToWorking(this,l),this}setStyle(n,a="srgb"){function o(c){if(c===void 0)return;if(parseFloat(c)<1)zt("Color: Alpha component of "+n+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(n)){let c,h=l[1],u=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(u))return o(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,a);if(c=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(u))return o(c[4]),this.setRGB(Math.min(100,parseFloat(c[1]))/100,Math.min(100,parseFloat(c[2]))/100,Math.min(100,parseFloat(c[3]))/100,a);break;case"hsl":case"hsla":if(c=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(u))return o(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,a);break;default:zt("Color: Unknown color model "+n)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(n)){let c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,a);else if(h===6)return this.setHex(parseInt(c,16),a);else zt("Color: Invalid hex color "+n)}else if(n&&n.length>0)return this.setColorName(n,a);return this}setColorName(n,a="srgb"){let o=Wc[n.toLowerCase()];if(o!==void 0)this.setHex(o,a);else zt("Color: Unknown color "+n);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(n){return this.r=n.r,this.g=n.g,this.b=n.b,this}copySRGBToLinear(n){return this.r=Cn(n.r),this.g=Cn(n.g),this.b=Cn(n.b),this}copyLinearToSRGB(n){return this.r=Li(n.r),this.g=Li(n.g),this.b=Li(n.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(n="srgb"){return ne.workingToColorSpace(ze.copy(this),n),Math.round(Qt(ze.r*255,0,255))*65536+Math.round(Qt(ze.g*255,0,255))*256+Math.round(Qt(ze.b*255,0,255))}getHexString(n="srgb"){return("000000"+this.getHex(n).toString(16)).slice(-6)}getHSL(n,a=ne.workingColorSpace){ne.workingToColorSpace(ze.copy(this),a);let{r:o,g:l,b:c}=ze,h=Math.max(o,l,c),u=Math.min(o,l,c),d,f,p=(u+h)/2;if(u===h)d=0,f=0;else{let _=h-u;switch(f=p<=0.5?_/(h+u):_/(2-h-u),h){case o:d=(l-c)/_+(l<c?6:0);break;case l:d=(c-o)/_+2;break;case c:d=(o-l)/_+4;break}d/=6}return n.h=d,n.s=f,n.l=p,n}getRGB(n,a=ne.workingColorSpace){return ne.workingToColorSpace(ze.copy(this),a),n.r=ze.r,n.g=ze.g,n.b=ze.b,n}getStyle(n="srgb"){ne.workingToColorSpace(ze.copy(this),n);let{r:a,g:o,b:l}=ze;if(n!=="srgb")return`color(${n} ${a.toFixed(3)} ${o.toFixed(3)} ${l.toFixed(3)})`;return`rgb(${Math.round(a*255)},${Math.round(o*255)},${Math.round(l*255)})`}offsetHSL(n,a,o){return this.getHSL(Un),this.setHSL(Un.h+n,Un.s+a,Un.l+o)}add(n){return this.r+=n.r,this.g+=n.g,this.b+=n.b,this}addColors(n,a){return this.r=n.r+a.r,this.g=n.g+a.g,this.b=n.b+a.b,this}addScalar(n){return this.r+=n,this.g+=n,this.b+=n,this}sub(n){return this.r=Math.max(0,this.r-n.r),this.g=Math.max(0,this.g-n.g),this.b=Math.max(0,this.b-n.b),this}multiply(n){return this.r*=n.r,this.g*=n.g,this.b*=n.b,this}multiplyScalar(n){return this.r*=n,this.g*=n,this.b*=n,this}lerp(n,a){return this.r+=(n.r-this.r)*a,this.g+=(n.g-this.g)*a,this.b+=(n.b-this.b)*a,this}lerpColors(n,a,o){return this.r=n.r+(a.r-n.r)*o,this.g=n.g+(a.g-n.g)*o,this.b=n.b+(a.b-n.b)*o,this}lerpHSL(n,a){this.getHSL(Un),n.getHSL(Ls);let o=es(Un.h,Ls.h,a),l=es(Un.s,Ls.s,a),c=es(Un.l,Ls.l,a);return this.setHSL(o,l,c),this}setFromVector3(n){return this.r=n.x,this.g=n.y,this.b=n.z,this}applyMatrix3(n){let a=this.r,o=this.g,l=this.b,c=n.elements;return this.r=c[0]*a+c[3]*o+c[6]*l,this.g=c[1]*a+c[4]*o+c[7]*l,this.b=c[2]*a+c[5]*o+c[8]*l,this}equals(n){return n.r===this.r&&n.g===this.g&&n.b===this.b}fromArray(n,a=0){return this.r=n[a],this.g=n[a+1],this.b=n[a+2],this}toArray(n=[],a=0){return n[a]=this.r,n[a+1]=this.g,n[a+2]=this.b,n}fromBufferAttribute(n,a){return this.r=n.getX(a),this.g=n.getY(a),this.b=n.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var ze=new Yt;Yt.NAMES=Wc;class xr extends Ie{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(n,a){return super.copy(n,a),this.background=n.background!==null?n.background.clone():null,this.environment=n.environment!==null?n.environment.clone():null,this.fog=n.fog!==null?n.fog.clone():null,this.backgroundBlurriness=n.backgroundBlurriness,this.backgroundIntensity=n.backgroundIntensity,this.backgroundRotation.copy(n.backgroundRotation),this.environmentIntensity=n.environmentIntensity,this.environmentRotation.copy(n.environmentRotation),this.overrideMaterial=n.overrideMaterial!==null?n.overrideMaterial.clone():null,this.matrixAutoUpdate=n.matrixAutoUpdate,this}toJSON(n){let a=super.toJSON(n);if(this.fog!==null)a.object.fog=this.fog.toJSON();return a.object.backgroundBlurriness=this.backgroundBlurriness,a.object.backgroundIntensity=this.backgroundIntensity,a.object.backgroundRotation=this.backgroundRotation.toArray(),a.object.environmentIntensity=this.environmentIntensity,a.object.environmentRotation=this.environmentRotation.toArray(),a}}var ln=new z,Tn=new z,Kr=new z,wn=new z,xi=new z,vi=new z,Sl=new z,jr=new z,Qr=new z,ta=new z,ea=new ye,na=new ye,ia=new ye;class $e{constructor(n=new z,a=new z,o=new z){this.a=n,this.b=a,this.c=o}static getNormal(n,a,o,l){l.subVectors(o,a),ln.subVectors(n,a),l.cross(ln);let c=l.lengthSq();if(c>0)return l.multiplyScalar(1/Math.sqrt(c));return l.set(0,0,0)}static getBarycoord(n,a,o,l,c){ln.subVectors(l,a),Tn.subVectors(o,a),Kr.subVectors(n,a);let h=ln.dot(ln),u=ln.dot(Tn),d=ln.dot(Kr),f=Tn.dot(Tn),p=Tn.dot(Kr),_=h*f-u*u;if(_===0)return c.set(0,0,0),null;let g=1/_,m=(f*d-u*p)*g,y=(h*p-u*d)*g;return c.set(1-m-y,y,m)}static containsPoint(n,a,o,l){if(this.getBarycoord(n,a,o,l,wn)===null)return!1;return wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(n,a,o,l,c,h,u,d){if(this.getBarycoord(n,a,o,l,wn)===null){if(d.x=0,d.y=0,"z"in d)d.z=0;if("w"in d)d.w=0;return null}return d.setScalar(0),d.addScaledVector(c,wn.x),d.addScaledVector(h,wn.y),d.addScaledVector(u,wn.z),d}static getInterpolatedAttribute(n,a,o,l,c,h){return ea.setScalar(0),na.setScalar(0),ia.setScalar(0),ea.fromBufferAttribute(n,a),na.fromBufferAttribute(n,o),ia.fromBufferAttribute(n,l),h.setScalar(0),h.addScaledVector(ea,c.x),h.addScaledVector(na,c.y),h.addScaledVector(ia,c.z),h}static isFrontFacing(n,a,o,l){return ln.subVectors(o,a),Tn.subVectors(n,a),ln.cross(Tn).dot(l)<0}set(n,a,o){return this.a.copy(n),this.b.copy(a),this.c.copy(o),this}setFromPointsAndIndices(n,a,o,l){return this.a.copy(n[a]),this.b.copy(n[o]),this.c.copy(n[l]),this}setFromAttributeAndIndices(n,a,o,l){return this.a.fromBufferAttribute(n,a),this.b.fromBufferAttribute(n,o),this.c.fromBufferAttribute(n,l),this}clone(){return new this.constructor().copy(this)}copy(n){return this.a.copy(n.a),this.b.copy(n.b),this.c.copy(n.c),this}getArea(){return ln.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),ln.cross(Tn).length()*0.5}getMidpoint(n){return n.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(n){return $e.getNormal(this.a,this.b,this.c,n)}getPlane(n){return n.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(n,a){return $e.getBarycoord(n,this.a,this.b,this.c,a)}getInterpolation(n,a,o,l,c){return $e.getInterpolation(n,this.a,this.b,this.c,a,o,l,c)}containsPoint(n){return $e.containsPoint(n,this.a,this.b,this.c)}isFrontFacing(n){return $e.isFrontFacing(this.a,this.b,this.c,n)}intersectsBox(n){return n.intersectsTriangle(this)}closestPointToPoint(n,a){let o=this.a,l=this.b,c=this.c,h,u;xi.subVectors(l,o),vi.subVectors(c,o),jr.subVectors(n,o);let d=xi.dot(jr),f=vi.dot(jr);if(d<=0&&f<=0)return a.copy(o);Qr.subVectors(n,l);let p=xi.dot(Qr),_=vi.dot(Qr);if(p>=0&&_<=p)return a.copy(l);let g=d*_-p*f;if(g<=0&&d>=0&&p<=0&&d-p>0)return h=d/(d-p),a.copy(o).addScaledVector(xi,h);ta.subVectors(n,c);let m=xi.dot(ta),y=vi.dot(ta);if(y>=0&&m<=y)return a.copy(c);let E=m*f-d*y;if(E<=0&&f>=0&&y<=0)return u=f/(f-y),a.copy(o).addScaledVector(vi,u);let A=p*y-m*_;if(A<=0&&_-p>=0&&m-y>=0)return Sl.subVectors(c,l),u=(_-p)/(_-p+(m-y)),a.copy(l).addScaledVector(Sl,u);let x=1/(A+E+g);return h=E*x,u=g*x,a.copy(o).addScaledVector(xi,h).addScaledVector(vi,u)}equals(n){return n.a.equals(this.a)&&n.b.equals(this.b)&&n.c.equals(this.c)}}class li{constructor(n=new z(1/0,1/0,1/0),a=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=n,this.max=a}set(n,a){return this.min.copy(n),this.max.copy(a),this}setFromArray(n){this.makeEmpty();for(let a=0,o=n.length;a<o;a+=3)this.expandByPoint(cn.fromArray(n,a));return this}setFromBufferAttribute(n){this.makeEmpty();for(let a=0,o=n.count;a<o;a++)this.expandByPoint(cn.fromBufferAttribute(n,a));return this}setFromPoints(n){this.makeEmpty();for(let a=0,o=n.length;a<o;a++)this.expandByPoint(n[a]);return this}setFromCenterAndSize(n,a){let o=cn.copy(a).multiplyScalar(0.5);return this.min.copy(n).sub(o),this.max.copy(n).add(o),this}setFromObject(n,a=!1){return this.makeEmpty(),this.expandByObject(n,a)}clone(){return new this.constructor().copy(this)}copy(n){return this.min.copy(n.min),this.max.copy(n.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(n){return this.isEmpty()?n.set(0,0,0):n.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(n){return this.isEmpty()?n.set(0,0,0):n.subVectors(this.max,this.min)}expandByPoint(n){return this.min.min(n),this.max.max(n),this}expandByVector(n){return this.min.sub(n),this.max.add(n),this}expandByScalar(n){return this.min.addScalar(-n),this.max.addScalar(n),this}expandByObject(n,a=!1){n.updateWorldMatrix(!1,!1);let o=n.geometry;if(o!==void 0){let c=o.getAttribute("position");if(a===!0&&c!==void 0&&n.isInstancedMesh!==!0&&n.isBatchedMesh!==!0)for(let h=0,u=c.count;h<u;h++){if(n.isMesh===!0)n.getVertexPosition(h,cn);else cn.fromBufferAttribute(c,h);cn.applyMatrix4(n.matrixWorld),this.expandByPoint(cn)}else{if(n.boundingBox!==void 0){if(n.boundingBox===null)n.computeBoundingBox();Ds.copy(n.boundingBox)}else{if(o.boundingBox===null)o.computeBoundingBox();Ds.copy(o.boundingBox)}Ds.applyMatrix4(n.matrixWorld),this.union(Ds)}}let l=n.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],a);return this}containsPoint(n){return n.x>=this.min.x&&n.x<=this.max.x&&n.y>=this.min.y&&n.y<=this.max.y&&n.z>=this.min.z&&n.z<=this.max.z}containsBox(n){return this.min.x<=n.min.x&&n.max.x<=this.max.x&&this.min.y<=n.min.y&&n.max.y<=this.max.y&&this.min.z<=n.min.z&&n.max.z<=this.max.z}getParameter(n,a){return a.set((n.x-this.min.x)/(this.max.x-this.min.x),(n.y-this.min.y)/(this.max.y-this.min.y),(n.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(n){return n.max.x>=this.min.x&&n.min.x<=this.max.x&&n.max.y>=this.min.y&&n.min.y<=this.max.y&&n.max.z>=this.min.z&&n.min.z<=this.max.z}intersectsSphere(n){return this.clampPoint(n.center,cn),cn.distanceToSquared(n.center)<=n.radius*n.radius}intersectsPlane(n){let a,o;if(n.normal.x>0)a=n.normal.x*this.min.x,o=n.normal.x*this.max.x;else a=n.normal.x*this.max.x,o=n.normal.x*this.min.x;if(n.normal.y>0)a+=n.normal.y*this.min.y,o+=n.normal.y*this.max.y;else a+=n.normal.y*this.max.y,o+=n.normal.y*this.min.y;if(n.normal.z>0)a+=n.normal.z*this.min.z,o+=n.normal.z*this.max.z;else a+=n.normal.z*this.max.z,o+=n.normal.z*this.min.z;return a<=-n.constant&&o>=-n.constant}intersectsTriangle(n){if(this.isEmpty())return!1;this.getCenter(qi),Ns.subVectors(this.max,qi),yi.subVectors(n.a,qi),Si.subVectors(n.b,qi),Mi.subVectors(n.c,qi),Fn.subVectors(Si,yi),On.subVectors(Mi,Si),jn.subVectors(yi,Mi);let a=[0,-Fn.z,Fn.y,0,-On.z,On.y,0,-jn.z,jn.y,Fn.z,0,-Fn.x,On.z,0,-On.x,jn.z,0,-jn.x,-Fn.y,Fn.x,0,-On.y,On.x,0,-jn.y,jn.x,0];if(!sa(a,yi,Si,Mi,Ns))return!1;if(a=[1,0,0,0,1,0,0,0,1],!sa(a,yi,Si,Mi,Ns))return!1;return Us.crossVectors(Fn,On),a=[Us.x,Us.y,Us.z],sa(a,yi,Si,Mi,Ns)}clampPoint(n,a){return a.copy(n).clamp(this.min,this.max)}distanceToPoint(n){return this.clampPoint(n,cn).distanceTo(n)}getBoundingSphere(n){if(this.isEmpty())n.makeEmpty();else this.getCenter(n.center),n.radius=this.getSize(cn).length()*0.5;return n}intersect(n){if(this.min.max(n.min),this.max.min(n.max),this.isEmpty())this.makeEmpty();return this}union(n){return this.min.min(n.min),this.max.max(n.max),this}applyMatrix4(n){if(this.isEmpty())return this;return An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(n),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(n),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(n),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(n),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(n),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(n),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(n),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(n),this.setFromPoints(An),this}translate(n){return this.min.add(n),this.max.add(n),this}equals(n){return n.min.equals(this.min)&&n.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(n){return this.min.fromArray(n.min),this.max.fromArray(n.max),this}}var An=[new z,new z,new z,new z,new z,new z,new z,new z],cn=new z,Ds=new li,yi=new z,Si=new z,Mi=new z,Fn=new z,On=new z,jn=new z,qi=new z,Ns=new z,Us=new z,Qn=new z;function sa(n,a,o,l,c){for(let h=0,u=n.length-3;h<=u;h+=3){Qn.fromArray(n,h);let d=c.x*Math.abs(Qn.x)+c.y*Math.abs(Qn.y)+c.z*Math.abs(Qn.z),f=a.dot(Qn),p=o.dot(Qn),_=l.dot(Qn);if(Math.max(-Math.max(f,p,_),Math.min(f,p,_))>d)return!1}return!0}var Me=new z,Fs=new Ut,Su=0;class Ke extends xn{constructor(n,a,o=!1){super();if(Array.isArray(n))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Su++}),this.name="",this.array=n,this.itemSize=a,this.count=n!==void 0?n.length/a:0,this.normalized=o,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=n!==void 0?gr(n):void 0}onUploadCallback(){}set needsUpdate(n){if(n===!0)this.version++}setUsage(n){return this.usage=n,this}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(n){return this.name=n.name,this.array=new n.array.constructor(n.array),this.itemSize=n.itemSize,this.count=n.count,this.normalized=n.normalized,this.usage=n.usage,this.gpuType=n.gpuType,this._normalizationScale=n._normalizationScale,this}copyAt(n,a,o){n*=this.itemSize,o*=a.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[n+l]=a.array[o+l];return this}copyArray(n){return this.array.set(n),this}applyMatrix3(n){if(this.itemSize===2)for(let a=0,o=this.count;a<o;a++)Fs.fromBufferAttribute(this,a),Fs.applyMatrix3(n),this.setXY(a,Fs.x,Fs.y);else if(this.itemSize===3)for(let a=0,o=this.count;a<o;a++)Me.fromBufferAttribute(this,a),Me.applyMatrix3(n),this.setXYZ(a,Me.x,Me.y,Me.z);return this}applyMatrix4(n){for(let a=0,o=this.count;a<o;a++)Me.fromBufferAttribute(this,a),Me.applyMatrix4(n),this.setXYZ(a,Me.x,Me.y,Me.z);return this}applyNormalMatrix(n){for(let a=0,o=this.count;a<o;a++)Me.fromBufferAttribute(this,a),Me.applyNormalMatrix(n),this.setXYZ(a,Me.x,Me.y,Me.z);return this}transformDirection(n){for(let a=0,o=this.count;a<o;a++)Me.fromBufferAttribute(this,a),Me.transformDirection(n),this.setXYZ(a,Me.x,Me.y,Me.z);return this}set(n,a=0){return this.array.set(n,a),this}getComponent(n,a){let o=this.array[n*this.itemSize+a];if(this.normalized)o=this._denormalize(o);return o}setComponent(n,a,o){if(this.normalized)o=this._normalize(o);return this.array[n*this.itemSize+a]=o,this}getX(n){let a=this.array[n*this.itemSize];if(this.normalized)a=this._denormalize(a);return a}setX(n,a){if(this.normalized)a=this._normalize(a);return this.array[n*this.itemSize]=a,this}getY(n){let a=this.array[n*this.itemSize+1];if(this.normalized)a=this._denormalize(a);return a}setY(n,a){if(this.normalized)a=this._normalize(a);return this.array[n*this.itemSize+1]=a,this}getZ(n){let a=this.array[n*this.itemSize+2];if(this.normalized)a=this._denormalize(a);return a}setZ(n,a){if(this.normalized)a=this._normalize(a);return this.array[n*this.itemSize+2]=a,this}getW(n){let a=this.array[n*this.itemSize+3];if(this.normalized)a=this._denormalize(a);return a}setW(n,a){if(this.normalized)a=this._normalize(a);return this.array[n*this.itemSize+3]=a,this}setXY(n,a,o){if(n*=this.itemSize,this.normalized)a=this._normalize(a),o=this._normalize(o);return this.array[n+0]=a,this.array[n+1]=o,this}setXYZ(n,a,o,l){if(n*=this.itemSize,this.normalized)a=this._normalize(a),o=this._normalize(o),l=this._normalize(l);return this.array[n+0]=a,this.array[n+1]=o,this.array[n+2]=l,this}setXYZW(n,a,o,l,c){if(n*=this.itemSize,this.normalized)a=this._normalize(a),o=this._normalize(o),l=this._normalize(l),c=this._normalize(c);return this.array[n+0]=a,this.array[n+1]=o,this.array[n+2]=l,this.array[n+3]=c,this}onUpload(n){return this.onUploadCallback=n,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let n={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return n.name=this.name,n.usage=this.usage,n.gpuType=this.gpuType,n}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(n){let a=this._normalizationScale;return a!==void 0?Math.max(n/a,-1):xo(n,this.array)}_normalize(n){let a=this._normalizationScale;return a!==void 0?Math.round(n*a):vo(n,this.array)}}class vr extends Ke{constructor(n,a,o){super(new Uint16Array(n),a,o)}}class yr extends Ke{constructor(n,a,o){super(new Uint32Array(n),a,o)}}class Le extends Ke{constructor(n,a,o){super(new Float32Array(n),a,o)}}var Mu=new li,Yi=new z,ra=new z;class ci{constructor(n=new z,a=-1){this.isSphere=!0,this.center=n,this.radius=a}set(n,a){return this.center.copy(n),this.radius=a,this}setFromPoints(n,a){let o=this.center;if(a!==void 0)o.copy(a);else Mu.setFromPoints(n).getCenter(o);let l=0;for(let c=0,h=n.length;c<h;c++)l=Math.max(l,o.distanceToSquared(n[c]));return this.radius=Math.sqrt(l),this}copy(n){return this.center.copy(n.center),this.radius=n.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(n){return n.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(n){return n.distanceTo(this.center)-this.radius}intersectsSphere(n){let a=this.radius+n.radius;return n.center.distanceToSquared(this.center)<=a*a}intersectsBox(n){return n.intersectsSphere(this)}intersectsPlane(n){return Math.abs(n.distanceToPoint(this.center))<=this.radius}clampPoint(n,a){let o=this.center.distanceToSquared(n);if(a.copy(n),o>this.radius*this.radius)a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center);return a}getBoundingBox(n){if(this.isEmpty())return n.makeEmpty(),n;return n.set(this.center,this.center),n.expandByScalar(this.radius),n}applyMatrix4(n){return this.center.applyMatrix4(n),this.radius=this.radius*n.getMaxScaleOnAxis(),this}translate(n){return this.center.add(n),this}expandByPoint(n){if(this.isEmpty())return this.center.copy(n),this.radius=0,this;Yi.subVectors(n,this.center);let a=Yi.lengthSq();if(a>this.radius*this.radius){let o=Math.sqrt(a),l=(o-this.radius)*0.5;this.center.addScaledVector(Yi,l/o),this.radius+=l}return this}union(n){if(n.isEmpty())return this;if(this.isEmpty())return this.copy(n),this;if(this.center.equals(n.center)===!0)this.radius=Math.max(this.radius,n.radius);else ra.subVectors(n.center,this.center).setLength(n.radius),this.expandByPoint(Yi.copy(n.center).add(ra)),this.expandByPoint(Yi.copy(n.center).sub(ra));return this}equals(n){return n.center.equals(this.center)&&n.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(n){return this.radius=n.radius,this.center.fromArray(n.center),this}}var bu=0,je=new ue,aa=new Ie,bi=new z,Je=new li,Zi=new li,Ce=new z;class Ge extends xn{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(n){if(Array.isArray(n))this.index=new((Zh(n))?yr:vr)(n,1);else this.index=n;return this}setIndirect(n,a=0){return this.indirect=n,this.indirectOffset=a,this}getIndirect(){return this.indirect}getAttribute(n){return this.attributes[n]}setAttribute(n,a){return this.attributes[n]=a,this}deleteAttribute(n){return delete this.attributes[n],this}hasAttribute(n){return this.attributes[n]!==void 0}addGroup(n,a,o=0){this.groups.push({start:n,count:a,materialIndex:o})}clearGroups(){this.groups=[]}setDrawRange(n,a){this.drawRange.start=n,this.drawRange.count=a}applyMatrix4(n){let a=this.attributes.position;if(a!==void 0)a.applyMatrix4(n),a.needsUpdate=!0;let o=this.attributes.normal;if(o!==void 0){let c=new Wt().getNormalMatrix(n);o.applyNormalMatrix(c),o.needsUpdate=!0}let l=this.attributes.tangent;if(l!==void 0)l.transformDirection(n),l.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(n){return je.makeRotationFromQuaternion(n),this.applyMatrix4(je),this}rotateX(n){return je.makeRotationX(n),this.applyMatrix4(je),this}rotateY(n){return je.makeRotationY(n),this.applyMatrix4(je),this}rotateZ(n){return je.makeRotationZ(n),this.applyMatrix4(je),this}translate(n,a,o){return je.makeTranslation(n,a,o),this.applyMatrix4(je),this}scale(n,a,o){return je.makeScale(n,a,o),this.applyMatrix4(je),this}lookAt(n){return aa.lookAt(n),aa.updateMatrix(),this.applyMatrix4(aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bi).negate(),this.translate(bi.x,bi.y,bi.z),this}setFromPoints(n){let a=this.getAttribute("position");if(a===void 0){let o=[];for(let l=0,c=n.length;l<c;l++){let h=n[l];o.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Le(o,3))}else{let o=Math.min(n.length,a.count);for(let l=0;l<o;l++){let c=n[l];a.setXYZ(l,c.x,c.y,c.z||0)}if(n.length>a.count)zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");a.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new li;let n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(n!==void 0){if(this.boundingBox.setFromBufferAttribute(n),a)for(let o=0,l=a.length;o<l;o++){let c=a[o];if(Je.setFromBufferAttribute(c),this.morphTargetsRelative)Ce.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(Ce);else this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new ci;let n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(n){let o=this.boundingSphere.center;if(Je.setFromBufferAttribute(n),a)for(let c=0,h=a.length;c<h;c++){let u=a[c];if(Zi.setFromBufferAttribute(u),this.morphTargetsRelative)Ce.addVectors(Je.min,Zi.min),Je.expandByPoint(Ce),Ce.addVectors(Je.max,Zi.max),Je.expandByPoint(Ce);else Je.expandByPoint(Zi.min),Je.expandByPoint(Zi.max)}Je.getCenter(o);let l=0;for(let c=0,h=n.count;c<h;c++)Ce.fromBufferAttribute(n,c),l=Math.max(l,o.distanceToSquared(Ce));if(a)for(let c=0,h=a.length;c<h;c++){let u=a[c],d=this.morphTargetsRelative;for(let f=0,p=u.count;f<p;f++){if(Ce.fromBufferAttribute(u,f),d)bi.fromBufferAttribute(n,f),Ce.add(bi);l=Math.max(l,o.distanceToSquared(Ce))}}if(this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius))Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let n=this.index,a=this.attributes;if(n===null||a.position===void 0||a.normal===void 0||a.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:o,normal:l,uv:c}=a,h=this.getAttribute("tangent");if(h===void 0||h.count!==o.count)h=new Ke(new Float32Array(4*o.count),4),this.setAttribute("tangent",h);let u=[],d=[],f=new Uint8Array(o.count);for(let T=0;T<o.count;T++)u[T]=new z,d[T]=new z;let p=new z,_=new z,g=new z,m=new Ut,y=new Ut,E=new Ut,A=new z,x=new z;function v(T,B,q){f[T]=f[B]=f[q]=1,p.fromBufferAttribute(o,T),_.fromBufferAttribute(o,B),g.fromBufferAttribute(o,q),m.fromBufferAttribute(c,T),y.fromBufferAttribute(c,B),E.fromBufferAttribute(c,q),_.sub(p),g.sub(p),y.sub(m),E.sub(m);let O=1/(y.x*E.y-E.x*y.y);if(!isFinite(O))return;A.copy(_).multiplyScalar(E.y).addScaledVector(g,-y.y).multiplyScalar(O),x.copy(g).multiplyScalar(y.x).addScaledVector(_,-E.x).multiplyScalar(O),u[T].add(A),u[B].add(A),u[q].add(A),d[T].add(x),d[B].add(x),d[q].add(x)}let w=this.groups;if(w.length===0)w=[{start:0,count:n.count}];for(let T=0,B=w.length;T<B;++T){let q=w[T],{start:O,count:X}=q;for(let st=O,L=O+X;st<L;st+=3)v(n.getX(st+0),n.getX(st+1),n.getX(st+2))}let I=new z,R=new z,P=new z,N=new z;function S(T){P.fromBufferAttribute(l,T),N.copy(P);let B=u[T];I.copy(B),I.sub(P.multiplyScalar(P.dot(B))).normalize(),R.crossVectors(N,B);let O=R.dot(d[T])<0?-1:1;h.setXYZW(T,I.x,I.y,I.z,O)}for(let T=0,B=o.count;T<B;++T)if(f[T])S(T);this._transformed=!0}computeVertexNormals(){let n=this.index,a=this.getAttribute("position");if(a!==void 0){let o=this.getAttribute("normal");if(o===void 0||o.count!==a.count)o=new Ke(new Float32Array(a.count*3),3),this.setAttribute("normal",o);else for(let g=0,m=o.count;g<m;g++)o.setXYZ(g,0,0,0);let l=new z,c=new z,h=new z,u=new z,d=new z,f=new z,p=new z,_=new z;if(n)for(let g=0,m=n.count;g<m;g+=3){let y=n.getX(g+0),E=n.getX(g+1),A=n.getX(g+2);l.fromBufferAttribute(a,y),c.fromBufferAttribute(a,E),h.fromBufferAttribute(a,A),p.subVectors(h,c),_.subVectors(l,c),p.cross(_),u.fromBufferAttribute(o,y),d.fromBufferAttribute(o,E),f.fromBufferAttribute(o,A),u.add(p),d.add(p),f.add(p),o.setXYZ(y,u.x,u.y,u.z),o.setXYZ(E,d.x,d.y,d.z),o.setXYZ(A,f.x,f.y,f.z)}else for(let g=0,m=a.count;g<m;g+=3)l.fromBufferAttribute(a,g+0),c.fromBufferAttribute(a,g+1),h.fromBufferAttribute(a,g+2),p.subVectors(h,c),_.subVectors(l,c),p.cross(_),o.setXYZ(g+0,p.x,p.y,p.z),o.setXYZ(g+1,p.x,p.y,p.z),o.setXYZ(g+2,p.x,p.y,p.z);this.normalizeNormals(),o.needsUpdate=!0}}normalizeNormals(){let n=this.attributes.normal;for(let a=0,o=n.count;a<o;a++)Ce.fromBufferAttribute(n,a),Ce.normalize(),n.setXYZ(a,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function n(u,d){let{array:f,itemSize:p,normalized:_}=u,g=new f.constructor(d.length*p),m=0,y=0;for(let E=0,A=d.length;E<A;E++){if(u.isInterleavedBufferAttribute)m=d[E]*u.data.stride+u.offset;else m=d[E]*p;for(let x=0;x<p;x++)g[y++]=f[m++]}return new Ke(g,p,_)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let a=new Ge,o=this.index.array,l=this.attributes;for(let u in l){let d=l[u],f=n(d,o);a.setAttribute(u,f)}let c=this.morphAttributes;for(let u in c){let d=[],f=c[u];for(let p=0,_=f.length;p<_;p++){let g=f[p],m=n(g,o);d.push(m)}a.morphAttributes[u]=d}a.morphTargetsRelative=this.morphTargetsRelative;let h=this.groups;for(let u=0,d=h.length;u<d;u++){let f=h[u];a.addGroup(f.start,f.count,f.materialIndex)}return a}toJSON(){let n={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(n.uuid=this.uuid,n.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,n.name=this.name,Object.keys(this.userData).length>0)n.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let d=this.parameters;for(let f in d)if(d[f]!==void 0)n[f]=d[f];return n}n.data={attributes:{}};let a=this.index;if(a!==null)n.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)};let o=this.attributes;for(let d in o){let f=o[d];n.data.attributes[d]=f.toJSON(n.data)}let l={},c=!1;for(let d in this.morphAttributes){let f=this.morphAttributes[d],p=[];for(let _=0,g=f.length;_<g;_++){let m=f[_];p.push(m.toJSON(n.data))}if(p.length>0)l[d]=p,c=!0}if(c)n.data.morphAttributes=l,n.data.morphTargetsRelative=this.morphTargetsRelative;let h=this.groups;if(h.length>0)n.data.groups=JSON.parse(JSON.stringify(h));let u=this.boundingSphere;if(u!==null)n.data.boundingSphere=u.toJSON();return n}clone(){return new this.constructor().copy(this)}copy(n){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let a={};this.name=n.name;let o=n.index;if(o!==null)this.setIndex(o.clone());let l=n.attributes;for(let f in l){let p=l[f];this.setAttribute(f,p.clone(a))}let c=n.morphAttributes;for(let f in c){let p=[],_=c[f];for(let g=0,m=_.length;g<m;g++)p.push(_[g].clone(a));this.morphAttributes[f]=p}this.morphTargetsRelative=n.morphTargetsRelative;let h=n.groups;for(let f=0,p=h.length;f<p;f++){let _=h[f];this.addGroup(_.start,_.count,_.materialIndex)}let u=n.boundingBox;if(u!==null)this.boundingBox=u.clone();let d=n.boundingSphere;if(d!==null)this.boundingSphere=d.clone();return this.drawRange.start=n.drawRange.start,this.drawRange.count=n.drawRange.count,this.userData=n.userData,this._transformed=n._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Eo{constructor(n,a){this.isInterleavedBuffer=!0,this.array=n,this.stride=a,this.count=n!==void 0?n.length/a:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(n){if(n===!0)this.version++}setUsage(n){return this.usage=n,this}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(n){return this.array=new n.array.constructor(n.array),this.count=n.count,this.stride=n.stride,this.usage=n.usage,this}copyAt(n,a,o){n*=this.stride,o*=a.stride;for(let l=0,c=this.stride;l<c;l++)this.array[n+l]=a.array[o+l];return this}set(n,a=0){return this.array.set(n,a),this}clone(n){if(n.arrayBuffers===void 0)n.arrayBuffers={};let a=Ml(this.array);if(n.arrayBuffers[a]===void 0)n.arrayBuffers[a]=this.array.slice(0).buffer;let o=new this.array.constructor(n.arrayBuffers[a]),l=new this.constructor(o,this.stride);return l.setUsage(this.usage),l}onUpload(n){return this.onUploadCallback=n,this}toJSON(n){if(n.arrayBuffers===void 0)n.arrayBuffers={};let a=Ml(this.array);if(n.arrayBuffers[a]===void 0)n.arrayBuffers[a]=Array.from(new Uint32Array(this.array.slice(0).buffer));let o={uuid:this.uuid,buffer:a,type:this.array.constructor.name,stride:this.stride};return o.usage=this.usage,o}}function Ml(n){if(n.buffer._uuid===void 0)n.buffer._uuid=Xn();if(n.byteOffset===0&&n.byteLength===n.buffer.byteLength)return n.buffer._uuid;return n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Xe=new z;class is{constructor(n,a,o,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=n,this.itemSize=a,this.offset=o,this.normalized=l,this._normalizationScale=n!==void 0?gr(n.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(n){this.data.needsUpdate=n}applyMatrix4(n){for(let a=0,o=this.data.count;a<o;a++)Xe.fromBufferAttribute(this,a),Xe.applyMatrix4(n),this.setXYZ(a,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(n){for(let a=0,o=this.count;a<o;a++)Xe.fromBufferAttribute(this,a),Xe.applyNormalMatrix(n),this.setXYZ(a,Xe.x,Xe.y,Xe.z);return this}transformDirection(n){for(let a=0,o=this.count;a<o;a++)Xe.fromBufferAttribute(this,a),Xe.transformDirection(n),this.setXYZ(a,Xe.x,Xe.y,Xe.z);return this}getComponent(n,a){let o=this.array[n*this.data.stride+this.offset+a];if(this.normalized)o=this._denormalize(o);return o}setComponent(n,a,o){if(this.normalized)o=this._normalize(o);return this.data.array[n*this.data.stride+this.offset+a]=o,this}setX(n,a){if(this.normalized)a=this._normalize(a);return this.data.array[n*this.data.stride+this.offset]=a,this}setY(n,a){if(this.normalized)a=this._normalize(a);return this.data.array[n*this.data.stride+this.offset+1]=a,this}setZ(n,a){if(this.normalized)a=this._normalize(a);return this.data.array[n*this.data.stride+this.offset+2]=a,this}setW(n,a){if(this.normalized)a=this._normalize(a);return this.data.array[n*this.data.stride+this.offset+3]=a,this}getX(n){let a=this.data.array[n*this.data.stride+this.offset];if(this.normalized)a=this._denormalize(a);return a}getY(n){let a=this.data.array[n*this.data.stride+this.offset+1];if(this.normalized)a=this._denormalize(a);return a}getZ(n){let a=this.data.array[n*this.data.stride+this.offset+2];if(this.normalized)a=this._denormalize(a);return a}getW(n){let a=this.data.array[n*this.data.stride+this.offset+3];if(this.normalized)a=this._denormalize(a);return a}setXY(n,a,o){if(n=n*this.data.stride+this.offset,this.normalized)a=this._normalize(a),o=this._normalize(o);return this.data.array[n+0]=a,this.data.array[n+1]=o,this}setXYZ(n,a,o,l){if(n=n*this.data.stride+this.offset,this.normalized)a=this._normalize(a),o=this._normalize(o),l=this._normalize(l);return this.data.array[n+0]=a,this.data.array[n+1]=o,this.data.array[n+2]=l,this}setXYZW(n,a,o,l,c){if(n=n*this.data.stride+this.offset,this.normalized)a=this._normalize(a),o=this._normalize(o),l=this._normalize(l),c=this._normalize(c);return this.data.array[n+0]=a,this.data.array[n+1]=o,this.data.array[n+2]=l,this.data.array[n+3]=c,this}clone(n){if(n===void 0){ns("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let a=[];for(let o=0;o<this.count;o++){let l=o*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)a.push(this.data.array[l+c])}return new Ke(new this.array.constructor(a),this.itemSize,this.normalized)}else{if(n.interleavedBuffers===void 0)n.interleavedBuffers={};if(n.interleavedBuffers[this.data.uuid]===void 0)n.interleavedBuffers[this.data.uuid]=this.data.clone(n);return new is(n.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(n){if(n===void 0){ns("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let a=[];for(let o=0;o<this.count;o++){let l=o*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)a.push(this.data.array[l+c])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:a,normalized:this.normalized}}else{if(n.interleavedBuffers===void 0)n.interleavedBuffers={};if(n.interleavedBuffers[this.data.uuid]===void 0)n.interleavedBuffers[this.data.uuid]=this.data.toJSON(n);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(n){let a=this._normalizationScale;return a!==void 0?Math.max(n/a,-1):xo(n,this.data.array)}_normalize(n){let a=this._normalizationScale;return a!==void 0?Math.round(n*a):vo(n,this.data.array)}}var oa=new z,Eu=new z,Tu=new Wt;class Qe{constructor(n=new z(1,0,0),a=0){this.isPlane=!0,this.normal=n,this.constant=a}set(n,a){return this.normal.copy(n),this.constant=a,this}setComponents(n,a,o,l){return this.normal.set(n,a,o),this.constant=l,this}setFromNormalAndCoplanarPoint(n,a){return this.normal.copy(n),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(n,a,o){let l=oa.subVectors(o,a).cross(Eu.subVectors(n,a)).normalize();return this.setFromNormalAndCoplanarPoint(l,n),this}copy(n){return this.normal.copy(n.normal),this.constant=n.constant,this}normalize(){let n=1/this.normal.length();return this.normal.multiplyScalar(n),this.constant*=n,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(n){return this.normal.dot(n)+this.constant}distanceToSphere(n){return this.distanceToPoint(n.center)-n.radius}projectPoint(n,a){return a.copy(n).addScaledVector(this.normal,-this.distanceToPoint(n))}intersectLine(n,a,o=!0){let l=n.delta(oa),c=this.normal.dot(l);if(c===0){if(this.distanceToPoint(n.start)===0)return a.copy(n.start);return null}let h=-(n.start.dot(this.normal)+this.constant)/c;if(o===!0&&(h<0||h>1))return null;return a.copy(n.start).addScaledVector(l,h)}intersectsLine(n){let a=this.distanceToPoint(n.start),o=this.distanceToPoint(n.end);return a<0&&o>0||o<0&&a>0}intersectsBox(n){return n.intersectsPlane(this)}intersectsSphere(n){return n.intersectsPlane(this)}coplanarPoint(n){return n.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(n,a){let o=a||Tu.getNormalMatrix(n),l=this.coplanarPoint(oa).applyMatrix4(n),c=this.normal.applyMatrix3(o).normalize();return this.constant=-l.dot(c),this}translate(n){return this.constant-=n.dot(this.normal),this}equals(n){return n.normal.equals(this.normal)&&n.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(n){return this.normal.fromArray(n.normal),this.constant=n.constant,this}}var wu=0;class vn extends xn{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=Xn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(n){if(this._alphaTest>0!==n>0)this.version++;this._alphaTest=n}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(n){if(n===void 0)return;for(let a in n){let o=n[a];if(o===void 0){zt(`Material: parameter '${a}' has value of undefined.`);continue}let l=this[a];if(l===void 0){zt(`Material: '${a}' is not a property of THREE.${this.type}.`);continue}if(l&&l.isColor)l.set(o);else if(l&&l.isVector2&&(o&&o.isVector2)||l&&l.isEuler&&(o&&o.isEuler)||l&&l.isVector3&&(o&&o.isVector3))l.copy(o);else this[a]=o}}toJSON(n){let a=n===void 0||typeof n==="string";if(a)n={textures:{},images:{}};let o={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(o.uuid=this.uuid,o.type=this.type,o.blending=this.blending,o.side=this.side,o.shadowSide=this.shadowSide,o.vertexColors=this.vertexColors,o.opacity=this.opacity,o.transparent=this.transparent,o.blendSrc=this.blendSrc,o.blendDst=this.blendDst,o.blendEquation=this.blendEquation,o.blendSrcAlpha=this.blendSrcAlpha,o.blendDstAlpha=this.blendDstAlpha,o.blendEquationAlpha=this.blendEquationAlpha,o.blendColor=this.blendColor.getHex(),o.blendAlpha=this.blendAlpha,o.depthFunc=this.depthFunc,o.depthTest=this.depthTest,o.depthWrite=this.depthWrite,o.colorWrite=this.colorWrite,o.clipIntersection=this.clipIntersection,o.clipShadows=this.clipShadows,o.stencilWriteMask=this.stencilWriteMask,o.stencilFunc=this.stencilFunc,o.stencilRef=this.stencilRef,o.stencilFuncMask=this.stencilFuncMask,o.stencilFail=this.stencilFail,o.stencilZFail=this.stencilZFail,o.stencilZPass=this.stencilZPass,o.stencilWrite=this.stencilWrite,o.polygonOffset=this.polygonOffset,o.polygonOffsetFactor=this.polygonOffsetFactor,o.polygonOffsetUnits=this.polygonOffsetUnits,o.dithering=this.dithering,o.alphaTest=this.alphaTest,o.alphaHash=this.alphaHash,o.alphaToCoverage=this.alphaToCoverage,o.premultipliedAlpha=this.premultipliedAlpha,o.forceSinglePass=this.forceSinglePass,o.allowOverride=this.allowOverride,o.visible=this.visible,o.toneMapped=this.toneMapped,o.name=this.name,this.color&&this.color.isColor)o.color=this.color.getHex();if(this.roughness!==void 0)o.roughness=this.roughness;if(this.metalness!==void 0)o.metalness=this.metalness;if(this.sheen!==void 0)o.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)o.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)o.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)o.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)o.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)o.specular=this.specular.getHex();if(this.specularIntensity!==void 0)o.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)o.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)o.shininess=this.shininess;if(this.clearcoat!==void 0)o.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)o.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)o.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)o.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(n).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)o.clearcoatMap=this.clearcoatMap.toJSON(n).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)o.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(n).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)o.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(n).uuid,o.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)o.sheenColorMap=this.sheenColorMap.toJSON(n).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)o.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(n).uuid;if(this.dispersion!==void 0)o.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)o.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)o.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)o.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)o.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)o.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)o.iridescenceMap=this.iridescenceMap.toJSON(n).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)o.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(n).uuid;if(this.anisotropy!==void 0)o.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)o.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)o.anisotropyMap=this.anisotropyMap.toJSON(n).uuid;if(this.map&&this.map.isTexture)o.map=this.map.toJSON(n).uuid;if(this.matcap&&this.matcap.isTexture)o.matcap=this.matcap.toJSON(n).uuid;if(this.alphaMap&&this.alphaMap.isTexture)o.alphaMap=this.alphaMap.toJSON(n).uuid;if(this.lightMap&&this.lightMap.isTexture)o.lightMap=this.lightMap.toJSON(n).uuid,o.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)o.aoMap=this.aoMap.toJSON(n).uuid,o.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)o.bumpMap=this.bumpMap.toJSON(n).uuid,o.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)o.normalMap=this.normalMap.toJSON(n).uuid,o.normalMapType=this.normalMapType,o.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)o.displacementMap=this.displacementMap.toJSON(n).uuid,o.displacementScale=this.displacementScale,o.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)o.roughnessMap=this.roughnessMap.toJSON(n).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)o.metalnessMap=this.metalnessMap.toJSON(n).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)o.emissiveMap=this.emissiveMap.toJSON(n).uuid;if(this.specularMap&&this.specularMap.isTexture)o.specularMap=this.specularMap.toJSON(n).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)o.specularIntensityMap=this.specularIntensityMap.toJSON(n).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)o.specularColorMap=this.specularColorMap.toJSON(n).uuid;if(this.envMap&&this.envMap.isTexture){if(o.envMap=this.envMap.toJSON(n).uuid,this.combine!==void 0)o.combine=this.combine}if(this.envMapRotation!==void 0)o.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)o.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)o.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)o.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)o.gradientMap=this.gradientMap.toJSON(n).uuid;if(this.transmission!==void 0)o.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)o.transmissionMap=this.transmissionMap.toJSON(n).uuid;if(this.thickness!==void 0)o.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)o.thicknessMap=this.thicknessMap.toJSON(n).uuid;if(this.attenuationDistance!==void 0)o.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)o.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)o.size=this.size;if(this.sizeAttenuation!==void 0)o.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)o.clippingPlanes=this.clippingPlanes.map((c)=>c.toJSON());if(this.rotation!==void 0)o.rotation=this.rotation;if(this.depthPacking!==void 0)o.depthPacking=this.depthPacking;if(this.linewidth!==void 0)o.linewidth=this.linewidth;if(this.linecap!==void 0)o.linecap=this.linecap;if(this.linejoin!==void 0)o.linejoin=this.linejoin;if(this.dashSize!==void 0)o.dashSize=this.dashSize;if(this.gapSize!==void 0)o.gapSize=this.gapSize;if(this.scale!==void 0)o.scale=this.scale;if(this.wireframe!==void 0)o.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)o.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)o.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)o.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)o.flatShading=this.flatShading;if(this.fog!==void 0)o.fog=this.fog;if(Object.keys(this.userData).length>0)o.userData=this.userData;function l(c){let h=[];for(let u in c){let d=c[u];delete d.metadata,h.push(d)}return h}if(a){let c=l(n.textures),h=l(n.images);if(c.length>0)o.textures=c;if(h.length>0)o.images=h}return o}fromJSON(n,a){if(n.uuid!==void 0)this.uuid=n.uuid;if(n.name!==void 0)this.name=n.name;if(n.color!==void 0&&this.color!==void 0)this.color.setHex(n.color);if(n.roughness!==void 0)this.roughness=n.roughness;if(n.metalness!==void 0)this.metalness=n.metalness;if(n.sheen!==void 0)this.sheen=n.sheen;if(n.sheenColor!==void 0)this.sheenColor=new Yt().setHex(n.sheenColor);if(n.sheenRoughness!==void 0)this.sheenRoughness=n.sheenRoughness;if(n.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(n.emissive);if(n.specular!==void 0&&this.specular!==void 0)this.specular.setHex(n.specular);if(n.specularIntensity!==void 0)this.specularIntensity=n.specularIntensity;if(n.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(n.specularColor);if(n.shininess!==void 0)this.shininess=n.shininess;if(n.clearcoat!==void 0)this.clearcoat=n.clearcoat;if(n.clearcoatRoughness!==void 0)this.clearcoatRoughness=n.clearcoatRoughness;if(n.diffuseRoughness!==void 0)this.diffuseRoughness=n.diffuseRoughness;if(n.dispersion!==void 0)this.dispersion=n.dispersion;if(n.retroreflectivity!==void 0)this.retroreflectivity=n.retroreflectivity;if(n.iridescence!==void 0)this.iridescence=n.iridescence;if(n.iridescenceIOR!==void 0)this.iridescenceIOR=n.iridescenceIOR;if(n.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum;if(n.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum;if(n.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=n.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=n.iridescenceThicknessRange[1];if(n.transmission!==void 0)this.transmission=n.transmission;if(n.thickness!==void 0)this.thickness=n.thickness;if(n.attenuationDistance!==void 0)this.attenuationDistance=n.attenuationDistance;if(n.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(n.attenuationColor);if(n.anisotropy!==void 0)this.anisotropy=n.anisotropy;if(n.anisotropyRotation!==void 0)this.anisotropyRotation=n.anisotropyRotation;if(n.fog!==void 0)this.fog=n.fog;if(n.flatShading!==void 0)this.flatShading=n.flatShading;if(n.blending!==void 0)this.blending=n.blending;if(n.combine!==void 0)this.combine=n.combine;if(n.side!==void 0)this.side=n.side;if(n.shadowSide!==void 0)this.shadowSide=n.shadowSide;if(n.opacity!==void 0)this.opacity=n.opacity;if(n.transparent!==void 0)this.transparent=n.transparent;if(n.alphaTest!==void 0)this.alphaTest=n.alphaTest;if(n.alphaHash!==void 0)this.alphaHash=n.alphaHash;if(n.depthFunc!==void 0)this.depthFunc=n.depthFunc;if(n.depthTest!==void 0)this.depthTest=n.depthTest;if(n.depthWrite!==void 0)this.depthWrite=n.depthWrite;if(n.colorWrite!==void 0)this.colorWrite=n.colorWrite;if(n.clippingPlanes!==void 0)this.clippingPlanes=n.clippingPlanes.map((o)=>new Qe().fromJSON(o));if(n.clipIntersection!==void 0)this.clipIntersection=n.clipIntersection;if(n.clipShadows!==void 0)this.clipShadows=n.clipShadows;if(n.depthPacking!==void 0)this.depthPacking=n.depthPacking;if(n.blendSrc!==void 0)this.blendSrc=n.blendSrc;if(n.blendDst!==void 0)this.blendDst=n.blendDst;if(n.blendEquation!==void 0)this.blendEquation=n.blendEquation;if(n.blendSrcAlpha!==void 0)this.blendSrcAlpha=n.blendSrcAlpha;if(n.blendDstAlpha!==void 0)this.blendDstAlpha=n.blendDstAlpha;if(n.blendEquationAlpha!==void 0)this.blendEquationAlpha=n.blendEquationAlpha;if(n.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(n.blendColor);if(n.blendAlpha!==void 0)this.blendAlpha=n.blendAlpha;if(n.stencilWriteMask!==void 0)this.stencilWriteMask=n.stencilWriteMask;if(n.stencilFunc!==void 0)this.stencilFunc=n.stencilFunc;if(n.stencilRef!==void 0)this.stencilRef=n.stencilRef;if(n.stencilFuncMask!==void 0)this.stencilFuncMask=n.stencilFuncMask;if(n.stencilFail!==void 0)this.stencilFail=n.stencilFail;if(n.stencilZFail!==void 0)this.stencilZFail=n.stencilZFail;if(n.stencilZPass!==void 0)this.stencilZPass=n.stencilZPass;if(n.stencilWrite!==void 0)this.stencilWrite=n.stencilWrite;if(n.wireframe!==void 0)this.wireframe=n.wireframe;if(n.wireframeLinewidth!==void 0)this.wireframeLinewidth=n.wireframeLinewidth;if(n.wireframeLinecap!==void 0)this.wireframeLinecap=n.wireframeLinecap;if(n.wireframeLinejoin!==void 0)this.wireframeLinejoin=n.wireframeLinejoin;if(n.rotation!==void 0)this.rotation=n.rotation;if(n.linewidth!==void 0)this.linewidth=n.linewidth;if(n.linecap!==void 0)this.linecap=n.linecap;if(n.linejoin!==void 0)this.linejoin=n.linejoin;if(n.dashSize!==void 0)this.dashSize=n.dashSize;if(n.gapSize!==void 0)this.gapSize=n.gapSize;if(n.scale!==void 0)this.scale=n.scale;if(n.polygonOffset!==void 0)this.polygonOffset=n.polygonOffset;if(n.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=n.polygonOffsetFactor;if(n.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=n.polygonOffsetUnits;if(n.dithering!==void 0)this.dithering=n.dithering;if(n.alphaToCoverage!==void 0)this.alphaToCoverage=n.alphaToCoverage;if(n.premultipliedAlpha!==void 0)this.premultipliedAlpha=n.premultipliedAlpha;if(n.forceSinglePass!==void 0)this.forceSinglePass=n.forceSinglePass;if(n.allowOverride!==void 0)this.allowOverride=n.allowOverride;if(n.visible!==void 0)this.visible=n.visible;if(n.toneMapped!==void 0)this.toneMapped=n.toneMapped;if(n.userData!==void 0)this.userData=n.userData;if(n.vertexColors!==void 0)if(typeof n.vertexColors==="number")this.vertexColors=n.vertexColors>0;else this.vertexColors=n.vertexColors;if(n.size!==void 0)this.size=n.size;if(n.sizeAttenuation!==void 0)this.sizeAttenuation=n.sizeAttenuation;if(n.map!==void 0)this.map=a[n.map]||null;if(n.matcap!==void 0)this.matcap=a[n.matcap]||null;if(n.alphaMap!==void 0)this.alphaMap=a[n.alphaMap]||null;if(n.bumpMap!==void 0)this.bumpMap=a[n.bumpMap]||null;if(n.bumpScale!==void 0)this.bumpScale=n.bumpScale;if(n.normalMap!==void 0)this.normalMap=a[n.normalMap]||null;if(n.normalMapType!==void 0)this.normalMapType=n.normalMapType;if(n.normalScale!==void 0){let o=n.normalScale;if(Array.isArray(o)===!1)o=[o,o];this.normalScale=new Ut().fromArray(o)}if(n.displacementMap!==void 0)this.displacementMap=a[n.displacementMap]||null;if(n.displacementScale!==void 0)this.displacementScale=n.displacementScale;if(n.displacementBias!==void 0)this.displacementBias=n.displacementBias;if(n.roughnessMap!==void 0)this.roughnessMap=a[n.roughnessMap]||null;if(n.metalnessMap!==void 0)this.metalnessMap=a[n.metalnessMap]||null;if(n.emissiveMap!==void 0)this.emissiveMap=a[n.emissiveMap]||null;if(n.emissiveIntensity!==void 0)this.emissiveIntensity=n.emissiveIntensity;if(n.specularMap!==void 0)this.specularMap=a[n.specularMap]||null;if(n.specularIntensityMap!==void 0)this.specularIntensityMap=a[n.specularIntensityMap]||null;if(n.specularColorMap!==void 0)this.specularColorMap=a[n.specularColorMap]||null;if(n.envMap!==void 0)this.envMap=a[n.envMap]||null;if(n.envMapRotation!==void 0)this.envMapRotation.fromArray(n.envMapRotation);if(n.envMapIntensity!==void 0)this.envMapIntensity=n.envMapIntensity;if(n.reflectivity!==void 0)this.reflectivity=n.reflectivity;if(n.refractionRatio!==void 0)this.refractionRatio=n.refractionRatio;if(n.lightMap!==void 0)this.lightMap=a[n.lightMap]||null;if(n.lightMapIntensity!==void 0)this.lightMapIntensity=n.lightMapIntensity;if(n.aoMap!==void 0)this.aoMap=a[n.aoMap]||null;if(n.aoMapIntensity!==void 0)this.aoMapIntensity=n.aoMapIntensity;if(n.gradientMap!==void 0)this.gradientMap=a[n.gradientMap]||null;if(n.clearcoatMap!==void 0)this.clearcoatMap=a[n.clearcoatMap]||null;if(n.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=a[n.clearcoatRoughnessMap]||null;if(n.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=a[n.clearcoatNormalMap]||null;if(n.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Ut().fromArray(n.clearcoatNormalScale);if(n.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=a[n.diffuseRoughnessMap]||null;if(n.iridescenceMap!==void 0)this.iridescenceMap=a[n.iridescenceMap]||null;if(n.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=a[n.iridescenceThicknessMap]||null;if(n.transmissionMap!==void 0)this.transmissionMap=a[n.transmissionMap]||null;if(n.thicknessMap!==void 0)this.thicknessMap=a[n.thicknessMap]||null;if(n.anisotropyMap!==void 0)this.anisotropyMap=a[n.anisotropyMap]||null;if(n.sheenColorMap!==void 0)this.sheenColorMap=a[n.sheenColorMap]||null;if(n.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=a[n.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(n){this.name=n.name,this.blending=n.blending,this.side=n.side,this.vertexColors=n.vertexColors,this.opacity=n.opacity,this.transparent=n.transparent,this.blendSrc=n.blendSrc,this.blendDst=n.blendDst,this.blendEquation=n.blendEquation,this.blendSrcAlpha=n.blendSrcAlpha,this.blendDstAlpha=n.blendDstAlpha,this.blendEquationAlpha=n.blendEquationAlpha,this.blendColor.copy(n.blendColor),this.blendAlpha=n.blendAlpha,this.depthFunc=n.depthFunc,this.depthTest=n.depthTest,this.depthWrite=n.depthWrite,this.stencilWriteMask=n.stencilWriteMask,this.stencilFunc=n.stencilFunc,this.stencilRef=n.stencilRef,this.stencilFuncMask=n.stencilFuncMask,this.stencilFail=n.stencilFail,this.stencilZFail=n.stencilZFail,this.stencilZPass=n.stencilZPass,this.stencilWrite=n.stencilWrite;let a=n.clippingPlanes,o=null;if(a!==null){let l=a.length;o=Array(l);for(let c=0;c!==l;++c)o[c]=a[c].clone()}return this.clippingPlanes=o,this.clipIntersection=n.clipIntersection,this.clipShadows=n.clipShadows,this.shadowSide=n.shadowSide,this.colorWrite=n.colorWrite,this.precision=n.precision,this.polygonOffset=n.polygonOffset,this.polygonOffsetFactor=n.polygonOffsetFactor,this.polygonOffsetUnits=n.polygonOffsetUnits,this.dithering=n.dithering,this.alphaTest=n.alphaTest,this.alphaHash=n.alphaHash,this.alphaToCoverage=n.alphaToCoverage,this.premultipliedAlpha=n.premultipliedAlpha,this.forceSinglePass=n.forceSinglePass,this.allowOverride=n.allowOverride,this.visible=n.visible,this.toneMapped=n.toneMapped,this.userData=JSON.parse(JSON.stringify(n.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(n){if(n===!0)this.version++}}class fs extends vn{constructor(n){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.alphaMap=n.alphaMap,this.rotation=n.rotation,this.sizeAttenuation=n.sizeAttenuation,this.fog=n.fog,this}}var Ei,Ji=new z,Ti=new z,wi=new z,Ai=new Ut,$i=new Ut,Vc=new ue,Os=new z,Ki=new z,Bs=new z,bl=new Ut,la=new Ut,El=new Ut;class Sr extends Ie{constructor(n=new fs){super();if(this.isSprite=!0,this.type="Sprite",Ei===void 0){Ei=new Ge;let a=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),o=new Eo(a,5);Ei.setIndex([0,1,2,0,2,3]),Ei.setAttribute("position",new is(o,3,0,!1)),Ei.setAttribute("uv",new is(o,2,3,!1))}this.geometry=Ei,this.material=n,this.center=new Ut(0.5,0.5),this.count=1}intersectsFrustum(n){return n.intersectsSprite(this)}raycast(n,a){if(n.camera===null)Gt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(Ti.setFromMatrixScale(this.matrixWorld),Vc.copy(n.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(n.camera.matrixWorldInverse,this.matrixWorld),wi.setFromMatrixPosition(this.modelViewMatrix),n.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)Ti.multiplyScalar(-wi.z);let o=this.material.rotation,l,c;if(o!==0)c=Math.cos(o),l=Math.sin(o);let h=this.center;zs(Os.set(-0.5,-0.5,0),wi,h,Ti,l,c),zs(Ki.set(0.5,-0.5,0),wi,h,Ti,l,c),zs(Bs.set(0.5,0.5,0),wi,h,Ti,l,c),bl.set(0,0),la.set(1,0),El.set(1,1);let u=n.ray.intersectTriangle(Os,Ki,Bs,!1,Ji);if(u===null){if(zs(Ki.set(-0.5,0.5,0),wi,h,Ti,l,c),la.set(0,1),u=n.ray.intersectTriangle(Os,Bs,Ki,!1,Ji),u===null)return}let d=n.ray.origin.distanceTo(Ji);if(d<n.near||d>n.far)return;a.push({distance:d,point:Ji.clone(),uv:$e.getInterpolation(Ji,Os,Ki,Bs,bl,la,El,new Ut),face:null,object:this})}copy(n,a){if(super.copy(n,a),n.center!==void 0)this.center.copy(n.center);return this.material=n.material,this}toJSON(n){let a=super.toJSON(n);return a.object.center=this.center.toArray(),a}}function zs(n,a,o,l,c,h){if(Ai.subVectors(n,o).addScalar(0.5).multiply(l),c!==void 0)$i.x=h*Ai.x-c*Ai.y,$i.y=c*Ai.x+h*Ai.y;else $i.copy(Ai);n.copy(a),n.x+=$i.x,n.y+=$i.y,n.applyMatrix4(Vc)}var Rn=new z,ca=new z,ks=new z,Gs=new z;class qn{constructor(n=new z,a=new z(0,0,-1)){this.origin=n,this.direction=a}set(n,a){return this.origin.copy(n),this.direction.copy(a),this}copy(n){return this.origin.copy(n.origin),this.direction.copy(n.direction),this}at(n,a){return a.copy(this.origin).addScaledVector(this.direction,n)}lookAt(n){return this.direction.copy(n).sub(this.origin).normalize(),this}recast(n){return this.origin.copy(this.at(n,Rn)),this}closestPointToPoint(n,a){a.subVectors(n,this.origin);let o=a.dot(this.direction);if(o<0)return a.copy(this.origin);return a.copy(this.origin).addScaledVector(this.direction,o)}distanceToPoint(n){return Math.sqrt(this.distanceSqToPoint(n))}distanceSqToPoint(n){let a=Rn.subVectors(n,this.origin).dot(this.direction);if(a<0)return this.origin.distanceToSquared(n);return Rn.copy(this.origin).addScaledVector(this.direction,a),Rn.distanceToSquared(n)}distanceSqToSegment(n,a,o,l){ca.copy(n).add(a).multiplyScalar(0.5),ks.copy(a).sub(n).normalize(),Gs.copy(this.origin).sub(ca);let c=n.distanceTo(a)*0.5,h=-this.direction.dot(ks),u=Gs.dot(this.direction),d=-Gs.dot(ks),f=Gs.lengthSq(),p=Math.abs(1-h*h),_,g,m,y;if(p>0)if(_=h*d-u,g=h*u-d,y=c*p,_>=0)if(g>=-y)if(g<=y){let E=1/p;_*=E,g*=E,m=_*(_+h*g+2*u)+g*(h*_+g+2*d)+f}else g=c,_=Math.max(0,-(h*g+u)),m=-_*_+g*(g+2*d)+f;else g=-c,_=Math.max(0,-(h*g+u)),m=-_*_+g*(g+2*d)+f;else if(g<=-y)_=Math.max(0,-(-h*c+u)),g=_>0?-c:Math.min(Math.max(-c,-d),c),m=-_*_+g*(g+2*d)+f;else if(g<=y)_=0,g=Math.min(Math.max(-c,-d),c),m=g*(g+2*d)+f;else _=Math.max(0,-(h*c+u)),g=_>0?c:Math.min(Math.max(-c,-d),c),m=-_*_+g*(g+2*d)+f;else g=h>0?-c:c,_=Math.max(0,-(h*g+u)),m=-_*_+g*(g+2*d)+f;if(o)o.copy(this.origin).addScaledVector(this.direction,_);if(l)l.copy(ca).addScaledVector(ks,g);return m}intersectSphere(n,a){if(n.radius<0)return null;Rn.subVectors(n.center,this.origin);let o=Rn.dot(this.direction),l=Rn.dot(Rn)-o*o,c=n.radius*n.radius;if(l>c)return null;let h=Math.sqrt(c-l),u=o-h,d=o+h;if(d<0)return null;if(u<0)return this.at(d,a);return this.at(u,a)}intersectsSphere(n){if(n.radius<0)return!1;return this.distanceSqToPoint(n.center)<=n.radius*n.radius}distanceToPlane(n){let a=n.normal.dot(this.direction);if(a===0){if(n.distanceToPoint(this.origin)===0)return 0;return null}let o=-(this.origin.dot(n.normal)+n.constant)/a;return o>=0?o:null}intersectPlane(n,a){let o=this.distanceToPlane(n);if(o===null)return null;return this.at(o,a)}intersectsPlane(n){let a=n.distanceToPoint(this.origin);if(a===0)return!0;if(n.normal.dot(this.direction)*a<0)return!0;return!1}intersectBox(n,a){let o,l,c,h,u,d,f=1/this.direction.x,p=1/this.direction.y,_=1/this.direction.z,g=this.origin;if(f>=0)o=(n.min.x-g.x)*f,l=(n.max.x-g.x)*f;else o=(n.max.x-g.x)*f,l=(n.min.x-g.x)*f;if(p>=0)c=(n.min.y-g.y)*p,h=(n.max.y-g.y)*p;else c=(n.max.y-g.y)*p,h=(n.min.y-g.y)*p;if(o>h||c>l)return null;if(c>o||isNaN(o))o=c;if(h<l||isNaN(l))l=h;if(_>=0)u=(n.min.z-g.z)*_,d=(n.max.z-g.z)*_;else u=(n.max.z-g.z)*_,d=(n.min.z-g.z)*_;if(o>d||u>l)return null;if(u>o||o!==o)o=u;if(d<l||l!==l)l=d;if(l<0)return null;return this.at(o>=0?o:l,a)}intersectsBox(n){return this.intersectBox(n,Rn)!==null}intersectTriangle(n,a,o,l,c){let h=this.origin,u=this.direction,{x:d,y:f,z:p}=u,_=n.x-h.x,g=n.y-h.y,m=n.z-h.z,y=a.x-h.x,E=a.y-h.y,A=a.z-h.z,x=o.x-h.x,v=o.y-h.y,w=o.z-h.z,I=Math.abs(d),R=Math.abs(f),P=Math.abs(p),N,S,T,B,q,O,X,st,L,j,Z,H;if(I>=R&&I>=P)if(T=d,O=_,L=y,H=x,d>=0)N=f,S=p,B=g,q=m,X=E,st=A,j=v,Z=w;else N=p,S=f,B=m,q=g,X=A,st=E,j=w,Z=v;else if(R>=P)if(T=f,O=g,L=E,H=v,f>=0)N=p,S=d,B=m,q=_,X=A,st=y,j=w,Z=x;else N=d,S=p,B=_,q=m,X=y,st=A,j=x,Z=w;else if(T=p,O=m,L=A,H=w,p>=0)N=d,S=f,B=_,q=g,X=y,st=E,j=x,Z=v;else N=f,S=d,B=g,q=_,X=E,st=y,j=v,Z=x;if(T===0)return null;let ut=N/T,J=S/T,nt=1/T,ot=B-ut*O,Pt=q-J*O,et=X-ut*L,at=st-J*L,Et=j-ut*H,Lt=Z-J*H,Nt=Et*at-Lt*et,wt=ot*Lt-Pt*Et,ie=et*Pt-at*ot;if(l){if(Nt<0||wt<0||ie<0)return null}else if((Nt<0||wt<0||ie<0)&&(Nt>0||wt>0||ie>0))return null;let Jt=Nt+wt+ie;if(Jt===0)return null;let Vt=nt*(Nt*O+wt*L+ie*H);if(Jt>0?Vt<0:Vt>0)return null;return this.at(Vt/Jt,c)}applyMatrix4(n){return this.origin.applyMatrix4(n),this.direction.transformDirection(n),this}equals(n){return n.origin.equals(this.origin)&&n.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Yn extends vn{constructor(n){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.lightMap=n.lightMap,this.lightMapIntensity=n.lightMapIntensity,this.aoMap=n.aoMap,this.aoMapIntensity=n.aoMapIntensity,this.specularMap=n.specularMap,this.alphaMap=n.alphaMap,this.envMap=n.envMap,this.envMapRotation.copy(n.envMapRotation),this.combine=n.combine,this.reflectivity=n.reflectivity,this.refractionRatio=n.refractionRatio,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.wireframeLinecap=n.wireframeLinecap,this.wireframeLinejoin=n.wireframeLinejoin,this.fog=n.fog,this}}var Tl=new ue,ti=new qn,Hs=new ci,wl=new z,Ws=new z,Vs=new z,Xs=new z,ha=new z,qs=new z,Al=new z,Ys=new z;class De extends Ie{constructor(n=new Ge,a=new Yn){super();this.isMesh=!0,this.type="Mesh",this.geometry=n,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(n,a){if(super.copy(n,a),n.morphTargetInfluences!==void 0)this.morphTargetInfluences=n.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(n.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},n.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(n.material)?n.material.slice():n.material,this.geometry=n.geometry,this}updateMorphTargets(){let a=this.geometry.morphAttributes,o=Object.keys(a);if(o.length>0){let l=a[o[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){let u=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=c}}}}getVertexPosition(n,a){let o=this.geometry,l=o.attributes.position,c=o.morphAttributes.position,h=o.morphTargetsRelative;a.fromBufferAttribute(l,n);let u=this.morphTargetInfluences;if(c&&u){qs.set(0,0,0);for(let d=0,f=c.length;d<f;d++){let p=u[d],_=c[d];if(p===0)continue;if(ha.fromBufferAttribute(_,n),h)qs.addScaledVector(ha,p);else qs.addScaledVector(ha.sub(a),p)}a.add(qs)}return a}intersectsFrustum(n){return n.intersectsObject(this)}raycast(n,a){let o=this.geometry,l=this.material,c=this.matrixWorld;if(l===void 0)return;if(o.boundingSphere===null)o.computeBoundingSphere();if(Hs.copy(o.boundingSphere),Hs.applyMatrix4(c),ti.copy(n.ray).recast(n.near),Hs.containsPoint(ti.origin)===!1){if(ti.intersectSphere(Hs,wl)===null)return;if(ti.origin.distanceToSquared(wl)>(n.far-n.near)**2)return}if(Tl.copy(c).invert(),ti.copy(n.ray).applyMatrix4(Tl),o.boundingBox!==null){if(ti.intersectsBox(o.boundingBox)===!1)return}this._computeIntersections(n,a,ti)}_computeIntersections(n,a,o){let l,c=this.geometry,h=this.material,u=c.index,d=c.attributes.position,f=c.attributes.uv,p=c.attributes.uv1,_=c.attributes.normal,{groups:g,drawRange:m}=c;if(u!==null)if(Array.isArray(h))for(let y=0,E=g.length;y<E;y++){let A=g[y],x=h[A.materialIndex],v=Math.max(A.start,m.start),w=Math.min(u.count,Math.min(A.start+A.count,m.start+m.count));for(let I=v,R=w;I<R;I+=3){let P=u.getX(I),N=u.getX(I+1),S=u.getX(I+2);if(l=Zs(this,x,n,o,f,p,_,P,N,S),l)l.faceIndex=Math.floor(I/3),l.face.materialIndex=A.materialIndex,a.push(l)}}else{let y=Math.max(0,m.start),E=Math.min(u.count,m.start+m.count);for(let A=y,x=E;A<x;A+=3){let v=u.getX(A),w=u.getX(A+1),I=u.getX(A+2);if(l=Zs(this,h,n,o,f,p,_,v,w,I),l)l.faceIndex=Math.floor(A/3),a.push(l)}}else if(d!==void 0)if(Array.isArray(h))for(let y=0,E=g.length;y<E;y++){let A=g[y],x=h[A.materialIndex],v=Math.max(A.start,m.start),w=Math.min(d.count,Math.min(A.start+A.count,m.start+m.count));for(let I=v,R=w;I<R;I+=3){let P=I,N=I+1,S=I+2;if(l=Zs(this,x,n,o,f,p,_,P,N,S),l)l.faceIndex=Math.floor(I/3),l.face.materialIndex=A.materialIndex,a.push(l)}}else{let y=Math.max(0,m.start),E=Math.min(d.count,m.start+m.count);for(let A=y,x=E;A<x;A+=3){let v=A,w=A+1,I=A+2;if(l=Zs(this,h,n,o,f,p,_,v,w,I),l)l.faceIndex=Math.floor(A/3),a.push(l)}}}}function Au(n,a,o,l,c,h,u,d){let f;if(a.side===1)f=l.intersectTriangle(u,h,c,!0,d);else f=l.intersectTriangle(c,h,u,a.side===0,d);if(f===null)return null;Ys.copy(d),Ys.applyMatrix4(n.matrixWorld);let p=o.ray.origin.distanceTo(Ys);if(p<o.near||p>o.far)return null;return{distance:p,point:Ys.clone(),object:n}}function Zs(n,a,o,l,c,h,u,d,f,p){n.getVertexPosition(d,Ws),n.getVertexPosition(f,Vs),n.getVertexPosition(p,Xs);let _=Au(n,a,o,l,Ws,Vs,Xs,Al);if(_){let g=new z;if($e.getBarycoord(Al,Ws,Vs,Xs,g),c)_.uv=$e.getInterpolatedAttribute(c,d,f,p,g,new Ut);if(h)_.uv1=$e.getInterpolatedAttribute(h,d,f,p,g,new Ut);if(u){if(_.normal=$e.getInterpolatedAttribute(u,d,f,p,g,new z),_.normal.dot(l.direction)>0)_.normal.multiplyScalar(-1)}let m={a:d,b:f,c:p,normal:new z,materialIndex:0};$e.getNormal(Ws,Vs,Xs,m.normal),_.face=m,_.barycoord=g}return _}class To extends Pe{constructor(n=null,a=1,o=1,l,c,h,u,d,f=1003,p=1003,_,g){super(null,h,u,d,f,p,l,c,_,g);this.isDataTexture=!0,this.image={data:n,width:a,height:o},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var ei=new ci,Ru=new Ut(0.5,0.5),Js=new z;class ni{constructor(n=new Qe,a=new Qe,o=new Qe,l=new Qe,c=new Qe,h=new Qe){this.planes=[n,a,o,l,c,h]}set(n,a,o,l,c,h){let u=this.planes;return u[0].copy(n),u[1].copy(a),u[2].copy(o),u[3].copy(l),u[4].copy(c),u[5].copy(h),this}copy(n){let a=this.planes;for(let o=0;o<6;o++)a[o].copy(n.planes[o]);return this}setFromProjectionMatrix(n,a=2000,o=!1){let l=this.planes,c=n.elements,h=c[0],u=c[1],d=c[2],f=c[3],p=c[4],_=c[5],g=c[6],m=c[7],y=c[8],E=c[9],A=c[10],x=c[11],v=c[12],w=c[13],I=c[14],R=c[15];if(l[0].setComponents(f-h,m-p,x-y,R-v).normalize(),l[1].setComponents(f+h,m+p,x+y,R+v).normalize(),l[2].setComponents(f+u,m+_,x+E,R+w).normalize(),l[3].setComponents(f-u,m-_,x-E,R-w).normalize(),o)l[4].setComponents(d,g,A,I).normalize(),l[5].setComponents(f-d,m-g,x-A,R-I).normalize();else if(l[4].setComponents(f-d,m-g,x-A,R-I).normalize(),a===2000)l[5].setComponents(f+d,m+g,x+A,R+I).normalize();else if(a===2001)l[5].setComponents(d,g,A,I).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(n){if(n.boundingSphere!==void 0){if(n.boundingSphere===null)n.computeBoundingSphere();ei.copy(n.boundingSphere).applyMatrix4(n.matrixWorld)}else{let a=n.geometry;if(a.boundingSphere===null)a.computeBoundingSphere();ei.copy(a.boundingSphere).applyMatrix4(n.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(n){ei.center.set(0,0,0);let a=Ru.distanceTo(n.center);return ei.radius=0.7071067811865476+a,ei.applyMatrix4(n.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(n){let a=this.planes,o=n.center,l=-n.radius;for(let c=0;c<6;c++)if(a[c].distanceToPoint(o)<l)return!1;return!0}intersectsBox(n){let a=this.planes;for(let o=0;o<6;o++){let l=a[o];if(Js.x=l.normal.x>0?n.max.x:n.min.x,Js.y=l.normal.y>0?n.max.y:n.min.y,Js.z=l.normal.z>0?n.max.z:n.min.z,l.distanceToPoint(Js)<0)return!1}return!0}containsPoint(n){let a=this.planes;for(let o=0;o<6;o++)if(a[o].distanceToPoint(n)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Rl=new ue;class Mr{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(n){let a=n.cameras,o=this._frustums;for(let l=0;l<a.length;l++){let c=a[l];if(Rl.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),o[l]===void 0)o[l]=new ni;o[l].setFromProjectionMatrix(Rl,c.coordinateSystem,c.reversedDepth)}return this._count=a.length,this}getFrustum(n){return this._frustums[n]}intersectsObject(n){let a=this._frustums;for(let o=0;o<this._count;o++)if(a[o].intersectsObject(n))return!0;return!1}intersectsSprite(n){let a=this._frustums;for(let o=0;o<this._count;o++)if(a[o].intersectsSprite(n))return!0;return!1}intersectsSphere(n){let a=this._frustums;for(let o=0;o<this._count;o++)if(a[o].intersectsSphere(n))return!0;return!1}intersectsBox(n){let a=this._frustums;for(let o=0;o<this._count;o++)if(a[o].intersectsBox(n))return!0;return!1}containsPoint(n){let a=this._frustums;for(let o=0;o<this._count;o++)if(a[o].containsPoint(n))return!0;return!1}copy(n){this.coordinateSystem=n.coordinateSystem;let a=this._frustums,o=n._frustums;for(let l=0;l<n._count;l++){if(a[l]===void 0)a[l]=new ni;a[l].copy(o[l])}return this._count=n._count,this}clone(){return new Mr().copy(this)}}class ps extends vn{constructor(n){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.linewidth=n.linewidth,this.linecap=n.linecap,this.linejoin=n.linejoin,this.fog=n.fog,this}}var sr=new z,rr=new z,Cl=new ue,ji=new qn,$s=new ci,ua=new z,Pl=new z;class br extends Ie{constructor(n=new Ge,a=new ps){super();this.isLine=!0,this.type="Line",this.geometry=n,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(n,a){if(super.copy(n,a),n.morphTargetInfluences!==void 0)this.morphTargetInfluences=n.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(n.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},n.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(n.material)?n.material.slice():n.material,this.geometry=n.geometry,this}computeLineDistances(){let n=this.geometry;if(n.index===null){let a=n.attributes.position,o=[0];for(let l=1,c=a.count;l<c;l++)sr.fromBufferAttribute(a,l-1),rr.fromBufferAttribute(a,l),o[l]=o[l-1],o[l]+=sr.distanceTo(rr);n.setAttribute("lineDistance",new Le(o,1))}else zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(n){return n.intersectsObject(this)}raycast(n,a){let o=this.geometry,l=this.matrixWorld,c=n.params.Line.threshold,h=o.drawRange;if(o.boundingSphere===null)o.computeBoundingSphere();if($s.copy(o.boundingSphere),$s.applyMatrix4(l),$s.radius+=c,n.ray.intersectsSphere($s)===!1)return;Cl.copy(l).invert(),ji.copy(n.ray).applyMatrix4(Cl);let u=c/((this.scale.x+this.scale.y+this.scale.z)/3),d=u*u,f=this.isLineSegments?2:1,p=o.index,g=o.attributes.position;if(p!==null){let m=Math.max(0,h.start),y=Math.min(p.count,h.start+h.count);for(let E=m,A=y-1;E<A;E+=f){let x=p.getX(E),v=p.getX(E+1),w=Ks(this,n,ji,d,x,v,E);if(w)a.push(w)}if(this.isLineLoop){let E=p.getX(y-1),A=p.getX(m),x=Ks(this,n,ji,d,E,A,y-1);if(x)a.push(x)}}else{let m=Math.max(0,h.start),y=Math.min(g.count,h.start+h.count);for(let E=m,A=y-1;E<A;E+=f){let x=Ks(this,n,ji,d,E,E+1,E);if(x)a.push(x)}if(this.isLineLoop){let E=Ks(this,n,ji,d,y-1,m,y-1);if(E)a.push(E)}}}updateMorphTargets(){let a=this.geometry.morphAttributes,o=Object.keys(a);if(o.length>0){let l=a[o[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){let u=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=c}}}}}function Ks(n,a,o,l,c,h,u){let d=n.geometry.attributes.position;if(sr.fromBufferAttribute(d,c),rr.fromBufferAttribute(d,h),o.distanceSqToSegment(sr,rr,ua,Pl)>l)return;ua.applyMatrix4(n.matrixWorld);let p=a.ray.origin.distanceTo(ua);if(p<a.near||p>a.far)return;return{distance:p,point:Pl.clone().applyMatrix4(n.matrixWorld),index:u,face:null,faceIndex:null,barycoord:null,object:n}}class ms extends vn{constructor(n){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.alphaMap=n.alphaMap,this.size=n.size,this.sizeAttenuation=n.sizeAttenuation,this.fog=n.fog,this}}var Il=new ue,fa=new qn,js=new ci,Qs=new z;class Er extends Ie{constructor(n=new Ge,a=new ms){super();this.isPoints=!0,this.type="Points",this.geometry=n,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(n,a){if(super.copy(n,a),n.morphTargetInfluences!==void 0)this.morphTargetInfluences=n.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(n.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},n.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(n.material)?n.material.slice():n.material,this.geometry=n.geometry,this}intersectsFrustum(n){return n.intersectsObject(this)}raycast(n,a){let o=this.geometry,l=this.matrixWorld,c=n.params.Points.threshold,h=o.drawRange;if(o.boundingSphere===null)o.computeBoundingSphere();if(js.copy(o.boundingSphere),js.applyMatrix4(l),js.radius+=c,n.ray.intersectsSphere(js)===!1)return;Il.copy(l).invert(),fa.copy(n.ray).applyMatrix4(Il);let u=c/((this.scale.x+this.scale.y+this.scale.z)/3),d=u*u,f=o.index,_=o.attributes.position;if(f!==null){let g=Math.max(0,h.start),m=Math.min(f.count,h.start+h.count);for(let y=g,E=m;y<E;y++){let A=f.getX(y);Qs.fromBufferAttribute(_,A),Ll(Qs,A,d,l,n,a,this)}}else{let g=Math.max(0,h.start),m=Math.min(_.count,h.start+h.count);for(let y=g,E=m;y<E;y++)Qs.fromBufferAttribute(_,y),Ll(Qs,y,d,l,n,a,this)}}updateMorphTargets(){let a=this.geometry.morphAttributes,o=Object.keys(a);if(o.length>0){let l=a[o[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){let u=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=c}}}}}function Ll(n,a,o,l,c,h,u){let d=fa.distanceSqToPoint(n);if(d<o){let f=new z;fa.closestPointToPoint(n,f),f.applyMatrix4(l);let p=c.ray.origin.distanceTo(f);if(p<c.near||p>c.far)return;h.push({distance:p,distanceToRay:Math.sqrt(d),point:f,index:a,face:null,faceIndex:null,barycoord:null,object:u})}}class Tr extends Pe{constructor(n=[],a=301,o,l,c,h,u,d,f,p){super(n,a,o,l,c,h,u,d,f,p);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(n){this.image=n}}class wr extends Pe{constructor(n,a,o,l,c,h,u,d,f){super(n,a,o,l,c,h,u,d,f);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Zn extends Pe{constructor(n,a,o=1014,l,c,h,u=1003,d=1003,f,p=1026,_=1){if(p!==1026&&p!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:n,height:a,depth:_};super(g,l,c,h,u,d,p,o,f);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(n){return super.copy(n),this.source=new hs(Object.assign({},n.image)),this.compareFunction=n.compareFunction,this}toJSON(n){let a=super.toJSON(n);return a.compareFunction=this.compareFunction,a}}class Ar extends Zn{constructor(n,a=1014,o=301,l,c,h=1003,u=1003,d,f=1026){let p={width:n,height:n,depth:1},_=[p,p,p,p,p,p];super(n,n,a,o,l,c,h,u,d,f);this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(n){this.image=n}}class Rr extends Pe{constructor(n=null){super();this.sourceTexture=n,this.isExternalTexture=!0}copy(n){return super.copy(n),this.sourceTexture=n.sourceTexture,this}}class Gi extends Ge{constructor(n=1,a=1,o=1,l=1,c=1,h=1){super();this.type="BoxGeometry",this.parameters={width:n,height:a,depth:o,widthSegments:l,heightSegments:c,depthSegments:h};let u=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);let d=[],f=[],p=[],_=[],g=0,m=0;y("z","y","x",-1,-1,o,a,n,h,c,0),y("z","y","x",1,-1,o,a,-n,h,c,1),y("x","z","y",1,1,n,o,a,l,h,2),y("x","z","y",1,-1,n,o,-a,l,h,3),y("x","y","z",1,-1,n,a,o,l,c,4),y("x","y","z",-1,-1,n,a,-o,l,c,5),this.setIndex(d),this.setAttribute("position",new Le(f,3)),this.setAttribute("normal",new Le(p,3)),this.setAttribute("uv",new Le(_,2));function y(E,A,x,v,w,I,R,P,N,S,T){let B=I/N,q=R/S,O=I/2,X=R/2,st=P/2,L=N+1,j=S+1,Z=0,H=0,ut=new z;for(let J=0;J<j;J++){let nt=J*q-X;for(let ot=0;ot<L;ot++){let Pt=ot*B-O;ut[E]=Pt*v,ut[A]=nt*w,ut[x]=st,f.push(ut.x,ut.y,ut.z),ut[E]=0,ut[A]=0,ut[x]=P>0?1:-1,p.push(ut.x,ut.y,ut.z),_.push(ot/N),_.push(1-J/S),Z+=1}}for(let J=0;J<S;J++)for(let nt=0;nt<N;nt++){let ot=g+nt+L*J,Pt=g+nt+L*(J+1),et=g+(nt+1)+L*(J+1),at=g+(nt+1)+L*J;d.push(ot,Pt,at),d.push(Pt,et,at),H+=6}u.addGroup(m,H,T),m+=H,g+=Z}}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new Gi(n.width,n.height,n.depth,n.widthSegments,n.heightSegments,n.depthSegments)}}class gs extends Ge{constructor(n=1,a=1,o=1,l=1){super();this.type="PlaneGeometry",this.parameters={width:n,height:a,widthSegments:o,heightSegments:l};let c=n/2,h=a/2,u=Math.floor(o),d=Math.floor(l),f=u+1,p=d+1,_=n/u,g=a/d,m=[],y=[],E=[],A=[];for(let x=0;x<p;x++){let v=x*g-h;for(let w=0;w<f;w++){let I=w*_-c;y.push(I,-v,0),E.push(0,0,1),A.push(w/u),A.push(1-x/d)}}for(let x=0;x<d;x++)for(let v=0;v<u;v++){let w=v+f*x,I=v+f*(x+1),R=v+1+f*(x+1),P=v+1+f*x;m.push(w,I,P),m.push(I,R,P)}this.setIndex(m),this.setAttribute("position",new Le(y,3)),this.setAttribute("normal",new Le(E,3)),this.setAttribute("uv",new Le(A,2))}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new gs(n.width,n.height,n.widthSegments,n.heightSegments)}}class _s extends Ge{constructor(n=0.5,a=1,o=32,l=1,c=0,h=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:n,outerRadius:a,thetaSegments:o,phiSegments:l,thetaStart:c,thetaLength:h},o=Math.max(3,o),l=Math.max(1,l);let u=[],d=[],f=[],p=[],_=n,g=(a-n)/l,m=new z,y=new Ut;for(let E=0;E<=l;E++){for(let A=0;A<=o;A++){let x=c+A/o*h;m.x=_*Math.cos(x),m.y=_*Math.sin(x),d.push(m.x,m.y,m.z),f.push(0,0,1),y.x=(m.x/a+1)/2,y.y=(m.y/a+1)/2,p.push(y.x,y.y)}_+=g}for(let E=0;E<l;E++){let A=E*(o+1);for(let x=0;x<o;x++){let v=x+A,w=v,I=v+o+1,R=v+o+2,P=v+1;u.push(w,I,P),u.push(I,R,P)}}this.setIndex(u),this.setAttribute("position",new Le(d,3)),this.setAttribute("normal",new Le(f,3)),this.setAttribute("uv",new Le(p,2))}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new _s(n.innerRadius,n.outerRadius,n.thetaSegments,n.phiSegments,n.thetaStart,n.thetaLength)}}class fn extends Ge{constructor(n=1,a=32,o=16,l=0,c=Math.PI*2,h=0,u=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:n,widthSegments:a,heightSegments:o,phiStart:l,phiLength:c,thetaStart:h,thetaLength:u},a=Math.max(3,Math.floor(a)),o=Math.max(2,Math.floor(o));let d=Math.min(h+u,Math.PI),f=0,p=[],_=new z,g=new z,m=[],y=[],E=[],A=[];for(let x=0;x<=o;x++){let v=[],w=x/o,I=h+w*u,R=n*Math.cos(I),P=Math.sqrt(n*n-R*R),N=0;if(x===0&&h===0)N=0.5/a;else if(x===o&&d===Math.PI)N=-0.5/a;for(let S=0;S<=a;S++){let T=S/a,B=l+T*c;_.x=-P*Math.cos(B),_.y=R,_.z=P*Math.sin(B),y.push(_.x,_.y,_.z),g.copy(_).normalize(),E.push(g.x,g.y,g.z),A.push(T+N,1-w),v.push(f++)}p.push(v)}for(let x=0;x<o;x++)for(let v=0;v<a;v++){let w=p[x][v+1],I=p[x][v],R=p[x+1][v],P=p[x+1][v+1];if(x!==0||h>0)m.push(w,I,P);if(x!==o-1||d<Math.PI)m.push(I,R,P)}this.setIndex(m),this.setAttribute("position",new Le(y,3)),this.setAttribute("normal",new Le(E,3)),this.setAttribute("uv",new Le(A,2))}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new fn(n.radius,n.widthSegments,n.heightSegments,n.phiStart,n.phiLength,n.thetaStart,n.thetaLength)}}function hi(n){let a={};for(let o in n){a[o]={};for(let l in n[o]){let c=n[o][l];if(Dl(c))if(c.isRenderTargetTexture)zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),a[o][l]=null;else a[o][l]=c.clone();else if(Array.isArray(c))if(Dl(c[0])){let h=[];for(let u=0,d=c.length;u<d;u++)h[u]=c[u].clone();a[o][l]=h}else a[o][l]=c.slice();else a[o][l]=c}}return a}function He(n){let a={};for(let o=0;o<n.length;o++){let l=hi(n[o]);for(let c in l)a[c]=l[c]}return a}function Dl(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Cu(n){let a=[];for(let o=0;o<n.length;o++)a.push(n[o].clone());return a}function wo(n){let a=n.getRenderTarget();if(a===null)return n.outputColorSpace;if(a.isXRRenderTarget===!0)return a.texture.colorSpace;return ne.workingColorSpace}var Xc={clone:hi,merge:He},Pu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Iu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pn extends vn{constructor(n){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pu,this.fragmentShader=Iu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,n!==void 0)this.setValues(n)}copy(n){return super.copy(n),this.fragmentShader=n.fragmentShader,this.vertexShader=n.vertexShader,this.uniforms=hi(n.uniforms),this.uniformsGroups=Cu(n.uniformsGroups),this.defines=Object.assign({},n.defines),this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.fog=n.fog,this.lights=n.lights,this.clipping=n.clipping,this.extensions=Object.assign({},n.extensions),this.glslVersion=n.glslVersion,this.defaultAttributeValues=Object.assign({},n.defaultAttributeValues),this.index0AttributeName=n.index0AttributeName,this.uniformsNeedUpdate=n.uniformsNeedUpdate,this}toJSON(n){let a=super.toJSON(n);a.glslVersion=this.glslVersion,a.uniforms={};for(let l in this.uniforms){let h=this.uniforms[l].value;if(h&&h.isTexture)a.uniforms[l]={type:"t",value:h.toJSON(n).uuid};else if(h&&h.isColor)a.uniforms[l]={type:"c",value:h.getHex()};else if(h&&h.isVector2)a.uniforms[l]={type:"v2",value:h.toArray()};else if(h&&h.isVector3)a.uniforms[l]={type:"v3",value:h.toArray()};else if(h&&h.isVector4)a.uniforms[l]={type:"v4",value:h.toArray()};else if(h&&h.isMatrix3)a.uniforms[l]={type:"m3",value:h.toArray()};else if(h&&h.isMatrix4)a.uniforms[l]={type:"m4",value:h.toArray()};else a.uniforms[l]={value:h}}if(Object.keys(this.defines).length>0)a.defines=this.defines;a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;let o={};for(let l in this.extensions)if(this.extensions[l]===!0)o[l]=!0;if(Object.keys(o).length>0)a.extensions=o;return a}fromJSON(n,a){if(super.fromJSON(n,a),n.uniforms!==void 0)for(let o in n.uniforms){let l=n.uniforms[o];switch(this.uniforms[o]={},l.type){case"t":this.uniforms[o].value=a[l.value]||null;break;case"c":this.uniforms[o].value=new Yt().setHex(l.value);break;case"v2":this.uniforms[o].value=new Ut().fromArray(l.value);break;case"v3":this.uniforms[o].value=new z().fromArray(l.value);break;case"v4":this.uniforms[o].value=new ye().fromArray(l.value);break;case"m3":this.uniforms[o].value=new Wt().fromArray(l.value);break;case"m4":this.uniforms[o].value=new ue().fromArray(l.value);break;default:this.uniforms[o].value=l.value}}if(n.defines!==void 0)this.defines=n.defines;if(n.vertexShader!==void 0)this.vertexShader=n.vertexShader;if(n.fragmentShader!==void 0)this.fragmentShader=n.fragmentShader;if(n.glslVersion!==void 0)this.glslVersion=n.glslVersion;if(n.extensions!==void 0)for(let o in n.extensions)this.extensions[o]=n.extensions[o];if(n.lights!==void 0)this.lights=n.lights;if(n.clipping!==void 0)this.clipping=n.clipping;return this}}class Ao extends pn{constructor(n){super(n);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Hi extends vn{constructor(n){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.defines={STANDARD:""},this.color.copy(n.color),this.roughness=n.roughness,this.metalness=n.metalness,this.map=n.map,this.lightMap=n.lightMap,this.lightMapIntensity=n.lightMapIntensity,this.aoMap=n.aoMap,this.aoMapIntensity=n.aoMapIntensity,this.emissive.copy(n.emissive),this.emissiveMap=n.emissiveMap,this.emissiveIntensity=n.emissiveIntensity,this.bumpMap=n.bumpMap,this.bumpScale=n.bumpScale,this.normalMap=n.normalMap,this.normalMapType=n.normalMapType,this.normalScale.copy(n.normalScale),this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this.roughnessMap=n.roughnessMap,this.metalnessMap=n.metalnessMap,this.alphaMap=n.alphaMap,this.envMap=n.envMap,this.envMapRotation.copy(n.envMapRotation),this.envMapIntensity=n.envMapIntensity,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.wireframeLinecap=n.wireframeLinecap,this.wireframeLinejoin=n.wireframeLinejoin,this.flatShading=n.flatShading,this.fog=n.fog,this}}class Ro extends vn{constructor(n){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(n)}copy(n){return super.copy(n),this.depthPacking=n.depthPacking,this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this}}class Co extends vn{constructor(n){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(n)}copy(n){return super.copy(n),this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this}}function Ri(n,a){if(!n||n.constructor===a)return n;if(typeof a.BYTES_PER_ELEMENT==="number")return new a(n);return Array.prototype.slice.call(n)}function tr(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}class ui{constructor(n,a,o,l){this.parameterPositions=n,this._cachedIndex=0,this.resultBuffer=l!==void 0?l:new a.constructor(o),this.sampleValues=a,this.valueSize=o,this.settings=null,this.DefaultSettings_={}}evaluate(n){let a=this.parameterPositions,o=this._cachedIndex,l=a[o],c=a[o-1];n:{t:{let h;e:{i:if(!(n<l)){for(let u=o+2;;){if(l===void 0){if(n<c)break i;return o=a.length,this._cachedIndex=o,this.copySampleValue_(o-1)}if(o===u)break;if(c=l,l=a[++o],n<l)break t}h=a.length;break e}if(!(n>=c)){let u=a[1];if(n<u)o=2,c=u;for(let d=o-2;;){if(c===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===d)break;if(l=c,c=a[--o-1],n>=c)break t}h=o,o=0;break e}break n}while(o<h){let u=o+h>>>1;if(n<a[u])h=u;else o=u+1}if(l=a[o],c=a[o-1],c===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(l===void 0)return o=a.length,this._cachedIndex=o,this.copySampleValue_(o-1)}this._cachedIndex=o,this.intervalChanged_(o,c,l)}return this.interpolate_(o,c,n,l)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(n){let a=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=n*l;for(let h=0;h!==l;++h)a[h]=o[c+h];return a}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Po extends ui{constructor(n,a,o,l){super(n,a,o,l);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(n,a,o){let l=this.parameterPositions,c=n-2,h=n+1,u=l[c],d=l[h];if(u===void 0)switch(this.getSettings_().endingStart){case 2401:c=n,u=2*a-o;break;case 2402:c=l.length-2,u=a+l[c]-l[c+1];break;default:c=n,u=o}if(d===void 0)switch(this.getSettings_().endingEnd){case 2401:h=n,d=2*o-a;break;case 2402:h=1,d=o+l[1]-l[0];break;default:h=n-1,d=a}let f=(o-a)*0.5,p=this.valueSize;this._weightPrev=f/(a-u),this._weightNext=f/(d-o),this._offsetPrev=c*p,this._offsetNext=h*p}interpolate_(n,a,o,l){let c=this.resultBuffer,h=this.sampleValues,u=this.valueSize,d=n*u,f=d-u,p=this._offsetPrev,_=this._offsetNext,g=this._weightPrev,m=this._weightNext,y=(o-a)/(l-a),E=y*y,A=E*y,x=-g*A+2*g*E-g*y,v=(1+g)*A+(-1.5-2*g)*E+(-0.5+g)*y+1,w=(-1-m)*A+(1.5+m)*E+0.5*y,I=m*A-m*E;for(let R=0;R!==u;++R)c[R]=x*h[p+R]+v*h[f+R]+w*h[d+R]+I*h[_+R];return c}}class Io extends ui{constructor(n,a,o,l){super(n,a,o,l)}interpolate_(n,a,o,l){let c=this.resultBuffer,h=this.sampleValues,u=this.valueSize,d=n*u,f=d-u,p=(o-a)/(l-a),_=1-p;for(let g=0;g!==u;++g)c[g]=h[f+g]*_+h[d+g]*p;return c}}class Lo extends ui{constructor(n,a,o,l){super(n,a,o,l)}interpolate_(n){return this.copySampleValue_(n-1)}}class Do extends ui{interpolate_(n,a,o,l){let c=this.resultBuffer,h=this.sampleValues,u=this.valueSize,d=n*u,f=d-u,p=this.inTangents,_=this.outTangents;if(!p||!_){let y=(o-a)/(l-a),E=1-y;for(let A=0;A!==u;++A)c[A]=h[f+A]*E+h[d+A]*y;return c}let g=u*2,m=n-1;for(let y=0;y!==u;++y){let E=h[f+y],A=h[d+y],x=m*g+y*2,v=_[x],w=_[x+1],I=n*g+y*2,R=p[I],P=p[I+1],N=Du(o,a,v,R,l);c[y]=qc(N,E,w,P,A)}return c}}function qc(n,a,o,l,c){let h=1-n;return h*h*h*a+3*h*h*n*o+3*h*n*n*l+n*n*n*c}function Lu(n,a,o,l,c){let h=1-n;return 3*h*h*(o-a)+6*h*n*(l-o)+3*n*n*(c-l)}function Du(n,a,o,l,c){let h=(n-a)/(c-a);for(let u=0;u<8;u++){let d=qc(h,a,o,l,c)-n;if(Math.abs(d)<0.0000000001)break;let f=Lu(h,a,o,l,c);if(Math.abs(f)<0.0000000001)break;h=Math.max(0,Math.min(1,h-d/f))}return h}class rn{constructor(n,a,o,l){if(n===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(a===void 0||a.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+n);this.name=n,this.times=Ri(a,this.TimeBufferType),this.values=Ri(o,this.ValueBufferType),this.setInterpolation(l||this.DefaultInterpolation)}static toJSON(n){let a=n.constructor,o;if(a.toJSON!==this.toJSON)o=a.toJSON(n);else{o={name:n.name,times:Ri(n.times,Array),values:Ri(n.values,Array)};let l=n.getInterpolation();if(l!==n.DefaultInterpolation)o.interpolation=l;if(tr(n.settings))o.settings={inTangents:Ri(n.settings.inTangents,Array),outTangents:Ri(n.settings.outTangents,Array)}}return o.type=n.ValueTypeName,o}InterpolantFactoryMethodDiscrete(n){return new Lo(this.times,this.values,this.getValueSize(),n)}InterpolantFactoryMethodLinear(n){return new Io(this.times,this.values,this.getValueSize(),n)}InterpolantFactoryMethodSmooth(n){return new Po(this.times,this.values,this.getValueSize(),n)}InterpolantFactoryMethodBezier(n){let a=new Do(this.times,this.values,this.getValueSize(),n);if(this.settings)a.inTangents=this.settings.inTangents,a.outTangents=this.settings.outTangents;return a}setInterpolation(n){let a;switch(n){case 2300:a=this.InterpolantFactoryMethodDiscrete;break;case 2301:a=this.InterpolantFactoryMethodLinear;break;case 2302:a=this.InterpolantFactoryMethodSmooth;break;case 2303:a=this.InterpolantFactoryMethodBezier;break}if(a===void 0){let o="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(n!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(o);return zt("KeyframeTrack:",o),this}return this.createInterpolant=a,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(n){if(n!==0){let a=this.times;for(let o=0,l=a.length;o!==l;++o)a[o]+=n;if(tr(this.settings))Nl(this.settings.inTangents,n),Nl(this.settings.outTangents,n)}return this}scale(n){if(n!==1){let a=this.times;for(let o=0,l=a.length;o!==l;++o)a[o]*=n;if(tr(this.settings))Ul(this.settings.inTangents,n),Ul(this.settings.outTangents,n)}return this}trim(n,a){let o=this.times,l=o.length,c=0,h=l-1;while(c!==l&&o[c]<n)++c;while(h!==-1&&o[h]>a)--h;if(++h,c!==0||h!==l){if(c>=h)h=Math.max(h,1),c=h-1;let u=this.getValueSize();this.times=o.slice(c,h),this.values=this.values.slice(c*u,h*u)}return this}validate(){let n=!0,a=this.getValueSize();if(a-Math.floor(a)!==0)Gt("KeyframeTrack: Invalid value size in track.",this),n=!1;let o=this.times,l=this.values,c=o.length;if(c===0)Gt("KeyframeTrack: Track is empty.",this),n=!1;let h=null;for(let u=0;u!==c;u++){let d=o[u];if(typeof d==="number"&&isNaN(d)){Gt("KeyframeTrack: Time is not a valid number.",this,u,d),n=!1;break}if(h!==null&&h>d){Gt("KeyframeTrack: Out of order keys.",this,u,d,h),n=!1;break}h=d}if(l!==void 0){if(Jh(l))for(let u=0,d=l.length;u!==d;++u){let f=l[u];if(isNaN(f)){Gt("KeyframeTrack: Value is not a valid number.",this,u,f),n=!1;break}}}return n}optimize(){let n=this.times.slice(),a=this.values.slice(),o=this.getValueSize(),l=this.getInterpolation()===2302,c=n.length-1,h=1;for(let u=1;u<c;++u){let d=!1,f=n[u],p=n[u+1];if(f!==p&&(u!==1||f!==n[0]))if(!l){let _=u*o,g=_-o,m=_+o;for(let y=0;y!==o;++y){let E=a[_+y];if(E!==a[g+y]||E!==a[m+y]){d=!0;break}}}else d=!0;if(d){if(u!==h){n[h]=n[u];let _=u*o,g=h*o;for(let m=0;m!==o;++m)a[g+m]=a[_+m]}++h}}if(c>0){n[h]=n[c];for(let u=c*o,d=h*o,f=0;f!==o;++f)a[d+f]=a[u+f];++h}if(h!==n.length)this.times=n.slice(0,h),this.values=a.slice(0,h*o);else this.times=n,this.values=a;return this}clone(){let n=this.times.slice(),a=this.values.slice(),l=new this.constructor(this.name,n,a);if(l.createInterpolant=this.createInterpolant,tr(this.settings))l.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return l}}function Nl(n,a){for(let o=0,l=n.length;o!==l;o+=2)n[o]+=a}function Ul(n,a){for(let o=0,l=n.length;o!==l;o+=2)n[o]*=a}rn.prototype.ValueTypeName="";rn.prototype.TimeBufferType=Float32Array;rn.prototype.ValueBufferType=Float32Array;rn.prototype.DefaultInterpolation=2301;class di extends rn{constructor(n,a,o){super(n,a,o)}}di.prototype.ValueTypeName="bool";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=2300;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;class No extends rn{constructor(n,a,o,l){super(n,a,o,l)}}No.prototype.ValueTypeName="color";class Uo extends rn{constructor(n,a,o,l){super(n,a,o,l)}}Uo.prototype.ValueTypeName="number";class Fo extends ui{constructor(n,a,o,l){super(n,a,o,l)}interpolate_(n,a,o,l){let c=this.resultBuffer,h=this.sampleValues,u=this.valueSize,d=(o-a)/(l-a),f=n*u;for(let p=f+u;f!==p;f+=4)nn.slerpFlat(c,0,h,f-u,h,f,d);return c}}class Cr extends rn{constructor(n,a,o,l){super(n,a,o,l)}InterpolantFactoryMethodLinear(n){return new Fo(this.times,this.values,this.getValueSize(),n)}}Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;class fi extends rn{constructor(n,a,o){super(n,a,o)}}fi.prototype.ValueTypeName="string";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=2300;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;class Oo extends rn{constructor(n,a,o,l){super(n,a,o,l)}}Oo.prototype.ValueTypeName="vector";var ir={enabled:!1,files:{},add:function(n,a){if(this.enabled===!1)return;if(Fl(n))return;this.files[n]=a},get:function(n){if(this.enabled===!1)return;if(Fl(n))return;return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Fl(n){try{let a=n.slice(n.indexOf(":")+1);return new URL(a).protocol==="blob:"}catch(a){return!1}}class xs{constructor(n,a,o){let l=this,c=!1,h=0,u=0,d=void 0,f=[];this.onStart=void 0,this.onLoad=n,this.onProgress=a,this.onError=o,this._abortController=null,this.itemStart=function(p){if(u++,c===!1){if(l.onStart!==void 0)l.onStart(p,h,u)}c=!0},this.itemEnd=function(p){if(h++,l.onProgress!==void 0)l.onProgress(p,h,u);if(h===u){if(c=!1,l.onLoad!==void 0)l.onLoad()}},this.itemError=function(p){if(l.onError!==void 0)l.onError(p)},this.resolveURL=function(p){if(p=p.normalize("NFC"),d)return d(p);return p},this.setURLModifier=function(p){return d=p,this},this.addHandler=function(p,_){return f.push(p,_),this},this.removeHandler=function(p){let _=f.indexOf(p);if(_!==-1)f.splice(_,2);return this},this.getHandler=function(p){for(let _=0,g=f.length;_<g;_+=2){let m=f[_],y=f[_+1];if(m.global)m.lastIndex=0;if(m.test(p))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Yc=new xs;class vs{constructor(n){if(this.manager=n!==void 0?n:Yc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(n,a){let o=this;return new Promise(function(l,c){o.load(n,l,a,c)})}parse(){}setCrossOrigin(n){return this.crossOrigin=n,this}setWithCredentials(n){return this.withCredentials=n,this}setPath(n){return this.path=n,this}setResourcePath(n){return this.resourcePath=n,this}setRequestHeader(n){return this.requestHeader=n,this}setPriority(n){return this.priority=n,this}setCache(n){return this.cache=n,this}abort(){return this}}vs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ci=new WeakMap;class Bo extends vs{constructor(n){super(n)}load(n,a,o,l){if(this.path!==void 0)n=this.path+n;n=this.manager.resolveURL(n);let c=this,h=ir.get(`image:${n}`);if(h!==void 0){if(h.complete===!0)c.manager.itemStart(n),setTimeout(function(){if(a)a(h);c.manager.itemEnd(n)},0);else{let _=Ci.get(h);if(_===void 0)_=[],Ci.set(h,_);_.push({onLoad:a,onError:l})}return h}let u=Di("img");function d(){if(p(),a)a(this);let _=Ci.get(this)||[];for(let g=0;g<_.length;g++){let m=_[g];if(m.onLoad)m.onLoad(this)}Ci.delete(this),c.manager.itemEnd(n)}function f(_){if(p(),l)l(_);ir.remove(`image:${n}`);let g=Ci.get(this)||[];for(let m=0;m<g.length;m++){let y=g[m];if(y.onError)y.onError(_)}Ci.delete(this),c.manager.itemError(n),c.manager.itemEnd(n)}function p(){u.removeEventListener("load",d,!1),u.removeEventListener("error",f,!1)}if(u.addEventListener("load",d,!1),u.addEventListener("error",f,!1),n.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)u.crossOrigin=this.crossOrigin}return ir.add(`image:${n}`,u),c.manager.itemStart(n),u.fetchPriority=this.priority,u.src=n,u}}class ys extends vs{constructor(n){super(n)}load(n,a,o,l){let c=new Pe,h=new Bo(this.manager);return h.setPriority(this.priority),h.setCache(this.cache),h.setCrossOrigin(this.crossOrigin),h.setPath(this.path),h.load(n,function(u){if(c.image=u,c.needsUpdate=!0,a!==void 0)a(c)},o,l),c}}class Pr extends Ie{static registerNode(n){this.prototype._lightNode=n}constructor(n,a=1){super();this.isLight=!0,this.type="Light",this.color=new Yt(n),this.intensity=a}copy(n,a){return super.copy(n,a),this.color.copy(n.color),this.intensity=n.intensity,this}toJSON(n){let a=super.toJSON(n);return a.object.color=this.color.getHex(),a.object.intensity=this.intensity,a}}var da=new ue,Ol=new z,Bl=new z;class zo{constructor(n){this.camera=n,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ni,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(n){let a=this.camera;Ol.setFromMatrixPosition(n.matrixWorld),a.position.copy(Ol),Bl.setFromMatrixPosition(n.target.matrixWorld),a.lookAt(Bl),a.updateMatrixWorld(),this._updateMatrix(a,this.matrix,this._frustum)}_updateMatrix(n,a,o,l){da.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),o.setFromProjectionMatrix(da,n.coordinateSystem,n.reversedDepth);let c=this._frameExtents,h=l?l.z/c.x:1,u=l?l.w/c.y:1,d=l?l.x/c.x:0,f=l?l.y/c.y:0;if(n.coordinateSystem===2001||n.reversedDepth)a.set(0.5*h,0,0,0.5*h+d,0,0.5*u,0,0.5*u+f,0,0,1,0,0,0,0,1);else a.set(0.5*h,0,0,0.5*h+d,0,0.5*u,0,0.5*u+f,0,0,0.5,0.5,0,0,0,1);a.multiply(da)}getViewport(n){return this._viewports[n]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(n){return this.camera=n.camera.clone(),this.intensity=n.intensity,this.bias=n.bias,this.radius=n.radius,this.autoUpdate=n.autoUpdate,this.needsUpdate=n.needsUpdate,this.normalBias=n.normalBias,this.blurSamples=n.blurSamples,this.mapSize.copy(n.mapSize),this.mapType=n.mapType,this.biasNode=n.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let n={};return n.intensity=this.intensity,n.bias=this.bias,n.normalBias=this.normalBias,n.radius=this.radius,n.blurSamples=this.blurSamples,n.mapSize=this.mapSize.toArray(),n.mapType=this.mapType,n.camera=this.camera.toJSON(!1).object,delete n.camera.matrix,n}}var er=new z,nr=new nn,mn=new z;class Ir extends Ie{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(n,a){return super.copy(n,a),this.matrixWorldInverse.copy(n.matrixWorldInverse),this.projectionMatrix.copy(n.projectionMatrix),this.projectionMatrixInverse.copy(n.projectionMatrixInverse),this.coordinateSystem=n.coordinateSystem,this}getWorldDirection(n){return super.getWorldDirection(n).negate()}updateMatrixWorld(n){if(super.updateMatrixWorld(n),this.matrixWorld.decompose(er,nr,mn),mn.x===1&&mn.y===1&&mn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(er,nr,mn.set(1,1,1)).invert()}updateWorldMatrix(n,a,o=!1){if(super.updateWorldMatrix(n,a,o),this.matrixWorld.decompose(er,nr,mn),mn.x===1&&mn.y===1&&mn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(er,nr,mn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var Bn=new z,zl=new Ut,kl=new Ut;class qe extends Ir{constructor(n=50,a=1,o=0.1,l=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=n,this.zoom=1,this.near=o,this.far=l,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.fov=n.fov,this.zoom=n.zoom,this.near=n.near,this.far=n.far,this.focus=n.focus,this.aspect=n.aspect,this.view=n.view===null?null:Object.assign({},n.view),this.filmGauge=n.filmGauge,this.filmOffset=n.filmOffset,this}setFocalLength(n){let a=0.5*this.getFilmHeight()/n;this.fov=Ui*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){let n=Math.tan(ts*0.5*this.fov);return 0.5*this.getFilmHeight()/n}getEffectiveFOV(){return Ui*2*Math.atan(Math.tan(ts*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(n,a,o){Bn.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),a.set(Bn.x,Bn.y).multiplyScalar(-n/Bn.z),Bn.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),o.set(Bn.x,Bn.y).multiplyScalar(-n/Bn.z)}getViewSize(n,a){return this.getViewBounds(n,zl,kl),a.subVectors(kl,zl)}setViewOffset(n,a,o,l,c,h){if(this.aspect=n/a,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=o,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let n=this.near,a=n*Math.tan(ts*0.5*this.fov)/this.zoom,o=2*a,l=this.aspect*o,c=-0.5*l,h=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:d,fullHeight:f}=h;c+=h.offsetX*l/d,a-=h.offsetY*o/f,l*=h.width/d,o*=h.height/f}let u=this.filmOffset;if(u!==0)c+=n*u/this.getFilmWidth();this.projectionMatrix.makePerspective(c,c+l,a,a-o,n,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){let a=super.toJSON(n);if(a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null)a.object.view=Object.assign({},this.view);return a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}}class Zc extends zo{constructor(){super(new qe(90,1,0.5,500));this.isPointLightShadow=!0}}class Lr extends Pr{constructor(n,a,o=0,l=2){super(n,a);this.isPointLight=!0,this.type="PointLight",this.distance=o,this.decay=l,this.shadow=new Zc}get power(){return this.intensity*4*Math.PI}set power(n){this.intensity=n/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(n,a){return super.copy(n,a),this.distance=n.distance,this.decay=n.decay,this.shadow=n.shadow.clone(),this}toJSON(n){let a=super.toJSON(n);return a.object.distance=this.distance,a.object.decay=this.decay,a.object.shadow=this.shadow.toJSON(),a}}class ko extends Ir{constructor(n=-1,a=1,o=1,l=-1,c=0.1,h=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=n,this.right=a,this.top=o,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.left=n.left,this.right=n.right,this.top=n.top,this.bottom=n.bottom,this.near=n.near,this.far=n.far,this.zoom=n.zoom,this.view=n.view===null?null:Object.assign({},n.view),this}setViewOffset(n,a,o,l,c,h){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=o,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let n=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),o=(this.right+this.left)/2,l=(this.top+this.bottom)/2,c=o-n,h=o+n,u=l+a,d=l-a;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=f*this.view.offsetX,h=c+f*this.view.width,u-=p*this.view.offsetY,d=u-p*this.view.height}this.projectionMatrix.makeOrthographic(c,h,u,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){let a=super.toJSON(n);if(a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null)a.object.view=Object.assign({},this.view);return a}}class Dr extends Pr{constructor(n,a){super(n,a);this.isAmbientLight=!0,this.type="AmbientLight"}}var Pi=-90,Ii=1;class Ss extends Ie{constructor(n,a,o){super();this.type="CubeCamera",this.renderTarget=o,this.coordinateSystem=null,this.activeMipmapLevel=0;let l=new qe(Pi,Ii,n,a);l.layers=this.layers,this.add(l);let c=new qe(Pi,Ii,n,a);c.layers=this.layers,this.add(c);let h=new qe(Pi,Ii,n,a);h.layers=this.layers,this.add(h);let u=new qe(Pi,Ii,n,a);u.layers=this.layers,this.add(u);let d=new qe(Pi,Ii,n,a);d.layers=this.layers,this.add(d);let f=new qe(Pi,Ii,n,a);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let n=this.coordinateSystem,a=this.children.concat(),[o,l,c,h,u,d]=a;for(let f of a)this.remove(f);if(n===2000)o.up.set(0,1,0),o.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(n===2001)o.up.set(0,-1,0),o.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+n);for(let f of a)this.add(f),f.updateMatrixWorld()}update(n,a){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:o,activeMipmapLevel:l}=this;if(this.coordinateSystem!==n.coordinateSystem)this.coordinateSystem=n.coordinateSystem,this.updateCoordinateSystem();let[c,h,u,d,f,p]=this.children,_=n.getRenderTarget(),g=n.getActiveCubeFace(),m=n.getActiveMipmapLevel(),y=n.xr.enabled;n.xr.enabled=!1;let E=o.texture.mipmapsAutoUpdate;o.texture.mipmapsAutoUpdate=!1;let A=!1;if(n.isWebGLRenderer===!0)A=n.state.buffers.depth.getReversed();else A=n.reversedDepthBuffer;if(n.setRenderTarget(o,0,l),A&&n.autoClear===!1)n.clearDepth();if(n.render(a,c),n.setRenderTarget(o,1,l),A&&n.autoClear===!1)n.clearDepth();if(n.render(a,h),n.setRenderTarget(o,2,l),A&&n.autoClear===!1)n.clearDepth();if(n.render(a,u),n.setRenderTarget(o,3,l),A&&n.autoClear===!1)n.clearDepth();if(n.render(a,d),n.setRenderTarget(o,4,l),A&&n.autoClear===!1)n.clearDepth();if(n.render(a,f),o.texture.mipmapsAutoUpdate=E,n.setRenderTarget(o,5,l),A&&n.autoClear===!1)n.clearDepth();n.render(a,p),n.setRenderTarget(_,g,m),n.xr.enabled=y,o.texture.needsPMREMUpdate=!0}}class Go extends qe{constructor(n=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=n,this.perCameraFrustumCulled=!1}}var Ho="\\[\\]\\.:\\/",Nu=new RegExp("["+Ho+"]","g"),Wo="[^"+Ho+"]",Uu="[^"+Ho.replace("\\.","")+"]",Fu=/((?:WC+[\/:])*)/.source.replace("WC",Wo),Ou=/(WCOD+)?/.source.replace("WCOD",Uu),Bu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wo),zu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wo),ku=new RegExp("^"+Fu+Ou+Bu+zu+"$"),Gu=["material","materials","bones","map"];class Jc{constructor(n,a,o){let l=o||le.parseTrackName(a);this._targetGroup=n,this._bindings=n.subscribe_(a,l)}getValue(n,a){this.bind();let o=this._targetGroup.nCachedObjects_,l=this._bindings[o];if(l!==void 0)l.getValue(n,a)}setValue(n,a){let o=this._bindings;for(let l=this._targetGroup.nCachedObjects_,c=o.length;l!==c;++l)o[l].setValue(n,a)}bind(){let n=this._bindings;for(let a=this._targetGroup.nCachedObjects_,o=n.length;a!==o;++a)n[a].bind()}unbind(){let n=this._bindings;for(let a=this._targetGroup.nCachedObjects_,o=n.length;a!==o;++a)n[a].unbind()}}class le{constructor(n,a,o){this.path=a,this.parsedPath=o||le.parseTrackName(a),this.node=le.findNode(n,this.parsedPath.nodeName),this.rootNode=n,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(n,a,o){if(!(n&&n.isAnimationObjectGroup))return new le(n,a,o);else return new le.Composite(n,a,o)}static sanitizeNodeName(n){return n.replace(/\s/g,"_").replace(Nu,"")}static parseTrackName(n){let a=ku.exec(n);if(a===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+n);let o={nodeName:a[2],objectName:a[3],objectIndex:a[4],propertyName:a[5],propertyIndex:a[6]},l=o.nodeName&&o.nodeName.lastIndexOf(".");if(l!==void 0&&l!==-1){let c=o.nodeName.substring(l+1);if(Gu.indexOf(c)!==-1)o.nodeName=o.nodeName.substring(0,l),o.objectName=c}if(o.propertyName===null||o.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+n);return o}static findNode(n,a){if(a===void 0||a===""||a==="."||a===-1||a===n.name||a===n.uuid)return n;if(n.skeleton){let o=n.skeleton.getBoneByName(a);if(o!==void 0)return o}if(n.children){let o=function(c){for(let h=0;h<c.length;h++){let u=c[h];if(u.name===a||u.uuid===a)return u;let d=o(u.children);if(d)return d}return null},l=o(n.children);if(l)return l}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(n,a){n[a]=this.targetObject[this.propertyName]}_getValue_array(n,a){let o=this.resolvedProperty;for(let l=0,c=o.length;l!==c;++l)n[a++]=o[l]}_getValue_arrayElement(n,a){n[a]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(n,a){this.resolvedProperty.toArray(n,a)}_setValue_direct(n,a){this.targetObject[this.propertyName]=n[a]}_setValue_direct_setNeedsUpdate(n,a){this.targetObject[this.propertyName]=n[a],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(n,a){this.targetObject[this.propertyName]=n[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(n,a){let o=this.resolvedProperty;for(let l=0,c=o.length;l!==c;++l)o[l]=n[a++]}_setValue_array_setNeedsUpdate(n,a){let o=this.resolvedProperty;for(let l=0,c=o.length;l!==c;++l)o[l]=n[a++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(n,a){let o=this.resolvedProperty;for(let l=0,c=o.length;l!==c;++l)o[l]=n[a++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(n,a){this.resolvedProperty[this.propertyIndex]=n[a]}_setValue_arrayElement_setNeedsUpdate(n,a){this.resolvedProperty[this.propertyIndex]=n[a],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(n,a){this.resolvedProperty[this.propertyIndex]=n[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(n,a){this.resolvedProperty.fromArray(n,a)}_setValue_fromArray_setNeedsUpdate(n,a){this.resolvedProperty.fromArray(n,a),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(n,a){this.resolvedProperty.fromArray(n,a),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(n,a){this.bind(),this.getValue(n,a)}_setValue_unbound(n,a){this.bind(),this.setValue(n,a)}bind(){let n=this.node,a=this.parsedPath,{objectName:o,propertyName:l,propertyIndex:c}=a;if(!n)n=le.findNode(this.rootNode,a.nodeName),this.node=n;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!n){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(o){let f=a.objectIndex;switch(o){case"materials":if(!n.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!n.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}n=n.material.materials;break;case"bones":if(!n.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}n=n.skeleton.bones;for(let p=0;p<n.length;p++)if(n[p].name===f){f=p;break}break;case"map":if("map"in n){n=n.map;break}if(!n.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!n.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}n=n.material.map;break;default:if(n[o]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}n=n[o]}if(f!==void 0){if(n[f]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,n);return}n=n[f]}}let h=n[l];if(h===void 0){let f=a.nodeName;Gt("PropertyBinding: Trying to update property for track: "+f+"."+l+" but it wasn't found.",n);return}let u=this.Versioning.None;if(this.targetObject=n,n.isMaterial===!0)u=this.Versioning.NeedsUpdate;else if(n.isObject3D===!0)u=this.Versioning.MatrixWorldNeedsUpdate;let d=this.BindingType.Direct;if(c!==void 0){if(l==="morphTargetInfluences"){if(!n.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!n.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(n.morphTargetDictionary[c]!==void 0)c=n.morphTargetDictionary[c]}d=this.BindingType.ArrayElement,this.resolvedProperty=h,this.propertyIndex=c}else if(h.fromArray!==void 0&&h.toArray!==void 0)d=this.BindingType.HasFromToArray,this.resolvedProperty=h;else if(Array.isArray(h))d=this.BindingType.EntireArray,this.resolvedProperty=h;else this.propertyName=l;this.getValue=this.GetterByBindingType[d],this.setValue=this.SetterByBindingTypeAndVersioning[d][u]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}le.Composite=Jc;le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};le.prototype.GetterByBindingType=[le.prototype._getValue_direct,le.prototype._getValue_array,le.prototype._getValue_arrayElement,le.prototype._getValue_toArray];le.prototype.SetterByBindingTypeAndVersioning=[[le.prototype._setValue_direct,le.prototype._setValue_direct_setNeedsUpdate,le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[le.prototype._setValue_array,le.prototype._setValue_array_setNeedsUpdate,le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[le.prototype._setValue_arrayElement,le.prototype._setValue_arrayElement_setNeedsUpdate,le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[le.prototype._setValue_fromArray,le.prototype._setValue_fromArray_setNeedsUpdate,le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yg=new Float32Array(1);var Gl=new ue;class Nr{constructor(n,a,o=0,l=1/0){this.ray=new qn(n,a),this.near=o,this.far=l,this.camera=null,this.layers=new us,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(n,a){this.ray.set(n,a)}setFromCamera(n,a){if(a.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(a.matrixWorld),this.ray.direction.set(n.x,n.y,0.5).unproject(a).sub(this.ray.origin).normalize(),this.camera=a;else if(a.isOrthographicCamera)this.ray.origin.set(n.x,n.y,a.projectionMatrix.elements[14]).unproject(a),this.ray.direction.set(0,0,-1).transformDirection(a.matrixWorld),this.camera=a;else Gt("Raycaster: Unsupported camera type: "+a.type)}setFromXRController(n){return Gl.identity().extractRotation(n.matrixWorld),this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gl),this}intersectObject(n,a=!0,o=[]){return pa(n,this,o,a),o.sort(Hl),o}intersectObjects(n,a=!0,o=[]){for(let l=0,c=n.length;l<c;l++)pa(n[l],this,o,a);return o.sort(Hl),o}}function Hl(n,a){return n.distance-a.distance}function pa(n,a,o,l){let c=!0;if(n.layers.test(a.layers)){if(n.raycast(a,o)===!1)c=!1}if(c===!0&&l===!0){let h=n.children;for(let u=0,d=h.length;u<d;u++)pa(h[u],a,o,!0)}}class Ms{constructor(n=1,a=0,o=0){this.radius=n,this.phi=a,this.theta=o}set(n,a,o){return this.radius=n,this.phi=a,this.theta=o,this}copy(n){return this.radius=n.radius,this.phi=n.phi,this.theta=n.theta,this}makeSafe(){return this.phi=Qt(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(n){return this.setFromCartesianCoords(n.x,n.y,n.z)}setFromCartesianCoords(n,a,o){if(this.radius=Math.sqrt(n*n+a*a+o*o),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(n,o),this.phi=Math.acos(Qt(a/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class $c{static{this.prototype.isMatrix2=!0}constructor(n,a,o,l){if(this.elements=[1,0,0,1],n!==void 0)this.set(n,a,o,l)}identity(){return this.set(1,0,0,1),this}fromArray(n,a=0){for(let o=0;o<4;o++)this.elements[o]=n[o+a];return this}set(n,a,o,l){let c=this.elements;return c[0]=n,c[2]=a,c[1]=o,c[3]=l,this}}class Ur extends xn{constructor(n,a=null){super();this.object=n,this.domElement=a,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(n){if(this.domElement!==null)this.disconnect();this.domElement=n}disconnect(){}dispose(){}update(){}}function Vo(n,a,o,l){let c=Hu(l);switch(o){case 1021:return n*a;case 1028:return n*a/c.components*c.byteLength;case 1029:return n*a/c.components*c.byteLength;case 1030:return n*a*2/c.components*c.byteLength;case 1031:return n*a*2/c.components*c.byteLength;case 1022:return n*a*3/c.components*c.byteLength;case 1023:return n*a*4/c.components*c.byteLength;case 1033:return n*a*4/c.components*c.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((a+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((a+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(a,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(a,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((n+3)/4)*Math.floor((a+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((n+3)/4)*Math.floor((a+3)/4)*16;case 37808:return Math.floor((n+3)/4)*Math.floor((a+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((a+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((a+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((a+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((a+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((a+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((a+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((a+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((a+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((a+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((a+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((a+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((a+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((a+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(a/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(a/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(a/4)*16}throw Error(`Unable to determine texture byte length for ${o} format.`)}function Hu(n){switch(n){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)zt("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function xh(){let n=null,a=!1,o=null,l=null;function c(h,u){l=n.requestAnimationFrame(c),o(h,u)}return{start:function(){if(a===!0)return;if(o===null)return;if(n===null)return;l=n.requestAnimationFrame(c),a=!0},stop:function(){if(n!==null)n.cancelAnimationFrame(l);a=!1},setAnimationLoop:function(h){o=h},setContext:function(h){n=h}}}function Wu(n){let a=new WeakMap;function o(d,f){let{array:p,usage:_}=d,g=p.byteLength,m=n.createBuffer();n.bindBuffer(f,m),n.bufferData(f,p,_),d.onUploadCallback();let y;if(p instanceof Float32Array)y=n.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)y=n.HALF_FLOAT;else if(p instanceof Uint16Array)if(d.isFloat16BufferAttribute)y=n.HALF_FLOAT;else y=n.UNSIGNED_SHORT;else if(p instanceof Int16Array)y=n.SHORT;else if(p instanceof Uint32Array)y=n.UNSIGNED_INT;else if(p instanceof Int32Array)y=n.INT;else if(p instanceof Int8Array)y=n.BYTE;else if(p instanceof Uint8Array)y=n.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)y=n.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:m,type:y,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:g}}function l(d,f,p){let{array:_,updateRanges:g}=f;if(n.bindBuffer(p,d),g.length===0)n.bufferSubData(p,0,_);else{g.sort((y,E)=>y.start-E.start);let m=0;for(let y=1;y<g.length;y++){let E=g[m],A=g[y];if(A.start<=E.start+E.count+1)E.count=Math.max(E.count,A.start+A.count-E.start);else++m,g[m]=A}g.length=m+1;for(let y=0,E=g.length;y<E;y++){let A=g[y];n.bufferSubData(p,A.start*_.BYTES_PER_ELEMENT,_,A.start,A.count)}f.clearUpdateRanges()}f.onUploadCallback()}function c(d){if(d.isInterleavedBufferAttribute)d=d.data;return a.get(d)}function h(d){if(d.isInterleavedBufferAttribute)d=d.data;let f=a.get(d);if(f)n.deleteBuffer(f.buffer),a.delete(d)}function u(d,f){if(d.isInterleavedBufferAttribute)d=d.data;if(d.isGLBufferAttribute){let _=a.get(d);if(!_||_.version<d.version)a.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}let p=a.get(d);if(p===void 0)a.set(d,o(d,f));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");l(p.buffer,d,f),p.version=d.version}}return{get:c,remove:h,update:u}}var Vu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xu=`#ifdef USE_ALPHAHASH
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
#endif`,qu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ju=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$u=`#ifdef USE_AOMAP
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
#endif`,Ku=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ju=`#ifdef USE_BATCHING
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
#endif`,Qu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,td=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ed=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,id=`#ifdef USE_IRIDESCENCE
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
#endif`,sd=`#ifdef USE_BUMPMAP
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
#endif`,rd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ld=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ud=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fd=`#define PI 3.141592653589793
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
} // validated`,pd=`vec3 transformedNormal = objectNormal;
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
#endif`,md=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_d=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vd="gl_FragColor = linearToOutputTexel( gl_FragColor );",yd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sd=`#ifdef USE_ENVMAP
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
#endif`,Md=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bd=`#ifdef USE_ENVMAP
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
#endif`,Ed=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Td=`#ifdef USE_ENVMAP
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
#endif`,wd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ad=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pd=`#ifdef USE_GRADIENTMAP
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
}`,Id=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ld=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ud=`#ifdef USE_ENVMAP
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
#endif`,Fd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kd=`PhysicalMaterial material;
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
#endif`,Gd=`uniform sampler2D dfgLUT;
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
}`,Hd=`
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
#endif`,Wd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vd=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,qd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$d=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qd=`#if defined( USE_POINTS_UV )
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
#endif`,tf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ef=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sf=`#if defined( USE_MORPHCOLORS )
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
#endif`,rf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,af=`#ifdef USE_MORPHTARGETS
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
#endif`,of=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,df=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ff=`#ifdef USE_NORMALMAP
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
#endif`,pf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_f=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ef=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Af=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cf=`float getShadowMask() {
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
}`,Pf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,If=`#ifdef USE_SKINNING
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
#endif`,Lf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Df=`#ifdef USE_SKINNING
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
#endif`,Nf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Uf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ff=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Of=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bf=`#ifdef USE_TRANSMISSION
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
#endif`,zf=`#ifdef USE_TRANSMISSION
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
#endif`,kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var Wf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xf=`uniform sampler2D t2D;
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
}`,qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yf=`uniform float backgroundBlurriness;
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
}`,Zf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$f=`#include <common>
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
}`,Kf=`#if DEPTH_PACKING == 3200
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
}`,jf=`#define DISTANCE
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
}`,Qf=`#define DISTANCE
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
}`,tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ep=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,np=`uniform float scale;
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
}`,ip=`uniform vec3 diffuse;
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
}`,sp=`#include <common>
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
}`,rp=`uniform vec3 diffuse;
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
}`,ap=`#define LAMBERT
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
}`,op=`#define LAMBERT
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
}`,lp=`#define MATCAP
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
}`,cp=`#define MATCAP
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
}`,hp=`#define NORMAL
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
}`,up=`#define NORMAL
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
}`,dp=`#define PHONG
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
}`,fp=`#define PHONG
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
}`,pp=`#define STANDARD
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
}`,mp=`#define STANDARD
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
}`,gp=`#define TOON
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
}`,_p=`#define TOON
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
}`,xp=`uniform float size;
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
}`,vp=`uniform vec3 diffuse;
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
}`,yp=`#include <common>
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
}`,Sp=`uniform vec3 color;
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
}`,Mp=`uniform float rotation;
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
}`,bp=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Vu,alphahash_pars_fragment:Xu,alphamap_fragment:qu,alphamap_pars_fragment:Yu,alphatest_fragment:Zu,alphatest_pars_fragment:Ju,aomap_fragment:$u,aomap_pars_fragment:Ku,batching_pars_vertex:ju,batching_vertex:Qu,begin_vertex:td,beginnormal_vertex:ed,bsdfs:nd,iridescence_fragment:id,bumpmap_pars_fragment:sd,clipping_planes_fragment:rd,clipping_planes_pars_fragment:ad,clipping_planes_pars_vertex:od,clipping_planes_vertex:ld,color_fragment:cd,color_pars_fragment:hd,color_pars_vertex:ud,color_vertex:dd,common:fd,defaultnormal_vertex:pd,displacementmap_pars_vertex:md,displacementmap_vertex:gd,emissivemap_fragment:_d,emissivemap_pars_fragment:xd,colorspace_fragment:vd,colorspace_pars_fragment:yd,envmap_fragment:Sd,envmap_common_pars_fragment:Md,envmap_pars_fragment:bd,envmap_pars_vertex:Ed,envmap_physical_pars_fragment:Ud,envmap_vertex:Td,fog_vertex:wd,fog_pars_vertex:Ad,fog_fragment:Rd,fog_pars_fragment:Cd,gradientmap_pars_fragment:Pd,lightmap_pars_fragment:Id,lights_lambert_fragment:Ld,lights_lambert_pars_fragment:Dd,lights_pars_begin:Nd,lights_toon_fragment:Fd,lights_toon_pars_fragment:Od,lights_phong_fragment:Bd,lights_phong_pars_fragment:zd,lights_physical_fragment:kd,lights_physical_pars_fragment:Gd,lights_fragment_begin:Hd,lights_fragment_maps:Wd,lights_fragment_end:Vd,lightprobes_pars_fragment:Xd,logdepthbuf_fragment:qd,logdepthbuf_pars_fragment:Yd,logdepthbuf_pars_vertex:Zd,logdepthbuf_vertex:Jd,map_fragment:$d,map_pars_fragment:Kd,map_particle_fragment:jd,map_particle_pars_fragment:Qd,metalnessmap_fragment:tf,metalnessmap_pars_fragment:ef,morphinstance_vertex:nf,morphcolor_vertex:sf,morphnormal_vertex:rf,morphtarget_pars_vertex:af,morphtarget_vertex:of,normal_fragment_begin:lf,normal_fragment_maps:cf,normal_pars_fragment:hf,normal_pars_vertex:uf,normal_vertex:df,normalmap_pars_fragment:ff,clearcoat_normal_fragment_begin:pf,clearcoat_normal_fragment_maps:mf,clearcoat_pars_fragment:gf,iridescence_pars_fragment:_f,opaque_fragment:xf,packing:vf,premultiplied_alpha_fragment:yf,project_vertex:Sf,dithering_fragment:Mf,dithering_pars_fragment:bf,roughnessmap_fragment:Ef,roughnessmap_pars_fragment:Tf,shadowmap_pars_fragment:wf,shadowmap_pars_vertex:Af,shadowmap_vertex:Rf,shadowmask_pars_fragment:Cf,skinbase_vertex:Pf,skinning_pars_vertex:If,skinning_vertex:Lf,skinnormal_vertex:Df,specularmap_fragment:Nf,specularmap_pars_fragment:Uf,tonemapping_fragment:Ff,tonemapping_pars_fragment:Of,transmission_fragment:Bf,transmission_pars_fragment:zf,uv_pars_fragment:kf,uv_pars_vertex:Gf,uv_vertex:Hf,worldpos_vertex:Wf,background_vert:Vf,background_frag:Xf,backgroundCube_vert:qf,backgroundCube_frag:Yf,cube_vert:Zf,cube_frag:Jf,depth_vert:$f,depth_frag:Kf,distance_vert:jf,distance_frag:Qf,equirect_vert:tp,equirect_frag:ep,linedashed_vert:np,linedashed_frag:ip,meshbasic_vert:sp,meshbasic_frag:rp,meshlambert_vert:ap,meshlambert_frag:op,meshmatcap_vert:lp,meshmatcap_frag:cp,meshnormal_vert:hp,meshnormal_frag:up,meshphong_vert:dp,meshphong_frag:fp,meshphysical_vert:pp,meshphysical_frag:mp,meshtoon_vert:gp,meshtoon_frag:_p,points_vert:xp,points_frag:vp,shadow_vert:yp,shadow_frag:Sp,sprite_vert:Mp,sprite_frag:bp},vt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new Ut(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Sn={basic:{uniforms:He([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:He([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:He([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:He([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:He([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:He([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:He([vt.points,vt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:He([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:He([vt.common,vt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:He([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:He([vt.sprite,vt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:He([vt.common,vt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:He([vt.lights,vt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Sn.physical={uniforms:He([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Fr={r:0,b:0,g:0},Ep=new ue,vh=new Wt;vh.set(-1,0,0,0,1,0,0,0,1);function Tp(n,a,o,l,c,h){let u=new Yt(0),d=c===!0?0:1,f,p,_=null,g=0,m=null;function y(w){let I=w.isScene===!0?w.background:null;if(I&&I.isTexture){let R=w.backgroundBlurriness>0;I=a.get(I,R)}return I}function E(w){let I=!1,R=y(w);if(R===null)x(u,d);else if(R&&R.isColor)x(R,1),I=!0;let P=n.xr.getEnvironmentBlendMode();if(P==="additive")o.buffers.color.setClear(0,0,0,1,h);else if(P==="alpha-blend")o.buffers.color.setClear(0,0,0,0,h);if(n.autoClear||I)o.buffers.depth.setTest(!0),o.buffers.depth.setMask(!0),o.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil)}function A(w,I){let R=y(I);if(R&&R.isCubeTexture){if(p===void 0)p=new De(new Gi(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:hi(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(P,N,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(p);if(p.material.uniforms.envMap.value=R,p.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(Ep.makeRotationFromEuler(I.backgroundRotation)).transpose(),R.isRenderTargetTexture===!1)p.material.uniforms.backgroundRotation.value.premultiply(vh);if(p.material.toneMapped=ne.getTransfer(R.colorSpace)!==fe,_!==R||g!==R.version||m!==n.toneMapping)p.material.needsUpdate=!0,_=R,g=R.version,m=n.toneMapping;p.layers.enableAll(),w.unshift(p,p.geometry,p.material,0,0,null)}else if(R&&R.isTexture){if(f===void 0)f=new De(new gs(2,2),new pn({name:"BackgroundMaterial",uniforms:hi(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(f);if(f.material.uniforms.t2D.value=R,f.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,f.material.toneMapped=ne.getTransfer(R.colorSpace)!==fe,R.matrixAutoUpdate===!0)R.updateMatrix();if(f.material.uniforms.uvTransform.value.copy(R.matrix),_!==R||g!==R.version||m!==n.toneMapping)f.material.needsUpdate=!0,_=R,g=R.version,m=n.toneMapping;f.layers.enableAll(),w.unshift(f,f.geometry,f.material,0,0,null)}}function x(w,I){w.getRGB(Fr,wo(n)),o.buffers.color.setClear(Fr.r,Fr.g,Fr.b,I,h)}function v(){if(p!==void 0)p.geometry.dispose(),p.material.dispose(),p=void 0;if(f!==void 0)f.geometry.dispose(),f.material.dispose(),f=void 0}return{getClearColor:function(){return u},setClearColor:function(w,I=1){u.set(w),d=I,x(u,d)},getClearAlpha:function(){return d},setClearAlpha:function(w){d=w,x(u,d)},render:E,addToRenderList:A,dispose:v}}function wp(n,a){let o=n.getParameter(n.MAX_VERTEX_ATTRIBS),l={},c=m(null),h=c,u=!1;function d(O,X,st,L,j){let Z=!1,H=g(O,L,st,X);if(h!==H)h=H,p(h.object);if(Z=y(O,L,st,j),Z)E(O,L,st,j);if(j!==null)a.update(j,n.ELEMENT_ARRAY_BUFFER);if(Z||u){if(u=!1,R(O,X,st,L),j!==null)n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,a.get(j).buffer)}}function f(){return n.createVertexArray()}function p(O){return n.bindVertexArray(O)}function _(O){return n.deleteVertexArray(O)}function g(O,X,st,L){let j=L.wireframe===!0,Z=l[X.id];if(Z===void 0)Z={},l[X.id]=Z;let H=O.isInstancedMesh===!0?O.id:0,ut=Z[H];if(ut===void 0)ut={},Z[H]=ut;let J=ut[st.id];if(J===void 0)J={},ut[st.id]=J;let nt=J[j];if(nt===void 0)nt=m(f()),J[j]=nt;return nt}function m(O){let X=[],st=[],L=[];for(let j=0;j<o;j++)X[j]=0,st[j]=0,L[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:st,attributeDivisors:L,object:O,attributes:{},index:null}}function y(O,X,st,L){let j=h.attributes,Z=X.attributes,H=0,ut=st.getAttributes();for(let J in ut)if(ut[J].location>=0){let ot=j[J],Pt=Z[J];if(Pt===void 0){if(J==="instanceMatrix"&&O.instanceMatrix)Pt=O.instanceMatrix;if(J==="instanceColor"&&O.instanceColor)Pt=O.instanceColor}if(ot===void 0)return!0;if(ot.attribute!==Pt)return!0;if(Pt&&ot.data!==Pt.data)return!0;H++}if(h.attributesNum!==H)return!0;if(h.index!==L)return!0;return!1}function E(O,X,st,L){let j={},Z=X.attributes,H=0,ut=st.getAttributes();for(let J in ut)if(ut[J].location>=0){let ot=Z[J];if(ot===void 0){if(J==="instanceMatrix"&&O.instanceMatrix)ot=O.instanceMatrix;if(J==="instanceColor"&&O.instanceColor)ot=O.instanceColor}let Pt={};if(Pt.attribute=ot,ot&&ot.data)Pt.data=ot.data;j[J]=Pt,H++}h.attributes=j,h.attributesNum=H,h.index=L}function A(){let O=h.newAttributes;for(let X=0,st=O.length;X<st;X++)O[X]=0}function x(O){v(O,0)}function v(O,X){let st=h.newAttributes,L=h.enabledAttributes,j=h.attributeDivisors;if(st[O]=1,L[O]===0)n.enableVertexAttribArray(O),L[O]=1;if(j[O]!==X)n.vertexAttribDivisor(O,X),j[O]=X}function w(){let O=h.newAttributes,X=h.enabledAttributes;for(let st=0,L=X.length;st<L;st++)if(X[st]!==O[st])n.disableVertexAttribArray(st),X[st]=0}function I(O,X,st,L,j,Z,H){if(H===!0)n.vertexAttribIPointer(O,X,st,j,Z);else n.vertexAttribPointer(O,X,st,L,j,Z)}function R(O,X,st,L){A();let j=L.attributes,Z=st.getAttributes(),H=X.defaultAttributeValues;for(let ut in Z){let J=Z[ut];if(J.location>=0){let nt=j[ut];if(nt===void 0){if(ut==="instanceMatrix"&&O.instanceMatrix)nt=O.instanceMatrix;if(ut==="instanceColor"&&O.instanceColor)nt=O.instanceColor}if(nt!==void 0){let ot=nt.normalized,Pt=nt.itemSize,et=a.get(nt);if(et===void 0)continue;let{buffer:at,type:Et,bytesPerElement:Lt}=et,Nt=Et===n.INT||Et===n.UNSIGNED_INT||nt.gpuType===Ta;if(nt.isInterleavedBufferAttribute){let wt=nt.data,ie=wt.isInterleavedBuffer===!0?wt.stride:wt.itemSize,Jt=nt.offset;if(wt.isInstancedInterleavedBuffer||wt.isInstancedBufferAttribute){for(let Vt=0;Vt<J.locationSize;Vt++)v(J.location+Vt,wt.meshPerAttribute);if(O.isInstancedMesh!==!0&&L._maxInstanceCount===void 0)L._maxInstanceCount=wt.meshPerAttribute*wt.count}else for(let Vt=0;Vt<J.locationSize;Vt++)x(J.location+Vt);n.bindBuffer(n.ARRAY_BUFFER,at);for(let Vt=0;Vt<J.locationSize;Vt++)I(J.location+Vt,Pt/J.locationSize,Et,ot,ie*Lt,(Jt+Pt/J.locationSize*Vt)*Lt,Nt)}else{if(nt.isInstancedBufferAttribute){for(let wt=0;wt<J.locationSize;wt++)v(J.location+wt,nt.meshPerAttribute);if(O.isInstancedMesh!==!0&&L._maxInstanceCount===void 0)L._maxInstanceCount=nt.meshPerAttribute*nt.count}else for(let wt=0;wt<J.locationSize;wt++)x(J.location+wt);n.bindBuffer(n.ARRAY_BUFFER,at);for(let wt=0;wt<J.locationSize;wt++)I(J.location+wt,Pt/J.locationSize,Et,ot,Pt*Lt,Pt/J.locationSize*wt*Lt,Nt)}}else if(H!==void 0){let ot=H[ut];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(J.location,ot);break;case 3:n.vertexAttrib3fv(J.location,ot);break;case 4:n.vertexAttrib4fv(J.location,ot);break;default:n.vertexAttrib1fv(J.location,ot)}}}}w()}function P(){B();for(let O in l){let X=l[O];for(let st in X){let L=X[st];for(let j in L){let Z=L[j];for(let H in Z)_(Z[H].object),delete Z[H];delete L[j]}}delete l[O]}}function N(O){if(l[O.id]===void 0)return;let X=l[O.id];for(let st in X){let L=X[st];for(let j in L){let Z=L[j];for(let H in Z)_(Z[H].object),delete Z[H];delete L[j]}}delete l[O.id]}function S(O){for(let X in l){let st=l[X];for(let L in st){let j=st[L];if(j[O.id]===void 0)continue;let Z=j[O.id];for(let H in Z)_(Z[H].object),delete Z[H];delete j[O.id]}}}function T(O){for(let X in l){let st=l[X],L=O.isInstancedMesh===!0?O.id:0,j=st[L];if(j===void 0)continue;for(let Z in j){let H=j[Z];for(let ut in H)_(H[ut].object),delete H[ut];delete j[Z]}if(delete st[L],Object.keys(st).length===0)delete l[X]}}function B(){if(q(),u=!0,h===c)return;h=c,p(h.object)}function q(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:B,resetDefaultState:q,dispose:P,releaseStatesOfGeometry:N,releaseStatesOfObject:T,releaseStatesOfProgram:S,initAttributes:A,enableAttribute:x,disableUnusedAttributes:w}}function Ap(n,a,o){let l;function c(f){l=f}function h(f,p){n.drawArrays(l,f,p),o.update(p,l,1)}function u(f,p,_){if(_===0)return;n.drawArraysInstanced(l,f,p,_),o.update(p,l,_)}function d(f,p,_){if(_===0)return;a.get("WEBGL_multi_draw").multiDrawArraysWEBGL(l,f,0,p,0,_);let m=0;for(let y=0;y<_;y++)m+=p[y];o.update(m,l,1)}this.setMode=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function Rp(n,a,o,l){let c;function h(){if(c!==void 0)return c;if(a.has("EXT_texture_filter_anisotropic")===!0){let S=a.get("EXT_texture_filter_anisotropic");c=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else c=0;return c}function u(S){if(S!==Ln&&l.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function d(S){let T=S===_n&&(a.has("EXT_color_buffer_half_float")||a.has("EXT_color_buffer_float"));if(S!==dn&&S!==In&&!T&&l.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function f(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}if(S==="mediump"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let p=o.precision!==void 0?o.precision:"highp",_=f(p);if(_!==p)zt("WebGLRenderer:",p,"not supported, using",_,"instead."),p=_;let g=o.reversedDepthBuffer===!0&&a.has("EXT_clip_control"),m=o.logarithmicDepthBuffer===!0&&g===!1;if(o.reversedDepthBuffer===!0&&g===!1)zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(o.logarithmicDepthBuffer===!0&&g===!0)zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let y=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),E=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),I=n.getParameter(n.MAX_VARYING_VECTORS),R=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=n.getParameter(n.MAX_SAMPLES),N=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:h,getMaxPrecision:f,textureFormatReadable:u,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:m,reversedDepthBuffer:g,maxTextures:y,maxVertexTextures:E,maxTextureSize:A,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:w,maxVaryings:I,maxFragmentUniforms:R,maxSamples:P,samples:N}}function Cp(n){let a=this,o=null,l=0,c=!1,h=!1,u=new Qe,d=new Wt,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(g,m){let y=g.length!==0||m||l!==0||c;return c=m,l=g.length,y},this.beginShadows=function(){h=!0,_(null)},this.endShadows=function(){h=!1},this.setGlobalState=function(g,m){o=_(g,m,0)},this.setState=function(g,m,y){let{clippingPlanes:E,clipIntersection:A,clipShadows:x}=g,v=n.get(g);if(!c||E===null||E.length===0||h&&!x)if(h)_(null);else p();else{let w=h?0:l,I=w*4,R=v.clippingState||null;f.value=R,R=_(E,m,I,y);for(let P=0;P!==I;++P)R[P]=o[P];v.clippingState=R,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=w}};function p(){if(f.value!==o)f.value=o,f.needsUpdate=l>0;a.numPlanes=l,a.numIntersection=0}function _(g,m,y,E){let A=g!==null?g.length:0,x=null;if(A!==0){if(x=f.value,E!==!0||x===null){let v=y+A*4,w=m.matrixWorldInverse;if(d.getNormalMatrix(w),x===null||x.length<v)x=new Float32Array(v);for(let I=0,R=y;I!==A;++I,R+=4)u.copy(g[I]).applyMatrix4(w,d),u.normal.toArray(x,R),x[R+3]=u.constant}f.value=x,f.needsUpdate=!0}return a.numPlanes=A,a.numIntersection=0,x}}class zr extends sn{constructor(n=1,a={}){super(n,n,a);this.isWebGLCubeRenderTarget=!0;let o={width:n,height:n,depth:1},l=[o,o,o,o,o,o];this.texture=new Tr(l),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;let o={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Gi(5,5,5),c=new pn({name:"CubemapFromEquirect",uniforms:hi(o.uniforms),vertexShader:o.vertexShader,fragmentShader:o.fragmentShader,side:ke,blending:ii});c.uniforms.tEquirect.value=a;let h=new De(l,c),u=a.minFilter;if(a.minFilter===Hn)a.minFilter=en;return new Ss(1,10,this).update(n,h),a.minFilter=u,h.geometry.dispose(),h.material.dispose(),this}clear(n,a=!0,o=!0,l=!0){let c=n.getRenderTarget();for(let h=0;h<6;h++)n.setRenderTarget(this,h),n.clear(a,o,l);n.setRenderTarget(c)}}var Kc=256,Pp=3,Ip=20,yh=256,Sh=16,Lp=3,Dp=new z,Np=new Yt;class Br{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ss(1,10,null),this._boxMesh=new De(new Gi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,a=0,o=0.1,l=100,c={}){let{size:h=256,position:u=Dp}=c,d=this._renderer;this._setSize(h);let f=this._allocateTarget(),p=this._getSourceTarget(!0);if(a>0)p.texture.mipmapsAutoUpdate=!1;let{autoClear:_,autoClearColor:g,autoClearDepth:m,autoClearStencil:y}=d,E=n.background;if(d.autoClear=!0,d.autoClearColor=!0,d.autoClearDepth=!0,d.autoClearStencil=!0,E===null)n.background=d.getClearColor(Np);let A=new Ss(o,l,p);if(A.position.copy(u),A.update(d,n),d.autoClear=_,d.autoClearColor=g,d.autoClearDepth=m,d.autoClearStencil=y,n.background=E,a>0)p.texture.mipmapsAutoUpdate=!0,this._blur(f,a);return this._applyPMREM(f),f}fromEquirectangular(n,a=null){return this._fromTexture(n,a)}fromCubemap(n,a=null){return this._fromTexture(n,a)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=th(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Qc(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(n,a){return a>0?1-Math.sqrt(1-n/a):0}_setSize(n){this._cubeSize=Math.max(Kc,_o(n))}_fromTexture(n,a){if(n.mapping===os||n.mapping===zi)this._setSize(n.image.length===0?Kc:n.image[0].width||n.image[0].image.width);else this._setSize(n.image.width/4);let o=a||this._allocateTarget();return this._textureToCubemap(n),this._applyPMREM(o),o}_allocateTarget(){let n=this._cubeSize,a=jc(n,!1,!1),o=Math.log2(n)-Pp;for(let l=0;l<=o;l++)a.texture.mipmaps.push({width:n>>l,height:n>>l});return a.texture.name="PMREM",a.texture.isPMREMTexture=!0,a}_getSourceTarget(n=!1){let a=this._cubeSize,o=this._sourceTarget;if(o===null||o.width!==a||n&&o.depthBuffer===!1){if(o!==null)o.dispose();this._sourceTarget=jc(a,!0,n)}return this._sourceTarget}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(n,a,o){let l=this._boxMesh,c=this._cubeCamera;l.material=o,c.renderTarget=n,c.activeMipmapLevel=a;let h=n.width>>a;n.viewport.set(0,0,h,h),c.update(this._renderer,l),n.viewport.set(0,0,n.width,n.height)}_textureToCubemap(n){let a;if(n.mapping===os||n.mapping===zi){if(this._cubemapMaterial===null)this._cubemapMaterial=th();a=this._cubemapMaterial,a.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Qc();a=this._equirectMaterial}a.uniforms.envMap.value=n,this._renderCube(this._getSourceTarget(),0,a)}_applyPMREM(n){if(this._ggxMaterial===null)this._ggxMaterial=Up(),this._integrationMaterial=Fp();let a=this._cubeSize,o=n.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;let c=this._integrationMaterial.uniforms;c.envMap.value=this._sourceTarget.texture,c.sourceLod.value=Math.log2(a/Sh);for(let h=0;h<=o;h++){let u=Br.lodToRoughness(h,o);if(h>o-Lp)c.roughness.value=u,this._renderCube(n,h,this._integrationMaterial);else{let d=u>0?Math.log2(a)+0.5*Math.log2(6/(yh*Math.pow(u,4)))+0.5:0;l.roughness.value=u,l.lodBias.value=d,this._renderCube(n,h,this._ggxMaterial)}}}_blur(n,a){if(this._blurMaterial===null)this._blurMaterial=Op();let o=this._blurMaterial,l=o.uniforms,c=this._sourceTarget;l.sigma.value=Math.min(a,Math.PI)/Math.SQRT2,l.envMap.value=c.texture,this._renderCube(n,0,o),l.envMap.value=n.texture,this._renderCube(c,0,o)}}function jc(n,a,o){return new zr(n,{minFilter:Hn,generateMipmaps:a,type:_n,colorSpace:lo,depthBuffer:o})}function ws(n,a,o){return new pn({name:n,uniforms:a,vertexShader:jt.cube_vert,fragmentShader:o,side:ke,blending:ii,depthTest:!1,depthWrite:!1})}function Up(){return ws("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yh}u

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
	`)}function Fp(){return ws("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sh}},`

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
	`)}function Op(){return ws("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ip}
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
	`)}function Qc(){return ws("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function th(){return ws("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Bp(n){let a=new WeakMap,o=new WeakMap,l=null;function c(m,y=!1){if(m===null||m===void 0)return null;if(y)return u(m);return h(m)}function h(m){if(m&&m.isTexture){let y=m.mapping;if(y===ar||y===or)if(a.has(m)){let E=a.get(m).texture;return d(E,m.mapping)}else{let E=m.image;if(E&&E.height>0){let A=new zr(E.height);return A.fromEquirectangularTexture(n,m),a.set(m,A),m.addEventListener("dispose",p),d(A.texture,m.mapping)}else return null}}return m}function u(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let y=m.mapping,E=y===ar||y===or,A=y===os||y===zi;if(E||A){let x=o.get(m),v=x!==void 0?x.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==v){if(l===null)l=new Br(n);return x=E?l.fromEquirectangular(m,x):l.fromCubemap(m,x),x.texture.pmremVersion=m.pmremVersion,o.set(m,x),x.texture}else if(x!==void 0)return x.texture;else{let w=m.image;if(E&&w&&w.height>0||A&&w&&f(w)){if(l===null)l=new Br(n);return x=E?l.fromEquirectangular(m):l.fromCubemap(m),x.texture.pmremVersion=m.pmremVersion,o.set(m,x),m.addEventListener("dispose",_),x.texture}else return null}}}return m}function d(m,y){if(y===ar)m.mapping=os;else if(y===or)m.mapping=zi;return m}function f(m){let y=0,E=6;for(let A=0;A<E;A++)if(m[A]!==void 0)y++;return y===E}function p(m){let y=m.target;y.removeEventListener("dispose",p);let E=a.get(y);if(E!==void 0)a.delete(y),E.dispose()}function _(m){let y=m.target;y.removeEventListener("dispose",_);let E=o.get(y);if(E!==void 0)o.delete(y),E.dispose()}function g(){if(a=new WeakMap,o=new WeakMap,l!==null)l.dispose(),l=null}return{get:c,dispose:g}}function zp(n){let a={};function o(l){if(a[l]!==void 0)return a[l];let c=n.getExtension(l);return a[l]=c,c}return{has:function(l){return o(l)!==null},init:function(){o("EXT_color_buffer_float"),o("WEBGL_clip_cull_distance"),o("OES_texture_float_linear"),o("EXT_color_buffer_half_float"),o("WEBGL_multisampled_render_to_texture"),o("WEBGL_render_shared_exponent")},get:function(l){let c=o(l);if(c===null)Qi("WebGLRenderer: "+l+" extension not supported.");return c}}}function kp(n,a,o,l){let c={},h=new WeakMap,u=new FinalizationRegistry((E)=>delete c[E]);function d(E){f(E.target)}function f(E){if(E.index!==null)a.remove(E.index);for(let x in E.attributes)a.remove(E.attributes[x]);E.removeEventListener("dispose",d),delete c[E.id],u.unregister(E);let A=h.get(E);if(A)a.remove(A),h.delete(E);if(l.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0)delete E._maxInstanceCount;o.memory.geometries--}function p(E,A){if(c[A.id]!==void 0)return A;return A.addEventListener("dispose",d),c[A.id]=new WeakRef(A),u.register(A,A.id,A),o.memory.geometries++,A}function _(E){let A=E.attributes;for(let x in A)a.update(A[x],n.ARRAY_BUFFER)}function g(E){let A=E.index,x=E.attributes.position,v=0;if(x===void 0)return;let w=A!==null?A.array.length:x.array.length/3-1,R=new(x.count>=65535?yr:vr)(Math.ceil(w/3)*6,1),P=R.array;if(A!==null){let S=A.array;v=A.version;for(let T=0,B=0;T<w;T+=3){let q=S[T+0],O=S[T+1],X=S[T+2];P[B++]=q,P[B++]=O,P[B++]=O,P[B++]=X,P[B++]=X,P[B++]=q}}else{v=x.version;for(let S=0,T=0;S<w;S+=3){let B=S+0,q=S+1,O=S+2;P[T++]=B,P[T++]=q,P[T++]=q,P[T++]=O,P[T++]=O,P[T++]=B}}R.version=v;let N=h.get(E);if(N)a.remove(N);h.set(E,R)}function m(E){let A=h.get(E);if(A){let x=E.index;if(x!==null){if(A.version<x.version)g(E)}}else g(E);return h.get(E)}function y(){for(let E in c){let A=c[E].deref();if(A!==void 0)f(A)}}return{get:p,update:_,getWireframeAttribute:m,dispose:y}}function Gp(n,a,o){let l;function c(g){l=g}let h,u;function d(g){h=g.type,u=g.bytesPerElement}function f(g,m){n.drawElements(l,m,h,g*u),o.update(m,l,1)}function p(g,m,y){if(y===0)return;n.drawElementsInstanced(l,m,h,g*u,y),o.update(m,l,y)}function _(g,m,y){if(y===0)return;a.get("WEBGL_multi_draw").multiDrawElementsWEBGL(l,m,0,h,g,0,y);let A=0;for(let x=0;x<y;x++)A+=m[x];o.update(A,l,1)}this.setMode=c,this.setIndex=d,this.render=f,this.renderInstances=p,this.renderMultiDraw=_}function Hp(n){let a={geometries:0,textures:0},o={frame:0,calls:0,triangles:0,points:0,lines:0};function l(h,u,d){switch(o.calls++,u){case n.TRIANGLES:o.triangles+=d*(h/3);break;case n.LINES:o.lines+=d*(h/2);break;case n.LINE_STRIP:o.lines+=d*(h-1);break;case n.LINE_LOOP:o.lines+=d*h;break;case n.POINTS:o.points+=d*h;break;default:Gt("WebGLInfo: Unknown draw mode:",u);break}}function c(){o.calls=0,o.triangles=0,o.points=0,o.lines=0}return{memory:a,render:o,programs:null,autoReset:!0,reset:c,update:l}}function Wp(n,a,o){let l=new WeakMap,c=new ye;function h(u,d,f){let p=u.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=_!==void 0?_.length:0,m=l.get(d);if(m===void 0||m.count!==g){let B=function(){S.dispose(),l.delete(d),d.removeEventListener("dispose",B)};if(m!==void 0)m.texture.dispose();let y=d.morphAttributes.position!==void 0,E=d.morphAttributes.normal!==void 0,A=d.morphAttributes.color!==void 0,x=d.morphAttributes.position||[],v=d.morphAttributes.normal||[],w=d.morphAttributes.color||[],I=0;if(y===!0)I=1;if(E===!0)I=2;if(A===!0)I=3;let R=d.attributes.position.count*I,P=1;if(R>a.maxTextureSize)P=Math.ceil(R/a.maxTextureSize),R=a.maxTextureSize;let N=new Float32Array(R*P*4*g),S=new _r(N,R,P,g);S.type=In,S.needsUpdate=!0;let T=I*4;for(let q=0;q<g;q++){let O=x[q],X=v[q],st=w[q],L=R*P*4*q;for(let j=0;j<O.count;j++){let Z=j*T;if(y===!0)c.fromBufferAttribute(O,j),N[L+Z+0]=c.x,N[L+Z+1]=c.y,N[L+Z+2]=c.z,N[L+Z+3]=0;if(E===!0)c.fromBufferAttribute(X,j),N[L+Z+4]=c.x,N[L+Z+5]=c.y,N[L+Z+6]=c.z,N[L+Z+7]=0;if(A===!0)c.fromBufferAttribute(st,j),N[L+Z+8]=c.x,N[L+Z+9]=c.y,N[L+Z+10]=c.z,N[L+Z+11]=st.itemSize===4?c.w:1}}m={count:g,texture:S,size:new Ut(R,P)},l.set(d,m),d.addEventListener("dispose",B)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)f.getUniforms().setValue(n,"morphTexture",u.morphTexture,o);else{let y=0;for(let A=0;A<p.length;A++)y+=p[A];let E=d.morphTargetsRelative?1:1-y;f.getUniforms().setValue(n,"morphTargetBaseInfluence",E),f.getUniforms().setValue(n,"morphTargetInfluences",p)}f.getUniforms().setValue(n,"morphTargetsTexture",m.texture,o),f.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:h}}function Vp(n,a,o,l,c){let h=new WeakMap;function u(p){let _=c.render.frame,g=p.geometry,m=a.get(p,g);if(h.get(m)!==_)a.update(m),h.set(m,_);if(p.isInstancedMesh){if(p.hasEventListener("dispose",f)===!1)p.addEventListener("dispose",f);if(h.get(p)!==_){if(o.update(p.instanceMatrix,n.ARRAY_BUFFER),p.instanceColor!==null)o.update(p.instanceColor,n.ARRAY_BUFFER);h.set(p,_)}}if(p.isSkinnedMesh){let y=p.skeleton;if(h.get(y)!==_)y.update(),h.set(y,_)}return m}function d(){h=new WeakMap}function f(p){let _=p.target;if(_.removeEventListener("dispose",f),l.releaseStatesOfObject(_),o.remove(_.instanceMatrix),_.instanceColor!==null)o.remove(_.instanceColor)}return{update:u,dispose:d}}var Xp={[va]:"LINEAR_TONE_MAPPING",[ya]:"REINHARD_TONE_MAPPING",[Sa]:"CINEON_TONE_MAPPING",[as]:"ACES_FILMIC_TONE_MAPPING",[ba]:"AGX_TONE_MAPPING",[Ea]:"NEUTRAL_TONE_MAPPING",[Ma]:"CUSTOM_TONE_MAPPING"};function qp(n,a,o,l,c,h){let u=new sn(a,o,{type:n,depthBuffer:c,stencilBuffer:h,samples:l?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),d=null,f=null,p=null,_=new Ge;_.setAttribute("position",new Le([-1,3,0,-1,-1,0,3,-1,0],3)),_.setAttribute("uv",new Le([0,2,0,0,2,0],2));let g=new Ao({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new De(_,g),y=new ko(-1,1,1,-1,0,1),E=null,A=null,x=!1,v,w=null,I=[],R=!1;this.setSize=function(P,N){if(u.setSize(P,N),d!==null)d.setSize(P,N);if(f!==null)f.setSize(P,N);for(let S=0;S<I.length;S++){let T=I[S];if(T.setSize)T.setSize(P,N)}},this.setEffects=function(P){I=P,R=I.length>0&&I[0].isRenderPass===!0;let{width:N,height:S}=u;if(I.length>0&&d===null)d=new sn(N,S,{type:_n,depthBuffer:!1,stencilBuffer:!1}),f=new sn(N,S,{type:_n,depthBuffer:!1,stencilBuffer:!1});let T=c===!0&&I.some((B)=>B.needsDepthTexture===!0);if(T!==(u.depthTexture!==null)){if(T===!0&&p===null){if(p=new Zn(N,S),h===!0)p.format=Vn,p.type=si}u.dispose(),u.depthTexture=T?p:null,u.resolveDepthBuffer=T,u.storeMultisampledDepthBuffer=T}for(let B=0;B<I.length;B++){let q=I[B];if(q.setSize)q.setSize(N,S);if(T&&q.needsDepthTexture===!0&&q.setDepthTexture)q.setDepthTexture(p)}},this.begin=function(P,N){if(x)return!1;if(P.toneMapping===gn&&I.length===0)return!1;if(w=N,N!==null){let{width:S,height:T}=N;if(u.width!==S||u.height!==T)this.setSize(S,T)}if(R===!1)P.setRenderTarget(u);return v=P.toneMapping,P.toneMapping=gn,!0},this.hasRenderPass=function(){return R},this.end=function(P,N){P.toneMapping=v,x=!0;let S=u,T=d;for(let B=0;B<I.length;B++){let q=I[B];if(q.enabled===!1)continue;if(q.render(P,T,S,N),q.needsSwap!==!1)S=T,T=T===d?f:d}if(E!==P.outputColorSpace||A!==P.toneMapping){if(E=P.outputColorSpace,A=P.toneMapping,g.defines={},ne.getTransfer(E)===fe)g.defines.SRGB_TRANSFER="";let B=Xp[A];if(B)g.defines[B]="";g.needsUpdate=!0}g.uniforms.tDiffuse.value=S.texture,P.setRenderTarget(w),P.render(m,y),w=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){if(u.dispose(),d!==null)d.dispose();if(f!==null)f.dispose();_.dispose(),g.dispose()}}var Mh=new Pe,bh=new Zn(1,1),Eh=new Ar(1),Th=new _r,wh=new bo,Ah=new Tr,eh=[],nh=[],ih=new Float32Array(16),sh=new Float32Array(9),rh=new Float32Array(4);function Wi(n,a,o){let l=n[0];if(l<=0||l>0)return n;let c=a*o,h=eh[c];if(h===void 0)h=new Float32Array(c),eh[c]=h;if(a!==0){l.toArray(h,0);for(let u=1,d=0;u!==a;++u)d+=o,n[u].toArray(h,d)}return h}function be(n,a){if(n.length!==a.length)return!1;for(let o=0,l=n.length;o<l;o++)if(n[o]!==a[o])return!1;return!0}function Ee(n,a){for(let o=0,l=a.length;o<l;o++)n[o]=a[o]}function kr(n,a){let o=nh[a];if(o===void 0)o=new Int32Array(a),nh[a]=o;for(let l=0;l!==a;++l)o[l]=n.allocateTextureUnit();return o}function Yp(n,a){let o=this.cache;if(o[0]===a)return;n.uniform1f(this.addr,a),o[0]=a}function Zp(n,a){let o=this.cache;if(a.x!==void 0){if(o[0]!==a.x||o[1]!==a.y)n.uniform2f(this.addr,a.x,a.y),o[0]=a.x,o[1]=a.y}else{if(be(o,a))return;n.uniform2fv(this.addr,a),Ee(o,a)}}function Jp(n,a){let o=this.cache;if(a.x!==void 0){if(o[0]!==a.x||o[1]!==a.y||o[2]!==a.z)n.uniform3f(this.addr,a.x,a.y,a.z),o[0]=a.x,o[1]=a.y,o[2]=a.z}else if(a.r!==void 0){if(o[0]!==a.r||o[1]!==a.g||o[2]!==a.b)n.uniform3f(this.addr,a.r,a.g,a.b),o[0]=a.r,o[1]=a.g,o[2]=a.b}else{if(be(o,a))return;n.uniform3fv(this.addr,a),Ee(o,a)}}function $p(n,a){let o=this.cache;if(a.x!==void 0){if(o[0]!==a.x||o[1]!==a.y||o[2]!==a.z||o[3]!==a.w)n.uniform4f(this.addr,a.x,a.y,a.z,a.w),o[0]=a.x,o[1]=a.y,o[2]=a.z,o[3]=a.w}else{if(be(o,a))return;n.uniform4fv(this.addr,a),Ee(o,a)}}function Kp(n,a){let o=this.cache,l=a.elements;if(l===void 0){if(be(o,a))return;n.uniformMatrix2fv(this.addr,!1,a),Ee(o,a)}else{if(be(o,l))return;rh.set(l),n.uniformMatrix2fv(this.addr,!1,rh),Ee(o,l)}}function jp(n,a){let o=this.cache,l=a.elements;if(l===void 0){if(be(o,a))return;n.uniformMatrix3fv(this.addr,!1,a),Ee(o,a)}else{if(be(o,l))return;sh.set(l),n.uniformMatrix3fv(this.addr,!1,sh),Ee(o,l)}}function Qp(n,a){let o=this.cache,l=a.elements;if(l===void 0){if(be(o,a))return;n.uniformMatrix4fv(this.addr,!1,a),Ee(o,a)}else{if(be(o,l))return;ih.set(l),n.uniformMatrix4fv(this.addr,!1,ih),Ee(o,l)}}function tm(n,a){let o=this.cache;if(o[0]===a)return;n.uniform1i(this.addr,a),o[0]=a}function em(n,a){let o=this.cache;if(a.x!==void 0){if(o[0]!==a.x||o[1]!==a.y)n.uniform2i(this.addr,a.x,a.y),o[0]=a.x,o[1]=a.y}else{if(be(o,a))return;n.uniform2iv(this.addr,a),Ee(o,a)}}function nm(n,a){let o=this.cache;if(a.x!==void 0){if(o[0]!==a.x||o[1]!==a.y||o[2]!==a.z)n.uniform3i(this.addr,a.x,a.y,a.z),o[0]=a.x,o[1]=a.y,o[2]=a.z}else{if(be(o,a))return;n.uniform3iv(this.addr,a),Ee(o,a)}}function im(n,a){let o=this.cache;if(a.x!==void 0){if(o[0]!==a.x||o[1]!==a.y||o[2]!==a.z||o[3]!==a.w)n.uniform4i(this.addr,a.x,a.y,a.z,a.w),o[0]=a.x,o[1]=a.y,o[2]=a.z,o[3]=a.w}else{if(be(o,a))return;n.uniform4iv(this.addr,a),Ee(o,a)}}function sm(n,a){let o=this.cache;if(o[0]===a)return;n.uniform1ui(this.addr,a),o[0]=a}function rm(n,a){let o=this.cache;if(a.x!==void 0){if(o[0]!==a.x||o[1]!==a.y)n.uniform2ui(this.addr,a.x,a.y),o[0]=a.x,o[1]=a.y}else{if(be(o,a))return;n.uniform2uiv(this.addr,a),Ee(o,a)}}function am(n,a){let o=this.cache;if(a.x!==void 0){if(o[0]!==a.x||o[1]!==a.y||o[2]!==a.z)n.uniform3ui(this.addr,a.x,a.y,a.z),o[0]=a.x,o[1]=a.y,o[2]=a.z}else{if(be(o,a))return;n.uniform3uiv(this.addr,a),Ee(o,a)}}function om(n,a){let o=this.cache;if(a.x!==void 0){if(o[0]!==a.x||o[1]!==a.y||o[2]!==a.z||o[3]!==a.w)n.uniform4ui(this.addr,a.x,a.y,a.z,a.w),o[0]=a.x,o[1]=a.y,o[2]=a.z,o[3]=a.w}else{if(be(o,a))return;n.uniform4uiv(this.addr,a),Ee(o,a)}}function Gr(n){if(n.version===0)n.compareFunction=fo,n.needsUpdate=!0;return n}function lm(n,a,o){let l=this.cache,c=o.allocateTextureUnit();if(l[0]!==c)n.uniform1i(this.addr,c),l[0]=c;let h;if(this.type===n.SAMPLER_2D_SHADOW)h=Gr(bh);else h=Mh;o.setTexture2D(a||h,c)}function cm(n,a,o){let l=this.cache,c=o.allocateTextureUnit();if(l[0]!==c)n.uniform1i(this.addr,c),l[0]=c;o.setTexture3D(a||wh,c)}function hm(n,a,o){let l=this.cache,c=o.allocateTextureUnit();if(l[0]!==c)n.uniform1i(this.addr,c),l[0]=c;let h;if(this.type===n.SAMPLER_CUBE_SHADOW)h=Gr(Eh);else h=Ah;o.setTextureCube(a||h,c)}function um(n,a,o){let l=this.cache,c=o.allocateTextureUnit();if(l[0]!==c)n.uniform1i(this.addr,c),l[0]=c;o.setTexture2DArray(a||Th,c)}function dm(n){switch(n){case 5126:return Yp;case 35664:return Zp;case 35665:return Jp;case 35666:return $p;case 35674:return Kp;case 35675:return jp;case 35676:return Qp;case 5124:case 35670:return tm;case 35667:case 35671:return em;case 35668:case 35672:return nm;case 35669:case 35673:return im;case 5125:return sm;case 36294:return rm;case 36295:return am;case 36296:return om;case 35678:case 36198:case 36298:case 36306:case 35682:return lm;case 35679:case 36299:case 36307:return cm;case 35680:case 36300:case 36308:case 36293:return hm;case 36289:case 36303:case 36311:case 36292:return um}}function fm(n,a){n.uniform1fv(this.addr,a)}function pm(n,a){let o=Wi(a,this.size,2);n.uniform2fv(this.addr,o)}function mm(n,a){let o=Wi(a,this.size,3);n.uniform3fv(this.addr,o)}function gm(n,a){let o=Wi(a,this.size,4);n.uniform4fv(this.addr,o)}function _m(n,a){let o=Wi(a,this.size,4);n.uniformMatrix2fv(this.addr,!1,o)}function xm(n,a){let o=Wi(a,this.size,9);n.uniformMatrix3fv(this.addr,!1,o)}function vm(n,a){let o=Wi(a,this.size,16);n.uniformMatrix4fv(this.addr,!1,o)}function ym(n,a){n.uniform1iv(this.addr,a)}function Sm(n,a){n.uniform2iv(this.addr,a)}function Mm(n,a){n.uniform3iv(this.addr,a)}function bm(n,a){n.uniform4iv(this.addr,a)}function Em(n,a){n.uniform1uiv(this.addr,a)}function Tm(n,a){n.uniform2uiv(this.addr,a)}function wm(n,a){n.uniform3uiv(this.addr,a)}function Am(n,a){n.uniform4uiv(this.addr,a)}function Rm(n,a,o){let l=this.cache,c=a.length,h=kr(o,c);if(!be(l,h))n.uniform1iv(this.addr,h),Ee(l,h);let u;if(this.type===n.SAMPLER_2D_SHADOW)u=Gr(bh);else u=Mh;for(let d=0;d!==c;++d)o.setTexture2D(a[d]||u,h[d])}function Cm(n,a,o){let l=this.cache,c=a.length,h=kr(o,c);if(!be(l,h))n.uniform1iv(this.addr,h),Ee(l,h);for(let u=0;u!==c;++u)o.setTexture3D(a[u]||wh,h[u])}function Pm(n,a,o){let l=this.cache,c=a.length,h=kr(o,c);if(!be(l,h))n.uniform1iv(this.addr,h),Ee(l,h);let u;if(this.type===n.SAMPLER_CUBE_SHADOW)u=Gr(Eh);else u=Ah;for(let d=0;d!==c;++d)o.setTextureCube(a[d]||u,h[d])}function Im(n,a,o){let l=this.cache,c=a.length,h=kr(o,c);if(!be(l,h))n.uniform1iv(this.addr,h),Ee(l,h);for(let u=0;u!==c;++u)o.setTexture2DArray(a[u]||Th,h[u])}function Lm(n){switch(n){case 5126:return fm;case 35664:return pm;case 35665:return mm;case 35666:return gm;case 35674:return _m;case 35675:return xm;case 35676:return vm;case 5124:case 35670:return ym;case 35667:case 35671:return Sm;case 35668:case 35672:return Mm;case 35669:case 35673:return bm;case 5125:return Em;case 36294:return Tm;case 36295:return wm;case 36296:return Am;case 35678:case 36198:case 36298:case 36306:case 35682:return Rm;case 35679:case 36299:case 36307:return Cm;case 35680:case 36300:case 36308:case 36293:return Pm;case 36289:case 36303:case 36311:case 36292:return Im}}class Rh{constructor(n,a,o){this.id=n,this.addr=o,this.cache=[],this.type=a.type,this.setValue=dm(a.type)}}class Ch{constructor(n,a,o){this.id=n,this.addr=o,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=Lm(a.type)}}class Ph{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,a,o){let l=this.seq;for(let c=0,h=l.length;c!==h;++c){let u=l[c];u.setValue(n,a[u.id],o)}}}var Xo=/(\w+)(\])?(\[|\.)?/g;function ah(n,a){n.seq.push(a),n.map[a.id]=a}function Dm(n,a,o){let l=n.name,c=l.length;Xo.lastIndex=0;while(!0){let h=Xo.exec(l),u=Xo.lastIndex,d=h[1],f=h[2]==="]",p=h[3];if(f)d=d|0;if(p===void 0||p==="["&&u+2===c){ah(o,p===void 0?new Rh(d,n,a):new Ch(d,n,a));break}else{let g=o.map[d];if(g===void 0)g=new Ph(d),ah(o,g);o=g}}}class Ts{constructor(n,a){this.seq=[],this.map={};let o=n.getProgramParameter(a,n.ACTIVE_UNIFORMS);for(let h=0;h<o;++h){let u=n.getActiveUniform(a,h),d=n.getUniformLocation(a,u.name);Dm(u,d,this)}let l=[],c=[];for(let h of this.seq)if(h.type===n.SAMPLER_2D_SHADOW||h.type===n.SAMPLER_CUBE_SHADOW||h.type===n.SAMPLER_2D_ARRAY_SHADOW)l.push(h);else c.push(h);if(l.length>0)this.seq=l.concat(c)}setValue(n,a,o,l){let c=this.map[a];if(c!==void 0)c.setValue(n,o,l)}setOptional(n,a,o){let l=a[o];if(l!==void 0)this.setValue(n,o,l)}static upload(n,a,o,l){for(let c=0,h=a.length;c!==h;++c){let u=a[c],d=o[u.id];if(d.needsUpdate!==!1)u.setValue(n,d.value,l)}}static seqWithValue(n,a){let o=[];for(let l=0,c=n.length;l!==c;++l){let h=n[l];if(h.id in a)o.push(h)}return o}}function oh(n,a,o){let l=n.createShader(a);return n.shaderSource(l,o),n.compileShader(l),l}var Nm=37297,Um=0;function Fm(n,a){let o=n.split(`
`),l=[],c=Math.max(a-6,0),h=Math.min(a+6,o.length);for(let u=c;u<h;u++){let d=u+1;l.push(`${d===a?">":" "} ${d}: ${o[u]}`)}return l.join(`
`)}var lh=new Wt;function Om(n){ne._getMatrix(lh,ne.workingColorSpace,n);let a=`mat3( ${lh.elements.map((o)=>o.toFixed(4))} )`;switch(ne.getTransfer(n)){case co:return[a,"LinearTransferOETF"];case fe:return[a,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",n),[a,"LinearTransferOETF"]}}function ch(n,a,o){let l=n.getShaderParameter(a,n.COMPILE_STATUS),h=(n.getShaderInfoLog(a)||"").trim();if(l&&h==="")return"";let u=/ERROR: 0:(\d+)/.exec(h);if(u){let d=parseInt(u[1]);return o.toUpperCase()+`

`+h+`

`+Fm(n.getShaderSource(a),d)}else return h}function Bm(n,a){let o=Om(a);return[`vec4 ${n}( vec4 value ) {`,`	return ${o[1]}( vec4( ${o[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var zm={[va]:"Linear",[ya]:"Reinhard",[Sa]:"Cineon",[as]:"ACESFilmic",[ba]:"AgX",[Ea]:"Neutral",[Ma]:"Custom"};function km(n,a){let o=zm[a];if(o===void 0)return zt("WebGLProgram: Unsupported toneMapping:",a),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+n+"( vec3 color ) { return "+o+"ToneMapping( color ); }"}var Or=new z;function Gm(){ne.getLuminanceCoefficients(Or);let n=Or.x.toFixed(4),a=Or.y.toFixed(4),o=Or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${a}, ${o} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Hm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Es).join(`
`)}function Wm(n){let a=[];for(let o in n){let l=n[o];if(l===!1)continue;a.push("#define "+o+" "+l)}return a.join(`
`)}function Vm(n,a){let o={},l=n.getProgramParameter(a,n.ACTIVE_ATTRIBUTES);for(let c=0;c<l;c++){let h=n.getActiveAttrib(a,c),u=h.name,d=1;if(h.type===n.FLOAT_MAT2)d=2;if(h.type===n.FLOAT_MAT3)d=3;if(h.type===n.FLOAT_MAT4)d=4;o[u]={type:h.type,location:n.getAttribLocation(a,u),locationSize:d}}return o}function Es(n){return n!==""}function hh(n,a){let o=a.numSpotLightShadows+a.numSpotLightMaps-a.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,a.numSunLights).replace(/NUM_DIR_LIGHTS/g,a.numDirLights).replace(/NUM_SPOT_LIGHTS/g,a.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,a.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,o).replace(/NUM_RECT_AREA_LIGHTS/g,a.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,a.numPointLights).replace(/NUM_HEMI_LIGHTS/g,a.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,a.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,a.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,a.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,a.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,a.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,a.numLightProbeGrids)}function uh(n,a){return n.replace(/NUM_CLIPPING_PLANES/g,a.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,a.numClippingPlanes-a.numClipIntersection)}var Xm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yo(n){return n.replace(Xm,qm)}function qm(n,a){let o=jt[a];if(o===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+a+">");return Yo(o)}var Ym=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dh(n){return n.replace(Ym,Zm)}function Zm(n,a,o,l){let c="";for(let h=parseInt(a);h<parseInt(o);h++)c+=l.replace(/\[\s*i\s*\]/g,"[ "+h+" ]").replace(/UNROLLED_LOOP_INDEX/g,h);return c}function fh(n){let a=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;if(n.precision==="highp")a+=`
#define HIGH_PRECISION`;else if(n.precision==="mediump")a+=`
#define MEDIUM_PRECISION`;else if(n.precision==="lowp")a+=`
#define LOW_PRECISION`;return a}var Jm={[ss]:"SHADOWMAP_TYPE_PCF",[Fi]:"SHADOWMAP_TYPE_VSM"};function $m(n){return Jm[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Km={[zi]:"ENVMAP_MODE_REFRACTION"};function jm(n){if(n.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Km[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Qm={[yc]:"ENVMAP_BLENDING_MULTIPLY",[Sc]:"ENVMAP_BLENDING_MIX",[Mc]:"ENVMAP_BLENDING_ADD"};function tg(n){if(n.envMap===!1)return"ENVMAP_BLENDING_NONE";return Qm[n.combine]||"ENVMAP_BLENDING_NONE"}function eg(n,a,o,l){let c=n.getContext(),{defines:h,vertexShader:u,fragmentShader:d}=o,f=$m(o),p=o.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",_=jm(o),g=tg(o),m=Hm(o),y=Wm(h),E=c.createProgram(),A,x,v=o.glslVersion?"#version "+o.glslVersion+`
`:"";if(o.isRawShaderMaterial){if(A=["#define SHADER_TYPE "+o.shaderType,"#define SHADER_NAME "+o.shaderName,y].filter(Es).join(`
`),A.length>0)A+=`
`;if(x=["#define SHADER_TYPE "+o.shaderType,"#define SHADER_NAME "+o.shaderName,y].filter(Es).join(`
`),x.length>0)x+=`
`}else A=[fh(o),"#define SHADER_TYPE "+o.shaderType,"#define SHADER_NAME "+o.shaderName,y,o.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",o.batching?"#define USE_BATCHING":"",o.batchingColor?"#define USE_BATCHING_COLOR":"",o.instancing?"#define USE_INSTANCING":"",o.instancingColor?"#define USE_INSTANCING_COLOR":"",o.instancingMorph?"#define USE_INSTANCING_MORPH":"",o.useFog&&o.fog?"#define USE_FOG":"",o.useFog&&o.fogExp2?"#define FOG_EXP2":"",o.map?"#define USE_MAP":"",o.envMap?"#define USE_ENVMAP":"",o.envMap?"#define "+_:"",o.lightMap?"#define USE_LIGHTMAP":"",o.aoMap?"#define USE_AOMAP":"",o.bumpMap?"#define USE_BUMPMAP":"",o.normalMap?"#define USE_NORMALMAP":"",o.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",o.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",o.displacementMap?"#define USE_DISPLACEMENTMAP":"",o.emissiveMap?"#define USE_EMISSIVEMAP":"",o.anisotropy?"#define USE_ANISOTROPY":"",o.anisotropyMap?"#define USE_ANISOTROPYMAP":"",o.clearcoatMap?"#define USE_CLEARCOATMAP":"",o.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",o.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",o.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",o.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",o.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",o.specularMap?"#define USE_SPECULARMAP":"",o.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",o.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",o.roughnessMap?"#define USE_ROUGHNESSMAP":"",o.metalnessMap?"#define USE_METALNESSMAP":"",o.alphaMap?"#define USE_ALPHAMAP":"",o.alphaHash?"#define USE_ALPHAHASH":"",o.transmission?"#define USE_TRANSMISSION":"",o.transmissionMap?"#define USE_TRANSMISSIONMAP":"",o.thicknessMap?"#define USE_THICKNESSMAP":"",o.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",o.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",o.mapUv?"#define MAP_UV "+o.mapUv:"",o.alphaMapUv?"#define ALPHAMAP_UV "+o.alphaMapUv:"",o.lightMapUv?"#define LIGHTMAP_UV "+o.lightMapUv:"",o.aoMapUv?"#define AOMAP_UV "+o.aoMapUv:"",o.emissiveMapUv?"#define EMISSIVEMAP_UV "+o.emissiveMapUv:"",o.bumpMapUv?"#define BUMPMAP_UV "+o.bumpMapUv:"",o.normalMapUv?"#define NORMALMAP_UV "+o.normalMapUv:"",o.displacementMapUv?"#define DISPLACEMENTMAP_UV "+o.displacementMapUv:"",o.metalnessMapUv?"#define METALNESSMAP_UV "+o.metalnessMapUv:"",o.roughnessMapUv?"#define ROUGHNESSMAP_UV "+o.roughnessMapUv:"",o.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+o.anisotropyMapUv:"",o.clearcoatMapUv?"#define CLEARCOATMAP_UV "+o.clearcoatMapUv:"",o.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+o.clearcoatNormalMapUv:"",o.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+o.clearcoatRoughnessMapUv:"",o.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+o.diffuseRoughnessMapUv:"",o.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+o.iridescenceMapUv:"",o.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+o.iridescenceThicknessMapUv:"",o.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+o.sheenColorMapUv:"",o.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+o.sheenRoughnessMapUv:"",o.specularMapUv?"#define SPECULARMAP_UV "+o.specularMapUv:"",o.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+o.specularColorMapUv:"",o.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+o.specularIntensityMapUv:"",o.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+o.transmissionMapUv:"",o.thicknessMapUv?"#define THICKNESSMAP_UV "+o.thicknessMapUv:"",o.vertexTangents&&o.flatShading===!1?"#define USE_TANGENT":"",o.vertexNormals?"#define HAS_NORMAL":"",o.vertexColors?"#define USE_COLOR":"",o.vertexAlphas?"#define USE_COLOR_ALPHA":"",o.vertexUv1s?"#define USE_UV1":"",o.vertexUv2s?"#define USE_UV2":"",o.vertexUv3s?"#define USE_UV3":"",o.pointsUvs?"#define USE_POINTS_UV":"",o.flatShading?"#define FLAT_SHADED":"",o.skinning?"#define USE_SKINNING":"",o.morphTargets?"#define USE_MORPHTARGETS":"",o.morphNormals&&o.flatShading===!1?"#define USE_MORPHNORMALS":"",o.morphColors?"#define USE_MORPHCOLORS":"",o.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+o.morphTextureStride:"",o.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+o.morphTargetsCount:"",o.doubleSided?"#define DOUBLE_SIDED":"",o.flipSided?"#define FLIP_SIDED":"",o.shadowMapEnabled?"#define USE_SHADOWMAP":"",o.shadowMapEnabled?"#define "+f:"",o.sizeAttenuation?"#define USE_SIZEATTENUATION":"",o.numLightProbes>0?"#define USE_LIGHT_PROBES":"",o.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",o.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Es).join(`
`),x=[fh(o),"#define SHADER_TYPE "+o.shaderType,"#define SHADER_NAME "+o.shaderName,y,o.useFog&&o.fog?"#define USE_FOG":"",o.useFog&&o.fogExp2?"#define FOG_EXP2":"",o.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",o.map?"#define USE_MAP":"",o.matcap?"#define USE_MATCAP":"",o.envMap?"#define USE_ENVMAP":"",o.envMap?"#define "+p:"",o.envMap?"#define "+_:"",o.envMap?"#define "+g:"",o.envMapPMREM?"#define ENVMAP_MAX_LOD "+o.envMapMaxLod+".0":"",o.envMapPMREM?"#define ENVMAP_SIZE "+o.envMapSize+".0":"",o.lightMap?"#define USE_LIGHTMAP":"",o.aoMap?"#define USE_AOMAP":"",o.bumpMap?"#define USE_BUMPMAP":"",o.normalMap?"#define USE_NORMALMAP":"",o.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",o.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",o.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",o.emissiveMap?"#define USE_EMISSIVEMAP":"",o.anisotropy?"#define USE_ANISOTROPY":"",o.anisotropyMap?"#define USE_ANISOTROPYMAP":"",o.clearcoat?"#define USE_CLEARCOAT":"",o.clearcoatMap?"#define USE_CLEARCOATMAP":"",o.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",o.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",o.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",o.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",o.dispersion?"#define USE_DISPERSION":"",o.retroreflection?"#define USE_RETROREFLECTION":"",o.iridescence?"#define USE_IRIDESCENCE":"",o.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",o.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",o.specularMap?"#define USE_SPECULARMAP":"",o.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",o.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",o.roughnessMap?"#define USE_ROUGHNESSMAP":"",o.metalnessMap?"#define USE_METALNESSMAP":"",o.alphaMap?"#define USE_ALPHAMAP":"",o.alphaTest?"#define USE_ALPHATEST":"",o.alphaHash?"#define USE_ALPHAHASH":"",o.sheen?"#define USE_SHEEN":"",o.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",o.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",o.transmission?"#define USE_TRANSMISSION":"",o.transmissionMap?"#define USE_TRANSMISSIONMAP":"",o.thicknessMap?"#define USE_THICKNESSMAP":"",o.vertexTangents&&o.flatShading===!1?"#define USE_TANGENT":"",o.vertexColors||o.instancingColor?"#define USE_COLOR":"",o.vertexAlphas||o.batchingColor?"#define USE_COLOR_ALPHA":"",o.vertexUv1s?"#define USE_UV1":"",o.vertexUv2s?"#define USE_UV2":"",o.vertexUv3s?"#define USE_UV3":"",o.pointsUvs?"#define USE_POINTS_UV":"",o.gradientMap?"#define USE_GRADIENTMAP":"",o.flatShading?"#define FLAT_SHADED":"",o.doubleSided?"#define DOUBLE_SIDED":"",o.flipSided?"#define FLIP_SIDED":"",o.shadowMapEnabled?"#define USE_SHADOWMAP":"",o.shadowMapEnabled?"#define "+f:"",o.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",o.numLightProbes>0?"#define USE_LIGHT_PROBES":"",o.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",o.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",o.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",o.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",o.toneMapping!==gn?"#define TONE_MAPPING":"",o.toneMapping!==gn?jt.tonemapping_pars_fragment:"",o.toneMapping!==gn?km("toneMapping",o.toneMapping):"",o.dithering?"#define DITHERING":"",o.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Bm("linearToOutputTexel",o.outputColorSpace),Gm(),o.useDepthPacking?"#define DEPTH_PACKING "+o.depthPacking:"",`
`].filter(Es).join(`
`);if(u=Yo(u),u=hh(u,o),u=uh(u,o),d=Yo(d),d=hh(d,o),d=uh(d,o),u=dh(u),d=dh(d),o.isRawShaderMaterial!==!0)v=`#version 300 es
`,A=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,x=["#define varying in",o.glslVersion===po?"":"layout(location = 0) out highp vec4 pc_fragColor;",o.glslVersion===po?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x;let w=v+A+u,I=v+x+d,R=oh(c,c.VERTEX_SHADER,w),P=oh(c,c.FRAGMENT_SHADER,I);if(c.attachShader(E,R),c.attachShader(E,P),o.index0AttributeName!==void 0)c.bindAttribLocation(E,0,o.index0AttributeName);else if(o.hasPositionAttribute===!0)c.bindAttribLocation(E,0,"position");c.linkProgram(E);function N(q){if(n.debug.checkShaderErrors){let O=c.getProgramInfoLog(E)||"",X=c.getShaderInfoLog(R)||"",st=c.getShaderInfoLog(P)||"",L=O.trim(),j=X.trim(),Z=st.trim(),H=!0,ut=!0;if(c.getProgramParameter(E,c.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError==="function")n.debug.onShaderError(c,E,R,P);else{let J=ch(c,R,"vertex"),nt=ch(c,P,"fragment");Gt("WebGLProgram: Shader Error "+c.getError()+" - VALIDATE_STATUS "+c.getProgramParameter(E,c.VALIDATE_STATUS)+`

Material Name: `+q.name+`
Material Type: `+q.type+`

Program Info Log: `+L+`
`+J+`
`+nt)}else if(L!=="")zt("WebGLProgram: Program Info Log:",L);else if(j===""||Z==="")ut=!1;if(ut)q.diagnostics={runnable:H,programLog:L,vertexShader:{log:j,prefix:A},fragmentShader:{log:Z,prefix:x}}}c.deleteShader(R),c.deleteShader(P),S=new Ts(c,E),T=Vm(c,E)}let S;this.getUniforms=function(){if(S===void 0)N(this);return S};let T;this.getAttributes=function(){if(T===void 0)N(this);return T};let B=o.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(B===!1)B=c.getProgramParameter(E,Nm);return B},this.destroy=function(){l.releaseStatesOfProgram(this),c.deleteProgram(E),this.program=void 0},this.type=o.shaderType,this.name=o.shaderName,this.id=Um++,this.cacheKey=a,this.usedTimes=1,this.program=E,this.vertexShader=R,this.fragmentShader=P,this}var ng=0;class Ih{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,a,o){let l=this._getShaderCacheForMaterial(n);if(l.has(a)===!1)l.add(a),a.usedTimes++;if(l.has(o)===!1)l.add(o),o.usedTimes++;return this}remove(n){let a=this.materialCache.get(n);for(let o of a)if(o.usedTimes--,o.usedTimes===0)this.shaderCache.delete(o.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){let a=this.materialCache,o=a.get(n);if(o===void 0)o=new Set,a.set(n,o);return o}_getShaderStage(n){let a=this.shaderCache,o=a.get(n);if(o===void 0)o=new Lh(n),a.set(n,o);return o}}class Lh{constructor(n){this.id=ng++,this.code=n,this.usedTimes=0}}function ig(n){return n===ri||n===pr||n===mr}function sg(n,a,o,l,c,h){let u=new us,d=new Ih,f=new Set,p=[],_=new Map,g=l.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){if(f.add(S),S===0)return"uv";return`uv${S}`}function E(S,T,B,q,O,X){let st=q.fog,L=O.geometry,j=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?q.environment:null,Z=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,H=a.get(S.envMap||j,Z),ut=m[S.type],J=l.precision;if(S.precision!==null){if(J=l.getMaxPrecision(S.precision),J!==S.precision)zt("WebGLProgram.getParameters:",S.precision,"not supported, using",J,"instead.")}let nt=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ot=nt!==void 0?nt.length:0,Pt=0;if(L.morphAttributes.position!==void 0)Pt=1;if(L.morphAttributes.normal!==void 0)Pt=2;if(L.morphAttributes.color!==void 0)Pt=3;let et,at,Et,Lt;if(ut){let St=Sn[ut];et=St.vertexShader,at=St.fragmentShader}else{et=S.vertexShader,at=S.fragmentShader;let St=d.getVertexShaderStage(S),he=d.getFragmentShaderStage(S);d.update(S,St,he),Et=St.id,Lt=he.id}let Nt=n.getRenderTarget(),wt=n.state.buffers.depth.getReversed(),ie=O.isInstancedMesh===!0,Jt=O.isBatchedMesh===!0,Vt=!!S.map,ce=!!S.matcap,Zt=!!H,_e=Zt&&H.isPMREMTexture===!0,xe=!!S.aoMap,we=!!S.lightMap,We=!!S.bumpMap&&S.wireframe===!1,ct=!!S.normalMap,Mt=!!S.displacementMap,Tt=!!S.emissiveMap,kt=!!S.metalnessMap,Ht=!!S.roughnessMap,F=S.anisotropy>0,ge=S.clearcoat>0,Kt=S.diffuseRoughness>0,pe=S.dispersion>0,pt=S.retroreflectivity>0,re=S.iridescence>0,Ft=S.sheen>0,Xt=S.transmission>0,Ue=F&&!!S.anisotropyMap,C=ge&&!!S.clearcoatMap,M=ge&&!!S.clearcoatNormalMap,k=ge&&!!S.clearcoatRoughnessMap,rt=Kt&&!!S.diffuseRoughnessMap,it=re&&!!S.iridescenceMap,dt=re&&!!S.iridescenceThicknessMap,gt=Ft&&!!S.sheenColorMap,Y=Ft&&!!S.sheenRoughnessMap,tt=!!S.specularMap,ft=!!S.specularColorMap,D=!!S.specularIntensityMap,Q=Xt&&!!S.transmissionMap,K=Xt&&!!S.thicknessMap,lt=!!S.gradientMap,ht=!!S.alphaMap,xt=S.alphaTest>0,Ot=!!S.alphaHash,Dt=!!S.extensions,yt=gn;if(S.toneMapped){if(Nt===null||Nt.isXRRenderTarget===!0)yt=n.toneMapping}let Bt=_e?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,$t={shaderID:ut,shaderType:S.type,shaderName:S.name,vertexShader:et,fragmentShader:at,defines:S.defines,customVertexShaderID:Et,customFragmentShaderID:Lt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:J,batching:Jt,batchingColor:Jt&&O._colorsTexture!==null,instancing:ie,instancingColor:ie&&O.instanceColor!==null,instancingMorph:ie&&O.morphTexture!==null,outputColorSpace:Nt===null?n.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:Vt,matcap:ce,envMap:Zt,envMapMode:Zt&&H.mapping,envMapPMREM:_e,envMapMaxLod:_e?Bt.length-1:null,envMapSize:_e?Bt[0].width:null,aoMap:xe,lightMap:we,bumpMap:We,normalMap:ct,displacementMap:Mt,emissiveMap:Tt,normalMapObjectSpace:ct&&S.normalMapType===Dc,normalMapTangentSpace:ct&&S.normalMapType===oo,packedNormalMap:ct&&S.normalMapType===oo&&ig(S.normalMap.format),metalnessMap:kt,roughnessMap:Ht,anisotropy:F,anisotropyMap:Ue,clearcoat:ge,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:Kt,diffuseRoughnessMap:rt,dispersion:pe,retroreflection:pt,iridescence:re,iridescenceMap:it,iridescenceThicknessMap:dt,sheen:Ft,sheenColorMap:gt,sheenRoughnessMap:Y,specularMap:tt,specularColorMap:ft,specularIntensityMap:D,transmission:Xt,transmissionMap:Q,thicknessMap:K,gradientMap:lt,opaque:S.transparent===!1&&S.blending===rs&&S.alphaToCoverage===!1,alphaMap:ht,alphaTest:xt,alphaHash:Ot,combine:S.combine,mapUv:Vt&&y(S.map.channel),aoMapUv:xe&&y(S.aoMap.channel),lightMapUv:we&&y(S.lightMap.channel),bumpMapUv:We&&y(S.bumpMap.channel),normalMapUv:ct&&y(S.normalMap.channel),displacementMapUv:Mt&&y(S.displacementMap.channel),emissiveMapUv:Tt&&y(S.emissiveMap.channel),metalnessMapUv:kt&&y(S.metalnessMap.channel),roughnessMapUv:Ht&&y(S.roughnessMap.channel),anisotropyMapUv:Ue&&y(S.anisotropyMap.channel),clearcoatMapUv:C&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:M&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&y(S.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&y(S.diffuseRoughnessMap.channel),iridescenceMapUv:it&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:Y&&y(S.sheenRoughnessMap.channel),specularMapUv:tt&&y(S.specularMap.channel),specularColorMapUv:ft&&y(S.specularColorMap.channel),specularIntensityMapUv:D&&y(S.specularIntensityMap.channel),transmissionMapUv:Q&&y(S.transmissionMap.channel),thicknessMapUv:K&&y(S.thicknessMap.channel),alphaMapUv:ht&&y(S.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ct||F),vertexNormals:!!L.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!L.attributes.uv&&(Vt||ht),fog:!!st,useFog:S.fog===!0,fogExp2:!!st&&st.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||L.attributes.normal===void 0&&ct===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:wt,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:Pt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:X.filter((St)=>St.texture!==null).length,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:yt,decodeVideoTexture:Vt&&S.map.isVideoTexture===!0&&ne.getTransfer(S.map.colorSpace)===fe,decodeVideoTextureEmissive:Tt&&S.emissiveMap.isVideoTexture===!0&&ne.getTransfer(S.emissiveMap.colorSpace)===fe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===tn,flipSided:S.side===ke,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Dt&&S.extensions.clipCullDistance===!0&&o.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&S.extensions.multiDraw===!0||Jt)&&o.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:o.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return $t.vertexUv1s=f.has(1),$t.vertexUv2s=f.has(2),$t.vertexUv3s=f.has(3),f.clear(),$t}function A(S){let T=[];if(S.shaderID)T.push(S.shaderID);else T.push(S.customVertexShaderID),T.push(S.customFragmentShaderID);if(S.defines!==void 0)for(let B in S.defines)T.push(B),T.push(S.defines[B]);if(S.isRawShaderMaterial===!1)x(T,S),v(T,S),T.push(n.outputColorSpace);return T.push(S.customProgramCacheKey),T.join()}function x(S,T){S.push(T.precision),S.push(T.outputColorSpace),S.push(T.envMapMode),S.push(T.envMapPMREM),S.push(T.envMapMaxLod),S.push(T.envMapSize),S.push(T.mapUv),S.push(T.alphaMapUv),S.push(T.lightMapUv),S.push(T.aoMapUv),S.push(T.bumpMapUv),S.push(T.normalMapUv),S.push(T.displacementMapUv),S.push(T.emissiveMapUv),S.push(T.metalnessMapUv),S.push(T.roughnessMapUv),S.push(T.anisotropyMapUv),S.push(T.clearcoatMapUv),S.push(T.clearcoatNormalMapUv),S.push(T.clearcoatRoughnessMapUv),S.push(T.diffuseRoughnessMapUv),S.push(T.iridescenceMapUv),S.push(T.iridescenceThicknessMapUv),S.push(T.sheenColorMapUv),S.push(T.sheenRoughnessMapUv),S.push(T.specularMapUv),S.push(T.specularColorMapUv),S.push(T.specularIntensityMapUv),S.push(T.transmissionMapUv),S.push(T.thicknessMapUv),S.push(T.combine),S.push(T.fogExp2),S.push(T.sizeAttenuation),S.push(T.morphTargetsCount),S.push(T.numSunLights),S.push(T.numDirLights),S.push(T.numPointLights),S.push(T.numSpotLights),S.push(T.numSpotLightMaps),S.push(T.numHemiLights),S.push(T.numRectAreaLights),S.push(T.numSunLightShadows),S.push(T.numDirLightShadows),S.push(T.numPointLightShadows),S.push(T.numSpotLightShadows),S.push(T.numSpotLightShadowsWithMaps),S.push(T.numLightProbes),S.push(T.numLightProbeGrids),S.push(T.shadowMapType),S.push(T.toneMapping),S.push(T.numClippingPlanes),S.push(T.numClipIntersection),S.push(T.depthPacking)}function v(S,T){if(u.disableAll(),T.instancing)u.enable(0);if(T.instancingColor)u.enable(1);if(T.instancingMorph)u.enable(2);if(T.matcap)u.enable(3);if(T.envMap)u.enable(4);if(T.normalMapObjectSpace)u.enable(5);if(T.normalMapTangentSpace)u.enable(6);if(T.clearcoat)u.enable(7);if(T.iridescence)u.enable(8);if(T.alphaTest)u.enable(9);if(T.vertexColors)u.enable(10);if(T.vertexAlphas)u.enable(11);if(T.vertexUv1s)u.enable(12);if(T.vertexUv2s)u.enable(13);if(T.vertexUv3s)u.enable(14);if(T.vertexTangents)u.enable(15);if(T.anisotropy)u.enable(16);if(T.alphaHash)u.enable(17);if(T.batching)u.enable(18);if(T.dispersion)u.enable(19);if(T.retroreflection)u.enable(24);if(T.diffuseRoughness)u.enable(25);if(T.batchingColor)u.enable(20);if(T.gradientMap)u.enable(21);if(T.packedNormalMap)u.enable(22);if(T.vertexNormals)u.enable(23);if(S.push(u.mask),u.disableAll(),T.fog)u.enable(0);if(T.useFog)u.enable(1);if(T.flatShading)u.enable(2);if(T.logarithmicDepthBuffer)u.enable(3);if(T.reversedDepthBuffer)u.enable(4);if(T.skinning)u.enable(5);if(T.morphTargets)u.enable(6);if(T.morphNormals)u.enable(7);if(T.morphColors)u.enable(8);if(T.premultipliedAlpha)u.enable(9);if(T.shadowMapEnabled)u.enable(10);if(T.doubleSided)u.enable(11);if(T.flipSided)u.enable(12);if(T.useDepthPacking)u.enable(13);if(T.dithering)u.enable(14);if(T.transmission)u.enable(15);if(T.sheen)u.enable(16);if(T.opaque)u.enable(17);if(T.pointsUvs)u.enable(18);if(T.decodeVideoTexture)u.enable(19);if(T.decodeVideoTextureEmissive)u.enable(20);if(T.alphaToCoverage)u.enable(21);if(T.numLightProbeGrids>0)u.enable(22);if(T.hasPositionAttribute)u.enable(23);S.push(u.mask)}function w(S){let T=m[S.type],B;if(T){let q=Sn[T];B=Xc.clone(q.uniforms)}else B=S.uniforms;return B}function I(S,T){let B=_.get(T);if(B!==void 0)++B.usedTimes;else B=new eg(n,T,S,c),p.push(B),_.set(T,B);return B}function R(S){if(--S.usedTimes===0){let T=p.indexOf(S);p[T]=p[p.length-1],p.pop(),_.delete(S.cacheKey),S.destroy()}}function P(S){d.remove(S)}function N(){d.dispose()}return{getParameters:E,getProgramCacheKey:A,getUniforms:w,acquireProgram:I,releaseProgram:R,releaseShaderCache:P,programs:p,dispose:N}}function rg(){let n=new WeakMap;function a(u){return n.has(u)}function o(u){let d=n.get(u);if(d===void 0)d={},n.set(u,d);return d}function l(u){n.delete(u)}function c(u,d,f){n.get(u)[d]=f}function h(){n=new WeakMap}return{has:a,get:o,remove:l,update:c,dispose:h}}function ag(n,a){if(n.groupOrder!==a.groupOrder)return n.groupOrder-a.groupOrder;else if(n.renderOrder!==a.renderOrder)return n.renderOrder-a.renderOrder;else if(n.material.id!==a.material.id)return n.material.id-a.material.id;else if(n.materialVariant!==a.materialVariant)return n.materialVariant-a.materialVariant;else if(n.z!==a.z)return n.z-a.z;else return n.id-a.id}function ph(n,a){if(n.groupOrder!==a.groupOrder)return n.groupOrder-a.groupOrder;else if(n.renderOrder!==a.renderOrder)return n.renderOrder-a.renderOrder;else if(n.z!==a.z)return a.z-n.z;else return n.id-a.id}function mh(){let n=[],a=0,o=[],l=[],c=[];function h(){a=0,o.length=0,l.length=0,c.length=0}function u(m){let y=0;if(m.isInstancedMesh)y+=2;if(m.isSkinnedMesh)y+=1;return y}function d(m,y,E,A,x,v){let w=n[a];if(w===void 0)w={id:m.id,object:m,geometry:y,material:E,materialVariant:u(m),groupOrder:A,renderOrder:m.renderOrder,z:x,group:v},n[a]=w;else w.id=m.id,w.object=m,w.geometry=y,w.material=E,w.materialVariant=u(m),w.groupOrder=A,w.renderOrder=m.renderOrder,w.z=x,w.group=v;return a++,w}function f(m,y,E,A,x,v,w){if(w.reversedDepth===!0)x=-x;let I=d(m,y,E,A,x,v);if(E.transmission>0)l.push(I);else if(E.transparent===!0)c.push(I);else o.push(I)}function p(m,y,E,A,x,v){let w=d(m,y,E,A,x,v);if(E.transmission>0)l.unshift(w);else if(E.transparent===!0)c.unshift(w);else o.unshift(w)}function _(m,y){if(o.length>1)o.sort(m||ag);if(l.length>1)l.sort(y||ph);if(c.length>1)c.sort(y||ph)}function g(){for(let m=a,y=n.length;m<y;m++){let E=n[m];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:o,transmissive:l,transparent:c,init:h,push:f,unshift:p,finish:g,sort:_}}function og(){let n=new WeakMap;function a(l,c){let h=n.get(l),u;if(h===void 0)u=new mh,n.set(l,[u]);else if(c>=h.length)u=new mh,h.push(u);else u=h[c];return u}function o(){n=new WeakMap}return{get:a,dispose:o}}function lg(){let n={};return{get:function(a){if(n[a.id]!==void 0)return n[a.id];let o;switch(a.type){case"SunLight":case"DirectionalLight":o={direction:new z,color:new Yt};break;case"SpotLight":o={position:new z,direction:new z,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":o={position:new z,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":o={direction:new z,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":o={color:new Yt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[a.id]=o,o}}}function cg(){let n={};return{get:function(a){if(n[a.id]!==void 0)return n[a.id];let o;switch(a.type){case"SunLight":case"DirectionalLight":o={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":o={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":o={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1000};break}return n[a.id]=o,o}}}var hg=0;function ug(n,a){return(a.castShadow?2:0)-(n.castShadow?2:0)+(a.map?1:0)-(n.map?1:0)}function dg(n){let a=new lg,o=cg(),l={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)l.probe.push(new z);let c=new z,h=new ue,u=new ue;function d(p){let _=0,g=0,m=0;for(let X=0;X<9;X++)l.probe[X].set(0,0,0);let y=0,E=0,A=0,x=0,v=0,w=0,I=0,R=0,P=0,N=0,S=0,T=0,B=0,q=0;p.sort(ug);for(let X=0,st=p.length;X<st;X++){let L=p[X],{color:j,intensity:Z,distance:H}=L,ut=null;if(L.shadow&&L.shadow.map)if(L.shadow.map.texture.format===ri)ut=L.shadow.map.texture;else ut=L.shadow.map.depthTexture||L.shadow.map.texture;if(L.isAmbientLight)_+=j.r*Z,g+=j.g*Z,m+=j.b*Z;else if(L.isLightProbe){for(let J=0;J<9;J++)l.probe[J].addScaledVector(L.sh.coefficients[J],Z);q++}else if(L.isSunLight){let J=a.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let nt=L.shadow,ot=o.get(L);ot.shadowIntensity=nt.intensity,ot.shadowBias=nt.bias,ot.shadowNormalBias=nt.normalBias,ot.shadowRadius=nt.radius,ot.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),l.sunShadow[E]=ot,l.sunShadowMap[E]=ut;let Pt=nt.getViewportCount();for(let et=0;et<Pt;et++)l.sunShadowMatrix[A+et]=nt.getMatrix(et),l.sunShadowCascade[A+et]=nt._cascadeData[et];A+=Pt,E++}l.sun[y]=J,y++}else if(L.isDirectionalLight){let J=a.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let nt=L.shadow,ot=o.get(L);ot.shadowIntensity=nt.intensity,ot.shadowBias=nt.bias,ot.shadowNormalBias=nt.normalBias,ot.shadowRadius=nt.radius,ot.shadowMapSize=nt.mapSize,l.directionalShadow[x]=ot,l.directionalShadowMap[x]=ut,l.directionalShadowMatrix[x]=L.shadow.matrix,P++}l.directional[x]=J,x++}else if(L.isSpotLight){let J=a.get(L);J.position.setFromMatrixPosition(L.matrixWorld),J.color.copy(j).multiplyScalar(Z),J.distance=H,J.coneCos=Math.cos(L.angle),J.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),J.decay=L.decay,l.spot[w]=J;let nt=L.shadow;if(L.map){if(l.spotLightMap[T]=L.map,T++,nt.updateMatrices(L),L.castShadow)B++}if(l.spotLightMatrix[w]=nt.matrix,L.castShadow){let ot=o.get(L);ot.shadowIntensity=nt.intensity,ot.shadowBias=nt.bias,ot.shadowNormalBias=nt.normalBias,ot.shadowRadius=nt.radius,ot.shadowMapSize=nt.mapSize,l.spotShadow[w]=ot,l.spotShadowMap[w]=ut,S++}w++}else if(L.isRectAreaLight){let J=a.get(L);J.color.copy(j).multiplyScalar(Z),J.halfWidth.set(L.width*0.5,0,0),J.halfHeight.set(0,L.height*0.5,0),l.rectArea[I]=J,I++}else if(L.isPointLight){let J=a.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),J.distance=L.distance,J.decay=L.decay,L.castShadow){let nt=L.shadow,ot=o.get(L);ot.shadowIntensity=nt.intensity,ot.shadowBias=nt.bias,ot.shadowNormalBias=nt.normalBias,ot.shadowRadius=nt.radius,ot.shadowMapSize=nt.mapSize,ot.shadowCameraNear=nt.camera.near,ot.shadowCameraFar=nt.camera.far,l.pointShadow[v]=ot,l.pointShadowMap[v]=ut,l.pointShadowMatrix[v]=L.shadow.matrix,N++}l.point[v]=J,v++}else if(L.isHemisphereLight){let J=a.get(L);J.skyColor.copy(L.color).multiplyScalar(Z),J.groundColor.copy(L.groundColor).multiplyScalar(Z),l.hemi[R]=J,R++}}if(I>0)if(n.has("OES_texture_float_linear")===!0)l.rectAreaLTC1=vt.LTC_FLOAT_1,l.rectAreaLTC2=vt.LTC_FLOAT_2;else l.rectAreaLTC1=vt.LTC_HALF_1,l.rectAreaLTC2=vt.LTC_HALF_2;l.ambient[0]=_,l.ambient[1]=g,l.ambient[2]=m;let O=l.hash;if(O.sunLength!==y||O.directionalLength!==x||O.pointLength!==v||O.spotLength!==w||O.rectAreaLength!==I||O.hemiLength!==R||O.numSunShadows!==E||O.numDirectionalShadows!==P||O.numPointShadows!==N||O.numSpotShadows!==S||O.numSpotMaps!==T||O.numLightProbes!==q)l.sun.length=y,l.directional.length=x,l.spot.length=w,l.rectArea.length=I,l.point.length=v,l.hemi.length=R,l.sunShadow.length=E,l.sunShadowMap.length=E,l.sunShadowMatrix.length=A,l.sunShadowCascade.length=A,l.directionalShadow.length=P,l.directionalShadowMap.length=P,l.directionalShadowMatrix.length=P,l.pointShadow.length=N,l.pointShadowMap.length=N,l.pointShadowMatrix.length=N,l.spotShadow.length=S,l.spotShadowMap.length=S,l.spotLightMatrix.length=S+T-B,l.spotLightMap.length=T,l.numSpotLightShadowsWithMaps=B,l.numLightProbes=q,O.sunLength=y,O.directionalLength=x,O.pointLength=v,O.spotLength=w,O.rectAreaLength=I,O.hemiLength=R,O.numSunShadows=E,O.numDirectionalShadows=P,O.numPointShadows=N,O.numSpotShadows=S,O.numSpotMaps=T,O.numLightProbes=q,l.version=hg++}function f(p,_){let g=0,m=0,y=0,E=0,A=0,x=0,v=_.matrixWorldInverse;for(let w=0,I=p.length;w<I;w++){let R=p[w];if(R.isSunLight){let P=l.sun[g];P.direction.setFromMatrixPosition(R.matrixWorld),P.direction.transformDirection(v),g++}else if(R.isDirectionalLight){let P=l.directional[m];P.direction.setFromMatrixPosition(R.matrixWorld),c.setFromMatrixPosition(R.target.matrixWorld),P.direction.sub(c),P.direction.transformDirection(v),m++}else if(R.isSpotLight){let P=l.spot[E];P.position.setFromMatrixPosition(R.matrixWorld),P.position.applyMatrix4(v),P.direction.setFromMatrixPosition(R.matrixWorld),c.setFromMatrixPosition(R.target.matrixWorld),P.direction.sub(c),P.direction.transformDirection(v),E++}else if(R.isRectAreaLight){let P=l.rectArea[A];P.position.setFromMatrixPosition(R.matrixWorld),P.position.applyMatrix4(v),u.identity(),h.copy(R.matrixWorld),h.premultiply(v),u.extractRotation(h),P.halfWidth.set(R.width*0.5,0,0),P.halfHeight.set(0,R.height*0.5,0),P.halfWidth.applyMatrix4(u),P.halfHeight.applyMatrix4(u),A++}else if(R.isPointLight){let P=l.point[y];P.position.setFromMatrixPosition(R.matrixWorld),P.position.applyMatrix4(v),y++}else if(R.isHemisphereLight){let P=l.hemi[x];P.direction.setFromMatrixPosition(R.matrixWorld),P.direction.transformDirection(v),x++}}}return{setup:d,setupView:f,state:l}}function gh(n){let a=new dg(n),o=[],l=[],c=[];function h(g){_.camera=g,o.length=0,l.length=0,c.length=0}function u(g){if(g.isLightProbeGrid)c.push(g);else o.push(g)}function d(g){l.push(g)}function f(){a.setup(o),c.sort((g,m)=>g.priority-m.priority||g.id-m.id)}function p(g){a.setupView(o,g)}let _={lightsArray:o,shadowsArray:l,lightProbeGridArray:c,camera:null,lights:a,transmissionRenderTarget:{},textureUnits:0};return{init:h,state:_,setupLights:f,setupLightsView:p,pushLight:u,pushShadow:d}}function fg(n){let a=new WeakMap;function o(c,h=0){let u=a.get(c),d;if(u===void 0)d=new gh(n),a.set(c,[d]);else if(h>=u.length)d=new gh(n),u.push(d);else d=u[h];return d}function l(){a=new WeakMap}return{get:o,dispose:l}}var pg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mg=`uniform sampler2D shadow_pass;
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
}`,gg=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],_g=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],_h=new ue,bs=new z,qo=new z;function xg(n,a,o){let l=new ni,c=new Ut,h=new Ut,u=new ye,d=new Ro,f=new Co,p={},_=o.maxTextureSize,g={[kn]:ke,[ke]:kn,[tn]:tn},m=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:pg,fragmentShader:mg}),y=m.clone();y.defines.HORIZONTAL_PASS=1;let E=new Ge;E.setAttribute("position",new Ke(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let A=new De(E,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ss;let v=this.type;this.render=function(N,S,T){if(x.enabled===!1)return;if(x.autoUpdate===!1&&x.needsUpdate===!1)return;if(N.length===0)return;if(this.type===ql)zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ss;let B=n.getRenderTarget(),q=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),X=n.state;if(X.setBlending(ii),X.buffers.depth.getReversed()===!0)X.buffers.color.setClear(0,0,0,0);else X.buffers.color.setClear(1,1,1,1);X.buffers.depth.setTest(!0),X.setScissorTest(!1);let st=v!==this.type;if(st)S.traverse(function(L){if(L.material)if(Array.isArray(L.material))L.material.forEach((j)=>j.needsUpdate=!0);else L.material.needsUpdate=!0});for(let L=0,j=N.length;L<j;L++){let Z=N[L],H=Z.shadow;if(H===void 0){zt("WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;c.copy(H.mapSize);let ut=H.getFrameExtents();if(c.multiply(ut),h.copy(H.mapSize),c.x>_||c.y>_){if(c.x>_)h.x=Math.floor(_/ut.x),c.x=h.x*ut.x,H.mapSize.x=h.x;if(c.y>_)h.y=Math.floor(_/ut.y),c.y=h.y*ut.y,H.mapSize.y=h.y}let J=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=J,H.map===null||st===!0){if(H.map!==null){if(H.map.depthTexture!==null)H.map.depthTexture.dispose(),H.map.depthTexture=null;H.map.dispose()}if(this.type===Fi){if(Z.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new sn(c.x,c.y,{format:ri,type:_n,minFilter:en,magFilter:en,generateMipmaps:!1}),H.map.texture.name=Z.name+".shadowMap",H.map.depthTexture=new Zn(c.x,c.y,In),H.map.depthTexture.name=Z.name+".shadowMapDepth",H.map.depthTexture.format=ki,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Gn,H.map.depthTexture.magFilter=Gn}else{if(Z.isPointLight)H.map=new zr(c.x),H.map.depthTexture=new Ar(c.x,Wn);else H.map=new sn(c.x,c.y),H.map.depthTexture=new Zn(c.x,c.y,Wn);if(H.map.depthTexture.name=Z.name+".shadowMap",H.map.depthTexture.format=ki,this.type===ss)H.map.depthTexture.compareFunction=J?uo:ho,H.map.depthTexture.minFilter=en,H.map.depthTexture.magFilter=en;else H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Gn,H.map.depthTexture.magFilter=Gn}H.camera.updateProjectionMatrix()}if(H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==c.x||H.map.height!==c.y))H.map.setSize(c.x,c.y);let nt=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();if(Z.isPointLight!==!0)H.updateMatrices(Z,T);let ot=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:T.layers;for(let Pt=0;Pt<nt;Pt++){let et=H.getCamera(Pt);if(Z.isPointLight){let{camera:at,matrix:Et}=H,Lt=Z.distance||at.far;if(Lt!==at.far)at.far=Lt,at.updateProjectionMatrix();bs.setFromMatrixPosition(Z.matrixWorld),at.position.copy(bs),qo.copy(at.position),qo.add(gg[Pt]),at.up.copy(_g[Pt]),at.lookAt(qo),at.updateMatrixWorld(),Et.makeTranslation(-bs.x,-bs.y,-bs.z),_h.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),H._frustum.setFromProjectionMatrix(_h,at.coordinateSystem,at.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,Pt),n.clear();else{if(Pt===0)n.setRenderTarget(H.map),n.clear();let at=H.getViewport(Pt);u.set(h.x*at.x,h.y*at.y,h.x*at.z,h.y*at.w),X.viewport(u)}l=H.getFrustum(Pt),R(S,T,et,Z,ot,this.type)}if(H.isPointLightShadow!==!0&&this.type===Fi)w(H,T);H.needsUpdate=!1}v=this.type,x.needsUpdate=!1,n.setRenderTarget(B,q,O)};function w(N,S){let T=a.update(A);if(m.defines.VSM_SAMPLES!==N.blurSamples)m.defines.VSM_SAMPLES=N.blurSamples,y.defines.VSM_SAMPLES=N.blurSamples,m.needsUpdate=!0,y.needsUpdate=!0;if(N.mapPass===null)N.mapPass=new sn(c.x,c.y,{format:ri,type:_n});else if(N.mapPass.width!==N.map.width||N.mapPass.height!==N.map.height)N.mapPass.setSize(N.map.width,N.map.height);m.uniforms.shadow_pass.value=N.map.depthTexture,m.uniforms.resolution.value.set(N.map.width,N.map.height),m.uniforms.radius.value=N.radius,n.setRenderTarget(N.mapPass),n.clear(),n.renderBufferDirect(S,null,T,m,A,null),y.uniforms.shadow_pass.value=N.mapPass.texture,y.uniforms.resolution.value.set(N.map.width,N.map.height),y.uniforms.radius.value=N.radius,n.setRenderTarget(N.map),n.clear(),n.renderBufferDirect(S,null,T,y,A,null)}function I(N,S,T,B){let q=null,O=T.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(O!==void 0)q=O;else if(q=T.isPointLight===!0?f:d,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let X=q.uuid,st=S.uuid,L=p[X];if(L===void 0)L={},p[X]=L;let j=L[st];if(j===void 0)j=q.clone(),L[st]=j,S.addEventListener("dispose",P);q=j}if(q.visible=S.visible,q.wireframe=S.wireframe,B===Fi)q.side=S.shadowSide!==null?S.shadowSide:S.side;else q.side=S.shadowSide!==null?S.shadowSide:g[S.side];if(q.alphaMap=S.alphaMap,q.alphaTest=S.alphaToCoverage===!0?0.5:S.alphaTest,q.map=S.map,q.clipShadows=S.clipShadows,q.clippingPlanes=S.clippingPlanes,q.clipIntersection=S.clipIntersection,q.displacementMap=S.displacementMap,q.displacementScale=S.displacementScale,q.displacementBias=S.displacementBias,q.wireframeLinewidth=S.wireframeLinewidth,q.linewidth=S.linewidth,T.isPointLight===!0&&q.isMeshDistanceMaterial===!0){let X=n.properties.get(q);X.light=T}return q}function R(N,S,T,B,q,O){if(N.visible===!1)return;if(N.layers.test(q)&&(N.isMesh||N.isLine||N.isPoints)){if((N.castShadow||N.receiveShadow&&O===Fi)&&(!N.frustumCulled||N.intersectsFrustum(l))){N.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,N.matrixWorld);let L=a.update(N),j=N.material;if(Array.isArray(j)){let Z=L.groups;for(let H=0,ut=Z.length;H<ut;H++){let J=Z[H],nt=j[J.materialIndex];if(nt&&nt.visible){let ot=I(N,nt,B,O);N.onBeforeShadow(n,N,S,T,L,ot,J),n.renderBufferDirect(T,null,L,ot,N,J),N.onAfterShadow(n,N,S,T,L,ot,J)}}}else if(j.visible){let Z=I(N,j,B,O);N.onBeforeShadow(n,N,S,T,L,Z,null),n.renderBufferDirect(T,null,L,Z,N,null),N.onAfterShadow(n,N,S,T,L,Z,null)}}}let st=N.children;for(let L=0,j=st.length;L<j;L++)R(st[L],S,T,B,q,O)}function P(N){N.target.removeEventListener("dispose",P);for(let T in p){let B=p[T],q=N.target.uuid;if(q in B)B[q].dispose(),delete B[q]}}}function vg(n,a){function o(){let D=!1,Q=new ye,K=null,lt=new ye(0,0,0,0);return{setMask:function(ht){if(K!==ht&&!D)n.colorMask(ht,ht,ht,ht),K=ht},setLocked:function(ht){D=ht},setClear:function(ht,xt,Ot,Dt,yt){if(yt===!0)ht*=Dt,xt*=Dt,Ot*=Dt;if(Q.set(ht,xt,Ot,Dt),lt.equals(Q)===!1)n.clearColor(ht,xt,Ot,Dt),lt.copy(Q)},reset:function(){D=!1,K=null,lt.set(-1,0,0,0)}}}function l(){let D=!1,Q=!1,K=null,lt=null,ht=null;return{setReversed:function(xt){if(Q!==xt){let Ot=a.get("EXT_clip_control");if(xt)Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT);else Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT);Q=xt;let Dt=ht;ht=null,this.setClear(Dt)}},getReversed:function(){return Q},setTest:function(xt){if(xt)wt(n.DEPTH_TEST);else ie(n.DEPTH_TEST)},setMask:function(xt){if(K!==xt&&!D)n.depthMask(xt),K=xt},setFunc:function(xt){if(Q)xt=Hc[xt];if(lt!==xt){switch(xt){case fc:n.depthFunc(n.NEVER);break;case pc:n.depthFunc(n.ALWAYS);break;case mc:n.depthFunc(n.LESS);break;case xa:n.depthFunc(n.LEQUAL);break;case gc:n.depthFunc(n.EQUAL);break;case _c:n.depthFunc(n.GEQUAL);break;case xc:n.depthFunc(n.GREATER);break;case vc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}lt=xt}},setLocked:function(xt){D=xt},setClear:function(xt){if(ht!==xt){if(ht=xt,Q)xt=1-xt;n.clearDepth(xt)}},reset:function(){D=!1,K=null,lt=null,ht=null,Q=!1}}}function c(){let D=!1,Q=null,K=null,lt=null,ht=null,xt=null,Ot=null,Dt=null,yt=null;return{setTest:function(Bt){if(!D)if(Bt)wt(n.STENCIL_TEST);else ie(n.STENCIL_TEST)},setMask:function(Bt){if(Q!==Bt&&!D)n.stencilMask(Bt),Q=Bt},setFunc:function(Bt,$t,St){if(K!==Bt||lt!==$t||ht!==St)n.stencilFunc(Bt,$t,St),K=Bt,lt=$t,ht=St},setOp:function(Bt,$t,St){if(xt!==Bt||Ot!==$t||Dt!==St)n.stencilOp(Bt,$t,St),xt=Bt,Ot=$t,Dt=St},setLocked:function(Bt){D=Bt},setClear:function(Bt){if(yt!==Bt)n.clearStencil(Bt),yt=Bt},reset:function(){D=!1,Q=null,K=null,lt=null,ht=null,xt=null,Ot=null,Dt=null,yt=null}}}let h=new o,u=new l,d=new c,f={},p=new WeakMap,_={},g={},m={},y=new WeakMap,E=[],A=null,x=!1,v=null,w=null,I=null,R=null,P=null,N=null,S=null,T=new Yt(0,0,0),B=0,q=!1,O=null,X=null,st=null,L=null,j=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ut=0,J=n.getParameter(n.VERSION);if(J.indexOf("WebGL")!==-1)ut=parseFloat(/^WebGL (\d)/.exec(J)[1]),H=ut>=1;else if(J.indexOf("OpenGL ES")!==-1)ut=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),H=ut>=2;let nt=null,ot={},Pt=n.getParameter(n.SCISSOR_BOX),et=n.getParameter(n.VIEWPORT),at=new ye().fromArray(Pt),Et=new ye().fromArray(et);function Lt(D,Q,K,lt){let ht=new Uint8Array(4),xt=n.createTexture();n.bindTexture(D,xt),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ot=0;Ot<K;Ot++)if(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)n.texImage3D(Q,0,n.RGBA,1,1,lt,0,n.RGBA,n.UNSIGNED_BYTE,ht);else n.texImage2D(Q+Ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ht);return xt}let Nt={};Nt[n.TEXTURE_2D]=Lt(n.TEXTURE_2D,n.TEXTURE_2D,1),Nt[n.TEXTURE_CUBE_MAP]=Lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[n.TEXTURE_2D_ARRAY]=Lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Nt[n.TEXTURE_3D]=Lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),h.setClear(0,0,0,1),u.setClear(1),d.setClear(0),wt(n.DEPTH_TEST),u.setFunc(xa),We(!1),ct(ma),wt(n.CULL_FACE),xe(ii);function wt(D){if(_[D]!==!0)n.enable(D),_[D]=!0}function ie(D){if(_[D]!==!1)n.disable(D),_[D]=!1}function Jt(D,Q){if(m[D]!==Q){if(n.bindFramebuffer(D,Q),m[D]=Q,D===n.DRAW_FRAMEBUFFER)m[n.FRAMEBUFFER]=Q;if(D===n.FRAMEBUFFER)m[n.DRAW_FRAMEBUFFER]=Q;return!0}return!1}function Vt(D,Q){let K=E,lt=!1;if(D){if(K=y.get(Q),K===void 0)K=[],y.set(Q,K);let ht=D.textures;if(K.length!==ht.length||K[0]!==n.COLOR_ATTACHMENT0){for(let xt=0,Ot=ht.length;xt<Ot;xt++)K[xt]=n.COLOR_ATTACHMENT0+xt;K.length=ht.length,lt=!0}}else if(K[0]!==n.BACK)K[0]=n.BACK,lt=!0;if(lt)n.drawBuffers(K)}function ce(D){if(A!==D)return n.useProgram(D),A=D,!0;return!1}let Zt={[Bi]:n.FUNC_ADD,[Zl]:n.FUNC_SUBTRACT,[Jl]:n.FUNC_REVERSE_SUBTRACT};Zt[$l]=n.MIN,Zt[Kl]=n.MAX;let _e={[jl]:n.ZERO,[Ql]:n.ONE,[tc]:n.SRC_COLOR,[nc]:n.SRC_ALPHA,[lc]:n.SRC_ALPHA_SATURATE,[ac]:n.DST_COLOR,[sc]:n.DST_ALPHA,[ec]:n.ONE_MINUS_SRC_COLOR,[ic]:n.ONE_MINUS_SRC_ALPHA,[oc]:n.ONE_MINUS_DST_COLOR,[rc]:n.ONE_MINUS_DST_ALPHA,[cc]:n.CONSTANT_COLOR,[hc]:n.ONE_MINUS_CONSTANT_COLOR,[uc]:n.CONSTANT_ALPHA,[dc]:n.ONE_MINUS_CONSTANT_ALPHA};function xe(D,Q,K,lt,ht,xt,Ot,Dt,yt,Bt){if(D===ii){if(x===!0)ie(n.BLEND),x=!1;return}if(x===!1)wt(n.BLEND),x=!0;if(D!==Yl){if(D!==v||Bt!==q){if(w!==Bi||P!==Bi)n.blendEquation(n.FUNC_ADD),w=Bi,P=Bi;if(Bt)switch(D){case rs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oi:n.blendFunc(n.ONE,n.ONE);break;case ga:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _a:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Gt("WebGLState: Invalid blending: ",D);break}else switch(D){case rs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ga:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _a:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",D);break}I=null,R=null,N=null,S=null,T.set(0,0,0),B=0,v=D,q=Bt}return}if(ht=ht||Q,xt=xt||K,Ot=Ot||lt,Q!==w||ht!==P)n.blendEquationSeparate(Zt[Q],Zt[ht]),w=Q,P=ht;if(K!==I||lt!==R||xt!==N||Ot!==S)n.blendFuncSeparate(_e[K],_e[lt],_e[xt],_e[Ot]),I=K,R=lt,N=xt,S=Ot;if(Dt.equals(T)===!1||yt!==B)n.blendColor(Dt.r,Dt.g,Dt.b,yt),T.copy(Dt),B=yt;v=D,q=!1}function we(D,Q){D.side===tn?ie(n.CULL_FACE):wt(n.CULL_FACE);let K=D.side===ke;if(Q)K=!K;We(K),D.blending===rs&&D.transparent===!1?xe(ii):xe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),u.setFunc(D.depthFunc),u.setTest(D.depthTest),u.setMask(D.depthWrite),h.setMask(D.colorWrite);let lt=D.stencilWrite;if(d.setTest(lt),lt)d.setMask(D.stencilWriteMask),d.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),d.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass);Tt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?wt(n.SAMPLE_ALPHA_TO_COVERAGE):ie(n.SAMPLE_ALPHA_TO_COVERAGE)}function We(D){if(O!==D){if(D)n.frontFace(n.CW);else n.frontFace(n.CCW);O=D}}function ct(D){if(D!==Vl){if(wt(n.CULL_FACE),D!==X)if(D===ma)n.cullFace(n.BACK);else if(D===Xl)n.cullFace(n.FRONT);else n.cullFace(n.FRONT_AND_BACK)}else ie(n.CULL_FACE);X=D}function Mt(D){if(D!==st){if(H)n.lineWidth(D);st=D}}function Tt(D,Q,K){if(D){if(wt(n.POLYGON_OFFSET_FILL),L!==Q||j!==K){if(L=Q,j=K,u.getReversed())Q=-Q,K=-K;n.polygonOffset(Q,K)}}else ie(n.POLYGON_OFFSET_FILL)}function kt(D){if(D)wt(n.SCISSOR_TEST);else ie(n.SCISSOR_TEST)}function Ht(D){if(D===void 0)D=n.TEXTURE0+Z-1;if(nt!==D)n.activeTexture(D),nt=D}function F(D,Q,K){if(K===void 0)if(nt===null)K=n.TEXTURE0+Z-1;else K=nt;let lt=ot[K];if(lt===void 0)lt={type:void 0,texture:void 0},ot[K]=lt;if(lt.type!==D||lt.texture!==Q){if(nt!==K)n.activeTexture(K),nt=K;n.bindTexture(D,Q||Nt[D]),lt.type=D,lt.texture=Q}}function ge(){let D=ot[nt];if(D!==void 0&&D.type!==void 0)n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0}function Kt(){try{n.compressedTexImage2D(...arguments)}catch(D){Gt("WebGLState:",D)}}function pe(){try{n.compressedTexImage3D(...arguments)}catch(D){Gt("WebGLState:",D)}}function pt(){try{n.texSubImage2D(...arguments)}catch(D){Gt("WebGLState:",D)}}function re(){try{n.texSubImage3D(...arguments)}catch(D){Gt("WebGLState:",D)}}function Ft(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Gt("WebGLState:",D)}}function Xt(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Gt("WebGLState:",D)}}function Ue(){try{n.texStorage2D(...arguments)}catch(D){Gt("WebGLState:",D)}}function C(){try{n.texStorage3D(...arguments)}catch(D){Gt("WebGLState:",D)}}function M(){try{n.texImage2D(...arguments)}catch(D){Gt("WebGLState:",D)}}function k(){try{n.texImage3D(...arguments)}catch(D){Gt("WebGLState:",D)}}function rt(D){if(g[D]!==void 0)return g[D];else return n.getParameter(D)}function it(D,Q){if(g[D]!==Q)n.pixelStorei(D,Q),g[D]=Q}function dt(D){if(at.equals(D)===!1)n.scissor(D.x,D.y,D.z,D.w),at.copy(D)}function gt(D){if(Et.equals(D)===!1)n.viewport(D.x,D.y,D.z,D.w),Et.copy(D)}function Y(D,Q){let K=p.get(Q);if(K===void 0)K=new WeakMap,p.set(Q,K);let lt=K.get(D);if(lt===void 0)lt=n.getUniformBlockIndex(Q,D.name),n.uniformBlockBinding(Q,lt,lt),K.set(D,lt)}function tt(D,Q,K){let ht=p.get(Q).get(D);if(f[ht]!==K)n.bindBufferBase(n.UNIFORM_BUFFER,ht,K),f[ht]=K}function ft(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),u.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),_={},g={},nt=null,ot={},m={},f={},y=new WeakMap,E=[],A=null,x=!1,v=null,w=null,I=null,R=null,P=null,N=null,S=null,T=new Yt(0,0,0),B=0,q=!1,O=null,X=null,st=null,L=null,j=null,at.set(0,0,n.canvas.width,n.canvas.height),Et.set(0,0,n.canvas.width,n.canvas.height),h.reset(),u.reset(),d.reset()}return{buffers:{color:h,depth:u,stencil:d},enable:wt,disable:ie,bindFramebuffer:Jt,drawBuffers:Vt,useProgram:ce,setBlending:xe,setMaterial:we,setFlipSided:We,setCullFace:ct,setLineWidth:Mt,setPolygonOffset:Tt,setScissorTest:kt,activeTexture:Ht,bindTexture:F,unbindTexture:ge,compressedTexImage2D:Kt,compressedTexImage3D:pe,texImage2D:M,texImage3D:k,pixelStorei:it,getParameter:rt,updateUBOMapping:Y,uniformBlockBinding:tt,texStorage2D:Ue,texStorage3D:C,texSubImage2D:pt,texSubImage3D:re,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Xt,scissor:dt,viewport:gt,reset:ft}}function yg(n,a,o,l,c,h,u){let d=a.has("WEBGL_multisampled_render_to_texture")?a.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Ut,_=new WeakMap,g=new Set,m,y=new WeakMap,E=new Set,A=new FinalizationRegistry((C)=>E.delete(C)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function v(C,M){return x?new OffscreenCanvas(C,M):Di("canvas")}function w(C,M,k){let rt=1,it=Ue(C);if(it.width>k||it.height>k)rt=k/Math.max(it.width,it.height);if(rt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let dt=Math.floor(rt*it.width),gt=Math.floor(rt*it.height);if(m===void 0)m=v(dt,gt);let Y=M?v(dt,gt):m;return Y.width=dt,Y.height=gt,Y.getContext("2d").drawImage(C,0,0,dt,gt),zt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+dt+"x"+gt+")."),Y}else{if("data"in C)zt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+").");return C}return C}function I(C){return C.generateMipmaps}function R(C){n.generateMipmap(C)}function P(C){if(C.isWebGLCubeRenderTarget)return n.TEXTURE_CUBE_MAP;if(C.isWebGL3DRenderTarget)return n.TEXTURE_3D;if(C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture)return n.TEXTURE_2D_ARRAY;return n.TEXTURE_2D}function N(C,M,k,rt,it,dt=!1){if(C!==null){if(n[C]!==void 0)return n[C];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let gt;if(rt){if(gt=a.get("EXT_texture_norm16"),!gt)zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Y=M;if(M===n.RED){if(k===n.FLOAT)Y=n.R32F;if(k===n.HALF_FLOAT)Y=n.R16F;if(k===n.UNSIGNED_BYTE)Y=n.R8;if(k===n.UNSIGNED_SHORT&&gt)Y=gt.R16_EXT;if(k===n.SHORT&&gt)Y=gt.R16_SNORM_EXT}if(M===n.RED_INTEGER){if(k===n.UNSIGNED_BYTE)Y=n.R8UI;if(k===n.UNSIGNED_SHORT)Y=n.R16UI;if(k===n.UNSIGNED_INT)Y=n.R32UI;if(k===n.BYTE)Y=n.R8I;if(k===n.SHORT)Y=n.R16I;if(k===n.INT)Y=n.R32I}if(M===n.RG){if(k===n.FLOAT)Y=n.RG32F;if(k===n.HALF_FLOAT)Y=n.RG16F;if(k===n.UNSIGNED_BYTE)Y=n.RG8;if(k===n.UNSIGNED_SHORT&&gt)Y=gt.RG16_EXT;if(k===n.SHORT&&gt)Y=gt.RG16_SNORM_EXT}if(M===n.RG_INTEGER){if(k===n.UNSIGNED_BYTE)Y=n.RG8UI;if(k===n.UNSIGNED_SHORT)Y=n.RG16UI;if(k===n.UNSIGNED_INT)Y=n.RG32UI;if(k===n.BYTE)Y=n.RG8I;if(k===n.SHORT)Y=n.RG16I;if(k===n.INT)Y=n.RG32I}if(M===n.RGB_INTEGER){if(k===n.UNSIGNED_BYTE)Y=n.RGB8UI;if(k===n.UNSIGNED_SHORT)Y=n.RGB16UI;if(k===n.UNSIGNED_INT)Y=n.RGB32UI;if(k===n.BYTE)Y=n.RGB8I;if(k===n.SHORT)Y=n.RGB16I;if(k===n.INT)Y=n.RGB32I}if(M===n.RGBA_INTEGER){if(k===n.UNSIGNED_BYTE)Y=n.RGBA8UI;if(k===n.UNSIGNED_SHORT)Y=n.RGBA16UI;if(k===n.UNSIGNED_INT)Y=n.RGBA32UI;if(k===n.BYTE)Y=n.RGBA8I;if(k===n.SHORT)Y=n.RGBA16I;if(k===n.INT)Y=n.RGBA32I}if(M===n.RGB){if(k===n.UNSIGNED_SHORT&&gt)Y=gt.RGB16_EXT;if(k===n.SHORT&&gt)Y=gt.RGB16_SNORM_EXT;if(k===n.UNSIGNED_INT_5_9_9_9_REV)Y=n.RGB9_E5;if(k===n.UNSIGNED_INT_10F_11F_11F_REV)Y=n.R11F_G11F_B10F}if(M===n.RGBA){let tt=dt?co:ne.getTransfer(it);if(k===n.FLOAT)Y=n.RGBA32F;if(k===n.HALF_FLOAT)Y=n.RGBA16F;if(k===n.UNSIGNED_BYTE)Y=tt===fe?n.SRGB8_ALPHA8:n.RGBA8;if(k===n.UNSIGNED_SHORT&&gt)Y=gt.RGBA16_EXT;if(k===n.SHORT&&gt)Y=gt.RGBA16_SNORM_EXT;if(k===n.UNSIGNED_SHORT_4_4_4_4)Y=n.RGBA4;if(k===n.UNSIGNED_SHORT_5_5_5_1)Y=n.RGB5_A1}if(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)a.get("EXT_color_buffer_float");return Y}function S(C,M){let k;if(C){if(M===null||M===Wn||M===si)k=n.DEPTH24_STENCIL8;else if(M===In)k=n.DEPTH32F_STENCIL8;else if(M===cs)k=n.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(M===null||M===Wn||M===si)k=n.DEPTH_COMPONENT24;else if(M===In)k=n.DEPTH_COMPONENT32F;else if(M===cs)k=n.DEPTH_COMPONENT16;return k}function T(C,M){if(I(C)===!0||C.isFramebufferTexture&&C.minFilter!==Gn&&C.minFilter!==en)return Math.log2(Math.max(M.width,M.height))+1;else if(C.mipmaps.length>0)return C.mipmaps.length;else if(C.isCompressedTexture&&Array.isArray(C.image))return M.mipmaps.length;else return 1}function B(C){let M=new WeakRef(C);l.get(C).__ref=M,E.add(M),A.register(C,M,M)}function q(C){let M=l.get(C).__ref;if(M===void 0)return;E.delete(M),A.unregister(M)}function O(C){st(C.target)}function X(C){L(C.target)}function st(C){if(C.removeEventListener("dispose",O),q(C),Z(C),C.isVideoTexture)_.delete(C);if(C.isHTMLTexture)g.delete(C)}function L(C){C.removeEventListener("dispose",X),q(C),ut(C)}function j(){for(let C of E){let M=C.deref();if(M===void 0)continue;if(M.isRenderTarget===!0)L(M);else st(M)}E.clear(),g.clear()}function Z(C){let M=l.get(C);if(M.__webglInit===void 0)return;let k=C.source,rt=y.get(k);if(rt){let it=rt[M.__cacheKey];if(it.usedTimes--,it.usedTimes===0)H(C);if(Object.keys(rt).length===0)y.delete(k)}l.remove(C)}function H(C){let M=l.get(C);n.deleteTexture(M.__webglTexture);let k=C.source,rt=y.get(k);delete rt[M.__cacheKey],u.memory.textures--}function ut(C){let M=l.get(C);if(M.__depthDisposeCallback)M.__depthDisposeCallback();let k=C.depthTexture;if(k&&k.renderTarget===C)st(k);if(C.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(M.__webglFramebuffer[it]))for(let dt=0;dt<M.__webglFramebuffer[it].length;dt++)n.deleteFramebuffer(M.__webglFramebuffer[it][dt]);else n.deleteFramebuffer(M.__webglFramebuffer[it]);if(M.__webglDepthbuffer)n.deleteRenderbuffer(M.__webglDepthbuffer[it])}else{if(Array.isArray(M.__webglFramebuffer))for(let it=0;it<M.__webglFramebuffer.length;it++)n.deleteFramebuffer(M.__webglFramebuffer[it]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer)n.deleteRenderbuffer(M.__webglDepthbuffer);if(M.__webglMultisampledFramebuffer)n.deleteFramebuffer(M.__webglMultisampledFramebuffer);if(M.__webglColorRenderbuffer){for(let it=0;it<M.__webglColorRenderbuffer.length;it++)if(M.__webglColorRenderbuffer[it])n.deleteRenderbuffer(M.__webglColorRenderbuffer[it])}if(M.__webglDepthRenderbuffer)n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let rt=C.textures;for(let it=0,dt=rt.length;it<dt;it++){let gt=l.get(rt[it]);if(gt.__webglTexture)n.deleteTexture(gt.__webglTexture),u.memory.textures--;l.remove(rt[it])}l.remove(C)}let J=0;function nt(){J=0}function ot(){return J}function Pt(C){J=C}function et(){let C=J;if(C>=c.maxTextures)zt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+c.maxTextures);return J+=1,C}function at(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function Et(C,M){let k=l.get(C);if(C.isVideoTexture)Ft(C);if(C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){let rt=C.image;if(rt===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{we(k,C,M);return}}else if(C.isExternalTexture)k.__webglTexture=C.sourceTexture?C.sourceTexture:null;o.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+M)}function Lt(C,M){let k=l.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){we(k,C,M);return}else if(C.isExternalTexture)k.__webglTexture=C.sourceTexture?C.sourceTexture:null;o.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+M)}function Nt(C,M){let k=l.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){we(k,C,M);return}o.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+M)}function wt(C,M){let k=l.get(C);if(C.version>0&&k.__version!==C.version){We(k,C,M);return}o.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+M)}let ie={[bc]:n.REPEAT,[lr]:n.CLAMP_TO_EDGE,[Ec]:n.MIRRORED_REPEAT},Jt={[Gn]:n.NEAREST,[Tc]:n.NEAREST_MIPMAP_NEAREST,[ls]:n.NEAREST_MIPMAP_LINEAR,[en]:n.LINEAR,[cr]:n.LINEAR_MIPMAP_NEAREST,[Hn]:n.LINEAR_MIPMAP_LINEAR},Vt={[Nc]:n.NEVER,[fo]:n.ALWAYS,[Uc]:n.LESS,[ho]:n.LEQUAL,[Fc]:n.EQUAL,[uo]:n.GEQUAL,[Oc]:n.GREATER,[Bc]:n.NOTEQUAL};function ce(C,M){if(M.type===In&&a.has("OES_texture_float_linear")===!1&&(M.magFilter===en||M.magFilter===cr||M.magFilter===ls||M.magFilter===Hn||M.minFilter===en||M.minFilter===cr||M.minFilter===ls||M.minFilter===Hn))zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(n.texParameteri(C,n.TEXTURE_WRAP_S,ie[M.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ie[M.wrapT]),C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)n.texParameteri(C,n.TEXTURE_WRAP_R,ie[M.wrapR]);if(n.texParameteri(C,n.TEXTURE_MAG_FILTER,Jt[M.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Jt[M.minFilter]),M.compareFunction)n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Vt[M.compareFunction]);if(a.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Gn)return;if(M.minFilter!==ls&&M.minFilter!==Hn)return;if(M.type===In&&a.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||l.get(M).__currentAnisotropy){let k=a.get("EXT_texture_filter_anisotropic");n.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,c.getMaxAnisotropy())),l.get(M).__currentAnisotropy=M.anisotropy}}}function Zt(C,M){let k=!1;if(C.__webglInit===void 0)C.__webglInit=!0,M.addEventListener("dispose",O),B(M);let rt=M.source,it=y.get(rt);if(it===void 0)it={},y.set(rt,it);let dt=at(M);if(dt!==C.__cacheKey){if(it[dt]===void 0)it[dt]={texture:n.createTexture(),usedTimes:0},u.memory.textures++,k=!0;it[dt].usedTimes++;let gt=it[C.__cacheKey];if(gt!==void 0){if(it[C.__cacheKey].usedTimes--,gt.usedTimes===0)H(M)}C.__cacheKey=dt,C.__webglTexture=it[dt].texture}return k}function _e(C,M,k){return Math.floor(Math.floor(C/k)/M)}function xe(C,M,k,rt){let dt=C.updateRanges;if(dt.length===0)o.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,k,rt,M.data);else{dt.sort((D,Q)=>D.start-Q.start);let gt=0;for(let D=1;D<dt.length;D++){let Q=dt[gt],K=dt[D],lt=Q.start+Q.count,ht=_e(K.start,M.width,4),xt=_e(Q.start,M.width,4);if(K.start<=lt+1&&ht===xt&&_e(K.start+K.count-1,M.width,4)===ht)Q.count=Math.max(Q.count,K.start+K.count-Q.start);else++gt,dt[gt]=K}dt.length=gt+1;let Y=o.getParameter(n.UNPACK_ROW_LENGTH),tt=o.getParameter(n.UNPACK_SKIP_PIXELS),ft=o.getParameter(n.UNPACK_SKIP_ROWS);o.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let D=0,Q=dt.length;D<Q;D++){let K=dt[D],lt=Math.floor(K.start/4),ht=Math.ceil(K.count/4),xt=lt%M.width,Ot=Math.floor(lt/M.width),Dt=ht,yt=1;o.pixelStorei(n.UNPACK_SKIP_PIXELS,xt),o.pixelStorei(n.UNPACK_SKIP_ROWS,Ot),o.texSubImage2D(n.TEXTURE_2D,0,xt,Ot,Dt,1,k,rt,M.data)}C.clearUpdateRanges(),o.pixelStorei(n.UNPACK_ROW_LENGTH,Y),o.pixelStorei(n.UNPACK_SKIP_PIXELS,tt),o.pixelStorei(n.UNPACK_SKIP_ROWS,ft)}}function we(C,M,k){let rt=n.TEXTURE_2D;if(M.isDataArrayTexture||M.isCompressedArrayTexture)rt=n.TEXTURE_2D_ARRAY;if(M.isData3DTexture)rt=n.TEXTURE_3D;let it=Zt(C,M),dt=M.source;o.bindTexture(rt,C.__webglTexture,n.TEXTURE0+k);let gt=l.get(dt);if(dt.version!==gt.__version||it===!0){if(o.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let yt=ne.getPrimaries(ne.workingColorSpace),Bt=M.colorSpace===ai?null:ne.getPrimaries(M.colorSpace),$t=M.colorSpace===ai||yt===Bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;o.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),o.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),o.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t)}o.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let tt=w(M.image,!1,c.maxTextureSize);tt=Xt(M,tt);let ft=h.convert(M.format,M.colorSpace),D=h.convert(M.type),Q=N(M.internalFormat,ft,D,M.normalized,M.colorSpace,M.isVideoTexture);ce(rt,M);let K,lt=M.mipmaps,ht=M.isVideoTexture!==!0,xt=gt.__version===void 0||it===!0,Ot=dt.dataReady,Dt=T(M,tt);if(M.isDepthTexture){if(Q=S(M.format===Vn,M.type),xt)if(ht)o.texStorage2D(n.TEXTURE_2D,1,Q,tt.width,tt.height);else o.texImage2D(n.TEXTURE_2D,0,Q,tt.width,tt.height,0,ft,D,null)}else if(M.isDataTexture)if(lt.length>0){if(ht&&xt)o.texStorage2D(n.TEXTURE_2D,Dt,Q,lt[0].width,lt[0].height);for(let yt=0,Bt=lt.length;yt<Bt;yt++)if(K=lt[yt],ht){if(Ot)o.texSubImage2D(n.TEXTURE_2D,yt,0,0,K.width,K.height,ft,D,K.data)}else o.texImage2D(n.TEXTURE_2D,yt,Q,K.width,K.height,0,ft,D,K.data);M.generateMipmaps=!1}else if(ht){if(xt)o.texStorage2D(n.TEXTURE_2D,Dt,Q,tt.width,tt.height);if(Ot)xe(M,tt,ft,D)}else o.texImage2D(n.TEXTURE_2D,0,Q,tt.width,tt.height,0,ft,D,tt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){if(ht&&xt)o.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,Q,lt[0].width,lt[0].height,tt.depth);for(let yt=0,Bt=lt.length;yt<Bt;yt++)if(K=lt[yt],M.format!==Ln)if(ft!==null)if(ht){if(Ot)if(M.layerUpdates.size>0){let $t=Vo(K.width,K.height,M.format,M.type);for(let St of M.layerUpdates){let he=K.data.subarray(St*$t/K.data.BYTES_PER_ELEMENT,(St+1)*$t/K.data.BYTES_PER_ELEMENT);o.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,St,K.width,K.height,1,ft,he)}}else o.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,0,K.width,K.height,tt.depth,ft,K.data)}else o.compressedTexImage3D(n.TEXTURE_2D_ARRAY,yt,Q,K.width,K.height,tt.depth,0,K.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ht){if(Ot)o.texSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,0,K.width,K.height,tt.depth,ft,D,K.data)}else o.texImage3D(n.TEXTURE_2D_ARRAY,yt,Q,K.width,K.height,tt.depth,0,ft,D,K.data);if(M.layerUpdates.size>0)M.clearLayerUpdates()}else{if(ht&&xt)o.texStorage2D(n.TEXTURE_2D,Dt,Q,lt[0].width,lt[0].height);for(let yt=0,Bt=lt.length;yt<Bt;yt++)if(K=lt[yt],M.format!==Ln)if(ft!==null)if(ht){if(Ot)o.compressedTexSubImage2D(n.TEXTURE_2D,yt,0,0,K.width,K.height,ft,K.data)}else o.compressedTexImage2D(n.TEXTURE_2D,yt,Q,K.width,K.height,0,K.data);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ht){if(Ot)o.texSubImage2D(n.TEXTURE_2D,yt,0,0,K.width,K.height,ft,D,K.data)}else o.texImage2D(n.TEXTURE_2D,yt,Q,K.width,K.height,0,ft,D,K.data)}else if(M.isDataArrayTexture)if(ht){if(xt)o.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,Q,tt.width,tt.height,tt.depth);if(Ot)if(M.layerUpdates.size>0){let yt=Vo(tt.width,tt.height,M.format,M.type);for(let Bt of M.layerUpdates){let $t=tt.data.subarray(Bt*yt/tt.data.BYTES_PER_ELEMENT,(Bt+1)*yt/tt.data.BYTES_PER_ELEMENT);o.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Bt,tt.width,tt.height,1,ft,D,$t)}M.clearLayerUpdates()}else o.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ft,D,tt.data)}else o.texImage3D(n.TEXTURE_2D_ARRAY,0,Q,tt.width,tt.height,tt.depth,0,ft,D,tt.data);else if(M.isData3DTexture)if(ht){if(xt)o.texStorage3D(n.TEXTURE_3D,Dt,Q,tt.width,tt.height,tt.depth);if(Ot)o.texSubImage3D(n.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ft,D,tt.data)}else o.texImage3D(n.TEXTURE_3D,0,Q,tt.width,tt.height,tt.depth,0,ft,D,tt.data);else if(M.isFramebufferTexture){if(xt)if(ht)o.texStorage2D(n.TEXTURE_2D,Dt,Q,tt.width,tt.height);else{let yt=tt.width,Bt=tt.height;for(let $t=0;$t<Dt;$t++)o.texImage2D(n.TEXTURE_2D,$t,Q,yt,Bt,0,ft,D,null),yt>>=1,Bt>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){let yt=n.canvas;if(!yt.hasAttribute("layoutsubtree"))yt.setAttribute("layoutsubtree","true");if(tt.parentNode!==yt){yt.appendChild(tt),g.add(M),yt.onpaint=(Bt)=>{let $t=Bt.changedElements;for(let St of g)if($t.includes(St.image))St.needsUpdate=!0},yt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,tt);else{let{RGBA:$t,RGBA:St,UNSIGNED_BYTE:he}=n;n.texElementImage2D(n.TEXTURE_2D,0,$t,St,he,tt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(lt.length>0){if(ht&&xt){let yt=Ue(lt[0]);o.texStorage2D(n.TEXTURE_2D,Dt,Q,yt.width,yt.height)}for(let yt=0,Bt=lt.length;yt<Bt;yt++)if(K=lt[yt],ht){if(Ot)o.texSubImage2D(n.TEXTURE_2D,yt,0,0,ft,D,K)}else o.texImage2D(n.TEXTURE_2D,yt,Q,ft,D,K);M.generateMipmaps=!1}else if(ht){if(xt){let yt=Ue(tt);o.texStorage2D(n.TEXTURE_2D,Dt,Q,yt.width,yt.height)}if(Ot)o.texSubImage2D(n.TEXTURE_2D,0,0,0,ft,D,tt)}else o.texImage2D(n.TEXTURE_2D,0,Q,ft,D,tt);if(I(M)&&M.mipmapsAutoUpdate===!0)R(rt);if(gt.__version=dt.version,M.onUpdate)M.onUpdate(M)}C.__version=M.version}function We(C,M,k){if(M.image.length!==6)return;let rt=Zt(C,M),it=M.source;o.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+k);let dt=l.get(it);if(it.version!==dt.__version||rt===!0){o.activeTexture(n.TEXTURE0+k);let gt=ne.getPrimaries(ne.workingColorSpace),Y=M.colorSpace===ai?null:ne.getPrimaries(M.colorSpace),tt=M.colorSpace===ai||gt===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;o.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),o.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),o.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),o.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let ft=M.isCompressedTexture||M.image[0].isCompressedTexture,D=M.image[0]&&M.image[0].isDataTexture,Q=[];for(let St=0;St<6;St++){if(!ft&&!D)Q[St]=w(M.image[St],!0,c.maxCubemapSize);else Q[St]=D?M.image[St].image:M.image[St];Q[St]=Xt(M,Q[St])}let K=Q[0],lt=h.convert(M.format,M.colorSpace),ht=h.convert(M.type),xt=N(M.internalFormat,lt,ht,M.normalized,M.colorSpace),Ot=M.isVideoTexture!==!0,Dt=dt.__version===void 0||rt===!0,yt=it.dataReady,Bt=T(M,K);ce(n.TEXTURE_CUBE_MAP,M);let $t;if(M.isDepthTexture){if(xt=S(M.format===Vn,M.type),Dt)if(Ot)o.texStorage2D(n.TEXTURE_CUBE_MAP,1,xt,K.width,K.height);else for(let St=0;St<6;St++)o.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,xt,K.width,K.height,0,lt,ht,null)}else if(ft){if(Ot&&Dt)o.texStorage2D(n.TEXTURE_CUBE_MAP,Bt,xt,K.width,K.height);for(let St=0;St<6;St++){$t=Q[St].mipmaps;for(let he=0;he<$t.length;he++){let Ae=$t[he];if(M.format!==Ln)if(lt!==null)if(Ot){if(yt)o.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,he,0,0,Ae.width,Ae.height,lt,Ae.data)}else o.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,he,xt,Ae.width,Ae.height,0,Ae.data);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Ot){if(yt)o.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,he,0,0,Ae.width,Ae.height,lt,ht,Ae.data)}else o.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,he,xt,Ae.width,Ae.height,0,lt,ht,Ae.data)}}}else{if($t=M.mipmaps,Ot&&Dt){if($t.length>0)Bt++;let St=Ue(Q[0]);o.texStorage2D(n.TEXTURE_CUBE_MAP,Bt,xt,St.width,St.height)}for(let St=0;St<6;St++)if(D){if(Ot){if(yt)o.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Q[St].width,Q[St].height,lt,ht,Q[St].data)}else o.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,xt,Q[St].width,Q[St].height,0,lt,ht,Q[St].data);for(let he=0;he<$t.length;he++){let Mn=$t[he].image[St].image;if(Ot){if(yt)o.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,he+1,0,0,Mn.width,Mn.height,lt,ht,Mn.data)}else o.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,he+1,xt,Mn.width,Mn.height,0,lt,ht,Mn.data)}}else{if(Ot){if(yt)o.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,lt,ht,Q[St])}else o.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,xt,lt,ht,Q[St]);for(let he=0;he<$t.length;he++){let Ae=$t[he];if(Ot){if(yt)o.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,he+1,0,0,lt,ht,Ae.image[St])}else o.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,he+1,xt,lt,ht,Ae.image[St])}}}if(I(M)&&M.mipmapsAutoUpdate===!0)R(n.TEXTURE_CUBE_MAP);if(dt.__version=it.version,M.onUpdate)M.onUpdate(M)}C.__version=M.version}function ct(C,M,k,rt,it,dt){let gt=h.convert(k.format,k.colorSpace),Y=h.convert(k.type),tt=N(k.internalFormat,gt,Y,k.normalized,k.colorSpace),ft=l.get(M),D=l.get(k);if(D.__renderTarget=M,!ft.__hasExternalTextures){let Q=Math.max(1,M.width>>dt),K=Math.max(1,M.height>>dt);if(it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY)o.texImage3D(it,dt,tt,Q,K,M.depth,0,gt,Y,null);else o.texImage2D(it,dt,tt,Q,K,0,gt,Y,null)}if(o.bindFramebuffer(n.FRAMEBUFFER,C),re(M))d.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,it,D.__webglTexture,0,pt(M));else if(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)n.framebufferTexture2D(n.FRAMEBUFFER,rt,it,D.__webglTexture,dt);o.bindFramebuffer(n.FRAMEBUFFER,null)}function Mt(C,M,k){if(n.bindRenderbuffer(n.RENDERBUFFER,C),M.depthBuffer){let rt=M.depthTexture,it=rt&&rt.isDepthTexture?rt.type:null,dt=S(M.stencilBuffer,it),gt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(re(M))d.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt(M),dt,M.width,M.height);else if(k)n.renderbufferStorageMultisample(n.RENDERBUFFER,pt(M),dt,M.width,M.height);else n.renderbufferStorage(n.RENDERBUFFER,dt,M.width,M.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,C)}else{let rt=M.textures;for(let it=0;it<rt.length;it++){let dt=rt[it],gt=h.convert(dt.format,dt.colorSpace),Y=h.convert(dt.type),tt=N(dt.internalFormat,gt,Y,dt.normalized,dt.colorSpace);if(re(M))d.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt(M),tt,M.width,M.height);else if(k)n.renderbufferStorageMultisample(n.RENDERBUFFER,pt(M),tt,M.width,M.height);else n.renderbufferStorage(n.RENDERBUFFER,tt,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Tt(C,M,k){let rt=M.isWebGLCubeRenderTarget===!0;if(o.bindFramebuffer(n.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=l.get(M.depthTexture);it.__renderTarget=M;let dt=rt?M.depthTexture.image[0]:M.depthTexture.image;if(!it.__webglTexture||dt.width!==M.width||dt.height!==M.height)dt.width=M.width,dt.height=M.height,M.depthTexture.needsUpdate=!0;if(rt)wt(M.depthTexture,0);else Et(M.depthTexture,0);let gt=it.__webglTexture,Y=pt(M),tt=rt?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,ft=M.depthTexture.format===Vn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===ki)if(re(M))d.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ft,tt,gt,0,Y);else n.framebufferTexture2D(n.FRAMEBUFFER,ft,tt,gt,0);else if(M.depthTexture.format===Vn)if(re(M))d.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ft,tt,gt,0,Y);else n.framebufferTexture2D(n.FRAMEBUFFER,ft,tt,gt,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function kt(C){let M=l.get(C),k=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let rt=C.depthTexture;if(M.__depthDisposeCallback)M.__depthDisposeCallback();if(rt){let it=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,rt.removeEventListener("dispose",it)};rt.addEventListener("dispose",it),M.__depthDisposeCallback=it}M.__boundDepthTexture=rt}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let rt=0;rt<6;rt++)Tt(M.__webglFramebuffer[rt],C,rt);else if(C.texture.mipmaps.length>0)Tt(M.__webglFramebuffer[0],C,0);else Tt(M.__webglFramebuffer,C,0);else if(k){M.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(o.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[rt]),M.__webglDepthbuffer[rt]===void 0)M.__webglDepthbuffer[rt]=n.createRenderbuffer(),Mt(M.__webglDepthbuffer[rt],C,!1);else{let it=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=M.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,dt)}}else{if(C.texture.mipmaps.length>0)o.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]);else o.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer);if(M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Mt(M.__webglDepthbuffer,C,!1);else{let it=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,dt)}}o.bindFramebuffer(n.FRAMEBUFFER,null)}function Ht(C,M,k){let rt=l.get(C);if(M!==void 0)ct(rt.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0);if(k!==void 0)kt(C)}function F(C){let M=C.texture,k=l.get(C),rt=l.get(M);C.addEventListener("dispose",X),B(C);let it=C.textures,dt=C.isWebGLCubeRenderTarget===!0,gt=it.length>1;if(!gt){if(rt.__webglTexture===void 0)rt.__webglTexture=n.createTexture();rt.__version=M.version,u.memory.textures++}if(dt){k.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(M.mipmaps.length>0){k.__webglFramebuffer[Y]=[];for(let tt=0;tt<M.mipmaps.length;tt++)k.__webglFramebuffer[Y][tt]=n.createFramebuffer()}else k.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let Y=0;Y<M.mipmaps.length;Y++)k.__webglFramebuffer[Y]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(gt)for(let Y=0,tt=it.length;Y<tt;Y++){let ft=l.get(it[Y]);if(ft.__webglTexture===void 0)ft.__webglTexture=n.createTexture(),u.memory.textures++}if(C.samples>0&&re(C)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],o.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Y=0;Y<it.length;Y++){let tt=it[Y];k.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[Y]);let ft=h.convert(tt.format,tt.colorSpace),D=h.convert(tt.type),Q=N(tt.internalFormat,ft,D,tt.normalized,tt.colorSpace,C.isXRRenderTarget===!0),K=pt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,Q,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,k.__webglColorRenderbuffer[Y])}if(n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer)k.__webglDepthRenderbuffer=n.createRenderbuffer(),Mt(k.__webglDepthRenderbuffer,C,!0);o.bindFramebuffer(n.FRAMEBUFFER,null)}}if(dt){o.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),ce(n.TEXTURE_CUBE_MAP,M);for(let Y=0;Y<6;Y++)if(M.mipmaps.length>0)for(let tt=0;tt<M.mipmaps.length;tt++)ct(k.__webglFramebuffer[Y][tt],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,tt);else ct(k.__webglFramebuffer[Y],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);if(I(M))R(n.TEXTURE_CUBE_MAP);else if(M.mipmaps.length>0)n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1);o.unbindTexture()}else if(gt){for(let Y=0,tt=it.length;Y<tt;Y++){let ft=it[Y],D=l.get(ft),Q=n.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)Q=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY;if(o.bindTexture(Q,D.__webglTexture),ce(Q,ft),ct(k.__webglFramebuffer,C,ft,n.COLOR_ATTACHMENT0+Y,Q,0),I(ft))R(Q)}o.unbindTexture()}else{let Y=n.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)Y=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY;if(o.bindTexture(Y,rt.__webglTexture),ce(Y,M),M.mipmaps.length>0)for(let tt=0;tt<M.mipmaps.length;tt++)ct(k.__webglFramebuffer[tt],C,M,n.COLOR_ATTACHMENT0,Y,tt);else ct(k.__webglFramebuffer,C,M,n.COLOR_ATTACHMENT0,Y,0);if(I(M))R(Y);else if(M.mipmaps.length>0)n.texParameteri(Y,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1);o.unbindTexture()}if(C.depthBuffer)kt(C)}function ge(C){let M=C.textures;for(let k=0,rt=M.length;k<rt;k++){let it=M[k];if(I(it)&&it.mipmapsAutoUpdate===!0){let dt=P(C),gt=l.get(it).__webglTexture;o.bindTexture(dt,gt),R(dt),o.unbindTexture()}}}let Kt=[];function pe(C){if(C.samples>0){if(re(C)===!1){let{textures:M,width:k,height:rt}=C,it=n.COLOR_BUFFER_BIT,dt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=l.get(C),Y=M.length>1;if(Y)for(let ft=0;ft<M.length;ft++)o.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,null),o.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,null,0);if(o.bindFramebuffer(n.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0)o.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]);else o.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let ft=0;ft<M.length;ft++){if(C.resolveDepthBuffer){if(C.depthBuffer)it|=n.DEPTH_BUFFER_BIT;if(C.stencilBuffer&&C.resolveStencilBuffer)it|=n.STENCIL_BUFFER_BIT}if(Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,gt.__webglColorRenderbuffer[ft]);let D=l.get(M[ft]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}if(n.blitFramebuffer(0,0,k,rt,0,0,k,rt,it,n.NEAREST),f===!0){if(Kt.length=0,Kt.push(n.COLOR_ATTACHMENT0+ft),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1)Kt.push(dt);n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Kt)}}if(o.bindFramebuffer(n.READ_FRAMEBUFFER,null),o.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let ft=0;ft<M.length;ft++){o.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,gt.__webglColorRenderbuffer[ft]);let D=l.get(M[ft]).__webglTexture;o.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,D,0)}o.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&f){let M=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function pt(C){return Math.min(c.maxSamples,C.samples)}function re(C){let M=l.get(C);return C.samples>0&&a.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ft(C){let M=u.render.frame;if(_.get(C)!==M)_.set(C,M),C.update()}function Xt(C,M){let{colorSpace:k,format:rt,type:it}=C;if(C.isCompressedTexture===!0||C.isVideoTexture===!0)return M;if(k!==lo&&k!==ai)if(ne.getTransfer(k)===fe){if(rt!==Ln||it!==dn)zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Gt("WebGLTextures: Unsupported texture color space:",k);return M}function Ue(C){if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement)p.width=C.naturalWidth||C.width,p.height=C.naturalHeight||C.height;else if(typeof VideoFrame<"u"&&C instanceof VideoFrame)p.width=C.displayWidth,p.height=C.displayHeight;else p.width=C.width,p.height=C.height;return p}this.allocateTextureUnit=et,this.resetTextureUnits=nt,this.getTextureUnits=ot,this.setTextureUnits=Pt,this.setTexture2D=Et,this.setTexture2DArray=Lt,this.setTexture3D=Nt,this.setTextureCube=wt,this.rebindTextures=Ht,this.setupRenderTarget=F,this.updateRenderTargetMipmap=ge,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=re,this.dispose=j}function Sg(n,a){function o(l,c=ai){let h,u=ne.getTransfer(c);if(l===dn)return n.UNSIGNED_BYTE;if(l===wa)return n.UNSIGNED_SHORT_4_4_4_4;if(l===Aa)return n.UNSIGNED_SHORT_5_5_5_1;if(l===Rc)return n.UNSIGNED_INT_5_9_9_9_REV;if(l===Cc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(l===wc)return n.BYTE;if(l===Ac)return n.SHORT;if(l===cs)return n.UNSIGNED_SHORT;if(l===Ta)return n.INT;if(l===Wn)return n.UNSIGNED_INT;if(l===In)return n.FLOAT;if(l===_n)return n.HALF_FLOAT;if(l===Pc)return n.ALPHA;if(l===Ic)return n.RGB;if(l===Ln)return n.RGBA;if(l===ki)return n.DEPTH_COMPONENT;if(l===Vn)return n.DEPTH_STENCIL;if(l===Lc)return n.RED;if(l===Ra)return n.RED_INTEGER;if(l===ri)return n.RG;if(l===Ca)return n.RG_INTEGER;if(l===Pa)return n.RGBA_INTEGER;if(l===hr||l===ur||l===dr||l===fr)if(u===fe)if(h=a.get("WEBGL_compressed_texture_s3tc_srgb"),h!==null){if(l===hr)return h.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(l===ur)return h.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(l===dr)return h.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(l===fr)return h.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(h=a.get("WEBGL_compressed_texture_s3tc"),h!==null){if(l===hr)return h.COMPRESSED_RGB_S3TC_DXT1_EXT;if(l===ur)return h.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(l===dr)return h.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(l===fr)return h.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(l===Ia||l===La||l===Da||l===Na)if(h=a.get("WEBGL_compressed_texture_pvrtc"),h!==null){if(l===Ia)return h.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(l===La)return h.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(l===Da)return h.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(l===Na)return h.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(l===Ua||l===Fa||l===Oa||l===Ba||l===za||l===pr||l===ka)if(h=a.get("WEBGL_compressed_texture_etc"),h!==null){if(l===Ua||l===Fa)return u===fe?h.COMPRESSED_SRGB8_ETC2:h.COMPRESSED_RGB8_ETC2;if(l===Oa)return u===fe?h.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:h.COMPRESSED_RGBA8_ETC2_EAC;if(l===Ba)return h.COMPRESSED_R11_EAC;if(l===za)return h.COMPRESSED_SIGNED_R11_EAC;if(l===pr)return h.COMPRESSED_RG11_EAC;if(l===ka)return h.COMPRESSED_SIGNED_RG11_EAC}else return null;if(l===Ga||l===Ha||l===Wa||l===Va||l===Xa||l===qa||l===Ya||l===Za||l===Ja||l===$a||l===Ka||l===ja||l===Qa||l===to)if(h=a.get("WEBGL_compressed_texture_astc"),h!==null){if(l===Ga)return u===fe?h.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:h.COMPRESSED_RGBA_ASTC_4x4_KHR;if(l===Ha)return u===fe?h.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:h.COMPRESSED_RGBA_ASTC_5x4_KHR;if(l===Wa)return u===fe?h.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:h.COMPRESSED_RGBA_ASTC_5x5_KHR;if(l===Va)return u===fe?h.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:h.COMPRESSED_RGBA_ASTC_6x5_KHR;if(l===Xa)return u===fe?h.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:h.COMPRESSED_RGBA_ASTC_6x6_KHR;if(l===qa)return u===fe?h.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:h.COMPRESSED_RGBA_ASTC_8x5_KHR;if(l===Ya)return u===fe?h.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:h.COMPRESSED_RGBA_ASTC_8x6_KHR;if(l===Za)return u===fe?h.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:h.COMPRESSED_RGBA_ASTC_8x8_KHR;if(l===Ja)return u===fe?h.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:h.COMPRESSED_RGBA_ASTC_10x5_KHR;if(l===$a)return u===fe?h.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:h.COMPRESSED_RGBA_ASTC_10x6_KHR;if(l===Ka)return u===fe?h.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:h.COMPRESSED_RGBA_ASTC_10x8_KHR;if(l===ja)return u===fe?h.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:h.COMPRESSED_RGBA_ASTC_10x10_KHR;if(l===Qa)return u===fe?h.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:h.COMPRESSED_RGBA_ASTC_12x10_KHR;if(l===to)return u===fe?h.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:h.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(l===eo||l===no||l===io)if(h=a.get("EXT_texture_compression_bptc"),h!==null){if(l===eo)return u===fe?h.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:h.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(l===no)return h.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(l===io)return h.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(l===so||l===ro||l===mr||l===ao)if(h=a.get("EXT_texture_compression_rgtc"),h!==null){if(l===so)return h.COMPRESSED_RED_RGTC1_EXT;if(l===ro)return h.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(l===mr)return h.COMPRESSED_RED_GREEN_RGTC2_EXT;if(l===ao)return h.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(l===si)return n.UNSIGNED_INT_24_8;return n[l]!==void 0?n[l]:null}return{convert:o}}var Mg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bg=`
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

}`;class Dh{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,a){if(this.texture===null){let o=new Rr(n.texture);if(n.depthNear!==a.depthNear||n.depthFar!==a.depthFar)this.depthNear=n.depthNear,this.depthFar=n.depthFar;this.texture=o}}getMesh(n){if(this.texture!==null){if(this.mesh===null){let a=n.cameras[0].viewport,o=new pn({vertexShader:Mg,fragmentShader:bg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new De(new gs(20,20),o)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Nh extends xn{constructor(n,a){super();let o=this,l=null,c=1,h=null,u="local-floor",d=1,f=null,p=null,_=null,g=null,m=null,y=null,E=typeof XRWebGLBinding<"u",A=new Dh,x={},v=a.getContextAttributes(),w=null,I=null,R=[],P=[],N=new Ut,S=null,T=null,B=new qe;B.viewport=new ye;let q=new qe;q.viewport=new ye;let O=[B,q],X=new Go,st=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let at=R[et];if(at===void 0)at=new ds,R[et]=at;return at.getTargetRaySpace()},this.getControllerGrip=function(et){let at=R[et];if(at===void 0)at=new ds,R[et]=at;return at.getGripSpace()},this.getHand=function(et){let at=R[et];if(at===void 0)at=new ds,R[et]=at;return at.getHandSpace()};function j(et){let at=P.indexOf(et.inputSource);if(at===-1)return;let Et=R[at];if(Et!==void 0)Et.update(et.inputSource,et.frame,f||h),Et.dispatchEvent({type:et.type,data:et.inputSource})}function Z(){l.removeEventListener("select",j),l.removeEventListener("selectstart",j),l.removeEventListener("selectend",j),l.removeEventListener("squeeze",j),l.removeEventListener("squeezestart",j),l.removeEventListener("squeezeend",j),l.removeEventListener("end",Z),l.removeEventListener("inputsourceschange",H);for(let et=0;et<R.length;et++){let at=P[et];if(at===null)continue;P[et]=null,R[et].disconnect(at)}st=null,L=null,A.reset();for(let et in x)delete x[et];if(n.setRenderTarget(w),m=null,g=null,_=null,l=null,I=null,Pt.stop(),o.isPresenting=!1,n.setPixelRatio(S),n.setSize(N.width,N.height,!1),T!==null){let et=T.camera;et.fov=T.fov,et.zoom=T.zoom,et.updateProjectionMatrix(),T=null}o.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){if(c=et,o.isPresenting===!0)zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){if(u=et,o.isPresenting===!0)zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||h},this.setReferenceSpace=function(et){f=et},this.getBaseLayer=function(){return g!==null?g:m},this.getBinding=function(){if(_===null&&E)_=new XRWebGLBinding(l,a);return _},this.getFrame=function(){return y},this.getSession=function(){return l},this.setSession=async function(et){if(l=et,l!==null){if(w=n.getRenderTarget(),l.addEventListener("select",j),l.addEventListener("selectstart",j),l.addEventListener("selectend",j),l.addEventListener("squeeze",j),l.addEventListener("squeezestart",j),l.addEventListener("squeezeend",j),l.addEventListener("end",Z),l.addEventListener("inputsourceschange",H),v.xrCompatible!==!0)await a.makeXRCompatible();if(S=n.getPixelRatio(),n.getSize(N),!(E&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Et={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:c};m=new XRWebGLLayer(l,a,Et),l.updateRenderState({baseLayer:m}),n.setPixelRatio(1),n.setSize(m.framebufferWidth,m.framebufferHeight,!1),I=new sn(m.framebufferWidth,m.framebufferHeight,{format:Ln,type:dn,colorSpace:n.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let Et=null,Lt=null,Nt=null;if(v.depth)Nt=v.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,Et=v.stencil?Vn:ki,Lt=v.stencil?si:Wn;let wt={colorFormat:a.RGBA8,depthFormat:Nt,scaleFactor:c};_=this.getBinding(),g=_.createProjectionLayer(wt),l.updateRenderState({layers:[g]}),n.setPixelRatio(1),n.setSize(g.textureWidth,g.textureHeight,!1),I=new sn(g.textureWidth,g.textureHeight,{format:Ln,type:dn,depthTexture:new Zn(g.textureWidth,g.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:v.stencil,colorSpace:n.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(d),f=null,h=await l.requestReferenceSpace(u),Pt.setContext(l),Pt.start(),o.isPresenting=!0,o.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function H(et){for(let at=0;at<et.removed.length;at++){let Et=et.removed[at],Lt=P.indexOf(Et);if(Lt>=0)P[Lt]=null,R[Lt].disconnect(Et)}for(let at=0;at<et.added.length;at++){let Et=et.added[at],Lt=P.indexOf(Et);if(Lt===-1){for(let wt=0;wt<R.length;wt++)if(wt>=P.length){P.push(Et),Lt=wt;break}else if(P[wt]===null){P[wt]=Et,Lt=wt;break}if(Lt===-1)break}let Nt=R[Lt];if(Nt)Nt.connect(Et)}}function ut(et,at){if(at===null)et.matrixWorld.copy(et.matrix);else et.matrixWorld.multiplyMatrices(at.matrixWorld,et.matrix);et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(l===null)return;let{near:at,far:Et}=et;if(A.texture!==null){if(A.depthNear>0)at=A.depthNear;if(A.depthFar>0)Et=A.depthFar}if(X.near=q.near=B.near=at,X.far=q.far=B.far=Et,st!==X.near||L!==X.far)l.updateRenderState({depthNear:X.near,depthFar:X.far}),st=X.near,L=X.far;X.layers.mask=et.layers.mask|6,B.layers.mask=X.layers.mask&-5,q.layers.mask=X.layers.mask&-3;let Lt=et.parent,Nt=X.cameras;ut(X,Lt);for(let wt=0;wt<Nt.length;wt++)ut(Nt[wt],Lt);if(X.projectionMatrix.copy(B.projectionMatrix),X.projectionMatrixInverse.copy(B.projectionMatrixInverse),T===null&&et.isPerspectiveCamera)T={camera:et,fov:et.fov,zoom:et.zoom};J(et,X,Lt)};function J(et,at,Et){if(Et===null)et.matrix.copy(at.matrixWorld);else et.matrix.copy(Et.matrixWorld),et.matrix.invert(),et.matrix.multiply(at.matrixWorld);if(et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(at.projectionMatrix),et.projectionMatrixInverse.copy(at.projectionMatrixInverse),et.isPerspectiveCamera)et.fov=Ui*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1}this.getCamera=function(){return X},this.getFoveation=function(){if(g===null&&m===null)return;return d},this.setFoveation=function(et){if(d=et,g!==null)g.fixedFoveation=et;if(m!==null&&m.fixedFoveation!==void 0)m.fixedFoveation=et},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(X)},this.getCameraTexture=function(et){return x[et]};let nt=null;function ot(et,at){if(p=at.getViewerPose(f||h),y=at,p!==null){let Et=p.views;if(m!==null)n.setRenderTargetFramebuffer(I,m.framebuffer),n.setRenderTarget(I);let Lt=!1;if(Et.length!==X.cameras.length)X.cameras.length=0,Lt=!0;for(let Jt=0;Jt<Et.length;Jt++){let Vt=Et[Jt],ce=null;if(m!==null)ce=m.getViewport(Vt);else{let _e=_.getViewSubImage(g,Vt);if(ce=_e.viewport,Jt===0)n.setRenderTargetTextures(I,_e.colorTexture,_e.depthStencilTexture),n.setRenderTarget(I)}let Zt=O[Jt];if(Zt===void 0)Zt=new qe,Zt.layers.enable(Jt),Zt.viewport=new ye,O[Jt]=Zt;if(Zt.matrix.fromArray(Vt.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(Vt.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(ce.x,ce.y,ce.width,ce.height),Jt===0)X.matrix.copy(Zt.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale);if(Lt===!0)X.cameras.push(Zt)}let Nt=l.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&E){_=o.getBinding();let Jt=_.getDepthInformation(Et[0]);if(Jt&&Jt.isValid&&Jt.texture)A.init(Jt,l.renderState)}if(Nt&&Nt.includes("camera-access")&&E){n.state.unbindTexture(),_=o.getBinding();for(let Jt=0;Jt<Et.length;Jt++){let Vt=Et[Jt].camera;if(Vt){let ce=x[Vt];if(!ce)ce=new Rr,x[Vt]=ce;let Zt=_.getCameraImage(Vt);ce.sourceTexture=Zt}}}}for(let Et=0;Et<R.length;Et++){let Lt=P[Et],Nt=R[Et];if(Lt!==null&&Nt!==void 0)Nt.update(Lt,at,f||h)}if(nt)nt(et,at);if(at.detectedPlanes)o.dispatchEvent({type:"planesdetected",data:at});y=null}let Pt=new xh;Pt.setAnimationLoop(ot),this.setAnimationLoop=function(et){nt=et},this.dispose=function(){}}}var Eg=new ue,Uh=new Wt;Uh.set(-1,0,0,0,1,0,0,0,1);function Tg(n,a){function o(x,v){if(x.matrixAutoUpdate===!0)x.updateMatrix();v.value.copy(x.matrix)}function l(x,v){if(v.color.getRGB(x.fogColor.value,wo(n)),v.isFog)x.fogNear.value=v.near,x.fogFar.value=v.far;else if(v.isFogExp2)x.fogDensity.value=v.density}function c(x,v,w,I,R){if(v.isNodeMaterial)v.uniformsNeedUpdate=!1;else if(v.isMeshBasicMaterial)h(x,v);else if(v.isMeshLambertMaterial){if(h(x,v),v.envMap)x.envMapIntensity.value=v.envMapIntensity}else if(v.isMeshToonMaterial)h(x,v),g(x,v);else if(v.isMeshPhongMaterial){if(h(x,v),_(x,v),v.envMap)x.envMapIntensity.value=v.envMapIntensity}else if(v.isMeshStandardMaterial){if(h(x,v),m(x,v),v.isMeshPhysicalMaterial)y(x,v,R)}else if(v.isMeshMatcapMaterial)h(x,v),E(x,v);else if(v.isMeshDepthMaterial)h(x,v);else if(v.isMeshDistanceMaterial)h(x,v),A(x,v);else if(v.isMeshNormalMaterial)h(x,v);else if(v.isLineBasicMaterial){if(u(x,v),v.isLineDashedMaterial)d(x,v)}else if(v.isPointsMaterial)f(x,v,w,I);else if(v.isSpriteMaterial)p(x,v);else if(v.isShadowMaterial)x.color.value.copy(v.color),x.opacity.value=v.opacity;else if(v.isShaderMaterial)v.uniformsNeedUpdate=!1}function h(x,v){if(x.opacity.value=v.opacity,v.color)x.diffuse.value.copy(v.color);if(v.emissive)x.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity);if(v.map)x.map.value=v.map,o(v.map,x.mapTransform);if(v.alphaMap)x.alphaMap.value=v.alphaMap,o(v.alphaMap,x.alphaMapTransform);if(v.bumpMap){if(x.bumpMap.value=v.bumpMap,o(v.bumpMap,x.bumpMapTransform),x.bumpScale.value=v.bumpScale,v.side===ke)x.bumpScale.value*=-1}if(v.normalMap){if(x.normalMap.value=v.normalMap,o(v.normalMap,x.normalMapTransform),x.normalScale.value.copy(v.normalScale),v.side===ke)x.normalScale.value.negate()}if(v.displacementMap)x.displacementMap.value=v.displacementMap,o(v.displacementMap,x.displacementMapTransform),x.displacementScale.value=v.displacementScale,x.displacementBias.value=v.displacementBias;if(v.emissiveMap)x.emissiveMap.value=v.emissiveMap,o(v.emissiveMap,x.emissiveMapTransform);if(v.specularMap)x.specularMap.value=v.specularMap,o(v.specularMap,x.specularMapTransform);if(v.alphaTest>0)x.alphaTest.value=v.alphaTest;let w=a.get(v),{envMap:I,envMapRotation:R}=w;if(I){if(x.envMap.value=I,x.envMapRotation.value.setFromMatrix4(Eg.makeRotationFromEuler(R)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1)x.envMapRotation.value.premultiply(Uh);x.reflectivity.value=v.reflectivity,x.ior.value=v.ior,x.refractionRatio.value=v.refractionRatio}if(v.lightMap)x.lightMap.value=v.lightMap,x.lightMapIntensity.value=v.lightMapIntensity,o(v.lightMap,x.lightMapTransform);if(v.aoMap)x.aoMap.value=v.aoMap,x.aoMapIntensity.value=v.aoMapIntensity,o(v.aoMap,x.aoMapTransform)}function u(x,v){if(x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,v.map)x.map.value=v.map,o(v.map,x.mapTransform)}function d(x,v){x.dashSize.value=v.dashSize,x.totalSize.value=v.dashSize+v.gapSize,x.scale.value=v.scale}function f(x,v,w,I){if(x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.size.value=v.size*w,x.scale.value=I*0.5,v.map)x.map.value=v.map,o(v.map,x.uvTransform);if(v.alphaMap)x.alphaMap.value=v.alphaMap,o(v.alphaMap,x.alphaMapTransform);if(v.alphaTest>0)x.alphaTest.value=v.alphaTest}function p(x,v){if(x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.rotation.value=v.rotation,v.map)x.map.value=v.map,o(v.map,x.mapTransform);if(v.alphaMap)x.alphaMap.value=v.alphaMap,o(v.alphaMap,x.alphaMapTransform);if(v.alphaTest>0)x.alphaTest.value=v.alphaTest}function _(x,v){x.specular.value.copy(v.specular),x.shininess.value=Math.max(v.shininess,0.0001)}function g(x,v){if(v.gradientMap)x.gradientMap.value=v.gradientMap}function m(x,v){if(x.metalness.value=v.metalness,v.metalnessMap)x.metalnessMap.value=v.metalnessMap,o(v.metalnessMap,x.metalnessMapTransform);if(x.roughness.value=v.roughness,v.roughnessMap)x.roughnessMap.value=v.roughnessMap,o(v.roughnessMap,x.roughnessMapTransform);if(v.envMap)x.envMapIntensity.value=v.envMapIntensity}function y(x,v,w){if(x.ior.value=v.ior,v.diffuseRoughness>0){if(x.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap)x.diffuseRoughnessMap.value=v.diffuseRoughnessMap,o(v.diffuseRoughnessMap,x.diffuseRoughnessMapTransform)}if(v.sheen>0){if(x.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),x.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap)x.sheenColorMap.value=v.sheenColorMap,o(v.sheenColorMap,x.sheenColorMapTransform);if(v.sheenRoughnessMap)x.sheenRoughnessMap.value=v.sheenRoughnessMap,o(v.sheenRoughnessMap,x.sheenRoughnessMapTransform)}if(v.clearcoat>0){if(x.clearcoat.value=v.clearcoat,x.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap)x.clearcoatMap.value=v.clearcoatMap,o(v.clearcoatMap,x.clearcoatMapTransform);if(v.clearcoatRoughnessMap)x.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,o(v.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform);if(v.clearcoatNormalMap){if(x.clearcoatNormalMap.value=v.clearcoatNormalMap,o(v.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===ke)x.clearcoatNormalScale.value.negate()}}if(v.dispersion>0)x.dispersion.value=v.dispersion;if(v.retroreflectivity>0)x.retroreflectivity.value=v.retroreflectivity;if(v.iridescence>0){if(x.iridescence.value=v.iridescence,x.iridescenceIOR.value=v.iridescenceIOR,x.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap)x.iridescenceMap.value=v.iridescenceMap,o(v.iridescenceMap,x.iridescenceMapTransform);if(v.iridescenceThicknessMap)x.iridescenceThicknessMap.value=v.iridescenceThicknessMap,o(v.iridescenceThicknessMap,x.iridescenceThicknessMapTransform)}if(v.transmission>0){if(x.transmission.value=v.transmission,x.transmissionSamplerMap.value=w.texture,x.transmissionSamplerSize.value.set(w.width,w.height),v.transmissionMap)x.transmissionMap.value=v.transmissionMap,o(v.transmissionMap,x.transmissionMapTransform);if(x.thickness.value=v.thickness,v.thicknessMap)x.thicknessMap.value=v.thicknessMap,o(v.thicknessMap,x.thicknessMapTransform);x.attenuationDistance.value=v.attenuationDistance,x.attenuationColor.value.copy(v.attenuationColor)}if(v.anisotropy>0){if(x.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap)x.anisotropyMap.value=v.anisotropyMap,o(v.anisotropyMap,x.anisotropyMapTransform)}if(x.specularIntensity.value=v.specularIntensity,x.specularColor.value.copy(v.specularColor),v.specularColorMap)x.specularColorMap.value=v.specularColorMap,o(v.specularColorMap,x.specularColorMapTransform);if(v.specularIntensityMap)x.specularIntensityMap.value=v.specularIntensityMap,o(v.specularIntensityMap,x.specularIntensityMapTransform)}function E(x,v){if(v.matcap)x.matcap.value=v.matcap}function A(x,v){let w=a.get(v).light;x.referencePosition.value.setFromMatrixPosition(w.matrixWorld),x.nearDistance.value=w.shadow.camera.near,x.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:l,refreshMaterialUniforms:c}}function wg(n,a,o,l){let c={},h={};function u(w,I){let R=I.program;l.uniformBlockBinding(w,R,c[w.id])}function d(w,I){let R=c[w.id];if(R===void 0)E(w),R=f(w),c[w.id]=R,w.addEventListener("dispose",x);let P=I.program;l.updateUBOMapping(w,P);let N=a.render.frame;if(h[w.id]!==N)p(w),h[w.id]=N}function f(w){let I=n.createBuffer(),{__size:R,usage:P}=w;return n.bindBuffer(n.UNIFORM_BUFFER,I),n.bufferData(n.UNIFORM_BUFFER,R,P),n.bindBuffer(n.UNIFORM_BUFFER,null),I}function p(w){let I=c[w.id],{uniforms:R,__cache:P}=w;n.bindBuffer(n.UNIFORM_BUFFER,I);for(let N=0,S=R.length;N<S;N++){let T=R[N];if(Array.isArray(T))for(let B=0,q=T.length;B<q;B++)_(T[B],N,B,P);else _(T,N,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function _(w,I,R,P){if(m(w,I,R,P)===!0){let{__offset:N,value:S}=w;if(Array.isArray(S)){let T=0;for(let B=0;B<S.length;B++){let q=S[B],O=A(q,!0);g(q,w.__data,T),T+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else g(S,w.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,N,w.__data)}}function g(w,I,R){if(typeof w==="number"||typeof w==="boolean")I[R]=w;else if(w.isMatrix3)I[R]=w.elements[0],I[R+1]=w.elements[1],I[R+2]=w.elements[2],I[R+3]=0,I[R+4]=w.elements[3],I[R+5]=w.elements[4],I[R+6]=w.elements[5],I[R+7]=0,I[R+8]=w.elements[6],I[R+9]=w.elements[7],I[R+10]=w.elements[8],I[R+11]=0;else if(ArrayBuffer.isView(w))I.set(w.subarray(0,I.length-R),R);else w.toArray(I,R)}function m(w,I,R,P){let N=w.value,S=I+"_"+R;if(Array.isArray(N)){if(P[S]===void 0)P[S]=[];let T=P[S],B=!1;for(let q=0;q<N.length;q++)if(y(N[q],T,q)===!0)B=!0;return B}return y(N,P,S)}function y(w,I,R){if(I[R]===void 0){if(typeof w==="number"||typeof w==="boolean")I[R]=w;else if(ArrayBuffer.isView(w))I[R]=w.slice();else I[R]=w.clone();return!0}else{let P=I[R];if(typeof w==="number"||typeof w==="boolean"){if(P!==w)return I[R]=w,!0}else if(ArrayBuffer.isView(w))return!0;else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function E(w){let I=w.uniforms,R=0,P=16;for(let S=0,T=I.length;S<T;S++){let B=Array.isArray(I[S])?I[S]:[I[S]];for(let q=0,O=B.length;q<O;q++){let X=B[q],st=Array.isArray(X.value)?X.value:[X.value],L=Array.isArray(I[S])||Array.isArray(X.value),j=R;for(let H=0,ut=st.length;H<ut;H++){let J=st[H],nt=A(J,L),ot=R%P,Pt=ot%nt.boundary,et=ot+Pt;if(R+=Pt,et!==0&&P-et<nt.storage)R+=P-et;if(H===0)j=R;R+=nt.storage}let Z=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new Z((R-j)/Float32Array.BYTES_PER_ELEMENT),X.__offset=j}}let N=R%P;if(N>0)R+=P-N;return w.__size=R,w.__cache={},this}function A(w,I){let R={boundary:0,storage:0};if(typeof w==="number"||typeof w==="boolean")R.boundary=4,R.storage=4;else if(w.isVector2)R.boundary=8,R.storage=8;else if(w.isVector3||w.isColor)R.boundary=16,R.storage=12;else if(w.isVector4)R.boundary=16,R.storage=16;else if(w.isMatrix3)R.boundary=16,R.storage=48;else if(w.isMatrix4)R.boundary=16,R.storage=64;else if(w.isTexture)zt("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(w))R.boundary=16,R.storage=w.byteLength;else zt("WebGLRenderer: Unsupported uniform value type.",w);if(I===!0)R.boundary=16,R.storage=Math.ceil(R.storage/16)*16;return R}function x(w){let I=w.target;I.removeEventListener("dispose",x),n.deleteBuffer(c[I.id]),delete c[I.id],delete h[I.id]}function v(){for(let w in c)n.deleteBuffer(c[w]);c={},h={}}return{bind:u,update:d,dispose:v}}var Ag=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yn=null;function Rg(){if(yn===null)yn=new To(Ag,16,16,ri,_n),yn.name="DFG_LUT",yn.minFilter=en,yn.magFilter=en,yn.wrapS=lr,yn.wrapT=lr,yn.generateMipmaps=!1,yn.needsUpdate=!0;return yn}class Zo{constructor(n={}){let{canvas:a=zc(),context:o=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:u=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:f=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:g=!1,outputBufferType:m=dn}=n;this.isWebGLRenderer=!0;let y;if(o!==null){if(typeof WebGLRenderingContext<"u"&&o instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=o.getContextAttributes().alpha}else y=h;let E=m,A=new Set([Pa,Ca,Ra]),x=new Set([dn,Wn,cs,si,wa,Aa]),v=new Uint32Array(4),w=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[]},R=null,P=null,N=[],S=[],T=null;this.domElement=a,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,q=!1,O=null,X=null,st=null,L=null;this._outputColorSpace=oi;let j=0,Z=0,H=null,ut=-1,J=null,nt=new ye,ot=new ye,Pt=null,et=new Yt(0),at=0,{width:Et,height:Lt}=a,Nt=1,wt=null,ie=null,Jt=new ye(0,0,Et,Lt),Vt=new ye(0,0,Et,Lt),ce=!1,Zt=new ni,_e=new Mr,xe=!1,we=!1,We=new ue,ct=new z,Mt=new ye,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kt=!1;function Ht(){return H===null?Nt:1}let F=o;function ge(b,U){return a.getContext(b,U)}let Kt,pe,pt,re,Ft,Xt,Ue,C,M,k,rt,it,dt,gt,Y,tt,ft,D,Q,K,lt,ht,xt;try{let b={alpha:!0,depth:l,stencil:c,antialias:u,premultipliedAlpha:d,preserveDrawingBuffer:f,powerPreference:p,failIfMajorPerformanceCaveat:_};if("setAttribute"in a)a.setAttribute("data-engine",`three.js r${Wl}`);if(a.addEventListener("webglcontextlost",yt,!1),a.addEventListener("webglcontextrestored",Bt,!1),a.addEventListener("webglcontextcreationerror",$t,!1),F===null){if(F=ge("webgl2",b),F===null)if(ge("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(b){throw a.removeEventListener("webglcontextlost",yt,!1),a.removeEventListener("webglcontextrestored",Bt,!1),a.removeEventListener("webglcontextcreationerror",$t,!1),Gt("WebGLRenderer: "+b.message),b}function Ot(){if(Kt=new zp(F),Kt.init(),lt=new Sg(F,Kt),pe=new Rp(F,Kt,n,lt),pt=new vg(F,Kt),pe.reversedDepthBuffer&&g)pt.buffers.depth.setReversed(!0);X=F.createFramebuffer(),st=F.createFramebuffer(),L=F.createFramebuffer(),re=new Hp(F),Ft=new rg,Xt=new yg(F,Kt,pt,Ft,pe,lt,re),Ue=new Bp(B),C=new Wu(F),ht=new wp(F,C),M=new kp(F,C,re,ht),k=new Vp(F,M,C,ht,re),D=new Wp(F,pe,Xt),Y=new Cp(Ft),rt=new sg(B,Ue,Kt,pe,ht,Y),it=new Tg(B,Ft),dt=new og,gt=new fg(Kt),ft=new Tp(B,Ue,pt,k,y,d),tt=new xg(B,k,pe),xt=new wg(F,re,pe,pt),Q=new Ap(F,Kt,re),K=new Gp(F,Kt,re),re.programs=rt.programs,B.capabilities=pe,B.extensions=Kt,B.properties=Ft,B.renderLists=dt,B.shadowMap=tt,B.state=pt,B.info=re}if(E!==dn)T=new qp(E,a.width,a.height,u,l,c);let Dt=new Nh(B,F);this.xr=Dt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let b=Kt.get("WEBGL_lose_context");if(b)b.loseContext()},this.forceContextRestore=function(){let b=Kt.get("WEBGL_lose_context");if(b)b.restoreContext()},this.getPixelRatio=function(){return Nt},this.setPixelRatio=function(b){if(b===void 0)return;Nt=b,this.setSize(Et,Lt,!1)},this.getSize=function(b){return b.set(Et,Lt)},this.setSize=function(b,U,V=!0){if(Dt.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Et=b,Lt=U,a.width=Math.floor(b*Nt),a.height=Math.floor(U*Nt),V===!0)a.style.width=b+"px",a.style.height=U+"px";if(T!==null)T.setSize(a.width,a.height);this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(Et*Nt,Lt*Nt).floor()},this.setDrawingBufferSize=function(b,U,V){Et=b,Lt=U,Nt=V,a.width=Math.floor(b*V),a.height=Math.floor(U*V),this.setViewport(0,0,b,U)},this.setEffects=function(b){if(E===dn){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let U=0;U<b.length;U++)if(b[U].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(nt)},this.getViewport=function(b){return b.copy(Jt)},this.setViewport=function(b,U,V,G){if(b.isVector4)Jt.set(b.x,b.y,b.z,b.w);else Jt.set(b,U,V,G);pt.viewport(nt.copy(Jt).multiplyScalar(Ht()).round())},this.getScissor=function(b){return b.copy(Vt)},this.setScissor=function(b,U,V,G){if(b.isVector4)Vt.set(b.x,b.y,b.z,b.w);else Vt.set(b,U,V,G);pt.scissor(ot.copy(Vt).multiplyScalar(Ht()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(b){pt.setScissorTest(ce=b)},this.setOpaqueSort=function(b){wt=b},this.setTransparentSort=function(b){ie=b},this.getClearColor=function(b){return b.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor(...arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha(...arguments)},this.clear=function(b=!0,U=!0,V=!0){let G=0;if(b){let W=!1;if(H!==null){let _t=H.texture.format;W=A.has(_t)}if(W){let _t=H.texture.type,At=x.has(_t),mt=ft.getClearColor(),bt=ft.getClearAlpha(),{r:It,g:qt,b:te}=mt;if(At)v[0]=It,v[1]=qt,v[2]=te,v[3]=bt,F.clearBufferuiv(F.COLOR,0,v);else w[0]=It,w[1]=qt,w[2]=te,w[3]=bt,F.clearBufferiv(F.COLOR,0,w)}else G|=F.COLOR_BUFFER_BIT}if(U)G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(V)G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(G!==0)F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),O=b},this.dispose=function(){a.removeEventListener("webglcontextlost",yt,!1),a.removeEventListener("webglcontextrestored",Bt,!1),a.removeEventListener("webglcontextcreationerror",$t,!1),ft.dispose(),dt.dispose(),gt.dispose(),Xt.dispose(),Ft.dispose(),Ue.dispose(),k.dispose(),M.dispose(),ht.dispose(),xt.dispose(),rt.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",Qo),Dt.removeEventListener("sessionend",tl),Jn.stop()};function yt(b){b.preventDefault(),ns("WebGLRenderer: Context Lost."),q=!0}function Bt(){ns("WebGLRenderer: Context Restored."),q=!1;let b=re.autoReset,U=tt.enabled,V=tt.autoUpdate,G=tt.needsUpdate,W=tt.type;Ot(),re.autoReset=b,tt.enabled=U,tt.autoUpdate=V,tt.needsUpdate=G,tt.type=W}function $t(b){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function St(b){let U=b.target;U.removeEventListener("dispose",St),he(U)}function he(b){Ae(b),Ft.remove(b)}function Ae(b){let U=Ft.get(b).programs;if(U!==void 0){if(U.forEach(function(V){rt.releaseProgram(V)}),b.isShaderMaterial)rt.releaseShaderCache(b)}}this.renderBufferDirect=function(b,U,V,G,W,_t){if(U===null)U=Tt;let At=W.isMesh&&W.matrixWorld.determinantAffine()<0,mt=Xh(b,U,V,G,W);pt.setMaterial(G,At);let bt=V.index,It=1;if(G.wireframe===!0){if(bt=M.getWireframeAttribute(V),bt===void 0)return;It=2}let qt=V.drawRange,te=V.attributes.position,Rt=qt.start*It,ee=(qt.start+qt.count)*It;if(_t!==null)Rt=Math.max(Rt,_t.start*It),ee=Math.min(ee,(_t.start+_t.count)*It);if(bt!==null)Rt=Math.max(Rt,0),ee=Math.min(ee,bt.count);else if(te!==void 0&&te!==null)Rt=Math.max(Rt,0),ee=Math.min(ee,te.count);let Se=ee-Rt;if(Se<0||Se===1/0)return;ht.setup(W,G,mt,V,bt);let me,de=Q;if(bt!==null)me=C.get(bt),de=K,de.setIndex(me);if(W.isMesh)if(G.wireframe===!0)pt.setLineWidth(G.wireframeLinewidth*Ht()),de.setMode(F.LINES);else de.setMode(F.TRIANGLES);else if(W.isLine){let Fe=G.linewidth;if(Fe===void 0)Fe=1;if(pt.setLineWidth(Fe*Ht()),W.isLineSegments)de.setMode(F.LINES);else if(W.isLineLoop)de.setMode(F.LINE_LOOP);else de.setMode(F.LINE_STRIP)}else if(W.isPoints)de.setMode(F.POINTS);else if(W.isSprite)de.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(!Kt.get("WEBGL_multi_draw")){let{_multiDrawStarts:Fe,_multiDrawCounts:Ct,_multiDrawCount:Ve}=W,ae=bt?C.get(bt).bytesPerElement:1,$n=Ft.get(G).currentProgram.getUniforms();for(let Oe=0;Oe<Ve;Oe++)$n.setValue(F,"_gl_DrawID",Oe),de.render(Fe[Oe]/ae,Ct[Oe])}else de.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)de.renderInstances(Rt,Se,W.count);else if(V.isInstancedBufferGeometry){let Fe=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ct=Math.min(V.instanceCount,Fe);de.renderInstances(Rt,Se,Ct)}else de.render(Rt,Se)};function Mn(b,U,V,G){if(O!==null&&b.isNodeMaterial)O.setObject(G,b);if(xe===!0)Y.setState(b,V,!1);if(b.transparent===!0&&b.side===tn&&b.forceSinglePass===!1)b.side=ke,b.needsUpdate=!0,Vi(b,U,G),b.side=kn,b.needsUpdate=!0,Vi(b,U,G),b.side=tn;else Vi(b,U,G)}this.compile=function(b,U,V=null){if(V===null)V=b;if(O!==null)O.renderStart(b,U,V);if(P=gt.get(V),P.init(U),S.push(P),V.traverseVisible(function(W){if(W.isLight&&W.layers.test(U.layers)){if(P.pushLight(W),W.castShadow)P.pushShadow(W)}}),b!==V)b.traverseVisible(function(W){if(W.isLight&&W.layers.test(U.layers)){if(P.pushLight(W),W.castShadow)P.pushShadow(W)}});if(P.setupLights(),O!==null)O.updateLights(P.state.lightsArray);if(we=this.localClippingEnabled,xe=Y.init(this.clippingPlanes,we),xe===!0)Y.setGlobalState(this.clippingPlanes,U);if(O!==null)tt.render(P.state.shadowsArray,V,U);let G=new Set;if(b.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let _t=W.material;if(_t)if(Array.isArray(_t))for(let At=0;At<_t.length;At++){let mt=_t[At];Mn(mt,V,U,W),G.add(mt)}else Mn(_t,V,U,W),G.add(_t)}),P=S.pop(),O!==null)O.renderEnd();return G},this.compileAsync=function(b,U,V=null){let G=this.compile(b,U,V);return new Promise((W)=>{function _t(){if(G.forEach(function(At){let bt=Ft.get(At).currentProgram;if(bt===void 0||bt.isReady())G.delete(At)}),G.size===0){W(b);return}setTimeout(_t,10)}if(Kt.get("KHR_parallel_shader_compile")!==null)_t();else setTimeout(_t,10)})};let Wr=null;function Wh(b){if(Wr)Wr(b)}function Qo(){Jn.stop()}function tl(){Jn.start()}let Jn=new xh;if(Jn.setAnimationLoop(Wh),typeof self<"u")Jn.setContext(self);this.setAnimationLoop=function(b){Wr=b,Dt.setAnimationLoop(b),b===null?Jn.stop():Jn.start()},Dt.addEventListener("sessionstart",Qo),Dt.addEventListener("sessionend",tl),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;if(O!==null)O.renderStart(b,U);let V=Dt.enabled===!0&&Dt.isPresenting===!0,G=T!==null&&(H===null||V)&&T.begin(B,H);if(b.matrixWorldAutoUpdate===!0)b.updateMatrixWorld();if(U.parent===null&&U.matrixWorldAutoUpdate===!0)U.updateMatrixWorld();if(Dt.enabled===!0&&Dt.isPresenting===!0&&(T===null||T.isCompositing()===!1)){if(Dt.cameraAutoUpdate===!0)Dt.updateCamera(U);U=Dt.getCamera()}if(b.isScene===!0)b.onBeforeRender(B,b,U,H);if(P=gt.get(b,S.length),P.init(U),P.state.textureUnits=Xt.getTextureUnits(),S.push(P),We.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera)_e.setFromArrayCamera(U);else Zt.setFromProjectionMatrix(We,mo,U.reversedDepth);if(we=this.localClippingEnabled,xe=Y.init(this.clippingPlanes,we),R=dt.get(b,N.length),R.init(),N.push(R),this.info.render.frame++,Dt.enabled===!0&&Dt.isPresenting===!0){let At=B.xr.getDepthSensingMesh();if(At!==null)Vr(At,U,-1/0,B.sortObjects)}if(Vr(b,U,0,B.sortObjects),R.finish(),O!==null)O.updateLights(P.state.lightsArray);if(B.sortObjects===!0)R.sort(wt,ie);if(kt=Dt.enabled===!1||Dt.isPresenting===!1||Dt.hasDepthSensing()===!1,kt)ft.addToRenderList(R,b);if(this.info.autoReset===!0)this.info.reset();if(xe===!0)Y.beginShadows();let W=P.state.shadowsArray;if(tt.render(W,b,U),xe===!0)Y.endShadows();if((G&&T.hasRenderPass())===!1){let At=R.opaque,mt=R.transmissive;if(P.setupLights(),U.isArrayCamera){let bt=U.cameras;if(mt.length>0)for(let It=0,qt=bt.length;It<qt;It++){let te=bt[It];nl(At,mt,b,te)}if(kt)ft.render(b);for(let It=0,qt=bt.length;It<qt;It++){let te=bt[It];el(R,b,te,te.viewport)}}else{if(mt.length>0)nl(At,mt,b,U);if(kt)ft.render(b);el(R,b,U)}}if(H!==null&&Z===0)Xt.updateMultisampleRenderTarget(H),Xt.updateRenderTargetMipmap(H);if(G)T.end(B);if(b.isScene===!0)b.onAfterRender(B,b,U);if(ht.resetDefaultState(),ut=-1,J=null,S.pop(),S.length>0){if(P=S[S.length-1],Xt.setTextureUnits(P.state.textureUnits),xe===!0)Y.setGlobalState(B.clippingPlanes,P.state.camera)}else P=null;if(N.pop(),N.length>0)R=N[N.length-1];else R=null;if(O!==null)O.renderEnd()};function Vr(b,U,V,G){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)V=b.renderOrder;else if(b.isLOD){if(b.autoUpdate===!0)b.update(U)}else if(b.isLight){if(P.pushLight(b),b.castShadow)P.pushShadow(b)}else if(b.isSprite){let At=U.isArrayCamera?_e:Zt;if(!b.frustumCulled||b.intersectsFrustum(At)){if(G)Mt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(We);let mt=k.update(b),bt=b.material;if(bt.visible)R.push(b,mt,bt,V,Mt.z,null,U)}}else if(b.isMesh||b.isLine||b.isPoints){let At=U.isArrayCamera?_e:Zt;if(!b.frustumCulled||b.intersectsFrustum(At)){let mt=k.update(b),bt=b.material;if(G){if(b.boundingSphere!==void 0){if(b.boundingSphere===null)b.computeBoundingSphere();Mt.copy(b.boundingSphere.center)}else{if(mt.boundingSphere===null)mt.computeBoundingSphere();Mt.copy(mt.boundingSphere.center)}Mt.applyMatrix4(b.matrixWorld).applyMatrix4(We)}if(Array.isArray(bt)){let It=mt.groups;for(let qt=0,te=It.length;qt<te;qt++){let Rt=It[qt],ee=bt[Rt.materialIndex];if(ee&&ee.visible)R.push(b,mt,ee,V,Mt.z,Rt,U)}}else if(bt.visible)R.push(b,mt,bt,V,Mt.z,null,U)}}}let _t=b.children;for(let At=0,mt=_t.length;At<mt;At++)Vr(_t[At],U,V,G)}function el(b,U,V,G){let{opaque:W,transmissive:_t,transparent:At}=b;if(P.setupLightsView(V),xe===!0)Y.setGlobalState(B.clippingPlanes,V);if(G)pt.viewport(nt.copy(G));if(W.length>0)Rs(W,U,V);if(_t.length>0)Rs(_t,U,V);if(At.length>0)Rs(At,U,V);pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function nl(b,U,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[G.id]===void 0){let Rt=Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[G.id]=new sn(1,1,{generateMipmaps:!0,type:Rt?_n:dn,minFilter:Hn,samples:Math.max(4,pe.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let _t=P.state.transmissionRenderTarget[G.id],At=G.viewport||nt;_t.setSize(At.z*B.transmissionResolutionScale,At.w*B.transmissionResolutionScale);let mt=B.getRenderTarget(),bt=B.getActiveCubeFace(),It=B.getActiveMipmapLevel();if(B.setRenderTarget(_t),B.getClearColor(et),at=B.getClearAlpha(),at<1)B.setClearColor(16777215,0.5);if(B.clear(),kt)ft.render(V);let qt=B.toneMapping;B.toneMapping=gn;let te=G.viewport;if(G.viewport!==void 0)G.viewport=void 0;if(P.setupLightsView(G),xe===!0)Y.setGlobalState(B.clippingPlanes,G);if(Rs(b,V,G),Xt.updateMultisampleRenderTarget(_t),Xt.updateRenderTargetMipmap(_t),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let ee=0,Se=U.length;ee<Se;ee++){let me=U[ee],{object:de,geometry:Fe,material:Ct,group:Ve}=me;if(Ct.side===tn&&de.layers.test(G.layers)){let ae=Ct.side;Ct.side=ke,Ct.needsUpdate=!0,il(de,V,G,Fe,Ct,Ve),Ct.side=ae,Ct.needsUpdate=!0,Rt=!0}}if(Rt===!0)Xt.updateMultisampleRenderTarget(_t),Xt.updateRenderTargetMipmap(_t)}if(B.setRenderTarget(mt,bt,It),B.setClearColor(et,at),te!==void 0)G.viewport=te;B.toneMapping=qt}function Rs(b,U,V){let G=U.isScene===!0?U.overrideMaterial:null;for(let W=0,_t=b.length;W<_t;W++){let At=b[W],{object:mt,geometry:bt,group:It}=At,qt=At.material;if(qt.allowOverride===!0&&G!==null)qt=G;if(mt.layers.test(V.layers))il(mt,U,V,bt,qt,It)}}function il(b,U,V,G,W,_t){if(O!==null&&W.isNodeMaterial)O.setObject(b,W);if(b.onBeforeRender(B,U,V,G,W,_t),b.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(B,U,V,G,b,_t),W.transparent===!0&&W.side===tn&&W.forceSinglePass===!1)W.side=ke,W.needsUpdate=!0,B.renderBufferDirect(V,U,G,W,b,_t),W.side=kn,W.needsUpdate=!0,B.renderBufferDirect(V,U,G,W,b,_t),W.side=tn;else B.renderBufferDirect(V,U,G,W,b,_t);b.onAfterRender(B,U,V,G,W,_t)}function sl(b){let U=0;for(let V of b)if(V.texture!==null)U++;return U}function Vi(b,U,V){if(U.isScene!==!0)U=Tt;let G=Ft.get(b),W=P.state.lights,_t=P.state.shadowsArray,At=W.state.version,mt=rt.getParameters(b,W.state,_t,U,V,P.state.lightProbeGridArray),bt=rt.getProgramCacheKey(mt),It=G.programs;G.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;let qt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;if(G.envMap=Ue.get(b.envMap||G.environment,qt),G.envMapRotation=G.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,It===void 0)b.addEventListener("dispose",St),It=new Map,G.programs=It,G.programVariants=new Map;let te=It.get(bt);if(te!==void 0){if(G.currentProgram===te&&G.lightsStateVersion===At)return al(b,mt),te}else{if(mt.uniforms=rt.getUniforms(b),O!==null&&b.isNodeMaterial)O.build(b,V,mt);b.onBeforeCompile(mt,B),te=rt.acquireProgram(mt,bt),It.set(bt,te),G.uniforms=mt.uniforms}let Rt=G.uniforms;if(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)Rt.clippingPlanes=Y.uniform;if(al(b,mt),G.needsLights=Yh(b),G.lightsStateVersion=At,G.needsLights)Rt.ambientLightColor.value=W.state.ambient,Rt.lightProbe.value=W.state.probe,Rt.sunLights.value=W.state.sun,Rt.sunLightShadows.value=W.state.sunShadow,Rt.directionalLights.value=W.state.directional,Rt.directionalLightShadows.value=W.state.directionalShadow,Rt.spotLights.value=W.state.spot,Rt.spotLightShadows.value=W.state.spotShadow,Rt.rectAreaLights.value=W.state.rectArea,Rt.ltc_1.value=W.state.rectAreaLTC1,Rt.ltc_2.value=W.state.rectAreaLTC2,Rt.pointLights.value=W.state.point,Rt.pointLightShadows.value=W.state.pointShadow,Rt.hemisphereLights.value=W.state.hemi,Rt.sunShadowMatrix.value=W.state.sunShadowMatrix,Rt.sunShadowCascade.value=W.state.sunShadowCascade,Rt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Rt.spotLightMatrix.value=W.state.spotLightMatrix,Rt.spotLightMap.value=W.state.spotLightMap,Rt.pointShadowMatrix.value=W.state.pointShadowMatrix;return G.numLightProbeGrids=sl(P.state.lightProbeGridArray),G.currentProgram=te,G.uniformsList=null,te}function Vh(b,U,V,G,W){let _t=Ft.get(b),At=_t.currentProgram.id+","+G+","+W,mt=_t.programVariants.get(At);if(mt===void 0)mt=Vi(b,U,V),_t.programVariants.set(At,mt);else _t.currentProgram=mt,_t.uniformsList=null,_t.outputColorSpace=G,_t.toneMapping=W;return mt}function rl(b){if(b.uniformsList===null){let U=b.currentProgram.getUniforms();b.uniformsList=Ts.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function al(b,U){let V=Ft.get(b);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function Xh(b,U,V,G,W){if(U.isScene!==!0)U=Tt;Xt.resetTextureUnits();let _t=U.fog,At=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,mt=H===null?B.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ne.workingColorSpace,bt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,It=Ue.get(G.envMap||At,bt),qt=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,te=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Rt=!!V.morphAttributes.position,ee=!!V.morphAttributes.normal,Se=!!V.morphAttributes.color,me=gn;if(G.toneMapped){if(H===null||H.isXRRenderTarget===!0)me=B.toneMapping}let de=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Fe=de!==void 0?de.length:0,Ct=Ft.get(G),Ve=P.state.lights;if(xe===!0){if(we===!0||b!==J){let ve=b===J&&G.id===ut;Y.setState(G,b,ve)}}let ae=!1,$n=!1;if(G.version===Ct.__version){if(Ct.needsLights&&Ct.lightsStateVersion!==Ve.state.version)ae=!0;else if(W.isBatchedMesh&&Ct.batching===!1)ae=!0;else if(!W.isBatchedMesh&&Ct.batching===!0)ae=!0;else if(W.isBatchedMesh&&Ct.batchingColor===!0&&W._colorsTexture===null)ae=!0;else if(W.isBatchedMesh&&Ct.batchingColor===!1&&W._colorsTexture!==null)ae=!0;else if(W.isInstancedMesh&&Ct.instancing===!1)ae=!0;else if(!W.isInstancedMesh&&Ct.instancing===!0)ae=!0;else if(W.isSkinnedMesh&&Ct.skinning===!1)ae=!0;else if(!W.isSkinnedMesh&&Ct.skinning===!0)ae=!0;else if(W.isInstancedMesh&&Ct.instancingColor===!0&&W.instanceColor===null)ae=!0;else if(W.isInstancedMesh&&Ct.instancingColor===!1&&W.instanceColor!==null)ae=!0;else if(W.isInstancedMesh&&Ct.instancingMorph===!0&&W.morphTexture===null)ae=!0;else if(W.isInstancedMesh&&Ct.instancingMorph===!1&&W.morphTexture!==null)ae=!0;else if(Ct.envMap!==It)ae=!0;else if(G.fog===!0&&Ct.fog!==_t)ae=!0;else if(Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==Y.numPlanes||Ct.numIntersection!==Y.numIntersection))ae=!0;else if(Ct.vertexAlphas!==qt)ae=!0;else if(Ct.vertexTangents!==te)ae=!0;else if(Ct.morphTargets!==Rt)ae=!0;else if(Ct.morphNormals!==ee)ae=!0;else if(Ct.morphColors!==Se)ae=!0;else if(Ct.morphTargetsCount!==Fe)ae=!0;else if(Ct.numLightProbeGrids!==sl(P.state.lightProbeGridArray))ae=!0;else if(Ct.outputColorSpace!==mt||Ct.toneMapping!==me)$n=!0}else ae=!0,Ct.__version=G.version;let Oe=Ct.currentProgram;if(ae===!0||$n===!0){if(Oe=$n===!0?Vh(G,U,W,mt,me):Vi(G,U,W),O&&G.isNodeMaterial)O.onUpdateProgram(G,Oe,Ct)}let Cs=!1,Dn=!1,Kn=!1,se=Oe.getUniforms(),Ne=Ct.uniforms;if(pt.useProgram(Oe.program))Cs=!0,Dn=!0,Kn=!0;if(G.id!==ut)ut=G.id,Dn=!0;if(Cs||J!==b){if(pt.buffers.depth.getReversed()&&b.reversedDepth!==!0)b._reversedDepth=!0,b.updateProjectionMatrix();se.setValue(F,"projectionMatrix",b.projectionMatrix),se.setValue(F,"viewMatrix",b.matrixWorldInverse);let Re=se.map.cameraPosition;if(Re!==void 0)Re.setValue(F,ct.setFromMatrixPosition(b.matrixWorld));if(pe.logarithmicDepthBuffer)se.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2));if(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)se.setValue(F,"isOrthographic",b.isOrthographicCamera===!0);if(J!==b)J=b,Dn=!0,Kn=!0}if(Ct.needsLights){if(Ve.state.sunShadowMap.length>0)se.setValue(F,"sunShadowMap",Ve.state.sunShadowMap,Xt);if(Ve.state.directionalShadowMap.length>0)se.setValue(F,"directionalShadowMap",Ve.state.directionalShadowMap,Xt);if(Ve.state.spotShadowMap.length>0)se.setValue(F,"spotShadowMap",Ve.state.spotShadowMap,Xt);if(Ve.state.pointShadowMap.length>0)se.setValue(F,"pointShadowMap",Ve.state.pointShadowMap,Xt)}if(W.isSkinnedMesh){se.setOptional(F,W,"bindMatrix"),se.setOptional(F,W,"bindMatrixInverse");let ve=W.skeleton;if(ve){if(ve.boneTexture===null)ve.computeBoneTexture();se.setValue(F,"boneTexture",ve.boneTexture,Xt)}}if(W.isBatchedMesh){if(se.setOptional(F,W,"batchingTexture"),se.setValue(F,"batchingTexture",W._matricesTexture,Xt),se.setOptional(F,W,"batchingIdTexture"),se.setValue(F,"batchingIdTexture",W._indirectTexture,Xt),se.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null)se.setValue(F,"batchingColorTexture",W._colorsTexture,Xt)}let an=V.morphAttributes;if(an.position!==void 0||an.normal!==void 0||an.color!==void 0)D.update(W,V,Oe);if(Dn||Ct.receiveShadow!==W.receiveShadow)Ct.receiveShadow=W.receiveShadow,se.setValue(F,"receiveShadow",W.receiveShadow);if((G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null)Ne.envMapIntensity.value=U.environmentIntensity;if(Ne.dfgLUT!==void 0)Ne.dfgLUT.value=Rg();if(Dn){if(se.setValue(F,"toneMappingExposure",B.toneMappingExposure),Ct.needsLights)qh(Ne,Kn);if(_t&&G.fog===!0)it.refreshFogUniforms(Ne,_t);if(it.refreshMaterialUniforms(Ne,G,Nt,Lt,P.state.transmissionRenderTarget[b.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let ve=I,Re=0;for(let bn of P.state.lightProbeGridArray){if(bn.texture===null)continue;ve.textures[Re]=bn.texture,ve.min[Re]=bn.boundingBox.min,ve.max[Re]=bn.boundingBox.max,ve.resolution[Re]=bn.resolution,Re++}for(let bn in ve)ve[bn].length=Re;Ne.probesSH.value=ve.textures,Ne.probesMin.value=ve.min,Ne.probesMax.value=ve.max,Ne.probesResolution.value=ve.resolution}Ts.upload(F,rl(Ct),Ne,Xt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0)Ts.upload(F,rl(Ct),Ne,Xt),G.uniformsNeedUpdate=!1;if(G.isSpriteMaterial)se.setValue(F,"center",W.center);if(se.setValue(F,"modelViewMatrix",W.modelViewMatrix),se.setValue(F,"normalMatrix",W.normalMatrix),se.setValue(F,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let ve=G.uniformsGroups;for(let Re=0,bn=ve.length;Re<bn;Re++){let ll=ve[Re];xt.update(ll,Oe),xt.bind(ll,Oe)}}return Oe}function qh(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.sunLights.needsUpdate=U,b.sunLightShadows.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function Yh(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(b,U,V){let G=Ft.get(b);if(G.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1)G.__useRenderToTexture=!1;Ft.get(b.texture).__webglTexture=U,Ft.get(b.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,U){let V=Ft.get(b);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(b,U=0,V=0){H=b,j=U,Z=V;let G=null,W=!1,_t=!1;if(b){let mt=Ft.get(b);if(mt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(F.FRAMEBUFFER,mt.__webglFramebuffer),nt.copy(b.viewport),ot.copy(b.scissor),Pt=b.scissorTest,pt.viewport(nt),pt.scissor(ot),pt.setScissorTest(Pt),ut=-1;return}else if(mt.__webglFramebuffer===void 0)Xt.setupRenderTarget(b);else if(mt.__hasExternalTextures)Xt.rebindTextures(b,Ft.get(b.texture).__webglTexture,Ft.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let qt=b.depthTexture;if(mt.__boundDepthTexture!==qt){if(qt!==null&&Ft.has(qt)&&(b.width!==qt.image.width||b.height!==qt.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(b)}}let bt=b.texture;if(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)_t=!0;let It=Ft.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget){if(Array.isArray(It[U]))G=It[U][V];else G=It[U];W=!0}else if(b.samples>0&&Xt.useMultisampledRTT(b)===!1)G=Ft.get(b).__webglMultisampledFramebuffer;else if(Array.isArray(It))G=It[V];else G=It;nt.copy(b.viewport),ot.copy(b.scissor),Pt=b.scissorTest}else nt.copy(Jt).multiplyScalar(Nt).floor(),ot.copy(Vt).multiplyScalar(Nt).floor(),Pt=ce;if(V!==0)G=X;if(pt.bindFramebuffer(F.FRAMEBUFFER,G))pt.drawBuffers(b,G);if(pt.viewport(nt),pt.scissor(ot),pt.setScissorTest(Pt),W){let mt=Ft.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,mt.__webglTexture,V)}else if(_t){let mt=U;for(let bt=0;bt<b.textures.length;bt++){let It=Ft.get(b.textures[bt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+bt,It.__webglTexture,V,mt)}}else if(b!==null&&V!==0){let mt=Ft.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,mt.__webglTexture,V)}ut=-1};function ol(b){let U=Ft.get(b);if(U.__readFormat!==b.format||U.__readType!==b.type)U.__readFormat=b.format,U.__readType=b.type,U.__formatReadable=pe.textureFormatReadable(b.format),U.__typeReadable=pe.textureTypeReadable(b.type);return U}if(this.readRenderTargetPixels=function(b,U,V,G,W,_t,At,mt=0){if(!(b&&b.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Ft.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&At!==void 0){if(bt=bt[At],Array.isArray(bt))bt=bt[0]}if(bt){pt.bindFramebuffer(F.FRAMEBUFFER,bt);try{let It=b.textures[mt],{format:qt,type:te}=It;if(b.textures.length>1)F.readBuffer(F.COLOR_ATTACHMENT0+mt);let Rt=ol(It);if(Rt.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Rt.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(U>=0&&U<=b.width-G&&(V>=0&&V<=b.height-W))F.readPixels(U,V,G,W,lt.convert(qt),lt.convert(te),_t)}finally{let It=H!==null?Ft.get(H).__webglFramebuffer:null;pt.bindFramebuffer(F.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(b,U,V,G,W,_t,At,mt=0){if(!(b&&b.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Ft.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&At!==void 0){if(bt=bt[At],Array.isArray(bt))bt=bt[0]}if(bt)if(U>=0&&U<=b.width-G&&(V>=0&&V<=b.height-W)){pt.bindFramebuffer(F.FRAMEBUFFER,bt);let It=b.textures[mt],{format:qt,type:te}=It;if(b.textures.length>1)F.readBuffer(F.COLOR_ATTACHMENT0+mt);let Rt=ol(It);if(Rt.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Rt.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ee=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ee),F.bufferData(F.PIXEL_PACK_BUFFER,_t.byteLength,F.STREAM_READ),F.readPixels(U,V,G,W,lt.convert(qt),lt.convert(te),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Se=H!==null?Ft.get(H).__webglFramebuffer:null;pt.bindFramebuffer(F.FRAMEBUFFER,Se);let me=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Gc(F,me,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ee),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,_t),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ee),F.deleteSync(me),_t}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,U=null,V=0){let G=Math.pow(2,-V),W=Math.floor(b.image.width*G),_t=Math.floor(b.image.height*G),At=U!==null?U.x:0,mt=U!==null?U.y:0;Xt.setTexture2D(b,0),F.copyTexSubImage2D(F.TEXTURE_2D,V,0,0,At,mt,W,_t),pt.unbindTexture()},this.copyTextureToTexture=function(b,U,V=null,G=null,W=0,_t=0){let At,mt,bt,It,qt,te,Rt,ee,Se,me=b.isCompressedTexture?b.mipmaps[_t]:b.image;if(V!==null)At=V.max.x-V.min.x,mt=V.max.y-V.min.y,bt=V.isBox3?V.max.z-V.min.z:1,It=V.min.x,qt=V.min.y,te=V.isBox3?V.min.z:0;else{let se=Math.pow(2,-W);if(At=Math.floor(me.width*se),mt=Math.floor(me.height*se),b.isDataArrayTexture)bt=me.depth;else if(b.isData3DTexture)bt=Math.floor(me.depth*se);else bt=1;It=0,qt=0,te=0}if(G!==null)Rt=G.x,ee=G.y,Se=G.z;else Rt=0,ee=0,Se=0;let de=lt.convert(U.format),Fe=lt.convert(U.type),Ct;if(U.isData3DTexture)Xt.setTexture3D(U,0),Ct=F.TEXTURE_3D;else if(U.isDataArrayTexture||U.isCompressedArrayTexture)Xt.setTexture2DArray(U,0),Ct=F.TEXTURE_2D_ARRAY;else Xt.setTexture2D(U,0),Ct=F.TEXTURE_2D;pt.activeTexture(F.TEXTURE0),pt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),pt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),pt.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let Ve=pt.getParameter(F.UNPACK_ROW_LENGTH),ae=pt.getParameter(F.UNPACK_IMAGE_HEIGHT),$n=pt.getParameter(F.UNPACK_SKIP_PIXELS),Oe=pt.getParameter(F.UNPACK_SKIP_ROWS),Cs=pt.getParameter(F.UNPACK_SKIP_IMAGES);pt.pixelStorei(F.UNPACK_ROW_LENGTH,me.width),pt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,me.height),pt.pixelStorei(F.UNPACK_SKIP_PIXELS,It),pt.pixelStorei(F.UNPACK_SKIP_ROWS,qt),pt.pixelStorei(F.UNPACK_SKIP_IMAGES,te);let Dn=b.isDataArrayTexture||b.isData3DTexture,Kn=U.isDataArrayTexture||U.isData3DTexture;if(b.isDepthTexture){let se=Ft.get(b),Ne=Ft.get(U),an=Ft.get(se.__renderTarget),ve=Ft.get(Ne.__renderTarget);pt.bindFramebuffer(F.READ_FRAMEBUFFER,an.__webglFramebuffer),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Re=0;Re<bt;Re++){if(Dn)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ft.get(b).__webglTexture,W,te+Re),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ft.get(U).__webglTexture,_t,Se+Re);F.blitFramebuffer(It,qt,It+At,qt+mt,Rt,ee,Rt+At,ee+mt,F.DEPTH_BUFFER_BIT,F.NEAREST)}pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||b.isRenderTargetTexture||Ft.has(b)){let se=Ft.get(b),Ne=Ft.get(U);pt.bindFramebuffer(F.READ_FRAMEBUFFER,st),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,L);for(let an=0;an<bt;an++){if(Dn)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,se.__webglTexture,W,te+an);else F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,se.__webglTexture,W);if(Kn)F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ne.__webglTexture,_t,Se+an);else F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ne.__webglTexture,_t);if(W!==0)F.blitFramebuffer(It,qt,It+At,qt+mt,Rt,ee,Rt+At,ee+mt,F.COLOR_BUFFER_BIT,F.NEAREST);else if(Kn)F.copyTexSubImage3D(Ct,_t,Rt,ee,Se+an,It,qt,At,mt);else F.copyTexSubImage2D(Ct,_t,Rt,ee,It,qt,At,mt)}pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Kn)if(b.isDataTexture||b.isData3DTexture)F.texSubImage3D(Ct,_t,Rt,ee,Se,At,mt,bt,de,Fe,me.data);else if(U.isCompressedArrayTexture)F.compressedTexSubImage3D(Ct,_t,Rt,ee,Se,At,mt,bt,de,me.data);else F.texSubImage3D(Ct,_t,Rt,ee,Se,At,mt,bt,de,Fe,me);else if(b.isDataTexture)F.texSubImage2D(F.TEXTURE_2D,_t,Rt,ee,At,mt,de,Fe,me.data);else if(b.isCompressedTexture)F.compressedTexSubImage2D(F.TEXTURE_2D,_t,Rt,ee,me.width,me.height,de,me.data);else F.texSubImage2D(F.TEXTURE_2D,_t,Rt,ee,At,mt,de,Fe,me);if(pt.pixelStorei(F.UNPACK_ROW_LENGTH,Ve),pt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ae),pt.pixelStorei(F.UNPACK_SKIP_PIXELS,$n),pt.pixelStorei(F.UNPACK_SKIP_ROWS,Oe),pt.pixelStorei(F.UNPACK_SKIP_IMAGES,Cs),_t===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0)F.generateMipmap(Ct);pt.unbindTexture()},this.initRenderTarget=function(b){if(Ft.get(b).__webglFramebuffer===void 0)Xt.setupRenderTarget(b)},this.initTexture=function(b){if(b.isCubeTexture)Xt.setTextureCube(b,0);else if(b.isData3DTexture)Xt.setTexture3D(b,0);else if(b.isDataArrayTexture||b.isCompressedArrayTexture)Xt.setTexture2DArray(b,0);else Xt.setTexture2D(b,0);pt.unbindTexture()},this.resetState=function(){j=0,Z=0,H=null,pt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mo}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;let a=this.getContext();a.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(n),a.unpackColorSpace=ne._getUnpackColorSpace()}}var Fh={type:"change"},$o={type:"start"},Bh={type:"end"},Hr=new qn,Oh=new Qe,Pg=Math.cos(70*yo.DEG2RAD),Te=new z,Ye=2*Math.PI,oe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Jo=0.000001;class Ko extends Ur{constructor(n,a=null){super(n,a);if(this.state=oe.NONE,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:zn.ROTATE,MIDDLE:zn.DOLLY,RIGHT:zn.PAN},this.touches={ONE:un.ROTATE,TWO:un.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new nn,this._lastTargetPosition=new z,this._quat=new nn().setFromUnitVectors(n.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ms,this._sphericalDelta=new Ms,this._scale=1,this._panOffset=new z,this._rotateStart=new Ut,this._rotateEnd=new Ut,this._rotateDelta=new Ut,this._panStart=new Ut,this._panEnd=new Ut,this._panDelta=new Ut,this._dollyStart=new Ut,this._dollyEnd=new Ut,this._dollyDelta=new Ut,this._dollyDirection=new z,this._mouse=new Ut,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Lg.bind(this),this._onPointerDown=Ig.bind(this),this._onPointerUp=Dg.bind(this),this._onContextMenu=kg.bind(this),this._onMouseWheel=Fg.bind(this),this._onKeyDown=Og.bind(this),this._onTouchStart=Bg.bind(this),this._onTouchMove=zg.bind(this),this._onMouseDown=Ng.bind(this),this._onMouseMove=Ug.bind(this),this._interceptControlDown=Gg.bind(this),this._interceptControlUp=Hg.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(n){if(this._cursorStyle=n,n==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(n){super.connect(n),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=oe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(n){n.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=n}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Fh),this.update(),this.state=oe.NONE}pan(n,a){this._pan(n,a),this.update()}dollyIn(n){this._dollyIn(n),this.update()}dollyOut(n){this._dollyOut(n),this.update()}rotateLeft(n){this._rotateLeft(n),this.update()}rotateUp(n){this._rotateUp(n),this.update()}update(n=null){let a=this.object.position;if(Te.copy(a).sub(this.target),Te.applyQuaternion(this._quat),this._spherical.setFromVector3(Te),this.autoRotate&&this.state===oe.NONE)this._rotateLeft(this._getAutoRotationAngle(n));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let o=this.minAzimuthAngle,l=this.maxAzimuthAngle;if(isFinite(o)&&isFinite(l)){if(o<-Math.PI)o+=Ye;else if(o>Math.PI)o-=Ye;if(l<-Math.PI)l+=Ye;else if(l>Math.PI)l-=Ye;if(o<=l)this._spherical.theta=Math.max(o,Math.min(l,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(o+l)/2?Math.max(o,this._spherical.theta):Math.min(l,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let c=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),c=h!=this._spherical.radius}if(Te.setFromSpherical(this._spherical),Te.applyQuaternion(this._quatInverse),a.copy(this.target).add(Te),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){let u=Te.length();h=this._clampDistance(u*this._scale);let d=u-h;this.object.position.addScaledVector(this._dollyDirection,d),this.object.updateMatrixWorld(),c=!!d}else if(this.object.isOrthographicCamera){let u=new z(this._mouse.x,this._mouse.y,0);u.unproject(this.object);let d=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),c=d!==this.object.zoom;let f=new z(this._mouse.x,this._mouse.y,0);f.unproject(this.object),this.object.position.sub(f).add(u),this.object.updateMatrixWorld(),h=Te.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(h!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position);else if(Hr.origin.copy(this.object.position),Hr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Hr.direction))<Pg)this.object.lookAt(this.target);else Oh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Hr.intersectPlane(Oh,this.target)}else if(this.object.isOrthographicCamera){let h=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom)this.object.updateProjectionMatrix(),c=!0}if(this._scale=1,this._performCursorZoom=!1,c||this._lastPosition.distanceToSquared(this.object.position)>Jo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Jo||this._lastTargetPosition.distanceToSquared(this.target)>Jo)return this.dispatchEvent(Fh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(n){if(n!==null)return Ye/60*this.autoRotateSpeed*n;else return Ye/60/60*this.autoRotateSpeed}_getZoomScale(n){let a=Math.abs(n*0.01);return Math.pow(0.95,this.zoomSpeed*a)}_rotateLeft(n){this._sphericalDelta.theta-=n}_rotateUp(n){this._sphericalDelta.phi-=n}_panLeft(n,a){Te.setFromMatrixColumn(a,0),Te.multiplyScalar(-n),this._panOffset.add(Te)}_panUp(n,a){if(this.screenSpacePanning===!0)Te.setFromMatrixColumn(a,1);else Te.setFromMatrixColumn(a,0),Te.crossVectors(this.object.up,Te);Te.multiplyScalar(n),this._panOffset.add(Te)}_pan(n,a){let o=this.domElement;if(this.object.isPerspectiveCamera){let l=this.object.position;Te.copy(l).sub(this.target);let c=Te.length();c*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*n*c/o.clientHeight,this.object.matrix),this._panUp(2*a*c/o.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(n*(this.object.right-this.object.left)/this.object.zoom/o.clientWidth,this.object.matrix),this._panUp(a*(this.object.top-this.object.bottom)/this.object.zoom/o.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(n){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=n;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(n){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=n;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(n,a){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let o=this.domElement.getBoundingClientRect(),l=n-o.left,c=a-o.top,{width:h,height:u}=o;this._mouse.x=l/h*2-1,this._mouse.y=-(c/u)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(n){return Math.max(this.minDistance,Math.min(this.maxDistance,n))}_handleMouseDownRotate(n){this._rotateStart.set(n.clientX,n.clientY)}_handleMouseDownDolly(n){this._updateZoomParameters(n.clientX,n.clientY),this._dollyStart.set(n.clientX,n.clientY)}_handleMouseDownPan(n){this._panStart.set(n.clientX,n.clientY)}_handleMouseMoveRotate(n){this._rotateEnd.set(n.clientX,n.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let a=this.domElement;this._rotateLeft(Ye*this._rotateDelta.x/a.clientHeight),this._rotateUp(Ye*this._rotateDelta.y/a.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(n){if(this._dollyEnd.set(n.clientX,n.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(n){this._panEnd.set(n.clientX,n.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(n){if(this._updateZoomParameters(n.clientX,n.clientY),n.deltaY<0)this._dollyIn(this._getZoomScale(n.deltaY));else if(n.deltaY>0)this._dollyOut(this._getZoomScale(n.deltaY));this.update()}_handleKeyDown(n){let a=!1;switch(n.code){case this.keys.UP:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate)this._rotateUp(Ye*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);a=!0;break;case this.keys.BOTTOM:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate)this._rotateUp(-Ye*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);a=!0;break;case this.keys.LEFT:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate)this._rotateLeft(Ye*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);a=!0;break;case this.keys.RIGHT:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate)this._rotateLeft(-Ye*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);a=!0;break}if(a)n.preventDefault(),this.update()}_handleTouchStartRotate(n){if(this._pointers.length===1)this._rotateStart.set(n.pageX,n.pageY);else{let a=this._getSecondPointerPosition(n),o=0.5*(n.pageX+a.x),l=0.5*(n.pageY+a.y);this._rotateStart.set(o,l)}}_handleTouchStartPan(n){if(this._pointers.length===1)this._panStart.set(n.pageX,n.pageY);else{let a=this._getSecondPointerPosition(n),o=0.5*(n.pageX+a.x),l=0.5*(n.pageY+a.y);this._panStart.set(o,l)}}_handleTouchStartDolly(n){let a=this._getSecondPointerPosition(n),o=n.pageX-a.x,l=n.pageY-a.y,c=Math.sqrt(o*o+l*l);this._dollyStart.set(0,c)}_handleTouchStartDollyPan(n){if(this.enableZoom)this._handleTouchStartDolly(n);if(this.enablePan)this._handleTouchStartPan(n)}_handleTouchStartDollyRotate(n){if(this.enableZoom)this._handleTouchStartDolly(n);if(this.enableRotate)this._handleTouchStartRotate(n)}_handleTouchMoveRotate(n){if(this._pointers.length==1)this._rotateEnd.set(n.pageX,n.pageY);else{let o=this._getSecondPointerPosition(n),l=0.5*(n.pageX+o.x),c=0.5*(n.pageY+o.y);this._rotateEnd.set(l,c)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let a=this.domElement;this._rotateLeft(Ye*this._rotateDelta.x/a.clientHeight),this._rotateUp(Ye*this._rotateDelta.y/a.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(n){if(this._pointers.length===1)this._panEnd.set(n.pageX,n.pageY);else{let a=this._getSecondPointerPosition(n),o=0.5*(n.pageX+a.x),l=0.5*(n.pageY+a.y);this._panEnd.set(o,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(n){let a=this._getSecondPointerPosition(n),o=n.pageX-a.x,l=n.pageY-a.y,c=Math.sqrt(o*o+l*l);this._dollyEnd.set(0,c),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let h=(n.pageX+a.x)*0.5,u=(n.pageY+a.y)*0.5;this._updateZoomParameters(h,u)}_handleTouchMoveDollyPan(n){if(this.enableZoom)this._handleTouchMoveDolly(n);if(this.enablePan)this._handleTouchMovePan(n)}_handleTouchMoveDollyRotate(n){if(this.enableZoom)this._handleTouchMoveDolly(n);if(this.enableRotate)this._handleTouchMoveRotate(n)}_addPointer(n){this._pointers.push(n.pointerId)}_removePointer(n){delete this._pointerPositions[n.pointerId];for(let a=0;a<this._pointers.length;a++)if(this._pointers[a]==n.pointerId){this._pointers.splice(a,1);return}}_isTrackingPointer(n){for(let a=0;a<this._pointers.length;a++)if(this._pointers[a]==n.pointerId)return!0;return!1}_trackPointer(n){let a=this._pointerPositions[n.pointerId];if(a===void 0)a=new Ut,this._pointerPositions[n.pointerId]=a;a.set(n.pageX,n.pageY)}_getSecondPointerPosition(n){let a=n.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[a]}_customWheelEvent(n){let a=n.deltaMode,o={clientX:n.clientX,clientY:n.clientY,deltaY:n.deltaY};switch(a){case 1:o.deltaY*=16;break;case 2:o.deltaY*=100;break}if(n.ctrlKey&&!this._controlActive)o.deltaY*=10;return o}}function Ig(n){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(n))return;if(this._addPointer(n),n.pointerType==="touch")this._onTouchStart(n);else this._onMouseDown(n);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function Lg(n){if(this.enabled===!1)return;if(n.pointerType==="touch")this._onTouchMove(n);else this._onMouseMove(n)}function Dg(n){switch(this._removePointer(n),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Bh),this.state=oe.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let a=this._pointers[0],o=this._pointerPositions[a];this._onTouchStart({pointerId:a,pageX:o.x,pageY:o.y});break}}function Ng(n){let a;switch(n.button){case 0:a=this.mouseButtons.LEFT;break;case 1:a=this.mouseButtons.MIDDLE;break;case 2:a=this.mouseButtons.RIGHT;break;default:a=-1}switch(a){case zn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=oe.DOLLY;break;case zn.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=oe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=oe.ROTATE}break;case zn.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=oe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=oe.PAN}break;default:this.state=oe.NONE}if(this.state!==oe.NONE)this.dispatchEvent($o)}function Ug(n){switch(this.state){case oe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case oe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case oe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Fg(n){if(this.enabled===!1||this.enableZoom===!1||this.state!==oe.NONE)return;n.preventDefault(),this.dispatchEvent($o),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Bh)}function Og(n){if(this.enabled===!1)return;this._handleKeyDown(n)}function Bg(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case un.ROTATE:if(this.enableRotate===!1){this.state=oe.NONE;break}this._handleTouchStartRotate(n),this.state=oe.TOUCH_ROTATE;break;case un.PAN:if(this.enablePan===!1){this.state=oe.NONE;break}this._handleTouchStartPan(n),this.state=oe.TOUCH_PAN;break;default:this.state=oe.NONE}break;case 2:switch(this.touches.TWO){case un.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=oe.TOUCH_DOLLY_PAN;break;case un.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=oe.TOUCH_DOLLY_ROTATE;break;default:this.state=oe.NONE}break;default:this.state=oe.NONE}if(this.state!==oe.NONE)this.dispatchEvent($o)}function zg(n){switch(this._trackPointer(n),this.state){case oe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case oe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case oe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case oe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=oe.NONE}}function kg(n){if(this.enabled===!1)return;n.preventDefault()}function Gg(n){if(n.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function Hg(n){if(n.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}var As=5.2,zh=(n)=>0.62*Math.pow(n/12756,0.52)+(n<8000?0.12:0),Hh=(n)=>11+17.5*Math.sqrt(n),kh=Math.PI/180;function Cv({canvas:n,labelsEl:a,quality:o,onSelect:l,onReady:c,onProgress:h}){let u=new Zo({canvas:n,antialias:o!=="low",powerPreference:"high-performance",alpha:!1});u.setPixelRatio(Math.min(window.devicePixelRatio||1,o==="high"?2:1.5)),u.outputColorSpace=oi,u.toneMapping=as,u.toneMappingExposure=1.05;let d=new xr;d.background=new Yt(131848);let f=new qe(45,1,0.05,4000),p=new z(0,70,150),_=()=>n.clientWidth<n.clientHeight?p.set(0,150,118):p.set(0,70,150);_(),f.position.copy(p);let g=new Ko(f,n);g.enableDamping=!0,g.dampingFactor=0.07,g.rotateSpeed=0.55,g.zoomSpeed=0.9,g.enablePan=!1,g.minDistance=2,g.maxDistance=420,g.maxPolarAngle=Math.PI*0.92,g.touches={ONE:un.ROTATE,TWO:un.DOLLY_ROTATE};let m=new xs;m.onProgress=(ct,Mt,Tt)=>h&&h(Mt/Tt),m.onLoad=()=>c&&c();let y=new ys(m),E=o==="high"?"2k":"1k",A=(ct,Mt=!0)=>{let Tt=y.load(`assets/textures/${E}/${ct}.webp`);if(Mt)Tt.colorSpace=oi;return Tt.anisotropy=Math.min(4,u.capabilities.getMaxAnisotropy()),Tt},x=new De(new fn(1800,48,24),new Yn({map:A("stars"),side:ke,color:9080744,depthWrite:!1}));d.add(x),d.add(qg(o==="low"?1500:3500)),d.add(new Dr(4213350,0.55));let v=new Lr(16774368,3.2,0,0);d.add(v);let w={},I=[],R=new De(new fn(As,64,32),new Yn({map:A("sun"),color:16777215})),P=new hn;P.add(R);let N=new Sr(new fs({map:Vg(),color:16757325,blending:Oi,depthWrite:!1,transparent:!0}));N.scale.setScalar(As*6.5),P.add(N);let S=N.clone();S.material=N.material.clone(),S.material.color=new Yt(16742938),S.material.opacity=0.45,S.scale.setScalar(As*13),P.add(S),d.add(P),w.sun={group:P,mesh:R,spin:R,r:As},B("sun",P,As*1.05);let T=o==="low"?40:64;for(let ct of e){let Mt=t[ct],Tt=zh(Mt.diameterKm),kt=new hn,Ht=new hn;Ht.rotation.z=-(Mt.obliquity>90?180-Mt.obliquity:Mt.obliquity)*kh,kt.add(Ht);let F=new Hi({map:A(ct),roughness:0.92,metalness:0}),ge=new De(new fn(Tt,T,T/2),F);if(Ht.add(ge),ct==="earth"){let pe=new Hi({alphaMap:A("earth-clouds",!1),color:16777215,transparent:!0,opacity:0.85,depthWrite:!1,roughness:1}),pt=new De(new fn(Tt*1.012,T,T/2),pe);Ht.add(pt),w.earthClouds=pt,Ht.add(jo(Tt*1.06,5939455))}if(ct==="venus")Ht.add(jo(Tt*1.05,16767136,0.6));if(ct==="uranus"||ct==="neptune")Ht.add(jo(Tt*1.05,ct==="uranus"?10479856:7310591,0.5));if(ct==="saturn"){let pe=Xg(Tt*1.24,Tt*2.3,A("saturn-ring"));Ht.add(pe)}d.add(kt);let Kt=Wg(ct);d.add(Kt),w[ct]={group:kt,mesh:ge,spin:ge,r:Tt,orbit:Kt,tilt:Ht},B(ct,kt,Math.max(Tt*1.6,1.6))}{let ct=zh(t.moon.diameterKm)*0.85,Mt=new hn;w.earth.group.add(Mt);let Tt=new De(new fn(ct,32,16),new Hi({map:A("moon"),roughness:1}));Tt.position.set(w.earth.r*2.6,0,0),Mt.add(Tt),Mt.rotation.x=5.1*kh,w.moon={group:Tt,mesh:Tt,spin:Tt,r:ct,pivot:Mt},B("moon",Tt,Math.max(ct*2,0.55))}function B(ct,Mt,Tt){let kt=new De(new fn(Tt,12,8),new Yn({visible:!1}));kt.userData.id=ct,Mt.add(kt),I.push(kt)}let q={};for(let ct of i){let Mt=document.createElement("button");Mt.type="button",Mt.className="label"+(ct.id==="moon"?" label--minor":"")+(ct.id==="sun"?" label--sun":""),Mt.textContent=ct.nameAr,Mt.setAttribute("aria-label",`افتح بطاقة ${ct.nameAr}`),Mt.style.setProperty("--c",ct.color),Mt.addEventListener("click",(Tt)=>{Tt.stopPropagation(),l(ct.id)}),a.appendChild(Mt),q[ct.id]=Mt}let O=Date.now(),X=2,st=!1;function L(){let ct=r(O);for(let Tt of e){let kt=s(Tt,ct),Ht=Hh(kt.a)/kt.a;w[Tt].group.position.set(kt.x*Ht,kt.z*Ht*3,-kt.y*Ht)}let Mt=O/86400000/27.3*Math.PI*2;w.moon.pivot.rotation.y=Mt}let j=null,Z={active:!1,t:0,fromPos:new z,fromTarget:new z,offset:new z},H=new z;function ut(ct,Mt){return w[ct].mesh.getWorldPosition(Mt)}function J(ct){j=ct;for(let Mt of e)w[Mt].orbit.material.opacity=Mt===ct?0.75:0.16,w[Mt].orbit.material.color.set(Mt===ct?t[Mt].color:9280452);for(let[Mt,Tt]of Object.entries(q))Tt.classList.toggle("is-active",Mt===ct);if(Z.active=!0,Z.t=0,Z.fromPos.copy(f.position),Z.fromTarget.copy(g.target),ct){let Mt=w[ct].r,Tt=ct==="sun"?Mt*5.2:Mt*5.5+1.2,kt=ut(ct,H),Ht=kt.lengthSq()>0?kt.clone().normalize().multiplyScalar(-1):new z(0,0,1);Ht.applyAxisAngle(new z(0,1,0),0.6).add(new z(0,0.35,0)).normalize(),Z.offset.copy(Ht.multiplyScalar(Tt)),g.minDistance=Mt*1.6}else g.minDistance=2}function nt(){J(null)}let ot=new Set;function Pt(ct){if(E==="2k"||ot.has(ct)||!w[ct])return;ot.add(ct),new ys().load(`assets/textures/2k/${ct}.webp`,(Mt)=>{Mt.colorSpace=oi,Mt.anisotropy=Math.min(4,u.capabilities.getMaxAnisotropy());let Tt=w[ct].mesh.material,kt=Tt.map;Tt.map=Mt,Tt.needsUpdate=!0,kt&&kt.dispose()})}let et=new Nr,at=new Ut,Et=null;n.addEventListener("pointerdown",(ct)=>{Et={x:ct.clientX,y:ct.clientY,t:performance.now()},document.body.classList.add("interacted")}),n.addEventListener("pointerup",(ct)=>{if(!Et)return;let Mt=Math.hypot(ct.clientX-Et.x,ct.clientY-Et.y),Tt=performance.now()-Et.t;if(Et=null,Mt>8||Tt>500)return;let kt=n.getBoundingClientRect();at.set((ct.clientX-kt.left)/kt.width*2-1,-((ct.clientY-kt.top)/kt.height)*2+1),et.setFromCamera(at,f);let Ht=et.intersectObjects(I,!1);if(Ht.length)l(Ht[0].object.userData.id)});let Lt=1,Nt=1;function wt(){Lt=n.clientWidth,Nt=n.clientHeight,u.setSize(Lt,Nt,!1),f.aspect=Lt/Nt,f.fov=Lt<Nt?58:45,f.updateProjectionMatrix(),_()}new ResizeObserver(wt).observe(n),wt();let ie=performance.now(),Jt=!0;document.addEventListener("visibilitychange",()=>{Jt=!document.hidden,ie=performance.now()});let Vt=[];function ce(){if(requestAnimationFrame(ce),!Jt)return;let ct=performance.now(),Mt=Math.min((ct-ie)/1000,0.1);ie=ct;let Tt=st?0:X*Mt;O+=Tt*86400000,L();let kt=Tt*24;for(let Ht of[...e,"sun","moon"]){let F=t[Ht],ge=F.rotationHours??F.dayHours,Kt=kt/Math.abs(ge)*Math.PI*2;if(Kt=Math.min(Kt,1.6*Mt)*Math.sign(ge),st)Kt=0.02*Mt*Math.sign(ge);w[Ht].spin.rotation.y+=Kt}if(w.earthClouds)w.earthClouds.rotation.y+=st?0.004*Mt:Math.min(0.0004*kt,0.25*Mt);if(j){let Ht=ut(j,H);if(Z.active){Z.t=Math.min(1,Z.t+Mt/1.4);let F=Gh(Z.t);if(g.target.lerpVectors(Z.fromTarget,Ht,F),f.position.lerpVectors(Z.fromPos,Ht.clone().add(Z.offset),F),Z.t>=1)Z.active=!1}else{let F=Ht.clone().sub(g.target);g.target.add(F),f.position.add(F)}}else if(Z.active){Z.t=Math.min(1,Z.t+Mt/1.4);let Ht=Gh(Z.t);if(g.target.lerpVectors(Z.fromTarget,new z,Ht),f.position.lerpVectors(Z.fromPos,p,Ht),Z.t>=1)Z.active=!1}g.update(),u.render(d,f),We();for(let Ht of Vt)Ht(O)}let Zt=new z,_e=["sun","earth","jupiter","saturn","mars","venus","mercury","uranus","neptune","moon"],xe={},we=[];function We(){let ct=f.position.distanceTo(g.target);we.length=0;let Mt=j?[j,..._e.filter((Tt)=>Tt!==j)]:_e;for(let Tt of Mt){let kt=q[Tt],Ht=w[Tt];Ht.mesh.getWorldPosition(Zt);let F=Zt.distanceTo(f.position);Zt.y+=Ht.r*1.15,Zt.project(f);let ge=!(Zt.z>1||Tt==="moon"&&ct>40&&j!=="moon"&&j!=="earth");if(j&&j!==Tt&&F<2.5)ge=!1;let Kt=(Zt.x*0.5+0.5)*Lt,pe=(-Zt.y*0.5+0.5)*Nt;if(ge){let pt=xe[Tt]||(xe[Tt]={w:kt.offsetWidth||60,h:kt.offsetHeight||24}),re={l:Kt-pt.w/2-3,r:Kt+pt.w/2+3,t:pe-pt.h-2,b:pe+2};if(we.some((Ft)=>re.l<Ft.r&&re.r>Ft.l&&re.t<Ft.b&&re.b>Ft.t))ge=!1;else we.push(re)}kt.style.transform=`translate(-50%, -100%) translate(${Kt.toFixed(1)}px, ${pe.toFixed(1)}px)`,kt.style.opacity=ge?"1":"0",kt.style.pointerEvents=ge?"auto":"none"}}return L(),ce(),{focus:J,home:nt,upgrade:Pt,get focusId(){return j},setSpeed(ct){X=ct},get speed(){return X},setPaused(ct){st=ct},get paused(){return st},setDate(ct){O=ct},get date(){return O},onTime(ct){Vt.push(ct)}}}function Gh(n){return n<0.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2}function Wg(n){let a=[],o=256,l=t[n].yearDays,c=2461000.5;for(let u=0;u<=256;u++){let d=s(n,2461000.5+l*u/256),f=Hh(d.a)/d.a;a.push(new z(d.x*f,d.z*f*3,-d.y*f))}let h=new Ge().setFromPoints(a);return new br(h,new ps({color:9280452,transparent:!0,opacity:0.16,depthWrite:!1}))}function Vg(){let n=document.createElement("canvas");n.width=n.height=256;let a=n.getContext("2d"),o=a.createRadialGradient(128,128,0,128,128,128);o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(0.18,"rgba(255,240,200,0.85)"),o.addColorStop(0.35,"rgba(255,180,80,0.35)"),o.addColorStop(0.6,"rgba(255,120,40,0.08)"),o.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=o,a.fillRect(0,0,256,256);let l=new wr(n);return l.colorSpace=oi,l}function jo(n,a,o=1){let l=new pn({uniforms:{c:{value:new Yt(a)},s:{value:o}},vertexShader:"varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",fragmentShader:"uniform vec3 c; uniform float s; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0 - max(dot(vN, vV), 0.0), 3.0); gl_FragColor = vec4(c, f*0.9*s); }",transparent:!0,blending:Oi,depthWrite:!1,side:kn});return new De(new fn(n,48,24),l)}function Xg(n,a,o){let l=new _s(n,a,128,1),c=l.attributes.position,h=l.attributes.uv,u=new z;for(let p=0;p<c.count;p++){u.fromBufferAttribute(c,p);let _=(u.length()-n)/(a-n);h.setXY(p,_,0.5)}let d=new Yn({map:o,transparent:!0,side:tn,depthWrite:!1,color:12432806});d.alphaTest=0.02;let f=new De(l,d);return f.rotation.x=-Math.PI/2,f}function qg(n){let a=new Ge,o=new Float32Array(n*3),l=new Float32Array(n*3),c=new Yt;for(let h=0;h<n;h++){let u=Math.random()*2-1,d=Math.random()*Math.PI*2,f=900+Math.random()*600,p=Math.sqrt(1-u*u);o.set([f*p*Math.cos(d),f*u,f*p*Math.sin(d)],h*3),c.setHSL(0.55+Math.random()*0.12,0.35,0.65+Math.random()*0.35),l.set([c.r,c.g,c.b],h*3)}return a.setAttribute("position",new Ke(o,3)),a.setAttribute("color",new Ke(l,3)),new Er(a,new ms({size:1.6,sizeAttenuation:!1,vertexColors:!0,transparent:!0,opacity:0.85,depthWrite:!1}))}export{Cv as createScene};
