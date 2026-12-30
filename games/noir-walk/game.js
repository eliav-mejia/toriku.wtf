(()=>{var Uh=0,rc=1,Fh=2;var to=1,Oh=2,fr=3,rs=0,on=1,On=2,Cs=0,pr=1,oc=2,ac=3,lc=4,wa=5;var Ps=100,zh=101,Bh=102,kh=103,Vh=104,Hh=200,Is=201,Gh=202,Wh=203,cc=204,hc=205,qh=206,Xh=207,Yh=208,Zh=209,Jh=210,$h=211,Kh=212,jh=213,Qh=214,Zo=0,Jo=1,$o=2,er=3,Ko=4,jo=5,Qo=6,ta=7,uc=0,tu=1,eu=2,gi=0,dc=1,fc=2,pc=3,mc=4,gc=5,xc=6,_c=7;var vc=300,Ui=301,os=302,eo=303,no=304,ea=1e3,ui=1001,na=1002,Ue=1003,Ta=1004;var yc=1005;var We=1006,nu=1007;var Fi=1008;var En=1009,Mc=1010,Sc=1011,mr=1012,Ea=1013,An=1014,zn=1015,Rn=1016,Aa=1017,Ra=1018,Ls=1020,bc=35902,wc=35899,Tc=1021,Ec=1022,ti=1023,fi=1026,xi=1027,Ac=1028,Ca=1029,as=1030,Pa=1031;var Ia=1033,io=33776,so=33777,ro=33778,oo=33779,La=35840,Da=35841,Na=35842,Ua=35843,Fa=36196,Oa=37492,za=37496,Ba=37488,ka=37489,ao=37490,Va=37491,Ha=37808,Ga=37809,Wa=37810,qa=37811,Xa=37812,Ya=37813,Za=37814,Ja=37815,$a=37816,Ka=37817,ja=37818,Qa=37819,tl=37820,el=37821,nl=36492,il=36494,sl=36495,rl=36283,ol=36284,lo=36285,al=36286;var Or=2300,ia=2301,Xo=2302,Ql=2303,tc=2400,ec=2401,nc=2402;var iu=3200;var Rc=0,su=1,Oi="",bn="srgb",ws="srgb-linear",zr="linear",Te="srgb";var Yo=7680;var ru=519,ou=512,au=513,lu=514,co=515,cu=516,hu=517,Cc=518,Pc=519,uu=35044,Ic=35048;var _i="300 es",Un=2e3,Br=2001;function bd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var wd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(wd.Float16Array=Float16Array);function Td(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function du(){let i=kr("canvas");return i.style.display="block",i}var hh={},nr=null;function Lc(...i){let t="THREE."+i.shift();nr?nr("log",t,...i):console.log(t,...i)}function fu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ie(...i){i=fu(i);let t="THREE."+i.shift();if(nr)nr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ne(...i){i=fu(i);let t="THREE."+i.shift();if(nr)nr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function di(...i){let t=i.join(" ");t in hh||(hh[t]=!0,ie(...i))}function pu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var mu={[Zo]:Zo,[$o]:Qo,[Ko]:Ko,[er]:jo,[Jo]:Jo,[Qo]:$o,[ta]:ta,[jo]:er},pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uh=1234567,Ur=Math.PI/180,ir=180/Math.PI;function gr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function Dc(i,t){return(i%t+t)%t}function Ed(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ad(i,t,e){return i!==t?(e-i)/(t-i):0}function Fr(i,t,e){return(1-e)*i+e*t}function Rd(i,t,e,n){return Fr(i,t,1-Math.exp(-e*n))}function Cd(i,t=1){return t-Math.abs(Dc(i,t*2)-t)}function Pd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Id(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ld(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Dd(i,t){return i+Math.random()*(t-i)}function Nd(i){return i*(.5-Math.random())}function Ud(i){i!==void 0&&(uh=i);let t=uh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Fd(i){return i*Ur}function Od(i){return i*ir}function zd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Bd(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ho(i){return Math.pow(2,Math.floor(Math.log2(i)))}function kd(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),d=o((t+n)/2),f=r((t-n)/2),h=o((t-n)/2),m=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*d,l*f,l*h,a*c);break;case"YZY":i.set(l*h,a*d,l*f,a*c);break;case"ZXZ":i.set(l*f,l*h,a*d,a*c);break;case"XZX":i.set(a*d,l*x,l*m,a*c);break;case"YXY":i.set(l*m,a*d,l*x,a*c);break;case"ZYZ":i.set(l*x,l*m,a*d,a*c);break;default:ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Nc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function xu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Nc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var xr={DEG2RAD:Ur,RAD2DEG:ir,generateUUID:gr,clamp:fe,euclideanModulo:Dc,mapLinear:Ed,inverseLerp:Ad,lerp:Fr,damp:Rd,pingpong:Cd,smoothstep:Pd,smootherstep:Id,randInt:Ld,randFloat:Dd,randFloatSpread:Nd,seededRandom:Ud,degToRad:Fd,radToDeg:Od,isPowerOfTwo:zd,ceilPowerOfTwo:Bd,floorPowerOfTwo:ho,setQuaternionFromProperEuler:kd,normalize:xu,denormalize:gu},Bc=class Bc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bc.prototype.isVector2=!0;var pe=Bc,$e=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],d=n[s+2],f=n[s+3],h=r[o+0],m=r[o+1],x=r[o+2],y=r[o+3];if(f!==y||l!==h||c!==m||d!==x){let g=l*h+c*m+d*x+f*y;g<0&&(h=-h,m=-m,x=-x,y=-y,g=-g);let u=1-a;if(g<.9995){let v=Math.acos(g),E=Math.sin(v);u=Math.sin(u*v)/E,a=Math.sin(a*v)/E,l=l*u+h*a,c=c*u+m*a,d=d*u+x*a,f=f*u+y*a}else{l=l*u+h*a,c=c*u+m*a,d=d*u+x*a,f=f*u+y*a;let v=1/Math.sqrt(l*l+c*c+d*d+f*f);l*=v,c*=v,d*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],d=n[s+3],f=r[o],h=r[o+1],m=r[o+2],x=r[o+3];return t[e]=a*x+d*f+l*m-c*h,t[e+1]=l*x+d*h+c*f-a*m,t[e+2]=c*x+d*m+a*h-l*f,t[e+3]=d*x-a*f-l*h-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(s/2),f=a(r/2),h=l(n/2),m=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=h*d*f+c*m*x,this._y=c*m*f-h*d*x,this._z=c*d*x+h*m*f,this._w=c*d*f-h*m*x;break;case"YXZ":this._x=h*d*f+c*m*x,this._y=c*m*f-h*d*x,this._z=c*d*x-h*m*f,this._w=c*d*f+h*m*x;break;case"ZXY":this._x=h*d*f-c*m*x,this._y=c*m*f+h*d*x,this._z=c*d*x+h*m*f,this._w=c*d*f-h*m*x;break;case"ZYX":this._x=h*d*f-c*m*x,this._y=c*m*f+h*d*x,this._z=c*d*x-h*m*f,this._w=c*d*f+h*m*x;break;case"YZX":this._x=h*d*f+c*m*x,this._y=c*m*f+h*d*x,this._z=c*d*x-h*m*f,this._w=c*d*f-h*m*x;break;case"XZY":this._x=h*d*f-c*m*x,this._y=c*m*f-h*d*x,this._z=c*d*x+h*m*f,this._w=c*d*f+h*m*x;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],d=e[6],f=e[10],h=n+a+f;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(d-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(d-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+d)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+o*a+s*c-r*l,this._y=s*d+o*l+r*a-n*c,this._z=r*d+o*c+n*l-s*a,this._w=o*d-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},kc=class kc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),d=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*d,this.y=n+l*d+a*c-r*f,this.z=s+l*f+r*d-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ll.copy(this).projectOnVector(t),this.sub(Ll)}reflect(t){return this.sub(Ll.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};kc.prototype.isVector3=!0;var K=kc,Ll=new K,dh=new $e,Vc=class Vc{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],f=n[7],h=n[2],m=n[5],x=n[8],y=s[0],g=s[3],u=s[6],v=s[1],E=s[4],M=s[7],A=s[2],_=s[5],p=s[8];return r[0]=o*y+a*v+l*A,r[3]=o*g+a*E+l*_,r[6]=o*u+a*M+l*p,r[1]=c*y+d*v+f*A,r[4]=c*g+d*E+f*_,r[7]=c*u+d*M+f*p,r[2]=h*y+m*v+x*A,r[5]=h*g+m*E+x*_,r[8]=h*u+m*M+x*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8];return e*o*d-e*a*c-n*r*d+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],f=d*o-a*c,h=a*l-d*r,m=c*r-o*l,x=e*f+n*h+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=f*y,t[1]=(s*c-d*n)*y,t[2]=(a*n-s*o)*y,t[3]=h*y,t[4]=(d*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=m*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dl.makeScale(t,e)),this}rotate(t){return di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dl.makeRotation(-t)),this}translate(t,e){return di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Vc.prototype.isMatrix3=!0;var re=Vc,Dl=new re,fh=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ph=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vd(){let i={enabled:!0,workingColorSpace:ws,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Te&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Te&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Oi?zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ws]:{primaries:t,whitePoint:n,transfer:zr,toXYZ:fh,fromXYZ:ph,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:fh,fromXYZ:ph,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),i}var ue=Vd();function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vs,sa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Vs===void 0&&(Vs=kr("canvas")),Vs.width=t.width,Vs.height=t.height;let s=Vs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Vs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=kr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ni(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ni(e[n]/255)*255):e[n]=Ni(e[n]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hd=0,sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=gr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Nl(s[o].image)):r.push(Nl(s[o]))}else r=Nl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Nl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}var Gd=0,Ul=new K,pn=class i extends pi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ui,s=ui,r=We,o=Fi,a=ti,l=En,c=i.DEFAULT_ANISOTROPY,d=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=gr(),this.name="",this.source=new sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ul).x}get height(){return this.source.getSize(Ul).y}get depth(){return this.source.getSize(Ul).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ea:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case na:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ea:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case na:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=vc;pn.DEFAULT_ANISOTROPY=1;var Hc=class Hc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=fe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],d=l[4],f=l[8],h=l[1],m=l[5],x=l[9],y=l[2],g=l[6],u=l[10];if(Math.abs(d-h)<.01&&Math.abs(f-y)<.01&&Math.abs(x-g)<.01){if(Math.abs(d+h)<.1&&Math.abs(f+y)<.1&&Math.abs(x+g)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,M=(m+1)/2,A=(u+1)/2,_=(d+h)/4,p=(f+y)/4,T=(x+g)/4;return E>M&&E>A?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=_/n,r=p/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=_/s,r=T/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=p/r,s=T/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-x)*(g-x)+(f-y)*(f-y)+(h-d)*(h-d));return Math.abs(v)<.001&&(v=1),this.x=(g-x)/v,this.y=(f-y)/v,this.z=(h-d)/v,this.w=Math.acos((c+m+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hc.prototype.isVector4=!0;var Ae=Hc,ra=class extends pi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:We,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new sr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ke=class extends ra{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Vr=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var oa=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ba=class ba{constructor(t,e,n,s,r,o,a,l,c,d,f,h,m,x,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,d,f,h,m,x,y,g)}set(t,e,n,s,r,o,a,l,c,d,f,h,m,x,y,g){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=d,u[10]=f,u[14]=h,u[3]=m,u[7]=x,u[11]=y,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ba().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Hs.setFromMatrixColumn(t,0).length(),r=1/Hs.setFromMatrixColumn(t,1).length(),o=1/Hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=o*d,m=o*f,x=a*d,y=a*f;e[0]=l*d,e[4]=-l*f,e[8]=c,e[1]=m+x*c,e[5]=h-y*c,e[9]=-a*l,e[2]=y-h*c,e[6]=x+m*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*d,m=l*f,x=c*d,y=c*f;e[0]=h+y*a,e[4]=x*a-m,e[8]=o*c,e[1]=o*f,e[5]=o*d,e[9]=-a,e[2]=m*a-x,e[6]=y+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*d,m=l*f,x=c*d,y=c*f;e[0]=h-y*a,e[4]=-o*f,e[8]=x+m*a,e[1]=m+x*a,e[5]=o*d,e[9]=y-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*d,m=o*f,x=a*d,y=a*f;e[0]=l*d,e[4]=x*c-m,e[8]=h*c+y,e[1]=l*f,e[5]=y*c+h,e[9]=m*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,m=o*c,x=a*l,y=a*c;e[0]=l*d,e[4]=y-h*f,e[8]=x*f+m,e[1]=f,e[5]=o*d,e[9]=-a*d,e[2]=-c*d,e[6]=m*f+x,e[10]=h-y*f}else if(t.order==="XZY"){let h=o*l,m=o*c,x=a*l,y=a*c;e[0]=l*d,e[4]=-f,e[8]=c*d,e[1]=h*f+y,e[5]=o*d,e[9]=m*f-x,e[2]=x*f-m,e[6]=a*d,e[10]=y*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wd,t,qd)}lookAt(t,e,n){let s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Ki.crossVectors(n,Mn),Ki.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Ki.crossVectors(n,Mn)),Ki.normalize(),Mo.crossVectors(Mn,Ki),s[0]=Ki.x,s[4]=Mo.x,s[8]=Mn.x,s[1]=Ki.y,s[5]=Mo.y,s[9]=Mn.y,s[2]=Ki.z,s[6]=Mo.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],f=n[5],h=n[9],m=n[13],x=n[2],y=n[6],g=n[10],u=n[14],v=n[3],E=n[7],M=n[11],A=n[15],_=s[0],p=s[4],T=s[8],U=s[12],D=s[1],b=s[5],C=s[9],z=s[13],W=s[2],Z=s[6],lt=s[10],tt=s[14],ct=s[3],st=s[7],mt=s[11],Dt=s[15];return r[0]=o*_+a*D+l*W+c*ct,r[4]=o*p+a*b+l*Z+c*st,r[8]=o*T+a*C+l*lt+c*mt,r[12]=o*U+a*z+l*tt+c*Dt,r[1]=d*_+f*D+h*W+m*ct,r[5]=d*p+f*b+h*Z+m*st,r[9]=d*T+f*C+h*lt+m*mt,r[13]=d*U+f*z+h*tt+m*Dt,r[2]=x*_+y*D+g*W+u*ct,r[6]=x*p+y*b+g*Z+u*st,r[10]=x*T+y*C+g*lt+u*mt,r[14]=x*U+y*z+g*tt+u*Dt,r[3]=v*_+E*D+M*W+A*ct,r[7]=v*p+E*b+M*Z+A*st,r[11]=v*T+E*C+M*lt+A*mt,r[15]=v*U+E*z+M*tt+A*Dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],d=t[2],f=t[6],h=t[10],m=t[14],x=t[3],y=t[7],g=t[11],u=t[15],v=l*m-c*h,E=a*m-c*f,M=a*h-l*f,A=o*m-c*d,_=o*h-l*d,p=o*f-a*d;return e*(y*v-g*E+u*M)-n*(x*v-g*A+u*_)+s*(x*E-y*A+u*p)-r*(x*M-y*_+g*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],d=t[10];return e*(o*d-a*c)-n*(r*d-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],f=t[9],h=t[10],m=t[11],x=t[12],y=t[13],g=t[14],u=t[15],v=e*a-n*o,E=e*l-s*o,M=e*c-r*o,A=n*l-s*a,_=n*c-r*a,p=s*c-r*l,T=d*y-f*x,U=d*g-h*x,D=d*u-m*x,b=f*g-h*y,C=f*u-m*y,z=h*u-m*g,W=v*z-E*C+M*b+A*D-_*U+p*T;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/W;return t[0]=(a*z-l*C+c*b)*Z,t[1]=(s*C-n*z-r*b)*Z,t[2]=(y*p-g*_+u*A)*Z,t[3]=(h*_-f*p-m*A)*Z,t[4]=(l*D-o*z-c*U)*Z,t[5]=(e*z-s*D+r*U)*Z,t[6]=(g*M-x*p-u*E)*Z,t[7]=(d*p-h*M+m*E)*Z,t[8]=(o*C-a*D+c*T)*Z,t[9]=(n*D-e*C-r*T)*Z,t[10]=(x*_-y*M+u*v)*Z,t[11]=(f*M-d*_-m*v)*Z,t[12]=(a*U-o*b-l*T)*Z,t[13]=(e*b-n*U+s*T)*Z,t[14]=(y*E-x*A-g*v)*Z,t[15]=(d*A-f*E+h*v)*Z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,d=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+n,d*l-s*o,0,c*l-s*a,d*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,d=o+o,f=a+a,h=r*c,m=r*d,x=r*f,y=o*d,g=o*f,u=a*f,v=l*c,E=l*d,M=l*f,A=n.x,_=n.y,p=n.z;return s[0]=(1-(y+u))*A,s[1]=(m+M)*A,s[2]=(x-E)*A,s[3]=0,s[4]=(m-M)*_,s[5]=(1-(h+u))*_,s[6]=(g+v)*_,s[7]=0,s[8]=(x+E)*p,s[9]=(g-v)*p,s[10]=(1-(h+y))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Hs.set(s[0],s[1],s[2]).length(),a=Hs.set(s[4],s[5],s[6]).length(),l=Hs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Zn.copy(this);let c=1/o,d=1/a,f=1/l;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=d,Zn.elements[5]*=d,Zn.elements[6]*=d,Zn.elements[8]*=f,Zn.elements[9]*=f,Zn.elements[10]*=f,e.setFromRotationMatrix(Zn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Un,l=!1){let c=this.elements,d=2*r/(e-t),f=2*r/(n-s),h=(e+t)/(e-t),m=(n+s)/(n-s),x,y;if(l)x=r/(o-r),y=o*r/(o-r);else if(a===Un)x=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Br)x=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Un,l=!1){let c=this.elements,d=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),m=-(n+s)/(n-s),x,y;if(l)x=1/(o-r),y=o/(o-r);else if(a===Un)x=-2/(o-r),y=-(o+r)/(o-r);else if(a===Br)x=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ba.prototype.isMatrix4=!0;var Se=ba,Hs=new K,Zn=new Se,Wd=new K(0,0,0),qd=new K(1,1,1),Ki=new K,Mo=new K,Mn=new K,mh=new Se,gh=new $e,Fn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],d=s[9],f=s[2],h=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,m),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gh.setFromEuler(this),this.setFromQuaternion(gh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var Hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xd=0,xh=new K,Gs=new $e,Ci=new Se,So=new K,Ir=new K,Yd=new K,Zd=new $e,_h=new K(1,0,0),vh=new K(0,1,0),yh=new K(0,0,1),Mh={type:"added"},Jd={type:"removed"},Ws={type:"childadded",child:null},Fl={type:"childremoved",child:null},Ol=!0,zl=!0,mi=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new K,e=new Fn,n=new $e,s=new K(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new re}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=Ol,this.matrixWorldAutoUpdate=zl,this.matrixWorldNeedsUpdate=!1,this.layers=new Hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.premultiply(Gs),this}rotateX(t){return this.rotateOnAxis(_h,t)}rotateY(t){return this.rotateOnAxis(vh,t)}rotateZ(t){return this.rotateOnAxis(yh,t)}translateOnAxis(t,e){return xh.copy(t).applyQuaternion(this.quaternion),this.position.add(xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_h,t)}translateY(t){return this.translateOnAxis(vh,t)}translateZ(t){return this.translateOnAxis(yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?So.copy(t):So.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Ir,So,this.up):Ci.lookAt(So,Ir,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(Ci),this.quaternion.premultiply(Gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mh),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jd),Fl.child=t,this.dispatchEvent(Fl),Fl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mh),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,t,Yd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,Zd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),d=o(t.images),f=o(t.shapes),h=o(t.skeletons),m=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let d=a[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ol}static set DEFAULT_MATRIX_AUTO_UPDATE(t){di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ol=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zl=t}};mi.DEFAULT_UP=new K(0,1,0);var _n=class extends mi{constructor(){super(),this.isGroup=!0,this.type="Group"}},$d={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),u=this._getHandJoint(c,y);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}let d=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=d.position.distanceTo(f.position),m=.02,x=.005;c.inputState.pinching&&h>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($d)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},_u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},vs={h:0,s:0,l:0};function Bl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ye=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=Dc(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Bl(o,r,t+1/3),this.g=Bl(o,r,t),this.b=Bl(o,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=bn){function n(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=bn){let n=_u[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=tr(t.r),this.g=tr(t.g),this.b=tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=bn){return ue.workingToColorSpace(hn.copy(this),t),Math.round(fe(hn.r*255,0,255))*65536+Math.round(fe(hn.g*255,0,255))*256+Math.round(fe(hn.b*255,0,255))}getHexString(t=bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(hn.copy(this),e);let n=hn.r,s=hn.g,r=hn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,d=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=d<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=bn){ue.workingToColorSpace(hn.copy(this),t);let e=hn.r,n=hn.g,s=hn.b;return t!==bn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Jn),this.setHSL(Jn.h+t,Jn.s+e,Jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Jn),t.getHSL(vs),Jn.s===0&&(Jn.h=vs.h),vs.s===0&&(vs.h=Jn.h);let n=Fr(Jn.h,vs.h,e),s=Fr(Jn.s,vs.s,e),r=Fr(Jn.l,vs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new ye;ye.NAMES=_u;var Ts=class extends mi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$n=new K,Pi=new K,kl=new K,Ii=new K,qs=new K,Xs=new K,Sh=new K,Vl=new K,Hl=new K,Gl=new K,Wl=new Ae,ql=new Ae,Xl=new Ae,Gr=class i{constructor(t=new K,e=new K,n=new K){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$n.subVectors(t,e),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$n.subVectors(s,e),Pi.subVectors(n,e),kl.subVectors(t,e);let o=$n.dot($n),a=$n.dot(Pi),l=$n.dot(kl),c=Pi.dot(Pi),d=Pi.dot(kl),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,m=(c*l-a*d)*h,x=(o*d-a*l)*h;return r.set(1-m-x,x,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(o,Ii.y),l.addScaledVector(a,Ii.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Wl.setScalar(0),ql.setScalar(0),Xl.setScalar(0),Wl.fromBufferAttribute(t,e),ql.fromBufferAttribute(t,n),Xl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Wl,r.x),o.addScaledVector(ql,r.y),o.addScaledVector(Xl,r.z),o}static isFrontFacing(t,e,n,s){return $n.subVectors(n,e),Pi.subVectors(t,e),$n.cross(Pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),$n.cross(Pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;qs.subVectors(s,n),Xs.subVectors(r,n),Vl.subVectors(t,n);let l=qs.dot(Vl),c=Xs.dot(Vl);if(l<=0&&c<=0)return e.copy(n);Hl.subVectors(t,s);let d=qs.dot(Hl),f=Xs.dot(Hl);if(d>=0&&f<=d)return e.copy(s);let h=l*f-d*c;if(h<=0&&l>=0&&d<=0&&l-d>0)return o=l/(l-d),e.copy(n).addScaledVector(qs,o);Gl.subVectors(t,r);let m=qs.dot(Gl),x=Xs.dot(Gl);if(x>=0&&m<=x)return e.copy(r);let y=m*c-l*x;if(y<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(n).addScaledVector(Xs,a);let g=d*x-m*f;if(g<=0&&f-d>=0&&m-x>=0)return Sh.subVectors(r,s),a=(f-d)/(f-d+(m-x)),e.copy(s).addScaledVector(Sh,a);let u=1/(g+y+h);return o=y*u,a=h*u,e.copy(n).addScaledVector(qs,o).addScaledVector(Xs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},es=class{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),bo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bo.copy(n.boundingBox)),bo.applyMatrix4(t.matrixWorld),this.union(bo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Lr),wo.subVectors(this.max,Lr),Ys.subVectors(t.a,Lr),Zs.subVectors(t.b,Lr),Js.subVectors(t.c,Lr),!Yl(Kd,Ys,Zs,Js,wo)))return!1;ji.subVectors(Zs,Ys),Qi.subVectors(Js,Zs),ys.subVectors(Ys,Js);let e=[0,-ji.z,ji.y,0,-Qi.z,Qi.y,0,-ys.z,ys.y,ji.z,0,-ji.x,Qi.z,0,-Qi.x,ys.z,0,-ys.x,-ji.y,ji.x,0,-Qi.y,Qi.x,0,-ys.y,ys.x,0];return Yl(e,Ys,Zs,Js,wo)?(To.crossVectors(ji,Qi),e=[To.x,To.y,To.z],Yl(e,Ys,Zs,Js,wo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Li=[new K,new K,new K,new K,new K,new K,new K,new K],Kn=new K,bo=new es,Ys=new K,Zs=new K,Js=new K,ji=new K,Qi=new K,ys=new K,Lr=new K,wo=new K,To=new K,Ms=new K,Kd=[1,0,0,0,1,0,0,0,1];function Yl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ms.fromArray(i,r);let a=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),l=t.dot(Ms),c=e.dot(Ms),d=n.dot(Ms);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}var Ge=new K,Eo=new pe,jd=0,wn=class extends pi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=uu,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=t!==void 0?Nc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Eo.fromBufferAttribute(this,e),Eo.applyMatrix3(t),this.setXY(e,Eo.x,Eo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):xu(t,this.array)}};var Wr=class extends wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var qr=class extends wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var De=class extends wn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Qd=new es,Dr=new K,Zl=new K,or=class{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Dr.subVectors(t,this.center);let e=Dr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Dr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Dr.copy(t.center).add(Zl)),this.expandByPoint(Dr.copy(t.center).sub(Zl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},tf=0,Nn=new Se,Jl=new mi,$s=new K,Sn=new es,Nr=new es,ci=new K,Ao=new K,Ro=new K,un=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bd(t)?qr:Wr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return Jl.lookAt(t),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new De(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ao.addVectors(this.boundingBox.min,Sn.min),Ro.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Ao),this.boundingBox.expandByPoint(Ro)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new or);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Nr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ao.addVectors(Sn.min,Nr.min),Ro.addVectors(Sn.max,Nr.max),Sn.expandByPoint(Ao),Sn.expandByPoint(Ro)):(Sn.expandByPoint(Nr.min),Sn.expandByPoint(Nr.max))}Sn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ci.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ci));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)ci.fromBufferAttribute(a,c),l&&($s.fromBufferAttribute(t,c),ci.add($s)),s=Math.max(s,n.distanceToSquared(ci))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new wn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)a[U]=new K,l[U]=new K;let d=new K,f=new K,h=new K,m=new pe,x=new pe,y=new pe,g=new K,u=new K;function v(U,D,b){c[U]=c[D]=c[b]=1,d.fromBufferAttribute(n,U),f.fromBufferAttribute(n,D),h.fromBufferAttribute(n,b),m.fromBufferAttribute(r,U),x.fromBufferAttribute(r,D),y.fromBufferAttribute(r,b),f.sub(d),h.sub(d),x.sub(m),y.sub(m);let C=1/(x.x*y.y-y.x*x.y);isFinite(C)&&(g.copy(f).multiplyScalar(y.y).addScaledVector(h,-x.y).multiplyScalar(C),u.copy(h).multiplyScalar(x.x).addScaledVector(f,-y.x).multiplyScalar(C),a[U].add(g),a[D].add(g),a[b].add(g),l[U].add(u),l[D].add(u),l[b].add(u))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let U=0,D=E.length;U<D;++U){let b=E[U],C=b.start,z=b.count;for(let W=C,Z=Math.min(t.count,C+z);W<Z;W+=3)v(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let M=new K,A=new K,_=new K,p=new K;function T(U){_.fromBufferAttribute(s,U),p.copy(_);let D=a[U];M.copy(D),M.sub(_.multiplyScalar(_.dot(D))).normalize(),M.lengthSq()===0&&(Math.abs(p.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(p,M).normalize()),A.crossVectors(p,D);let C=A.dot(l[U])<0?-1:1;o.setXYZW(U,M.x,M.y,M.z,C)}for(let U=0,D=n.count;U<D;++U)c[U]&&T(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);let s=new K,r=new K,o=new K,a=new K,l=new K,c=new K,d=new K,f=new K;if(t)for(let h=0,m=t.count;h<m;h+=3){let x=t.getX(h+0),y=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(d),l.add(d),c.add(d),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,m=e.count;h<m;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ci.fromBufferAttribute(t,e),ci.normalize(),t.setXYZ(e,ci.x,ci.y,ci.z)}toNonIndexed(){function t(a,l){let c=a.array,d=a.itemSize,f=a.normalized,h=new c.constructor(l.length*d),m=0,x=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?m=l[y]*a.data.stride+a.offset:m=l[y]*d;for(let u=0;u<d;u++)h[x++]=c[m++]}return new wn(h,d,f)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let d=0,f=c.length;d<f;d++){let h=c[d],m=t(h,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let f=0,h=c.length;f<h;f++){let m=c[f];d.push(m.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(e))}let r=t.morphAttributes;for(let c in r){let d=[],f=r[c];for(let h=0,m=f.length;h<m;h++)d.push(f[h].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,d=o.length;c<d;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var $l=new K,ef=new K,nf=new re,jn=class{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=$l.subVectors(n,e).cross(ef.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta($l),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||nf.getNormalMatrix(t),s=this.coplanarPoint($l).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},sf=0,Es=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=gr(),this.name="",this.type="Material",this.blending=pr,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cc,this.blendDst=hc,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ru,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yo,this.stencilZFail=Yo,this.stencilZPass=Yo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ye().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new jn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pe().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Di=new K,Kl=new K,Co=new K,Po=new K,aa=class{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Di.copy(this.origin).addScaledVector(this.direction,e),Di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Kl.copy(t).add(e).multiplyScalar(.5),Co.copy(e).sub(t).normalize(),Po.copy(this.origin).sub(Kl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Co),a=Po.dot(this.direction),l=-Po.dot(Co),c=Po.lengthSq(),d=Math.abs(1-o*o),f,h,m,x;if(d>0)if(f=o*l-a,h=o*a-l,x=r*d,f>=0)if(h>=-x)if(h<=x){let y=1/d;f*=y,h*=y,m=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*l)+c;else h<=-x?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+h*(h+2*l)+c):h<=x?(f=0,h=Math.min(Math.max(-r,-l),r),m=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Kl).addScaledVector(Co,h),m}intersectSphere(t,e){if(t.radius<0)return null;Di.subVectors(t.center,this.origin);let n=Di.dot(this.direction),s=Di.dot(Di)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),d>=0?(r=(t.min.y-h.y)*d,o=(t.max.y-h.y)*d):(r=(t.max.y-h.y)*d,o=(t.min.y-h.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Di)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,d=a.z,f=t.x-o.x,h=t.y-o.y,m=t.z-o.z,x=e.x-o.x,y=e.y-o.y,g=e.z-o.z,u=n.x-o.x,v=n.y-o.y,E=n.z-o.z,M=Math.abs(l),A=Math.abs(c),_=Math.abs(d),p,T,U,D,b,C,z,W,Z,lt,tt,ct;if(M>=A&&M>=_?(U=l,C=f,Z=x,ct=u,l>=0?(p=c,T=d,D=h,b=m,z=y,W=g,lt=v,tt=E):(p=d,T=c,D=m,b=h,z=g,W=y,lt=E,tt=v)):A>=_?(U=c,C=h,Z=y,ct=v,c>=0?(p=d,T=l,D=m,b=f,z=g,W=x,lt=E,tt=u):(p=l,T=d,D=f,b=m,z=x,W=g,lt=u,tt=E)):(U=d,C=m,Z=g,ct=E,d>=0?(p=l,T=c,D=f,b=h,z=x,W=y,lt=u,tt=v):(p=c,T=l,D=h,b=f,z=y,W=x,lt=v,tt=u)),U===0)return null;let st=p/U,mt=T/U,Dt=1/U,Bt=D-st*C,xt=b-mt*C,J=z-st*Z,rt=W-mt*Z,w=lt-st*ct,B=tt-mt*ct,Y=w*rt-B*J,S=Bt*B-xt*w,N=J*xt-rt*Bt;if(s){if(Y<0||S<0||N<0)return null}else if((Y<0||S<0||N<0)&&(Y>0||S>0||N>0))return null;let I=Y+S+N;if(I===0)return null;let V=Dt*(Y*C+S*Z+N*ct);return(I>0?V<0:V>0)?null:this.at(V/I,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ar=class extends Es{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bh=new Se,Ss=new aa,Io=new or,wh=new K,Lo=new K,Do=new K,No=new K,Th=new K,Eh=new K,Ah=new K,Uo=new pe,Fo=new pe,Oo=new pe,jl=new Ae,zo=new Ae,Rh=new K,Bo=new K,Ie=class extends mi{constructor(t=new un,e=new ar){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){zo.setScalar(0);for(let c=0,d=o.length;c<d;c++){let f=l[c];f!==0&&(jl.fromBufferAttribute(o[c],e),a?zo.addScaledVector(jl,f):zo.addScaledVector(jl.sub(n),f))}n.add(zo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(r),Ss.copy(t.ray).recast(t.near),!(Io.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(Io,wh)===null||Ss.origin.distanceToSquared(wh)>(t.far-t.near)**2))&&(bh.copy(r).invert(),Ss.copy(t.ray).applyMatrix4(bh),!(n.boundingBox!==null&&Ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ss)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,h=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=h.length;x<y;x++){let g=h[x],u=o[g.materialIndex],v=Math.max(g.start,m.start),E=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let M=v,A=E;M<A;M+=3){let _=a.getX(M),p=a.getX(M+1),T=a.getX(M+2);s=ko(this,u,t,n,c,d,f,_,p,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),y=Math.min(a.count,m.start+m.count);for(let g=x,u=y;g<u;g+=3){let v=a.getX(g),E=a.getX(g+1),M=a.getX(g+2);s=ko(this,o,t,n,c,d,f,v,E,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,y=h.length;x<y;x++){let g=h[x],u=o[g.materialIndex],v=Math.max(g.start,m.start),E=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let M=v,A=E;M<A;M+=3){let _=M,p=M+1,T=M+2;s=ko(this,u,t,n,c,d,f,_,p,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let g=x,u=y;g<u;g+=3){let v=g,E=g+1,M=g+2;s=ko(this,o,t,n,c,d,f,v,E,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function rf(i,t,e,n,s,r,o,a){let l;if(t.side===on?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===rs,a),l===null)return null;Bo.copy(a),Bo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Bo);return c<e.near||c>e.far?null:{distance:c,point:Bo.clone(),object:i}}function ko(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Lo),i.getVertexAttribute("position",l,Do),i.getVertexAttribute("position",c,No);let d=rf(i,t,e,n,Lo,Do,No,Rh);if(d){let f=new K;Gr.getBarycoord(Rh,Lo,Do,No,f),s&&(i.getVertexAttribute("uv",a,Uo),i.getVertexAttribute("uv",l,Fo),i.getVertexAttribute("uv",c,Oo),d.uv=new pe().addScaledVector(Uo,f.x).addScaledVector(Fo,f.y).addScaledVector(Oo,f.z)),r&&(i.getVertexAttribute("uv1",a,Uo),i.getVertexAttribute("uv1",l,Fo),i.getVertexAttribute("uv1",c,Oo),d.uv1=new pe().addScaledVector(Uo,f.x).addScaledVector(Fo,f.y).addScaledVector(Oo,f.z)),o&&(i.getVertexAttribute("normal",a,Th),i.getVertexAttribute("normal",l,Eh),i.getVertexAttribute("normal",c,Ah),d.normal=new K().addScaledVector(Th,f.x).addScaledVector(Eh,f.y).addScaledVector(Ah,f.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new K,materialIndex:0};Gr.getNormal(Lo,Do,No,h.normal),d.face=h,d.barycoord=f}return d}var lr=class extends pn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ue,d=Ue,f,h){super(null,o,a,l,c,d,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cr=class extends wn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var bs=new or,of=new pe(.5,.5),Vo=new K,As=class{constructor(t=new jn,e=new jn,n=new jn,s=new jn,r=new jn,o=new jn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],d=r[4],f=r[5],h=r[6],m=r[7],x=r[8],y=r[9],g=r[10],u=r[11],v=r[12],E=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-o,m-d,u-x,A-v).normalize(),s[1].setComponents(c+o,m+d,u+x,A+v).normalize(),s[2].setComponents(c+a,m+f,u+y,A+E).normalize(),s[3].setComponents(c-a,m-f,u-y,A-E).normalize(),n)s[4].setComponents(l,h,g,M).normalize(),s[5].setComponents(c-l,m-h,u-g,A-M).normalize();else if(s[4].setComponents(c-l,m-h,u-g,A-M).normalize(),e===Un)s[5].setComponents(c+l,m+h,u+g,A+M).normalize();else if(e===Br)s[5].setComponents(l,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(t){bs.center.set(0,0,0);let e=of.distanceTo(t.center);return bs.radius=.7071067811865476+e,bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Vo.x=s.normal.x>0?t.max.x:t.min.x,Vo.y=s.normal.y>0?t.max.y:t.min.y,Vo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ch=new Se,la=class i{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ch.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new As),n[s].setFromProjectionMatrix(Ch,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new As),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Xr=class extends pn{constructor(t=[],e=Ui,n,s,r,o,a,l,c,d){super(t,e,n,s,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Yr=class extends pn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qn=class extends pn{constructor(t,e,n=An,s,r,o,a=Ue,l=Ue,c,d=fi,f=1){if(d!==fi&&d!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,o,a,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Zr=class extends Qn{constructor(t,e=An,n=Ui,s,r,o=Ue,a=Ue,l,c=fi){let d={width:t,height:t,depth:1},f=[d,d,d,d,d,d];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Jr=class extends pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},hr=class i extends un{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],d=[],f=[],h=0,m=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(d,3)),this.setAttribute("uv",new De(f,2));function x(y,g,u,v,E,M,A,_,p,T,U){let D=M/p,b=A/T,C=M/2,z=A/2,W=_/2,Z=p+1,lt=T+1,tt=0,ct=0,st=new K;for(let mt=0;mt<lt;mt++){let Dt=mt*b-z;for(let Bt=0;Bt<Z;Bt++){let xt=Bt*D-C;st[y]=xt*v,st[g]=Dt*E,st[u]=W,c.push(st.x,st.y,st.z),st[y]=0,st[g]=0,st[u]=_>0?1:-1,d.push(st.x,st.y,st.z),f.push(Bt/p),f.push(1-mt/T),tt+=1}}for(let mt=0;mt<T;mt++)for(let Dt=0;Dt<p;Dt++){let Bt=h+Dt+Z*mt,xt=h+Dt+Z*(mt+1),J=h+(Dt+1)+Z*(mt+1),rt=h+(Dt+1)+Z*mt;l.push(Bt,xt,rt),l.push(xt,J,rt),ct+=6}a.addGroup(m,ct,U),m+=ct,h+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var $r=class i extends un{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,d=l+1,f=t/a,h=e/l,m=[],x=[],y=[],g=[];for(let u=0;u<d;u++){let v=u*h-o;for(let E=0;E<c;E++){let M=E*f-r;x.push(M,-v,0),y.push(0,0,1),g.push(E/a),g.push(1-u/l)}}for(let u=0;u<l;u++)for(let v=0;v<a;v++){let E=v+c*u,M=v+c*(u+1),A=v+1+c*(u+1),_=v+1+c*u;m.push(E,M,_),m.push(M,A,_)}this.setIndex(m),this.setAttribute("position",new De(x,3)),this.setAttribute("normal",new De(y,3)),this.setAttribute("uv",new De(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Kr=class i extends un{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,d=[],f=new K,h=new K,m=[],x=[],y=[],g=[];for(let u=0;u<=n;u++){let v=[],E=u/n,M=o+E*a,A=t*Math.cos(M),_=Math.sqrt(t*t-A*A),p=0;u===0&&o===0?p=.5/e:u===n&&l===Math.PI&&(p=-.5/e);for(let T=0;T<=e;T++){let U=T/e,D=s+U*r;f.x=-_*Math.cos(D),f.y=A,f.z=_*Math.sin(D),x.push(f.x,f.y,f.z),h.copy(f).normalize(),y.push(h.x,h.y,h.z),g.push(U+p,1-E),v.push(c++)}d.push(v)}for(let u=0;u<n;u++)for(let v=0;v<e;v++){let E=d[u][v+1],M=d[u][v],A=d[u+1][v],_=d[u+1][v+1];(u!==0||o>0)&&m.push(E,M,_),(u!==n-1||l<Math.PI)&&m.push(M,A,_)}this.setIndex(m),this.setAttribute("position",new De(x,3)),this.setAttribute("normal",new De(y,3)),this.setAttribute("uv",new De(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ds(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ph(s))s.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ph(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function dn(i){let t={};for(let e=0;e<i.length;e++){let n=Ds(i[e]);for(let s in n)t[s]=n[s]}return t}function Ph(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function af(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Uc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var vu={clone:Ds,merge:dn},lf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends Es{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lf,this.fragmentShader=cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=af(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ye().setHex(s.value);break;case"v2":this.uniforms[n].value=new pe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new K().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new re().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ca=class extends rn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ha=class extends Es{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ua=class extends Es{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ks(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ho(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ns=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},da=class extends ns{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tc,endingEnd:tc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ec:r=t,a=2*e-n;break;case nc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ec:o=t,l=2*n-e;break;case nc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,d=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,d=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,m=this._weightNext,x=(n-e)/(s-e),y=x*x,g=y*x,u=-h*g+2*h*y-h*x,v=(1+h)*g+(-1.5-2*h)*y+(-.5+h)*x+1,E=(-1-m)*g+(1.5+m)*y+.5*x,M=m*g-m*y;for(let A=0;A!==a;++A)r[A]=u*o[d+A]+v*o[c+A]+E*o[l+A]+M*o[f+A];return r}},fa=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,d=(n-e)/(s-e),f=1-d;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*d;return r}},pa=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ma=class extends ns{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,d=this.inTangents,f=this.outTangents;if(!d||!f){let x=(n-e)/(s-e),y=1-x;for(let g=0;g!==a;++g)r[g]=o[c+g]*y+o[l+g]*x;return r}let h=a*2,m=t-1;for(let x=0;x!==a;++x){let y=o[c+x],g=o[l+x],u=m*h+x*2,v=f[u],E=f[u+1],M=t*h+x*2,A=d[M],_=d[M+1],p=uf(n,e,v,A,s);r[x]=yu(p,y,E,_,g)}return r}};function yu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function hf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function uf(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=yu(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=hf(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Tn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ks(e,this.TimeBufferType),this.values=Ks(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ks(t.times,Array),values:Ks(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ho(t.settings)&&(n.settings={inTangents:Ks(t.settings.inTangents,Array),outTangents:Ks(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ma(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Or:e=this.InterpolantFactoryMethodDiscrete;break;case ia:e=this.InterpolantFactoryMethodLinear;break;case Xo:e=this.InterpolantFactoryMethodSmooth;break;case Ql:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ie("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return ia;case this.InterpolantFactoryMethodSmooth:return Xo;case this.InterpolantFactoryMethodBezier:return Ql}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ho(this.settings)&&(Ih(this.settings.inTangents,t),Ih(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ho(this.settings)&&(Lh(this.settings.inTangents,t),Lh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ne("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ne("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Td(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ne("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],d=t[a+1];if(c!==d&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,h=f-n,m=f+n;for(let x=0;x!==n;++x){let y=e[f+x];if(y!==e[h+x]||y!==e[m+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,h=o*n;for(let m=0;m!==n;++m)e[h+m]=e[f+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ho(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ih(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Lh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=ia;var is=class extends Tn{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Or;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var ga=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};ga.prototype.ValueTypeName="color";var xa=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};xa.prototype.ValueTypeName="number";var _a=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let d=c+a;c!==d;c+=4)$e.slerpFlat(r,0,o,c-a,o,c,l);return r}},jr=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new _a(this.times,this.values,this.getValueSize(),t)}};jr.prototype.ValueTypeName="quaternion";jr.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Tn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Or;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};va.prototype.ValueTypeName="vector";var ya=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,f){return c.push(d,f),this},this.removeHandler=function(d){let f=c.indexOf(d);return f!==-1&&c.splice(f,2),this},this.getHandler=function(d){for(let f=0,h=c.length;f<h;f+=2){let m=c[f],x=c[f+1];if(m.global&&(m.lastIndex=0),m.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mu=new ya,Ma=class{constructor(t){this.manager=t!==void 0?t:Mu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ma.DEFAULT_MATERIAL_NAME="__DEFAULT";var Go=new K,Wo=new $e,hi=new K,Rs=class extends mi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Go,Wo,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Go,Wo,hi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Go,Wo,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Go,Wo,hi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ts=new K,Dh=new pe,Nh=new pe,Je=class extends Rs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ur*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ir*2*Math.atan(Math.tan(Ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,Dh,Nh),e.subVectors(Nh,Dh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ur*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ur=class extends Rs{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Qr=class extends un{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var js=-90,Qs=1,dr=class extends mi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Je(js,Qs,t,e);s.layers=this.layers,this.add(s);let r=new Je(js,Qs,t,e);r.layers=this.layers,this.add(r);let o=new Je(js,Qs,t,e);o.layers=this.layers,this.add(o);let a=new Je(js,Qs,t,e);a.layers=this.layers,this.add(a);let l=new Je(js,Qs,t,e);l.layers=this.layers,this.add(l);let c=new Je(js,Qs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,d]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(f,h,m),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Sa=class extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Fc="\\[\\]\\.:\\/",df=new RegExp("["+Fc+"]","g"),Oc="[^"+Fc+"]",ff="[^"+Fc.replace("\\.","")+"]",pf=/((?:WC+[\/:])*)/.source.replace("WC",Oc),mf=/(WCOD+)?/.source.replace("WCOD",ff),gf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oc),xf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oc),_f=new RegExp("^"+pf+mf+gf+xf+"$"),vf=["material","materials","bones","map"],qo=["__proto__","constructor","prototype"],ic=class{constructor(t,e,n){let s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(df,"")}static parseTrackName(t){let e=_f.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);vf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(qo.includes(n)||qo.includes(e.objectIndex)||qo.includes(s)||qo.includes(r)){ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=ic;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Px=new Float32Array(1);var Gc=class Gc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Gc.prototype.isMatrix2=!0;var sc=Gc;function zc(i,t,e,n){let s=yf(n);switch(e){case Tc:return i*t;case Ac:return i*t/s.components*s.byteLength;case Ca:return i*t/s.components*s.byteLength;case as:return i*t*2/s.components*s.byteLength;case Pa:return i*t*2/s.components*s.byteLength;case Ec:return i*t*3/s.components*s.byteLength;case ti:return i*t*4/s.components*s.byteLength;case Ia:return i*t*4/s.components*s.byteLength;case io:case so:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ro:case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Da:case Ua:return Math.max(i,16)*Math.max(t,8)/4;case La:case Na:return Math.max(i,8)*Math.max(t,8)/2;case Fa:case Oa:case Ba:case ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case za:case ao:case Va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ga:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Wa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case qa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Za:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case $a:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ja:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case tl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case el:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case nl:case il:case sl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case rl:case ol:return Math.ceil(i/4)*Math.ceil(t/4)*8;case lo:case al:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yf(i){switch(i){case En:case Mc:return{byteLength:1,components:1};case mr:case Sc:case Rn:return{byteLength:2,components:1};case Aa:case Ra:return{byteLength:2,components:4};case An:case Ea:case zn:return{byteLength:4,components:1};case bc:case wc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Gu(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Sf(i){let t=new WeakMap;function e(l,c){let d=l.array,f=l.usage,h=d.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,d,f),l.onUploadCallback();let x;if(d instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)x=i.HALF_FLOAT;else if(d instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=i.SHORT;else if(d instanceof Uint32Array)x=i.UNSIGNED_INT;else if(d instanceof Int32Array)x=i.INT;else if(d instanceof Int8Array)x=i.BYTE;else if(d instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:m,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,d){let f=c.array,h=c.updateRanges;if(i.bindBuffer(d,l),h.length===0)i.bufferSubData(d,0,f);else{h.sort(s);let m=0;for(let x=1;x<h.length;x++){let y=h[m],g=h[x];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++m,h[m]=g)}h.length=m+1;for(let x=0,y=h.length;x<y;x++){let g=h[x];i.bufferSubData(d,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=t.get(l);if(d===void 0)t.set(l,e(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,c),d.version=l.version}}return{get:r,remove:o,update:a}}var bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wf=`#ifdef USE_ALPHAHASH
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
#endif`,Tf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ef=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Af=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Pf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,If=`#ifdef USE_BATCHING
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
#endif`,Lf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Df=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ff=`#ifdef USE_IRIDESCENCE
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
#endif`,Of=`#ifdef USE_BUMPMAP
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
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xf=`#define PI 3.141592653589793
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
} // validated`,Yf=`vec3 transformedNormal = objectNormal;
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
#endif`,Zf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$f=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tp=`#ifdef USE_ENVMAP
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
#endif`,ep=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,op=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ap=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,hp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,up=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,pp=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,mp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vp=`PhysicalMaterial material;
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
#endif`,yp=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Mp=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,bp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ap=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ip=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lp=`#if defined( USE_POINTS_UV )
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
#endif`,Dp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Np=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Up=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Op=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zp=`#ifdef USE_MORPHTARGETS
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
#endif`,Bp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qp=`#ifdef USE_NORMALMAP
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
#endif`,Xp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$p=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,em=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,am=`float getShadowMask() {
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
}`,lm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cm=`#ifdef USE_SKINNING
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
#endif`,hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,um=`#ifdef USE_SKINNING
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
#endif`,dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gm=`#ifdef USE_TRANSMISSION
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
#endif`,xm=`#ifdef USE_TRANSMISSION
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bm=`uniform sampler2D t2D;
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Am=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`#include <common>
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
}`,Cm=`#if DEPTH_PACKING == 3200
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
}`,Pm=`#define DISTANCE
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
}`,Im=`#define DISTANCE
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`uniform float scale;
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
}`,Um=`uniform vec3 diffuse;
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
}`,Fm=`#include <common>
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
}`,Om=`uniform vec3 diffuse;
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
}`,zm=`#define LAMBERT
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
}`,Bm=`#define LAMBERT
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
}`,km=`#define MATCAP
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
}`,Vm=`#define MATCAP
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
}`,Hm=`#define NORMAL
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
}`,Gm=`#define NORMAL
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
}`,Wm=`#define PHONG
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
}`,qm=`#define PHONG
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
}`,Xm=`#define STANDARD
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
}`,Ym=`#define STANDARD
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
}`,Zm=`#define TOON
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
}`,Jm=`#define TOON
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
}`,$m=`uniform float size;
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
}`,Km=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,Qm=`uniform vec3 color;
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
}`,t0=`uniform float rotation;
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
}`,e0=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:bf,alphahash_pars_fragment:wf,alphamap_fragment:Tf,alphamap_pars_fragment:Ef,alphatest_fragment:Af,alphatest_pars_fragment:Rf,aomap_fragment:Cf,aomap_pars_fragment:Pf,batching_pars_vertex:If,batching_vertex:Lf,begin_vertex:Df,beginnormal_vertex:Nf,bsdfs:Uf,iridescence_fragment:Ff,bumpmap_pars_fragment:Of,clipping_planes_fragment:zf,clipping_planes_pars_fragment:Bf,clipping_planes_pars_vertex:kf,clipping_planes_vertex:Vf,color_fragment:Hf,color_pars_fragment:Gf,color_pars_vertex:Wf,color_vertex:qf,common:Xf,defaultnormal_vertex:Yf,displacementmap_pars_vertex:Zf,displacementmap_vertex:Jf,emissivemap_fragment:$f,emissivemap_pars_fragment:Kf,colorspace_fragment:jf,colorspace_pars_fragment:Qf,envmap_fragment:tp,envmap_common_pars_fragment:ep,envmap_pars_fragment:np,envmap_pars_vertex:ip,envmap_physical_pars_fragment:pp,envmap_vertex:sp,fog_vertex:rp,fog_pars_vertex:op,fog_fragment:ap,fog_pars_fragment:lp,gradientmap_pars_fragment:cp,lightmap_pars_fragment:hp,lights_lambert_fragment:up,lights_lambert_pars_fragment:dp,lights_pars_begin:fp,lights_toon_fragment:mp,lights_toon_pars_fragment:gp,lights_phong_fragment:xp,lights_phong_pars_fragment:_p,lights_physical_fragment:vp,lights_physical_pars_fragment:yp,lights_fragment_begin:Mp,lights_fragment_maps:Sp,lights_fragment_end:bp,lightprobes_pars_fragment:wp,logdepthbuf_fragment:Tp,logdepthbuf_pars_fragment:Ep,logdepthbuf_pars_vertex:Ap,logdepthbuf_vertex:Rp,map_fragment:Cp,map_pars_fragment:Pp,map_particle_fragment:Ip,map_particle_pars_fragment:Lp,metalnessmap_fragment:Dp,metalnessmap_pars_fragment:Np,morphinstance_vertex:Up,morphcolor_vertex:Fp,morphnormal_vertex:Op,morphtarget_pars_vertex:zp,morphtarget_vertex:Bp,normal_fragment_begin:kp,normal_fragment_maps:Vp,normal_pars_fragment:Hp,normal_pars_vertex:Gp,normal_vertex:Wp,normalmap_pars_fragment:qp,clearcoat_normal_fragment_begin:Xp,clearcoat_normal_fragment_maps:Yp,clearcoat_pars_fragment:Zp,iridescence_pars_fragment:Jp,opaque_fragment:$p,packing:Kp,premultiplied_alpha_fragment:jp,project_vertex:Qp,dithering_fragment:tm,dithering_pars_fragment:em,roughnessmap_fragment:nm,roughnessmap_pars_fragment:im,shadowmap_pars_fragment:sm,shadowmap_pars_vertex:rm,shadowmap_vertex:om,shadowmask_pars_fragment:am,skinbase_vertex:lm,skinning_pars_vertex:cm,skinning_vertex:hm,skinnormal_vertex:um,specularmap_fragment:dm,specularmap_pars_fragment:fm,tonemapping_fragment:pm,tonemapping_pars_fragment:mm,transmission_fragment:gm,transmission_pars_fragment:xm,uv_pars_fragment:_m,uv_pars_vertex:vm,uv_vertex:ym,worldpos_vertex:Mm,background_vert:Sm,background_frag:bm,backgroundCube_vert:wm,backgroundCube_frag:Tm,cube_vert:Em,cube_frag:Am,depth_vert:Rm,depth_frag:Cm,distance_vert:Pm,distance_frag:Im,equirect_vert:Lm,equirect_frag:Dm,linedashed_vert:Nm,linedashed_frag:Um,meshbasic_vert:Fm,meshbasic_frag:Om,meshlambert_vert:zm,meshlambert_frag:Bm,meshmatcap_vert:km,meshmatcap_frag:Vm,meshnormal_vert:Hm,meshnormal_frag:Gm,meshphong_vert:Wm,meshphong_frag:qm,meshphysical_vert:Xm,meshphysical_frag:Ym,meshtoon_vert:Zm,meshtoon_frag:Jm,points_vert:$m,points_frag:Km,shadow_vert:jm,shadow_frag:Qm,sprite_vert:t0,sprite_frag:e0},po=class extends Ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Xr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hr(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Cs});r.uniforms.tEquirect.value=e;let o=new Ie(s,r),a=e.minFilter;return e.minFilter===Fi&&(e.minFilter=We),new dr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},hl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new dr(1,10,null),this._boxMesh=new Ie(new hr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ui||t.mapping===os?(this._cubemapMaterial===null&&(this._cubemapMaterial=bu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Su(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Su(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ul(i,t,e){return new po(i,{minFilter:Fi,generateMipmaps:t,type:Rn,colorSpace:ws,depthBuffer:e})}function vr(i,t,e){return new rn({name:i,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:on,blending:Cs,depthTest:!1,depthWrite:!1})}function Su(i){return vr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bu(i){return vr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var n0=256,wu=256,i0=512,Xc=class{constructor(t){this._cubeMapGenerator=new hl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ho(6/r),16),n0),a=Math.min(2*o,wu),l=2/a,c=2/o,d=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=ul(o,!1,!1),n.texture.minFilter=We);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=s0());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(d*d),h.level.value=Math.log2(f.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ui||t.mapping===os?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ho(s),wu),i0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ul(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function s0(){return vr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Wt={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},yi={basic:{uniforms:dn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:dn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new ye(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:dn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:dn([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:dn([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new ye(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:dn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:dn([Wt.points,Wt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:dn([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:dn([Wt.common,Wt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:dn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:dn([Wt.sprite,Wt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:dn([Wt.common,Wt.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:dn([Wt.lights,Wt.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};yi.physical={uniforms:dn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var ll={r:0,b:0,g:0},r0=new Se,Wu=new re;Wu.set(-1,0,0,0,1,0,0,0,1);function o0(i,t,e,n,s,r){let o=new ye(0),a=s===!0?0:1,l,c,d=null,f=0,h=null,m=new WeakMap,x=null;function y(A){let _=A.isScene===!0?A.background:null;if(_&&_.isTexture){let p=_.mapping;(p===Ui||p===os||p===eo||p===no)&&A.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=g(A):_=t.get(_)}return _}function g(A){let _=A.background,p=m.get(A);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},m.set(A,p));let T=A.backgroundBlurriness;if(p.texture!==_||p.version!==_.pmremVersion||p.blurriness!==T){let U=_.image;if(!(U&&(_.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;x===null&&(x=new Xc(i)),p.renderTarget=x.fromTexture(_,T,p.renderTarget),p.texture!==_&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),_.addEventListener("dispose",p.onTextureDispose),p.texture=_),p.version=_.pmremVersion,p.blurriness=T}return p.renderTarget.texture}function u(A){let _=!1,p=y(A);p===null?E(o,a):p&&p.isColor&&(E(p,1),_=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(A,_){let p=y(_);p&&p.isCubeTexture?(c===void 0&&(c=new Ie(new hr(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Ds(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,U,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(r0.makeRotationFromEuler(_.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Wu),c.material.toneMapped=ue.getTransfer(p.colorSpace)!==Te,(d!==p||f!==p.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,d=p,f=p.version,h=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Ie(new $r(2,2),new rn({name:"BackgroundMaterial",uniforms:Ds(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ue.getTransfer(p.colorSpace)!==Te,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(d!==p||f!==p.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,d=p,f=p.version,h=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function E(A,_){A.getRGB(ll,Uc(i)),e.buffers.color.setClear(ll.r,ll.g,ll.b,_,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(A,_=1){o.set(A),a=_,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,E(o,a)},render:u,addToRenderList:v,dispose:M}}function a0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(b,C,z,W,Z){let lt=!1,tt=f(b,W,z,C);r!==tt&&(r=tt,c(r.object)),lt=m(b,W,z,Z),lt&&x(b,W,z,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),(lt||o)&&(o=!1,M(b,C,z,W),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function d(b){return i.deleteVertexArray(b)}function f(b,C,z,W){let Z=W.wireframe===!0,lt=n[C.id];lt===void 0&&(lt={},n[C.id]=lt);let tt=b.isInstancedMesh===!0?b.id:0,ct=lt[tt];ct===void 0&&(ct={},lt[tt]=ct);let st=ct[z.id];st===void 0&&(st={},ct[z.id]=st);let mt=st[Z];return mt===void 0&&(mt=h(l()),st[Z]=mt),mt}function h(b){let C=[],z=[],W=[];for(let Z=0;Z<e;Z++)C[Z]=0,z[Z]=0,W[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:z,attributeDivisors:W,object:b,attributes:{},index:null}}function m(b,C,z,W){let Z=r.attributes,lt=C.attributes,tt=0,ct=z.getAttributes();for(let st in ct)if(ct[st].location>=0){let Dt=Z[st],Bt=lt[st];if(Bt===void 0&&(st==="instanceMatrix"&&b.instanceMatrix&&(Bt=b.instanceMatrix),st==="instanceColor"&&b.instanceColor&&(Bt=b.instanceColor)),Dt===void 0||Dt.attribute!==Bt||Bt&&Dt.data!==Bt.data)return!0;tt++}return r.attributesNum!==tt||r.index!==W}function x(b,C,z,W){let Z={},lt=C.attributes,tt=0,ct=z.getAttributes();for(let st in ct)if(ct[st].location>=0){let Dt=lt[st];Dt===void 0&&(st==="instanceMatrix"&&b.instanceMatrix&&(Dt=b.instanceMatrix),st==="instanceColor"&&b.instanceColor&&(Dt=b.instanceColor));let Bt={};Bt.attribute=Dt,Dt&&Dt.data&&(Bt.data=Dt.data),Z[st]=Bt,tt++}r.attributes=Z,r.attributesNum=tt,r.index=W}function y(){let b=r.newAttributes;for(let C=0,z=b.length;C<z;C++)b[C]=0}function g(b){u(b,0)}function u(b,C){let z=r.newAttributes,W=r.enabledAttributes,Z=r.attributeDivisors;z[b]=1,W[b]===0&&(i.enableVertexAttribArray(b),W[b]=1),Z[b]!==C&&(i.vertexAttribDivisor(b,C),Z[b]=C)}function v(){let b=r.newAttributes,C=r.enabledAttributes;for(let z=0,W=C.length;z<W;z++)C[z]!==b[z]&&(i.disableVertexAttribArray(z),C[z]=0)}function E(b,C,z,W,Z,lt,tt){tt===!0?i.vertexAttribIPointer(b,C,z,Z,lt):i.vertexAttribPointer(b,C,z,W,Z,lt)}function M(b,C,z,W){y();let Z=W.attributes,lt=z.getAttributes(),tt=C.defaultAttributeValues;for(let ct in lt){let st=lt[ct];if(st.location>=0){let mt=Z[ct];if(mt===void 0&&(ct==="instanceMatrix"&&b.instanceMatrix&&(mt=b.instanceMatrix),ct==="instanceColor"&&b.instanceColor&&(mt=b.instanceColor)),mt!==void 0){let Dt=mt.normalized,Bt=mt.itemSize,xt=t.get(mt);if(xt===void 0)continue;let J=xt.buffer,rt=xt.type,w=xt.bytesPerElement,B=rt===i.INT||rt===i.UNSIGNED_INT||mt.gpuType===Ea;if(mt.isInterleavedBufferAttribute){let Y=mt.data,S=Y.isInterleavedBuffer===!0?Y.stride:Y.itemSize,N=mt.offset;if(Y.isInstancedInterleavedBuffer||Y.isInstancedBufferAttribute){for(let I=0;I<st.locationSize;I++)u(st.location+I,Y.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let I=0;I<st.locationSize;I++)g(st.location+I);i.bindBuffer(i.ARRAY_BUFFER,J);for(let I=0;I<st.locationSize;I++)E(st.location+I,Bt/st.locationSize,rt,Dt,S*w,(N+Bt/st.locationSize*I)*w,B)}else{if(mt.isInstancedBufferAttribute){for(let Y=0;Y<st.locationSize;Y++)u(st.location+Y,mt.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Y=0;Y<st.locationSize;Y++)g(st.location+Y);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Y=0;Y<st.locationSize;Y++)E(st.location+Y,Bt/st.locationSize,rt,Dt,Bt*w,Bt/st.locationSize*Y*w,B)}}else if(tt!==void 0){let Dt=tt[ct];if(Dt!==void 0)switch(Dt.length){case 2:i.vertexAttrib2fv(st.location,Dt);break;case 3:i.vertexAttrib3fv(st.location,Dt);break;case 4:i.vertexAttrib4fv(st.location,Dt);break;default:i.vertexAttrib1fv(st.location,Dt)}}}}v()}function A(){U();for(let b in n){let C=n[b];for(let z in C){let W=C[z];for(let Z in W){let lt=W[Z];for(let tt in lt)d(lt[tt].object),delete lt[tt];delete W[Z]}}delete n[b]}}function _(b){if(n[b.id]===void 0)return;let C=n[b.id];for(let z in C){let W=C[z];for(let Z in W){let lt=W[Z];for(let tt in lt)d(lt[tt].object),delete lt[tt];delete W[Z]}}delete n[b.id]}function p(b){for(let C in n){let z=n[C];for(let W in z){let Z=z[W];if(Z[b.id]===void 0)continue;let lt=Z[b.id];for(let tt in lt)d(lt[tt].object),delete lt[tt];delete Z[b.id]}}}function T(b){for(let C in n){let z=n[C],W=b.isInstancedMesh===!0?b.id:0,Z=z[W];if(Z!==void 0){for(let lt in Z){let tt=Z[lt];for(let ct in tt)d(tt[ct].object),delete tt[ct];delete Z[lt]}delete z[W],Object.keys(z).length===0&&delete n[C]}}}function U(){D(),o=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:D,dispose:A,releaseStatesOfGeometry:_,releaseStatesOfObject:T,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function l0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),e.update(c,n,d))}function a(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let h=0;for(let m=0;m<d;m++)h+=c[m];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function c0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==ti&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let T=p===Rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==En&&p!==zn&&!T&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",d=l(c);d!==c&&(ie("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:M,maxSamples:A,samples:_}}function h0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new jn,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let m=f.length!==0||h||n!==0||s;return s=h,n=f.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=d(f,h,0)},this.setState=function(f,h,m){let x=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,u=i.get(f);if(!s||x===null||x.length===0||r&&!g)r?d(null):c();else{let v=r?0:n,E=v*4,M=u.clippingState||null;l.value=M,M=d(x,h,E,m);for(let A=0;A!==E;++A)M[A]=e[A];u.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(f,h,m,x){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,x!==!0||g===null){let u=m+y*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<u)&&(g=new Float32Array(u));for(let E=0,M=m;E!==y;++E,M+=4)o.copy(f[E]).applyMatrix4(v,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var Tu=256,u0=3,d0=20,qu=256,Xu=16,f0=3,p0=new K,m0=new ye,dl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=p0}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,m=l.autoClearDepth,x=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(m0));let g=new dr(n,s,d);return g.position.copy(a),g.update(l,t),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=m,l.autoClearStencil=x,t.background=y,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Tu,ho(t))}_fromTexture(t,e){t.mapping===Ui||t.mapping===os?this._setSize(t.image.length===0?Tu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ul(t,!1,!1),n=Math.log2(t)-u0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ul(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=g0(),this._integrationMaterial=x0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Xu);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-f0)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(qu*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=_0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function g0(){return vr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qu}u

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
	`)}function x0(){return vr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xu}},`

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
	`)}function _0(){return vr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${d0}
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
	`)}function v0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,m=!1){return h==null?null:m?o(h):r(h)}function r(h){if(h&&h.isTexture){let m=h.mapping;if(m===eo||m===no)if(t.has(h)){let x=t.get(h).texture;return a(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let y=new po(x.height);return y.fromEquirectangularTexture(i,h),t.set(h,y),h.addEventListener("dispose",c),a(y.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let m=h.mapping,x=m===eo||m===no,y=m===Ui||m===os;if(x||y){let g=e.get(h),u=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==u)return n===null&&(n=new dl(i)),g=x?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let v=h.image;return x&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new dl(i)),g=x?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",d),g.texture):null}}}return h}function a(h,m){return m===eo?h.mapping=Ui:m===no&&(h.mapping=os),h}function l(h){let m=0,x=6;for(let y=0;y<x;y++)h[y]!==void 0&&m++;return m===x}function c(h){let m=h.target;m.removeEventListener("dispose",c);let x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function d(h){let m=h.target;m.removeEventListener("dispose",d);let x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function y0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&di("WebGLRenderer: "+n+" extension not supported."),s}}}function M0(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let g in x.attributes)t.remove(x.attributes[g]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let y=r.get(x);y&&(t.remove(y),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function d(x){let y=x.attributes;for(let g in y)t.update(y[g],i.ARRAY_BUFFER)}function f(x){let y=x.index,g=x.attributes.position,u=0;if(g===void 0)return;let v=y!==null?y.count:g.count-1,E=g.count>=65535?qr:Wr,M=new E(Math.ceil(v/3)*6,1),A=M.array;if(y!==null){let p=y.array;u=y.version;for(let T=0,U=0;T<v;T+=3){let D=p[T+0],b=p[T+1],C=p[T+2];A[U++]=D,A[U++]=b,A[U++]=b,A[U++]=C,A[U++]=C,A[U++]=D}}else{u=g.version;for(let p=0,T=0;p<v;p+=3){let U=p+0,D=p+1,b=p+2;A[T++]=U,A[T++]=D,A[T++]=D,A[T++]=b,A[T++]=b,A[T++]=U}}M.version=u;let _=r.get(x);_&&t.remove(_),r.set(x,M)}function h(x){let y=r.get(x);if(y){let g=x.index;g!==null&&y.version<g.version&&f(x)}else f(x);return r.get(x)}function m(){for(let x in s){let y=s[x].deref();y!==void 0&&l(y)}}return{get:c,update:d,getWireframeAttribute:h,dispose:m}}function S0(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*o),e.update(h,n,1)}function c(f,h,m){m!==0&&(i.drawElementsInstanced(n,h,r,f*o,m),e.update(h,n,m))}function d(f,h,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,m);let y=0;for(let g=0;g<m;g++)y+=h[g];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function b0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ne("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function w0(i,t,e){let n=new WeakMap,s=new Ae;function r(o,a,l){let c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=d!==void 0?d.length:0,h=n.get(a);if(h===void 0||h.count!==f){let U=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",U)};h!==void 0&&h.texture.dispose();let m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],E=0;m===!0&&(E=1),x===!0&&(E=2),y===!0&&(E=3);let M=a.attributes.position.count*E,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let _=new Float32Array(M*A*4*f),p=new Vr(_,M,A,f);p.type=zn,p.needsUpdate=!0;let T=E*4;for(let D=0;D<f;D++){let b=g[D],C=u[D],z=v[D],W=M*A*4*D;for(let Z=0;Z<b.count;Z++){let lt=Z*T;m===!0&&(s.fromBufferAttribute(b,Z),_[W+lt+0]=s.x,_[W+lt+1]=s.y,_[W+lt+2]=s.z,_[W+lt+3]=0),x===!0&&(s.fromBufferAttribute(C,Z),_[W+lt+4]=s.x,_[W+lt+5]=s.y,_[W+lt+6]=s.z,_[W+lt+7]=0),y===!0&&(s.fromBufferAttribute(z,Z),_[W+lt+8]=s.x,_[W+lt+9]=s.y,_[W+lt+10]=s.z,_[W+lt+11]=z.itemSize===4?s.w:1)}}h={count:f,texture:p,size:new pe(M,A)},n.set(a,h),a.addEventListener("dispose",U)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let y=0;y<c.length;y++)m+=c[y];let x=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function T0(i,t,e,n,s){let r=new WeakMap;function o(c){let d=s.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==d&&(t.update(h),r.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==d&&(m.update(),r.set(m,d))}return h}function a(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:o,dispose:a}}var E0={[dc]:"LINEAR_TONE_MAPPING",[fc]:"REINHARD_TONE_MAPPING",[pc]:"CINEON_TONE_MAPPING",[mc]:"ACES_FILMIC_TONE_MAPPING",[xc]:"AGX_TONE_MAPPING",[_c]:"NEUTRAL_TONE_MAPPING",[gc]:"CUSTOM_TONE_MAPPING"};function A0(i,t,e,n,s,r){let o=new Ke(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,d=new un;d.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new De([0,2,0,0,2,0],2));let f=new ca({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ie(d,f),m=new ur(-1,1,1,-1,0,1),x=null,y=null,g=!1,u,v=null,E=[],M=!1,A=performance.now();this.setSize=function(_,p){o.setSize(_,p),a!==null&&a.setSize(_,p),l!==null&&l.setSize(_,p);for(let T=0;T<E.length;T++){let U=E[T];U.setSize&&U.setSize(_,p)}},this.setEffects=function(_){E=_,M=E.length>0&&E[0].isRenderPass===!0;let p=o.width,T=o.height;E.length>0&&a===null&&(a=new Ke(p,T,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),l=new Ke(p,T,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&E.some(D=>D.needsDepthTexture===!0);U!==(o.depthTexture!==null)&&(U===!0&&c===null&&(c=new Qn(p,T),r===!0&&(c.format=xi,c.type=Ls)),o.dispose(),o.depthTexture=U?c:null,o.resolveDepthBuffer=U,o.storeMultisampledDepthBuffer=U);for(let D=0;D<E.length;D++){let b=E[D];b.setSize&&b.setSize(p,T),U&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(c)}},this.begin=function(_,p){if(g||_.toneMapping===gi&&E.length===0)return!1;if(v=p,p!==null){let T=p.width,U=p.height;(o.width!==T||o.height!==U)&&this.setSize(T,U)}return M===!1&&_.setRenderTarget(o),u=_.toneMapping,_.toneMapping=gi,!0},this.hasRenderPass=function(){return M},this.end=function(_){_.toneMapping=u,g=!0;let p=performance.now(),T=(p-A)/1e3;A=p;let U=o,D=a;for(let b=0;b<E.length;b++){let C=E[b];C.enabled!==!1&&(C.render(_,D,U,T),C.needsSwap!==!1&&(U=D,D=D===a?l:a))}if(x!==_.outputColorSpace||y!==_.toneMapping){x=_.outputColorSpace,y=_.toneMapping,f.defines={},ue.getTransfer(x)===Te&&(f.defines.SRGB_TRANSFER="");let b=E0[y];b&&(f.defines[b]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=U.texture,_.setRenderTarget(v),_.render(h,m),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),f.dispose()}}var Yu=new pn,Zu=new Qn(1,1),Ju=new Zr(1),$u=new Vr,Ku=new oa,ju=new Xr,Eu=[],Au=[],Ru=new Float32Array(16),Cu=new Float32Array(9),Pu=new Float32Array(4);function yr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Eu[s];if(r===void 0&&(r=new Float32Array(s),Eu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function pl(i,t){let e=Au[t];e===void 0&&(e=new Int32Array(t),Au[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function R0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function C0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2fv(this.addr,t),Qe(e,t)}}function P0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;i.uniform3fv(this.addr,t),Qe(e,t)}}function I0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4fv(this.addr,t),Qe(e,t)}}function L0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;Pu.set(n),i.uniformMatrix2fv(this.addr,!1,Pu),Qe(e,n)}}function D0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;Cu.set(n),i.uniformMatrix3fv(this.addr,!1,Cu),Qe(e,n)}}function N0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;Ru.set(n),i.uniformMatrix4fv(this.addr,!1,Ru),Qe(e,n)}}function U0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function F0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2iv(this.addr,t),Qe(e,t)}}function O0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3iv(this.addr,t),Qe(e,t)}}function z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4iv(this.addr,t),Qe(e,t)}}function B0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function k0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2uiv(this.addr,t),Qe(e,t)}}function V0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3uiv(this.addr,t),Qe(e,t)}}function H0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4uiv(this.addr,t),Qe(e,t)}}function ml(i){return i.version===0&&(i.compareFunction=Pc,i.needsUpdate=!0),i}function G0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ml(Zu):r=Yu,e.setTexture2D(t||r,s)}function W0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ku,s)}function q0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ml(Ju):r=ju,e.setTextureCube(t||r,s)}function X0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||$u,s)}function Y0(i){switch(i){case 5126:return R0;case 35664:return C0;case 35665:return P0;case 35666:return I0;case 35674:return L0;case 35675:return D0;case 35676:return N0;case 5124:case 35670:return U0;case 35667:case 35671:return F0;case 35668:case 35672:return O0;case 35669:case 35673:return z0;case 5125:return B0;case 36294:return k0;case 36295:return V0;case 36296:return H0;case 35678:case 36198:case 36298:case 36306:case 35682:return G0;case 35679:case 36299:case 36307:return W0;case 35680:case 36300:case 36308:case 36293:return q0;case 36289:case 36303:case 36311:case 36292:return X0}}function Z0(i,t){i.uniform1fv(this.addr,t)}function J0(i,t){let e=yr(t,this.size,2);i.uniform2fv(this.addr,e)}function $0(i,t){let e=yr(t,this.size,3);i.uniform3fv(this.addr,e)}function K0(i,t){let e=yr(t,this.size,4);i.uniform4fv(this.addr,e)}function j0(i,t){let e=yr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Q0(i,t){let e=yr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function tg(i,t){let e=yr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function eg(i,t){i.uniform1iv(this.addr,t)}function ng(i,t){i.uniform2iv(this.addr,t)}function ig(i,t){i.uniform3iv(this.addr,t)}function sg(i,t){i.uniform4iv(this.addr,t)}function rg(i,t){i.uniform1uiv(this.addr,t)}function og(i,t){i.uniform2uiv(this.addr,t)}function ag(i,t){i.uniform3uiv(this.addr,t)}function lg(i,t){i.uniform4uiv(this.addr,t)}function cg(i,t,e){let n=this.cache,s=t.length,r=pl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ml(Zu):o=Yu;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function hg(i,t,e){let n=this.cache,s=t.length,r=pl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ku,r[o])}function ug(i,t,e){let n=this.cache,s=t.length,r=pl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ml(Ju):o=ju;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function dg(i,t,e){let n=this.cache,s=t.length,r=pl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||$u,r[o])}function fg(i){switch(i){case 5126:return Z0;case 35664:return J0;case 35665:return $0;case 35666:return K0;case 35674:return j0;case 35675:return Q0;case 35676:return tg;case 5124:case 35670:return eg;case 35667:case 35671:return ng;case 35668:case 35672:return ig;case 35669:case 35673:return sg;case 5125:return rg;case 36294:return og;case 36295:return ag;case 36296:return lg;case 35678:case 36198:case 36298:case 36306:case 35682:return cg;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return ug;case 36289:case 36303:case 36311:case 36292:return dg}}var Yc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Y0(e.type)}},Zc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fg(e.type)}},Jc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Wc=/(\w+)(\])?(\[|\.)?/g;function Iu(i,t){i.seq.push(t),i.map[t.id]=t}function pg(i,t,e){let n=i.name,s=n.length;for(Wc.lastIndex=0;;){let r=Wc.exec(n),o=Wc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Iu(e,c===void 0?new Yc(a,i,t):new Zc(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Jc(a),Iu(e,f)),e=f}}}var _r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);pg(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Lu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var mg=37297,gg=0;function xg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Du=new re;function _g(i){ue._getMatrix(Du,ue.workingColorSpace,i);let t=`mat3( ${Du.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case zr:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Nu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+xg(i.getShaderSource(t),a)}else return r}function vg(i,t){let e=_g(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yg={[dc]:"Linear",[fc]:"Reinhard",[pc]:"Cineon",[mc]:"ACESFilmic",[xc]:"AgX",[_c]:"Neutral",[gc]:"Custom"};function Mg(i,t){let e=yg[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var cl=new K;function Sg(){ue.getLuminanceCoefficients(cl);let i=cl.x.toFixed(4),t=cl.y.toFixed(4),e=cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fo).join(`
`)}function wg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Tg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function fo(i){return i!==""}function Uu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Fu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Eg=/^[ \t]*#include +<([\w\d./]+)>/gm;function $c(i){return i.replace(Eg,Ag)}function Ag(i,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $c(e)}var Rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ou(i){return i.replace(Rg,Cg)}function Cg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Pg={[to]:"SHADOWMAP_TYPE_PCF",[fr]:"SHADOWMAP_TYPE_VSM"};function Ig(i){return Pg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Lg={[os]:"ENVMAP_MODE_REFRACTION"};function Dg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Lg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ng={[uc]:"ENVMAP_BLENDING_MULTIPLY",[tu]:"ENVMAP_BLENDING_MIX",[eu]:"ENVMAP_BLENDING_ADD"};function Ug(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ng[i.combine]||"ENVMAP_BLENDING_NONE"}function Fg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ig(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Dg(e),f=Ug(e),h=bg(e),m=wg(r),x=s.createProgram(),y,g,u=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(fo).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(fo).join(`
`),g.length>0&&(g+=`
`)):(y=[zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),g=[zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gi?"#define TONE_MAPPING":"",e.toneMapping!==gi?ce.tonemapping_pars_fragment:"",e.toneMapping!==gi?Mg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,vg("linearToOutputTexel",e.outputColorSpace),Sg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fo).join(`
`)),o=$c(o),o=Uu(o,e),o=Fu(o,e),a=$c(a),a=Uu(a,e),a=Fu(a,e),o=Ou(o),a=Ou(a),e.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===_i?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_i?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=u+y+o,E=u+g+a,M=Lu(s,s.VERTEX_SHADER,v),A=Lu(s,s.FRAGMENT_SHADER,E);s.attachShader(x,M),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function _(D){if(i.debug.checkShaderErrors){let b=s.getProgramInfoLog(x)||"",C=s.getShaderInfoLog(M)||"",z=s.getShaderInfoLog(A)||"",W=b.trim(),Z=C.trim(),lt=z.trim(),tt=!0,ct=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(tt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,A);else{let st=Nu(s,M,"vertex"),mt=Nu(s,A,"fragment");ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+W+`
`+st+`
`+mt)}else W!==""?ie("WebGLProgram: Program Info Log:",W):(Z===""||lt==="")&&(ct=!1);ct&&(D.diagnostics={runnable:tt,programLog:W,vertexShader:{log:Z,prefix:y},fragmentShader:{log:lt,prefix:g}})}s.deleteShader(M),s.deleteShader(A),p=new _r(s,x),T=Tg(s,x)}let p;this.getUniforms=function(){return p===void 0&&_(this),p};let T;this.getAttributes=function(){return T===void 0&&_(this),T};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(x,mg)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=A,this}var Og=0,Kc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new jc(t),e.set(t,n)),n}},jc=class{constructor(t){this.id=Og++,this.code=t,this.usedTimes=0}};function zg(i){return i===as||i===ao||i===lo}function Bg(i,t,e,n,s,r){let o=new Hr,a=new Kc,l=new Set,c=[],d=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(p){return l.add(p),p===0?"uv":`uv${p}`}function x(p,T,U,D,b,C){let z=D.fog,W=b.geometry,Z=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?D.environment:null,lt=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,tt=t.get(p.envMap||Z,lt),ct=h[p.type],st=n.precision;p.precision!==null&&(st=n.getMaxPrecision(p.precision),st!==p.precision&&ie("WebGLProgram.getParameters:",p.precision,"not supported, using",st,"instead."));let mt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Dt=mt!==void 0?mt.length:0,Bt=0;W.morphAttributes.position!==void 0&&(Bt=1),W.morphAttributes.normal!==void 0&&(Bt=2),W.morphAttributes.color!==void 0&&(Bt=3);let xt,J,rt,w;if(ct){let Nt=yi[ct];xt=Nt.vertexShader,J=Nt.fragmentShader}else{xt=p.vertexShader,J=p.fragmentShader;let Nt=a.getVertexShaderStage(p),te=a.getFragmentShaderStage(p);a.update(p,Nt,te),rt=Nt.id,w=te.id}let B=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),S=b.isInstancedMesh===!0,N=b.isBatchedMesh===!0,I=!!p.map,V=!!p.matcap,O=!!tt,G=O&&tt.isPMREMTexture===!0,ot=!!p.aoMap,$=!!p.lightMap,bt=!!p.bumpMap&&p.wireframe===!1,Q=!!p.normalMap,dt=!!p.displacementMap,ft=!!p.emissiveMap,Et=!!p.metalnessMap,Lt=!!p.roughnessMap,at=p.anisotropy>0,F=p.clearcoat>0,gt=p.diffuseRoughness>0,Pt=p.dispersion>0,Kt=p.retroreflectivity>0,Tt=p.iridescence>0,ee=p.sheen>0,qt=p.transmission>0,$t=at&&!!p.anisotropyMap,L=F&&!!p.clearcoatMap,R=F&&!!p.clearcoatNormalMap,j=F&&!!p.clearcoatRoughnessMap,At=gt&&!!p.diffuseRoughnessMap,wt=Tt&&!!p.iridescenceMap,Ut=Tt&&!!p.iridescenceThicknessMap,Vt=ee&&!!p.sheenColorMap,vt=ee&&!!p.sheenRoughnessMap,Mt=!!p.specularMap,zt=!!p.specularColorMap,Yt=!!p.specularIntensityMap,k=qt&&!!p.transmissionMap,pt=qt&&!!p.thicknessMap,H=!!p.gradientMap,yt=!!p.alphaMap,Rt=p.alphaTest>0,It=!!p.alphaHash,Ht=!!p.extensions,Ct=gi;p.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Ct=i.toneMapping);let Qt=G?tt.isCompressedCubeTexture?tt.image[0].mipmaps:tt.mipmaps:null,Jt={shaderID:ct,shaderType:p.type,shaderName:p.name,vertexShader:xt,fragmentShader:J,defines:p.defines,customVertexShaderID:rt,customFragmentShaderID:w,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:st,batching:N,batchingColor:N&&b._colorsTexture!==null,instancing:S,instancingColor:S&&b.instanceColor!==null,instancingMorph:S&&b.morphTexture!==null,outputColorSpace:B===null?i.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:I,matcap:V,envMap:O,envMapMode:O&&tt.mapping,envMapPMREM:G,envMapMaxLod:G?Qt.length-1:null,envMapSize:G?Qt[0].width:null,aoMap:ot,lightMap:$,bumpMap:bt,normalMap:Q,displacementMap:dt,emissiveMap:ft,normalMapObjectSpace:Q&&p.normalMapType===su,normalMapTangentSpace:Q&&p.normalMapType===Rc,packedNormalMap:Q&&p.normalMapType===Rc&&zg(p.normalMap.format),metalnessMap:Et,roughnessMap:Lt,anisotropy:at,anisotropyMap:$t,clearcoat:F,clearcoatMap:L,clearcoatNormalMap:R,clearcoatRoughnessMap:j,diffuseRoughness:gt,diffuseRoughnessMap:At,dispersion:Pt,retroreflection:Kt,iridescence:Tt,iridescenceMap:wt,iridescenceThicknessMap:Ut,sheen:ee,sheenColorMap:Vt,sheenRoughnessMap:vt,specularMap:Mt,specularColorMap:zt,specularIntensityMap:Yt,transmission:qt,transmissionMap:k,thicknessMap:pt,gradientMap:H,opaque:p.transparent===!1&&p.blending===pr&&p.alphaToCoverage===!1,alphaMap:yt,alphaTest:Rt,alphaHash:It,combine:p.combine,mapUv:I&&m(p.map.channel),aoMapUv:ot&&m(p.aoMap.channel),lightMapUv:$&&m(p.lightMap.channel),bumpMapUv:bt&&m(p.bumpMap.channel),normalMapUv:Q&&m(p.normalMap.channel),displacementMapUv:dt&&m(p.displacementMap.channel),emissiveMapUv:ft&&m(p.emissiveMap.channel),metalnessMapUv:Et&&m(p.metalnessMap.channel),roughnessMapUv:Lt&&m(p.roughnessMap.channel),anisotropyMapUv:$t&&m(p.anisotropyMap.channel),clearcoatMapUv:L&&m(p.clearcoatMap.channel),clearcoatNormalMapUv:R&&m(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&m(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:At&&m(p.diffuseRoughnessMap.channel),iridescenceMapUv:wt&&m(p.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&m(p.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&m(p.sheenColorMap.channel),sheenRoughnessMapUv:vt&&m(p.sheenRoughnessMap.channel),specularMapUv:Mt&&m(p.specularMap.channel),specularColorMapUv:zt&&m(p.specularColorMap.channel),specularIntensityMapUv:Yt&&m(p.specularIntensityMap.channel),transmissionMapUv:k&&m(p.transmissionMap.channel),thicknessMapUv:pt&&m(p.thicknessMap.channel),alphaMapUv:yt&&m(p.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Q||at),vertexNormals:!!W.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!W.attributes.uv&&(I||yt),fog:!!z,useFog:p.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||W.attributes.normal===void 0&&Q===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Y,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Dt,morphTextureStride:Bt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ct,decodeVideoTexture:I&&p.map.isVideoTexture===!0&&ue.getTransfer(p.map.colorSpace)===Te,decodeVideoTextureEmissive:ft&&p.emissiveMap.isVideoTexture===!0&&ue.getTransfer(p.emissiveMap.colorSpace)===Te,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===On,flipSided:p.side===on,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ht&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&p.extensions.multiDraw===!0||N)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function y(p){let T=[];if(p.shaderID?T.push(p.shaderID):(T.push(p.customVertexShaderID),T.push(p.customFragmentShaderID)),p.defines!==void 0)for(let U in p.defines)T.push(U),T.push(p.defines[U]);return p.isRawShaderMaterial===!1&&(g(T,p),u(T,p)),T.push(p.customProgramCacheKey),T.join()}function g(p,T){p.push(T.precision),p.push(T.outputColorSpace),p.push(T.envMapMode),p.push(T.envMapPMREM),p.push(T.envMapMaxLod),p.push(T.envMapSize),p.push(T.mapUv),p.push(T.alphaMapUv),p.push(T.lightMapUv),p.push(T.aoMapUv),p.push(T.bumpMapUv),p.push(T.normalMapUv),p.push(T.displacementMapUv),p.push(T.emissiveMapUv),p.push(T.metalnessMapUv),p.push(T.roughnessMapUv),p.push(T.anisotropyMapUv),p.push(T.clearcoatMapUv),p.push(T.clearcoatNormalMapUv),p.push(T.clearcoatRoughnessMapUv),p.push(T.diffuseRoughnessMapUv),p.push(T.iridescenceMapUv),p.push(T.iridescenceThicknessMapUv),p.push(T.sheenColorMapUv),p.push(T.sheenRoughnessMapUv),p.push(T.specularMapUv),p.push(T.specularColorMapUv),p.push(T.specularIntensityMapUv),p.push(T.transmissionMapUv),p.push(T.thicknessMapUv),p.push(T.combine),p.push(T.fogExp2),p.push(T.sizeAttenuation),p.push(T.morphTargetsCount),p.push(T.numSunLights),p.push(T.numDirLights),p.push(T.numPointLights),p.push(T.numSpotLights),p.push(T.numSpotLightMaps),p.push(T.numHemiLights),p.push(T.numRectAreaLights),p.push(T.numSunLightShadows),p.push(T.numDirLightShadows),p.push(T.numPointLightShadows),p.push(T.numSpotLightShadows),p.push(T.numSpotLightShadowsWithMaps),p.push(T.numLightProbeGrids),p.push(T.shadowMapType),p.push(T.toneMapping),p.push(T.numClippingPlanes),p.push(T.numClipIntersection),p.push(T.depthPacking)}function u(p,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function v(p){let T=h[p.type],U;if(T){let D=yi[T];U=vu.clone(D.uniforms)}else U=p.uniforms;return U}function E(p,T){let U=d.get(T);return U!==void 0?++U.usedTimes:(U=new Fg(i,T,p,s),c.push(U),d.set(T,U)),U}function M(p){if(--p.usedTimes===0){let T=c.indexOf(p);c[T]=c[c.length-1],c.pop(),d.delete(p.cacheKey),p.destroy()}}function A(p){a.remove(p)}function _(){a.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:v,acquireProgram:E,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:_}}function kg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Vg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Bu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ku(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function a(h,m,x,y,g,u){let v=i[t];return v===void 0?(v={id:h.id,object:h,geometry:m,material:x,materialVariant:o(h),groupOrder:y,renderOrder:h.renderOrder,z:g,group:u},i[t]=v):(v.id=h.id,v.object=h,v.geometry=m,v.material=x,v.materialVariant=o(h),v.groupOrder=y,v.renderOrder=h.renderOrder,v.z=g,v.group=u),t++,v}function l(h,m,x,y,g,u,v){v.reversedDepth===!0&&(g=-g);let E=a(h,m,x,y,g,u);x.transmission>0?n.push(E):x.transparent===!0?s.push(E):e.push(E)}function c(h,m,x,y,g,u){let v=a(h,m,x,y,g,u);x.transmission>0?n.unshift(v):x.transparent===!0?s.unshift(v):e.unshift(v)}function d(h,m){e.length>1&&e.sort(h||Vg),n.length>1&&n.sort(m||Bu),s.length>1&&s.sort(m||Bu)}function f(){for(let h=t,m=i.length;h<m;h++){let x=i[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:d}}function Hg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new ku,i.set(n,[o])):s>=r.length?(o=new ku,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Gg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new K,color:new ye};break;case"SpotLight":e={position:new K,direction:new K,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new ye,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":e={color:new ye,position:new K,halfWidth:new K,halfHeight:new K};break}return i[t.id]=e,e}}}function Wg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var qg=0;function Xg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Yg(i){let t=new Gg,e=Wg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new K,r=new Se,o=new Se;function a(c){let d=0,f=0,h=0,m=0,x=0,y=0,g=0,u=0,v=0,E=0,M=0,A=0,_=0,p=0,T=0,U=0;c.sort(Xg);for(let b=0,C=c.length;b<C;b++){let z=c[b],W=z.color,Z=z.intensity,lt=z.distance,tt=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===as?tt=z.shadow.map.texture:tt=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)d+=W.r*Z,f+=W.g*Z,h+=W.b*Z;else if(z.isSunLight){let ct=t.get(z);if(ct.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let st=z.shadow,mt=e.get(z);mt.shadowIntensity=st.intensity,mt.shadowBias=st.bias,mt.shadowNormalBias=st.normalBias,mt.shadowRadius=st.radius,mt.shadowMapSize.copy(st.mapSize).multiply(st.getFrameExtents()),n.sunShadow[x]=mt,n.sunShadowMap[x]=tt;let Dt=st.getViewportCount();for(let Bt=0;Bt<Dt;Bt++)n.sunShadowMatrix[y+Bt]=st.getMatrix(Bt),n.sunShadowCascade[y+Bt]=st._cascadeData[Bt];y+=Dt,x++}n.sun[m]=ct,m++}else if(z.isDirectionalLight){let ct=t.get(z);if(ct.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let st=z.shadow,mt=e.get(z);mt.shadowIntensity=st.intensity,mt.shadowBias=st.bias,mt.shadowNormalBias=st.normalBias,mt.shadowRadius=st.radius,mt.shadowMapSize=st.mapSize,n.directionalShadow[g]=mt,n.directionalShadowMap[g]=tt,n.directionalShadowMatrix[g]=z.shadow.matrix,A++}n.directional[g]=ct,g++}else if(z.isSpotLight){let ct=t.get(z);ct.position.setFromMatrixPosition(z.matrixWorld),ct.color.copy(W).multiplyScalar(Z),ct.distance=lt,ct.coneCos=Math.cos(z.angle),ct.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ct.decay=z.decay,n.spot[v]=ct;let st=z.shadow;if(z.map&&(n.spotLightMap[T]=z.map,T++,st.updateMatrices(z),z.castShadow&&U++),n.spotLightMatrix[v]=st.matrix,z.castShadow){let mt=e.get(z);mt.shadowIntensity=st.intensity,mt.shadowBias=st.bias,mt.shadowNormalBias=st.normalBias,mt.shadowRadius=st.radius,mt.shadowMapSize=st.mapSize,n.spotShadow[v]=mt,n.spotShadowMap[v]=tt,p++}v++}else if(z.isRectAreaLight){let ct=t.get(z);ct.color.copy(W).multiplyScalar(Z),ct.halfWidth.set(z.width*.5,0,0),ct.halfHeight.set(0,z.height*.5,0),n.rectArea[E]=ct,E++}else if(z.isPointLight){let ct=t.get(z);if(ct.color.copy(z.color).multiplyScalar(z.intensity),ct.distance=z.distance,ct.decay=z.decay,z.castShadow){let st=z.shadow,mt=e.get(z);mt.shadowIntensity=st.intensity,mt.shadowBias=st.bias,mt.shadowNormalBias=st.normalBias,mt.shadowRadius=st.radius,mt.shadowMapSize=st.mapSize,mt.shadowCameraNear=st.camera.near,mt.shadowCameraFar=st.camera.far,n.pointShadow[u]=mt,n.pointShadowMap[u]=tt,n.pointShadowMatrix[u]=z.shadow.matrix,_++}n.point[u]=ct,u++}else if(z.isHemisphereLight){let ct=t.get(z);ct.skyColor.copy(z.color).multiplyScalar(Z),ct.groundColor.copy(z.groundColor).multiplyScalar(Z),n.hemi[M]=ct,M++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Wt.LTC_FLOAT_1,n.rectAreaLTC2=Wt.LTC_FLOAT_2):(n.rectAreaLTC1=Wt.LTC_HALF_1,n.rectAreaLTC2=Wt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=h;let D=n.hash;(D.sunLength!==m||D.directionalLength!==g||D.pointLength!==u||D.spotLength!==v||D.rectAreaLength!==E||D.hemiLength!==M||D.numSunShadows!==x||D.numDirectionalShadows!==A||D.numPointShadows!==_||D.numSpotShadows!==p||D.numSpotMaps!==T)&&(n.sun.length=m,n.directional.length=g,n.spot.length=v,n.rectArea.length=E,n.point.length=u,n.hemi.length=M,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+T-U,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=U,D.sunLength=m,D.directionalLength=g,D.pointLength=u,D.spotLength=v,D.rectAreaLength=E,D.hemiLength=M,D.numSunShadows=x,D.numDirectionalShadows=A,D.numPointShadows=_,D.numSpotShadows=p,D.numSpotMaps=T,n.version=qg++)}function l(c,d){let f=0,h=0,m=0,x=0,y=0,g=0,u=d.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let M=c[v];if(M.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(u),f++}else if(M.isDirectionalLight){let A=n.directional[h];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(u),h++}else if(M.isSpotLight){let A=n.spot[x];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(u),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(u),x++}else if(M.isRectAreaLight){let A=n.rectArea[y];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(u),o.identity(),r.copy(M.matrixWorld),r.premultiply(u),o.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){let A=n.point[m];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(u),m++}else if(M.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(u),g++}}}return{setup:a,setupView:l,state:n}}function Vu(i){let t=new Yg(i),e=[],n=[],s=[];function r(f){d.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(e,f)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Zg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Vu(i),t.set(s,[a])):r>=o.length?(a=new Vu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Jg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$g=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Kg=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],jg=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Hu=new Se,uo=new K,qc=new K;function Qg(i,t,e){let n=new As,s=new pe,r=new pe,o=new Ae,a=new ha,l=new ua,c={},d=e.maxTextureSize,f={[rs]:on,[on]:rs,[On]:On},h=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:Jg,fragmentShader:$g}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let x=new un;x.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ie(x,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=to;let u=this.type;this.render=function(_,p,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;this.type===Oh&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=to);let U=i.getRenderTarget(),D=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Cs),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let z=u!==this.type;z&&p.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(Z=>Z.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,Z=_.length;W<Z;W++){let lt=_[W],tt=lt.shadow;if(tt===void 0){ie("WebGLShadowMap:",lt,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;s.copy(tt.mapSize);let ct=tt.getFrameExtents();s.multiply(ct),r.copy(tt.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ct.x),s.x=r.x*ct.x,tt.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ct.y),s.y=r.y*ct.y,tt.mapSize.y=r.y));let st=i.state.buffers.depth.getReversed();if(tt.camera._reversedDepth=st,tt.map===null||z===!0){if(tt.map!==null&&(tt.map.depthTexture!==null&&(tt.map.depthTexture.dispose(),tt.map.depthTexture=null),tt.map.dispose()),this.type===fr){if(lt.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}tt.map=new Ke(s.x,s.y,{format:as,type:Rn,minFilter:We,magFilter:We,generateMipmaps:!1}),tt.map.texture.name=lt.name+".shadowMap",tt.map.depthTexture=new Qn(s.x,s.y,zn),tt.map.depthTexture.name=lt.name+".shadowMapDepth",tt.map.depthTexture.format=fi,tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=Ue,tt.map.depthTexture.magFilter=Ue}else lt.isPointLight?(tt.map=new po(s.x),tt.map.depthTexture=new Zr(s.x,An)):(tt.map=new Ke(s.x,s.y),tt.map.depthTexture=new Qn(s.x,s.y,An)),tt.map.depthTexture.name=lt.name+".shadowMap",tt.map.depthTexture.format=fi,this.type===to?(tt.map.depthTexture.compareFunction=st?Cc:co,tt.map.depthTexture.minFilter=We,tt.map.depthTexture.magFilter=We):(tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=Ue,tt.map.depthTexture.magFilter=Ue);tt.camera.updateProjectionMatrix()}tt.map.isWebGLCubeRenderTarget!==!0&&(tt.map.width!==s.x||tt.map.height!==s.y)&&tt.map.setSize(s.x,s.y);let mt=tt.map.isWebGLCubeRenderTarget?6:tt.getViewportCount();lt.isPointLight!==!0&&tt.updateMatrices(lt,T);let Dt=(tt.camera.layers.mask&4294967294)!==0?tt.camera.layers:T.layers;for(let Bt=0;Bt<mt;Bt++){let xt=tt.getCamera(Bt);if(lt.isPointLight){let J=tt.camera,rt=tt.matrix,w=lt.distance||J.far;w!==J.far&&(J.far=w,J.updateProjectionMatrix()),uo.setFromMatrixPosition(lt.matrixWorld),J.position.copy(uo),qc.copy(J.position),qc.add(Kg[Bt]),J.up.copy(jg[Bt]),J.lookAt(qc),J.updateMatrixWorld(),rt.makeTranslation(-uo.x,-uo.y,-uo.z),Hu.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),tt._frustum.setFromProjectionMatrix(Hu,J.coordinateSystem,J.reversedDepth)}if(tt.map.isWebGLCubeRenderTarget)i.setRenderTarget(tt.map,Bt),i.clear();else{Bt===0&&(i.setRenderTarget(tt.map),i.clear());let J=tt.getViewport(Bt);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),C.viewport(o)}n=tt.getFrustum(Bt),M(p,T,xt,lt,Dt,this.type)}tt.isPointLightShadow!==!0&&this.type===fr&&v(tt,T),tt.needsUpdate=!1}u=this.type,g.needsUpdate=!1,i.setRenderTarget(U,D,b)};function v(_,p){let T=t.update(y);h.defines.VSM_SAMPLES!==_.blurSamples&&(h.defines.VSM_SAMPLES=_.blurSamples,m.defines.VSM_SAMPLES=_.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),_.mapPass===null?_.mapPass=new Ke(s.x,s.y,{format:as,type:Rn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),h.uniforms.shadow_pass.value=_.map.depthTexture,h.uniforms.resolution.value.set(_.map.width,_.map.height),h.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(p,null,T,h,y,null),m.uniforms.shadow_pass.value=_.mapPass.texture,m.uniforms.resolution.value.set(_.map.width,_.map.height),m.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(p,null,T,m,y,null)}function E(_,p,T,U){let D=null,b=T.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(b!==void 0)D=b;else if(D=T.isPointLight===!0?l:a,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let C=D.uuid,z=p.uuid,W=c[C];W===void 0&&(W={},c[C]=W);let Z=W[z];Z===void 0&&(Z=D.clone(),W[z]=Z,p.addEventListener("dispose",A)),D=Z}if(D.visible=p.visible,D.wireframe=p.wireframe,U===fr?D.side=p.shadowSide!==null?p.shadowSide:p.side:D.side=p.shadowSide!==null?p.shadowSide:f[p.side],D.alphaMap=p.alphaMap,D.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,D.map=p.map,D.clipShadows=p.clipShadows,D.clippingPlanes=p.clippingPlanes,D.clipIntersection=p.clipIntersection,D.displacementMap=p.displacementMap,D.displacementScale=p.displacementScale,D.displacementBias=p.displacementBias,D.wireframeLinewidth=p.wireframeLinewidth,D.linewidth=p.linewidth,T.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let C=i.properties.get(D);C.light=T}return D}function M(_,p,T,U,D,b){if(_.visible===!1)return;if(_.layers.test(D)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&b===fr)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,_.matrixWorld);let W=t.update(_),Z=_.material;if(Array.isArray(Z)){let lt=W.groups;for(let tt=0,ct=lt.length;tt<ct;tt++){let st=lt[tt],mt=Z[st.materialIndex];if(mt&&mt.visible){let Dt=E(_,mt,U,b);_.onBeforeShadow(i,_,p,T,W,Dt,st),i.renderBufferDirect(T,null,W,Dt,_,st),_.onAfterShadow(i,_,p,T,W,Dt,st)}}}else if(Z.visible){let lt=E(_,Z,U,b);_.onBeforeShadow(i,_,p,T,W,lt,null),i.renderBufferDirect(T,null,W,lt,_,null),_.onAfterShadow(i,_,p,T,W,lt,null)}}let z=_.children;for(let W=0,Z=z.length;W<Z;W++)M(z[W],p,T,U,D,b)}function A(_){_.target.removeEventListener("dispose",A);for(let T in c){let U=c[T],D=_.target.uuid;D in U&&(U[D].dispose(),delete U[D])}}}function tx(i,t){function e(){let k=!1,pt=new Ae,H=null,yt=new Ae(0,0,0,0);return{setMask:function(Rt){H!==Rt&&!k&&(i.colorMask(Rt,Rt,Rt,Rt),H=Rt)},setLocked:function(Rt){k=Rt},setClear:function(Rt,It,Ht,Ct,Qt){Qt===!0&&(Rt*=Ct,It*=Ct,Ht*=Ct),pt.set(Rt,It,Ht,Ct),yt.equals(pt)===!1&&(i.clearColor(Rt,It,Ht,Ct),yt.copy(pt))},reset:function(){k=!1,H=null,yt.set(-1,0,0,0)}}}function n(){let k=!1,pt=!1,H=null,yt=null,Rt=null;return{setReversed:function(It){if(pt!==It){let Ht=t.get("EXT_clip_control");It?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),pt=It;let Ct=Rt;Rt=null,this.setClear(Ct)}},getReversed:function(){return pt},setTest:function(It){It?Y(i.DEPTH_TEST):S(i.DEPTH_TEST)},setMask:function(It){H!==It&&!k&&(i.depthMask(It),H=It)},setFunc:function(It){if(pt&&(It=mu[It]),yt!==It){switch(It){case Zo:i.depthFunc(i.NEVER);break;case Jo:i.depthFunc(i.ALWAYS);break;case $o:i.depthFunc(i.LESS);break;case er:i.depthFunc(i.LEQUAL);break;case Ko:i.depthFunc(i.EQUAL);break;case jo:i.depthFunc(i.GEQUAL);break;case Qo:i.depthFunc(i.GREATER);break;case ta:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=It}},setLocked:function(It){k=It},setClear:function(It){Rt!==It&&(Rt=It,pt&&(It=1-It),i.clearDepth(It))},reset:function(){k=!1,H=null,yt=null,Rt=null,pt=!1}}}function s(){let k=!1,pt=null,H=null,yt=null,Rt=null,It=null,Ht=null,Ct=null,Qt=null;return{setTest:function(Jt){k||(Jt?Y(i.STENCIL_TEST):S(i.STENCIL_TEST))},setMask:function(Jt){pt!==Jt&&!k&&(i.stencilMask(Jt),pt=Jt)},setFunc:function(Jt,Nt,te){(H!==Jt||yt!==Nt||Rt!==te)&&(i.stencilFunc(Jt,Nt,te),H=Jt,yt=Nt,Rt=te)},setOp:function(Jt,Nt,te){(It!==Jt||Ht!==Nt||Ct!==te)&&(i.stencilOp(Jt,Nt,te),It=Jt,Ht=Nt,Ct=te)},setLocked:function(Jt){k=Jt},setClear:function(Jt){Qt!==Jt&&(i.clearStencil(Jt),Qt=Jt)},reset:function(){k=!1,pt=null,H=null,yt=null,Rt=null,It=null,Ht=null,Ct=null,Qt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,d={},f={},h={},m=new WeakMap,x=[],y=null,g=!1,u=null,v=null,E=null,M=null,A=null,_=null,p=null,T=new ye(0,0,0),U=0,D=!1,b=null,C=null,z=null,W=null,Z=null,lt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),tt=!1,ct=0,st=i.getParameter(i.VERSION);st.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(st)[1]),tt=ct>=1):st.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),tt=ct>=2);let mt=null,Dt={},Bt=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),J=new Ae().fromArray(Bt),rt=new Ae().fromArray(xt);function w(k,pt,H,yt){let Rt=new Uint8Array(4),It=i.createTexture();i.bindTexture(k,It),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<H;Ht++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(pt+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return It}let B={};B[i.TEXTURE_2D]=w(i.TEXTURE_2D,i.TEXTURE_2D,1),B[i.TEXTURE_CUBE_MAP]=w(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[i.TEXTURE_2D_ARRAY]=w(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),B[i.TEXTURE_3D]=w(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(i.DEPTH_TEST),o.setFunc(er),Q(!1),dt(rc),Y(i.CULL_FACE),$(Cs);function Y(k){d[k]!==!0&&(i.enable(k),d[k]=!0)}function S(k){d[k]!==!1&&(i.disable(k),d[k]=!1)}function N(k,pt){return k===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===pt&&h[i.READ_FRAMEBUFFER]===pt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,pt),h[i.DRAW_FRAMEBUFFER]=pt,h[i.READ_FRAMEBUFFER]=pt,!0):h[k]===pt?!1:(i.bindFramebuffer(k,pt),h[k]=pt,!0)}function I(k){return k===i.FRAMEBUFFER&&(k=i.DRAW_FRAMEBUFFER),h[k]||null}function V(k,pt){let H=x,yt=!1;if(k){H=m.get(pt),H===void 0&&(H=[],m.set(pt,H));let Rt=k.textures;if(H.length!==Rt.length||H[0]!==i.COLOR_ATTACHMENT0){for(let It=0,Ht=Rt.length;It<Ht;It++)H[It]=i.COLOR_ATTACHMENT0+It;H.length=Rt.length,yt=!0}}else H[0]!==i.BACK&&(H[0]=i.BACK,yt=!0);yt&&i.drawBuffers(H)}function O(k){return y!==k?(i.useProgram(k),y=k,!0):!1}let G={[Ps]:i.FUNC_ADD,[zh]:i.FUNC_SUBTRACT,[Bh]:i.FUNC_REVERSE_SUBTRACT};G[kh]=i.MIN,G[Vh]=i.MAX;let ot={[Hh]:i.ZERO,[Is]:i.ONE,[Gh]:i.SRC_COLOR,[cc]:i.SRC_ALPHA,[Jh]:i.SRC_ALPHA_SATURATE,[Yh]:i.DST_COLOR,[qh]:i.DST_ALPHA,[Wh]:i.ONE_MINUS_SRC_COLOR,[hc]:i.ONE_MINUS_SRC_ALPHA,[Zh]:i.ONE_MINUS_DST_COLOR,[Xh]:i.ONE_MINUS_DST_ALPHA,[$h]:i.CONSTANT_COLOR,[Kh]:i.ONE_MINUS_CONSTANT_COLOR,[jh]:i.CONSTANT_ALPHA,[Qh]:i.ONE_MINUS_CONSTANT_ALPHA};function $(k,pt,H,yt,Rt,It,Ht,Ct,Qt,Jt){if(k===Cs){g===!0&&(S(i.BLEND),g=!1);return}if(g===!1&&(Y(i.BLEND),g=!0),k!==wa){if(k!==u||Jt!==D){if((v!==Ps||A!==Ps)&&(i.blendEquation(i.FUNC_ADD),v=Ps,A=Ps),Jt)switch(k){case pr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oc:i.blendFunc(i.ONE,i.ONE);break;case ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ne("WebGLState: Invalid blending: ",k);break}else switch(k){case pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ac:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lc:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",k);break}E=null,M=null,_=null,p=null,T.set(0,0,0),U=0,u=k,D=Jt}return}Rt=Rt||pt,It=It||H,Ht=Ht||yt,(pt!==v||Rt!==A)&&(i.blendEquationSeparate(G[pt],G[Rt]),v=pt,A=Rt),(H!==E||yt!==M||It!==_||Ht!==p)&&(i.blendFuncSeparate(ot[H],ot[yt],ot[It],ot[Ht]),E=H,M=yt,_=It,p=Ht),(Ct.equals(T)===!1||Qt!==U)&&(i.blendColor(Ct.r,Ct.g,Ct.b,Qt),T.copy(Ct),U=Qt),u=k,D=!1}function bt(k,pt){k.side===On?S(i.CULL_FACE):Y(i.CULL_FACE);let H=k.side===on;pt&&(H=!H),Q(H),k.blending===pr&&k.transparent===!1?$(Cs):$(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let yt=k.stencilWrite;a.setTest(yt),yt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Et(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):S(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(k){b!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),b=k)}function dt(k){k!==Uh?(Y(i.CULL_FACE),k!==C&&(k===rc?i.cullFace(i.BACK):k===Fh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):S(i.CULL_FACE),C=k}function ft(k){k!==z&&(tt&&i.lineWidth(k),z=k)}function Et(k,pt,H){k?(Y(i.POLYGON_OFFSET_FILL),(W!==pt||Z!==H)&&(W=pt,Z=H,o.getReversed()&&(pt=-pt,H=-H),i.polygonOffset(pt,H))):S(i.POLYGON_OFFSET_FILL)}function Lt(k){k?Y(i.SCISSOR_TEST):S(i.SCISSOR_TEST)}function at(k){k===void 0&&(k=i.TEXTURE0+lt-1),mt!==k&&(i.activeTexture(k),mt=k)}function F(k,pt,H){H===void 0&&(mt===null?H=i.TEXTURE0+lt-1:H=mt);let yt=Dt[H];yt===void 0&&(yt={type:void 0,texture:void 0},Dt[H]=yt),(yt.type!==k||yt.texture!==pt)&&(mt!==H&&(i.activeTexture(H),mt=H),i.bindTexture(k,pt||B[k]),yt.type=k,yt.texture=pt)}function gt(){let k=Dt[mt];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Pt(){try{i.compressedTexImage2D(...arguments)}catch(k){ne("WebGLState:",k)}}function Kt(){try{i.compressedTexImage3D(...arguments)}catch(k){ne("WebGLState:",k)}}function Tt(){try{i.texSubImage2D(...arguments)}catch(k){ne("WebGLState:",k)}}function ee(){try{i.texSubImage3D(...arguments)}catch(k){ne("WebGLState:",k)}}function qt(){try{i.compressedTexSubImage2D(...arguments)}catch(k){ne("WebGLState:",k)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(k){ne("WebGLState:",k)}}function L(){try{i.texStorage2D(...arguments)}catch(k){ne("WebGLState:",k)}}function R(){try{i.texStorage3D(...arguments)}catch(k){ne("WebGLState:",k)}}function j(){try{i.texImage2D(...arguments)}catch(k){ne("WebGLState:",k)}}function At(){try{i.texImage3D(...arguments)}catch(k){ne("WebGLState:",k)}}function wt(k){return f[k]!==void 0?f[k]:i.getParameter(k)}function Ut(k,pt){f[k]!==pt&&(i.pixelStorei(k,pt),f[k]=pt)}function Vt(k){J.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),J.copy(k))}function vt(k){rt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),rt.copy(k))}function Mt(k,pt){let H=c.get(pt);H===void 0&&(H=new WeakMap,c.set(pt,H));let yt=H.get(k);yt===void 0&&(yt=i.getUniformBlockIndex(pt,k.name),i.uniformBlockBinding(pt,yt,yt),H.set(k,yt))}function zt(k,pt,H){let Rt=c.get(pt).get(k);l[Rt]!==H&&(i.bindBufferBase(i.UNIFORM_BUFFER,Rt,H),l[Rt]=H)}function Yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},f={},mt=null,Dt={},h={},l={},m=new WeakMap,x=[],y=null,g=!1,u=null,v=null,E=null,M=null,A=null,_=null,p=null,T=new ye(0,0,0),U=0,D=!1,b=null,C=null,z=null,W=null,Z=null,J.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:S,bindFramebuffer:N,getBoundFramebuffer:I,drawBuffers:V,useProgram:O,setBlending:$,setMaterial:bt,setFlipSided:Q,setCullFace:dt,setLineWidth:ft,setPolygonOffset:Et,setScissorTest:Lt,activeTexture:at,bindTexture:F,unbindTexture:gt,compressedTexImage2D:Pt,compressedTexImage3D:Kt,texImage2D:j,texImage3D:At,pixelStorei:Ut,getParameter:wt,updateUBOMapping:Mt,uniformBlockBinding:zt,texStorage2D:L,texStorage3D:R,texSubImage2D:Tt,texSubImage3D:ee,compressedTexSubImage2D:qt,compressedTexSubImage3D:$t,scissor:Vt,viewport:vt,reset:Yt}}function ex(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,d=new WeakMap,f=new Set,h,m=new WeakMap,x=new Set,y=new FinalizationRegistry(L=>x.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(L,R){return g?new OffscreenCanvas(L,R):kr("canvas")}function v(L,R,j){let At=1,wt=$t(L);if((wt.width>j||wt.height>j)&&(At=j/Math.max(wt.width,wt.height)),At<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Ut=Math.floor(At*wt.width),Vt=Math.floor(At*wt.height);h===void 0&&(h=u(Ut,Vt));let vt=R?u(Ut,Vt):h;return vt.width=Ut,vt.height=Vt,vt.getContext("2d").drawImage(L,0,0,Ut,Vt),ie("WebGLRenderer: Texture has been resized from ("+wt.width+"x"+wt.height+") to ("+Ut+"x"+Vt+")."),vt}else return"data"in L&&ie("WebGLRenderer: Image in DataTexture is too big ("+wt.width+"x"+wt.height+")."),L;return L}function E(L){return L.type===zn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function M(L){i.generateMipmap(L)}function A(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(L,R,j,At,wt,Ut=!1){if(L!==null){if(i[L]!==void 0)return i[L];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Vt;At&&(Vt=t.get("EXT_texture_norm16"),Vt||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let vt=R;if(R===i.RED&&(j===i.FLOAT&&(vt=i.R32F),j===i.HALF_FLOAT&&(vt=i.R16F),j===i.UNSIGNED_BYTE&&(vt=i.R8),j===i.UNSIGNED_SHORT&&Vt&&(vt=Vt.R16_EXT),j===i.SHORT&&Vt&&(vt=Vt.R16_SNORM_EXT)),R===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(vt=i.R8UI),j===i.UNSIGNED_SHORT&&(vt=i.R16UI),j===i.UNSIGNED_INT&&(vt=i.R32UI),j===i.BYTE&&(vt=i.R8I),j===i.SHORT&&(vt=i.R16I),j===i.INT&&(vt=i.R32I)),R===i.RG&&(j===i.FLOAT&&(vt=i.RG32F),j===i.HALF_FLOAT&&(vt=i.RG16F),j===i.UNSIGNED_BYTE&&(vt=i.RG8),j===i.UNSIGNED_SHORT&&Vt&&(vt=Vt.RG16_EXT),j===i.SHORT&&Vt&&(vt=Vt.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(vt=i.RG8UI),j===i.UNSIGNED_SHORT&&(vt=i.RG16UI),j===i.UNSIGNED_INT&&(vt=i.RG32UI),j===i.BYTE&&(vt=i.RG8I),j===i.SHORT&&(vt=i.RG16I),j===i.INT&&(vt=i.RG32I)),R===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(vt=i.RGB8UI),j===i.UNSIGNED_SHORT&&(vt=i.RGB16UI),j===i.UNSIGNED_INT&&(vt=i.RGB32UI),j===i.BYTE&&(vt=i.RGB8I),j===i.SHORT&&(vt=i.RGB16I),j===i.INT&&(vt=i.RGB32I)),R===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(vt=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(vt=i.RGBA16UI),j===i.UNSIGNED_INT&&(vt=i.RGBA32UI),j===i.BYTE&&(vt=i.RGBA8I),j===i.SHORT&&(vt=i.RGBA16I),j===i.INT&&(vt=i.RGBA32I)),R===i.RGB&&(j===i.UNSIGNED_SHORT&&Vt&&(vt=Vt.RGB16_EXT),j===i.SHORT&&Vt&&(vt=Vt.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(vt=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(vt=i.R11F_G11F_B10F)),R===i.RGBA){let Mt=Ut?zr:ue.getTransfer(wt);j===i.FLOAT&&(vt=i.RGBA32F),j===i.HALF_FLOAT&&(vt=i.RGBA16F),j===i.UNSIGNED_BYTE&&(vt=Mt===Te?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&Vt&&(vt=Vt.RGBA16_EXT),j===i.SHORT&&Vt&&(vt=Vt.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(vt=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(vt=i.RGB5_A1)}return(vt===i.R16F||vt===i.R32F||vt===i.RG16F||vt===i.RG32F||vt===i.RGBA16F||vt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),vt}function p(L,R){let j;return L?R===null||R===An||R===Ls?j=i.DEPTH24_STENCIL8:R===zn?j=i.DEPTH32F_STENCIL8:R===mr&&(j=i.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===An||R===Ls?j=i.DEPTH_COMPONENT24:R===zn?j=i.DEPTH_COMPONENT32F:R===mr&&(j=i.DEPTH_COMPONENT16),j}function T(L,R){return E(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ue&&L.minFilter!==We?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function U(L){let R=new WeakRef(L);n.get(L).__ref=R,x.add(R),y.register(L,R,R)}function D(L){let R=n.get(L).__ref;R!==void 0&&(x.delete(R),y.unregister(R))}function b(L){z(L.target)}function C(L){W(L.target)}function z(L){L.removeEventListener("dispose",b),D(L),lt(L),L.isVideoTexture&&d.delete(L),L.isHTMLTexture&&f.delete(L)}function W(L){L.removeEventListener("dispose",C),D(L),ct(L)}function Z(){for(let L of x){let R=L.deref();R!==void 0&&(R.isRenderTarget===!0?W(R):z(R))}x.clear(),f.clear()}function lt(L){let R=n.get(L);if(R.__webglInit===void 0)return;let j=L.source,At=m.get(j);if(At){let wt=At[R.__cacheKey];wt.usedTimes--,wt.usedTimes===0&&tt(L),Object.keys(At).length===0&&m.delete(j)}n.remove(L)}function tt(L){let R=n.get(L);i.deleteTexture(R.__webglTexture);let j=L.source,At=m.get(j);delete At[R.__cacheKey],o.memory.textures--}function ct(L){let R=n.get(L);R.__depthDisposeCallback&&R.__depthDisposeCallback();let j=L.depthTexture;if(j&&j.renderTarget===L&&z(j),L.isWebGLCubeRenderTarget)for(let wt=0;wt<6;wt++){if(Array.isArray(R.__webglFramebuffer[wt]))for(let Ut=0;Ut<R.__webglFramebuffer[wt].length;Ut++)i.deleteFramebuffer(R.__webglFramebuffer[wt][Ut]);else i.deleteFramebuffer(R.__webglFramebuffer[wt]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[wt])}else{if(Array.isArray(R.__webglFramebuffer))for(let wt=0;wt<R.__webglFramebuffer.length;wt++)i.deleteFramebuffer(R.__webglFramebuffer[wt]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let wt=0;wt<R.__webglColorRenderbuffer.length;wt++)R.__webglColorRenderbuffer[wt]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[wt]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let At=L.textures;for(let wt=0,Ut=At.length;wt<Ut;wt++){let Vt=n.get(At[wt]);Vt.__webglTexture&&(i.deleteTexture(Vt.__webglTexture),o.memory.textures--),n.remove(At[wt])}n.remove(L)}let st=0;function mt(){st=0}function Dt(){return st}function Bt(L){st=L}function xt(){let L=st;return L>=s.maxTextures&&ie("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),st+=1,L}function J(L){let R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.mipmapsAutoUpdate),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function rt(L,R){let j=n.get(L);if(L.isVideoTexture&&ee(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&j.__version!==L.version){let At=L.image;if(At===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(At.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{$(j,L,R);return}}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+R)}function w(L,R){let j=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){$(j,L,R);return}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+R)}function B(L,R){let j=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){$(j,L,R);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+R)}function Y(L,R){let j=n.get(L);if(L.version>0&&j.__version!==L.version){bt(j,L,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+R)}let S={[ea]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[na]:i.MIRRORED_REPEAT},N={[Ue]:i.NEAREST,[Ta]:i.NEAREST_MIPMAP_NEAREST,[yc]:i.NEAREST_MIPMAP_LINEAR,[We]:i.LINEAR,[nu]:i.LINEAR_MIPMAP_NEAREST,[Fi]:i.LINEAR_MIPMAP_LINEAR},I={[ou]:i.NEVER,[Pc]:i.ALWAYS,[au]:i.LESS,[co]:i.LEQUAL,[lu]:i.EQUAL,[Cc]:i.GEQUAL,[cu]:i.GREATER,[hu]:i.NOTEQUAL};function V(L,R){let j=R.magFilter,At=R.minFilter;if(R.type===zn&&R.format!==fi&&R.format!==xi&&t.has("OES_texture_float_linear")===!1&&((j!==Ue||At!==Ue&&At!==Ta)&&di("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=Ue,At=At!==Ue&&At!==We&&R.mipmaps.length>0?Ta:Ue),i.texParameteri(L,i.TEXTURE_WRAP_S,S[R.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,S[R.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,S[R.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,N[j]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,N[At]),R.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,I[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Ue||R.minFilter!==yc&&R.minFilter!==Fi||R.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let wt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,wt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function O(L,R){let j=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",b),U(R));let At=R.source,wt=m.get(At);wt===void 0&&(wt={},m.set(At,wt));let Ut=J(R);if(Ut!==L.__cacheKey){wt[Ut]===void 0&&(wt[Ut]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),wt[Ut].usedTimes++;let Vt=wt[L.__cacheKey];Vt!==void 0&&(wt[L.__cacheKey].usedTimes--,Vt.usedTimes===0&&tt(R)),L.__cacheKey=Ut,L.__webglTexture=wt[Ut].texture}return j}function G(L,R,j){return Math.floor(Math.floor(L/j)/R)}function ot(L,R,j,At){let Ut=L.updateRanges;if(Ut.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,j,At,R.data);else{Ut.sort((Yt,k)=>Yt.start-k.start);let Vt=0;for(let Yt=1;Yt<Ut.length;Yt++){let k=Ut[Vt],pt=Ut[Yt],H=k.start+k.count,yt=G(pt.start,R.width,4),Rt=G(k.start,R.width,4);pt.start<=H+1&&yt===Rt&&G(pt.start+pt.count-1,R.width,4)===yt?k.count=Math.max(k.count,pt.start+pt.count-k.start):(++Vt,Ut[Vt]=pt)}Ut.length=Vt+1;let vt=e.getParameter(i.UNPACK_ROW_LENGTH),Mt=e.getParameter(i.UNPACK_SKIP_PIXELS),zt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let Yt=0,k=Ut.length;Yt<k;Yt++){let pt=Ut[Yt],H=Math.floor(pt.start/4),yt=Math.ceil(pt.count/4),Rt=H%R.width,It=Math.floor(H/R.width),Ht=yt,Ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,It),e.texSubImage2D(i.TEXTURE_2D,0,Rt,It,Ht,Ct,j,At,R.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,vt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,zt)}}function $(L,R,j){let At=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(At=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(At=i.TEXTURE_3D);let wt=O(L,R),Ut=R.source;e.bindTexture(At,L.__webglTexture,i.TEXTURE0+j);let Vt=n.get(Ut);if(Ut.version!==Vt.__version||wt===!0){if(e.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let Ct=ue.getPrimaries(ue.workingColorSpace),Qt=R.colorSpace===Oi?null:ue.getPrimaries(R.colorSpace),Jt=R.colorSpace===Oi||Ct===Qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt)}e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let Mt=v(R.image,!1,s.maxTextureSize);Mt=qt(R,Mt);let zt=r.convert(R.format,R.colorSpace),Yt=r.convert(R.type),k=_(R.internalFormat,zt,Yt,R.normalized,R.colorSpace,R.isVideoTexture);V(At,R);let pt,H=R.mipmaps,yt=R.isVideoTexture!==!0,Rt=Vt.__version===void 0||wt===!0,It=Ut.dataReady,Ht=T(R,Mt);if(R.isDepthTexture)k=p(R.format===xi,R.type),Rt&&(yt?e.texStorage2D(i.TEXTURE_2D,1,k,Mt.width,Mt.height):e.texImage2D(i.TEXTURE_2D,0,k,Mt.width,Mt.height,0,zt,Yt,null));else if(R.isDataTexture)if(H.length>0){yt&&Rt&&e.texStorage2D(i.TEXTURE_2D,Ht,k,H[0].width,H[0].height);for(let Ct=0,Qt=H.length;Ct<Qt;Ct++)pt=H[Ct],yt?It&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,pt.width,pt.height,zt,Yt,pt.data):e.texImage2D(i.TEXTURE_2D,Ct,k,pt.width,pt.height,0,zt,Yt,pt.data);R.generateMipmaps=!1}else yt?(Rt&&e.texStorage2D(i.TEXTURE_2D,Ht,k,Mt.width,Mt.height),It&&ot(R,Mt,zt,Yt)):e.texImage2D(i.TEXTURE_2D,0,k,Mt.width,Mt.height,0,zt,Yt,Mt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){yt&&Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,k,H[0].width,H[0].height,Mt.depth);for(let Ct=0,Qt=H.length;Ct<Qt;Ct++)if(pt=H[Ct],R.format!==ti)if(zt!==null)if(yt){if(It)if(R.layerUpdates.size>0){let Jt=zc(pt.width,pt.height,R.format,R.type);for(let Nt of R.layerUpdates){let te=pt.data.subarray(Nt*Jt/pt.data.BYTES_PER_ELEMENT,(Nt+1)*Jt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,Nt,pt.width,pt.height,1,zt,te)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,0,pt.width,pt.height,Mt.depth,zt,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ct,k,pt.width,pt.height,Mt.depth,0,pt.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?It&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,0,pt.width,pt.height,Mt.depth,zt,Yt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ct,k,pt.width,pt.height,Mt.depth,0,zt,Yt,pt.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{yt&&Rt&&e.texStorage2D(i.TEXTURE_2D,Ht,k,H[0].width,H[0].height);for(let Ct=0,Qt=H.length;Ct<Qt;Ct++)pt=H[Ct],R.format!==ti?zt!==null?yt?It&&e.compressedTexSubImage2D(i.TEXTURE_2D,Ct,0,0,pt.width,pt.height,zt,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,Ct,k,pt.width,pt.height,0,pt.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?It&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,pt.width,pt.height,zt,Yt,pt.data):e.texImage2D(i.TEXTURE_2D,Ct,k,pt.width,pt.height,0,zt,Yt,pt.data)}else if(R.isDataArrayTexture)if(yt){if(Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,k,Mt.width,Mt.height,Mt.depth),It)if(R.layerUpdates.size>0){let Ct=zc(Mt.width,Mt.height,R.format,R.type);for(let Qt of R.layerUpdates){let Jt=Mt.data.subarray(Qt*Ct/Mt.data.BYTES_PER_ELEMENT,(Qt+1)*Ct/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qt,Mt.width,Mt.height,1,zt,Yt,Jt)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,zt,Yt,Mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,k,Mt.width,Mt.height,Mt.depth,0,zt,Yt,Mt.data);else if(R.isData3DTexture)yt?(Rt&&e.texStorage3D(i.TEXTURE_3D,Ht,k,Mt.width,Mt.height,Mt.depth),It&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,zt,Yt,Mt.data)):e.texImage3D(i.TEXTURE_3D,0,k,Mt.width,Mt.height,Mt.depth,0,zt,Yt,Mt.data);else if(R.isFramebufferTexture){if(Rt)if(yt)e.texStorage2D(i.TEXTURE_2D,Ht,k,Mt.width,Mt.height);else{let Ct=Mt.width,Qt=Mt.height;for(let Jt=0;Jt<Ht;Jt++)e.texImage2D(i.TEXTURE_2D,Jt,k,Ct,Qt,0,zt,Yt,null),Ct>>=1,Qt>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Ct=i.canvas;if(Ct.getAttribute("content")!=="drawable"&&Ct.setAttribute("content","drawable"),Mt.hasAttribute("drawable")||Mt.setAttribute("drawable",""),Mt.parentNode!==Ct){Ct.appendChild(Mt),f.add(R),Ct.onpaint=te=>{let Me=te.changedElements;for(let Ee of f)Me.includes(Ee.image)&&(Ee.needsUpdate=!0)},Ct.requestPaint();return}let Qt;try{Qt=Ct.getElementImageDefaultSize(Mt)}catch(te){if(te.name!=="InvalidStateError")throw te;Ct.requestPaint();return}let Jt=Math.ceil(Qt.width),Nt=Math.ceil(Qt.height);if(Jt===0||Nt===0)return;(Rt||L.__width!==Jt||L.__height!==Nt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Jt,Nt,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Jt,L.__height=Nt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Mt,{width:Jt,height:Nt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(H.length>0){if(yt&&Rt){let Ct=$t(H[0]);e.texStorage2D(i.TEXTURE_2D,Ht,k,Ct.width,Ct.height)}for(let Ct=0,Qt=H.length;Ct<Qt;Ct++)pt=H[Ct],yt?It&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,zt,Yt,pt):e.texImage2D(i.TEXTURE_2D,Ct,k,zt,Yt,pt);R.generateMipmaps=!1}else if(yt){if(Rt){let Ct=$t(Mt);e.texStorage2D(i.TEXTURE_2D,Ht,k,Ct.width,Ct.height)}It&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,zt,Yt,Mt)}else e.texImage2D(i.TEXTURE_2D,0,k,zt,Yt,Mt);E(R)&&R.mipmapsAutoUpdate===!0&&M(At),Vt.__version=Ut.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function bt(L,R,j){if(R.image.length!==6)return;let At=O(L,R),wt=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+j);let Ut=n.get(wt);if(wt.version!==Ut.__version||At===!0){e.activeTexture(i.TEXTURE0+j);let Vt=ue.getPrimaries(ue.workingColorSpace),vt=R.colorSpace===Oi?null:ue.getPrimaries(R.colorSpace),Mt=R.colorSpace===Oi||Vt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let zt=R.isCompressedTexture||R.image[0].isCompressedTexture,Yt=R.image[0]&&R.image[0].isDataTexture,k=[];for(let Nt=0;Nt<6;Nt++)!zt&&!Yt?k[Nt]=v(R.image[Nt],!0,s.maxCubemapSize):k[Nt]=Yt?R.image[Nt].image:R.image[Nt],k[Nt]=qt(R,k[Nt]);let pt=k[0],H=r.convert(R.format,R.colorSpace),yt=r.convert(R.type),Rt=_(R.internalFormat,H,yt,R.normalized,R.colorSpace),It=R.isVideoTexture!==!0,Ht=Ut.__version===void 0||At===!0,Ct=wt.dataReady,Qt=T(R,pt);V(i.TEXTURE_CUBE_MAP,R);let Jt;if(R.isDepthTexture){if(Rt=p(R.format===xi,R.type),Ht)if(It)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Rt,pt.width,pt.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Rt,pt.width,pt.height,0,H,yt,null)}else if(zt){It&&Ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,Rt,pt.width,pt.height);for(let Nt=0;Nt<6;Nt++){Jt=k[Nt].mipmaps;for(let te=0;te<Jt.length;te++){let Me=Jt[te];R.format!==ti?H!==null?It?Ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,te,0,0,Me.width,Me.height,H,Me.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,te,Rt,Me.width,Me.height,0,Me.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,te,0,0,Me.width,Me.height,H,yt,Me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,te,Rt,Me.width,Me.height,0,H,yt,Me.data)}}}else{if(Jt=R.mipmaps,It&&Ht){Jt.length>0&&Qt++;let Nt=$t(k[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,Rt,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(Yt){It?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,k[Nt].width,k[Nt].height,H,yt,k[Nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Rt,k[Nt].width,k[Nt].height,0,H,yt,k[Nt].data);for(let te=0;te<Jt.length;te++){let Ee=Jt[te].image[Nt].image;It?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,te+1,0,0,Ee.width,Ee.height,H,yt,Ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,te+1,Rt,Ee.width,Ee.height,0,H,yt,Ee.data)}}else{It?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,H,yt,k[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Rt,H,yt,k[Nt]);for(let te=0;te<Jt.length;te++){let Me=Jt[te];It?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,te+1,0,0,H,yt,Me.image[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,te+1,Rt,H,yt,Me.image[Nt])}}}E(R)&&R.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Ut.__version=wt.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function Q(L,R,j,At,wt,Ut){let Vt=r.convert(j.format,j.colorSpace),vt=r.convert(j.type),Mt=_(j.internalFormat,Vt,vt,j.normalized,j.colorSpace),zt=n.get(R),Yt=n.get(j);if(Yt.__renderTarget=R,!zt.__hasExternalTextures){let k=Math.max(1,R.width>>Ut),pt=Math.max(1,R.height>>Ut);wt===i.TEXTURE_3D||wt===i.TEXTURE_2D_ARRAY?e.texImage3D(wt,Ut,Mt,k,pt,R.depth,0,Vt,vt,null):e.texImage2D(wt,Ut,Mt,k,pt,0,Vt,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Tt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,wt,Yt.__webglTexture,0,Kt(R)):(wt===i.TEXTURE_2D||wt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&wt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,At,wt,Yt.__webglTexture,Ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(L,R,j){if(i.bindRenderbuffer(i.RENDERBUFFER,L),R.depthBuffer){let At=R.depthTexture,wt=At&&At.isDepthTexture?At.type:null,Ut=p(R.stencilBuffer,wt),Vt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Tt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt(R),Ut,R.width,R.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt(R),Ut,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Ut,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Vt,i.RENDERBUFFER,L)}else{let At=R.textures;for(let wt=0;wt<At.length;wt++){let Ut=At[wt],Vt=r.convert(Ut.format,Ut.colorSpace),vt=r.convert(Ut.type),Mt=_(Ut.internalFormat,Vt,vt,Ut.normalized,Ut.colorSpace);Tt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt(R),Mt,R.width,R.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt(R),Mt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ft(L,R,j){let At=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let wt=n.get(R.depthTexture);wt.__renderTarget=R;let Ut=At?R.depthTexture.image[0]:R.depthTexture.image;(!wt.__webglTexture||Ut.width!==R.width||Ut.height!==R.height)&&(Ut.width=R.width,Ut.height=R.height,R.depthTexture.needsUpdate=!0),At?Y(R.depthTexture,0):rt(R.depthTexture,0);let Vt=wt.__webglTexture,vt=Kt(R),Mt=At?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,zt=R.depthTexture.format===xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===fi)Tt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,zt,Mt,Vt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,zt,Mt,Vt,0);else if(R.depthTexture.format===xi)Tt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,zt,Mt,Vt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,zt,Mt,Vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Et(L){let R=n.get(L),j=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){let At=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),At){let wt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,At.removeEventListener("dispose",wt)};At.addEventListener("dispose",wt),R.__depthDisposeCallback=wt}R.__boundDepthTexture=At}if(L.depthTexture&&!R.__autoAllocateDepthBuffer)if(j)for(let At=0;At<6;At++)ft(R.__webglFramebuffer[At],L,At);else L.texture.mipmaps.length>0?ft(R.__webglFramebuffer[0],L,0):ft(R.__webglFramebuffer,L,0);else if(j){R.__webglDepthbuffer=[];for(let At=0;At<6;At++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[At]),R.__webglDepthbuffer[At]===void 0)R.__webglDepthbuffer[At]=i.createRenderbuffer(),dt(R.__webglDepthbuffer[At],L,!1);else{let wt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=R.__webglDepthbuffer[At];i.bindRenderbuffer(i.RENDERBUFFER,Ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,Ut)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),dt(R.__webglDepthbuffer,L,!1);else{let wt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,Ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(L,R,j){let At=n.get(L);R!==void 0&&Q(At.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&Et(L)}function at(L){let R=L.texture,j=n.get(L),At=n.get(R);L.addEventListener("dispose",C),U(L);let wt=L.textures,Ut=L.isWebGLCubeRenderTarget===!0,Vt=wt.length>1;if(Vt||(At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture()),At.__version=R.version,o.memory.textures++),Ut){j.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(R.mipmaps.length>0){j.__webglFramebuffer[vt]=[];for(let Mt=0;Mt<R.mipmaps.length;Mt++)j.__webglFramebuffer[vt][Mt]=i.createFramebuffer()}else j.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(R.mipmaps.length>0){j.__webglFramebuffer=[];for(let vt=0;vt<R.mipmaps.length;vt++)j.__webglFramebuffer[vt]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Vt)for(let vt=0,Mt=wt.length;vt<Mt;vt++){let zt=n.get(wt[vt]);zt.__webglTexture===void 0&&(zt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Tt(L)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let vt=0;vt<wt.length;vt++){let Mt=wt[vt];j.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[vt]);let zt=r.convert(Mt.format,Mt.colorSpace),Yt=r.convert(Mt.type),k=_(Mt.internalFormat,zt,Yt,Mt.normalized,Mt.colorSpace,L.isXRRenderTarget===!0),pt=Kt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,k,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,j.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),dt(j.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ut){e.bindTexture(i.TEXTURE_CUBE_MAP,At.__webglTexture),V(i.TEXTURE_CUBE_MAP,R);for(let vt=0;vt<6;vt++)if(R.mipmaps.length>0)for(let Mt=0;Mt<R.mipmaps.length;Mt++)Q(j.__webglFramebuffer[vt][Mt],L,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Mt);else Q(j.__webglFramebuffer[vt],L,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);E(R)?M(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(Vt){for(let vt=0,Mt=wt.length;vt<Mt;vt++){let zt=wt[vt],Yt=n.get(zt),k=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(k=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(k,Yt.__webglTexture),V(k,zt),Q(j.__webglFramebuffer,L,zt,i.COLOR_ATTACHMENT0+vt,k,0),E(zt)&&M(k)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(vt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,At.__webglTexture),V(vt,R),R.mipmaps.length>0)for(let Mt=0;Mt<R.mipmaps.length;Mt++)Q(j.__webglFramebuffer[Mt],L,R,i.COLOR_ATTACHMENT0,vt,Mt);else Q(j.__webglFramebuffer,L,R,i.COLOR_ATTACHMENT0,vt,0);E(R)?M(vt):R.mipmaps.length>0&&i.texParameteri(vt,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&Et(L)}function F(L){let R=L.textures;for(let j=0,At=R.length;j<At;j++){let wt=R[j];if(E(wt)&&wt.mipmapsAutoUpdate===!0){let Ut=A(L),Vt=n.get(wt).__webglTexture;e.bindTexture(Ut,Vt),M(Ut),e.unbindTexture()}}}let gt=[];function Pt(L){if(L.samples>0){if(Tt(L)===!1){let R=L.textures,j=L.width,At=L.height,wt=i.COLOR_BUFFER_BIT,Ut=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Vt=n.get(L),vt=R.length>1;if(vt)for(let zt=0;zt<R.length;zt++)e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let zt=0;zt<R.length;zt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(wt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(wt|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Vt.__webglColorRenderbuffer[zt]);let Yt=n.get(R[zt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Yt,0)}i.blitFramebuffer(0,0,j,At,0,0,j,At,wt,i.NEAREST),l===!0&&(gt.length=0,gt.push(i.COLOR_ATTACHMENT0+zt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&gt.push(Ut),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let zt=0;zt<R.length;zt++){e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,Vt.__webglColorRenderbuffer[zt]);let Yt=n.get(R[zt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,Yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let R=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function Kt(L){return Math.min(s.maxSamples,L.samples)}function Tt(L){let R=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ee(L){let R=o.render.frame;d.get(L)!==R&&(d.set(L,R),L.update())}function qt(L,R){let j=L.colorSpace,At=L.format,wt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||j!==ws&&j!==Oi&&(ue.getTransfer(j)===Te?(At!==ti||wt!==En)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",j)),R}function $t(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=xt,this.resetTextureUnits=mt,this.getTextureUnits=Dt,this.setTextureUnits=Bt,this.setTexture2D=rt,this.setTexture2DArray=w,this.setTexture3D=B,this.setTextureCube=Y,this.rebindTextures=Lt,this.setupRenderTarget=at,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=Tt,this.dispose=Z}function nx(i,t){function e(n,s=Oi){let r,o=ue.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===Aa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ra)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mc)return i.BYTE;if(n===Sc)return i.SHORT;if(n===mr)return i.UNSIGNED_SHORT;if(n===Ea)return i.INT;if(n===An)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===Rn)return i.HALF_FLOAT;if(n===Tc)return i.ALPHA;if(n===Ec)return i.RGB;if(n===ti)return i.RGBA;if(n===fi)return i.DEPTH_COMPONENT;if(n===xi)return i.DEPTH_STENCIL;if(n===Ac)return i.RED;if(n===Ca)return i.RED_INTEGER;if(n===as)return i.RG;if(n===Pa)return i.RG_INTEGER;if(n===Ia)return i.RGBA_INTEGER;if(n===io||n===so||n===ro||n===oo)if(o===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===La||n===Da||n===Na||n===Ua)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===La)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ua)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fa||n===Oa||n===za||n===Ba||n===ka||n===ao||n===Va)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fa||n===Oa)return o===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===za)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ba)return r.COMPRESSED_R11_EAC;if(n===ka)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ao)return r.COMPRESSED_RG11_EAC;if(n===Va)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ha||n===Ga||n===Wa||n===qa||n===Xa||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===ja||n===Qa||n===tl||n===el)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ha)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ga)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wa)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qa)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xa)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ya)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Za)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ja)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$a)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ka)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ja)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qa)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===el)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nl||n===il||n===sl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===nl)return o===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rl||n===ol||n===lo||n===al)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===rl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sx=`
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

}`,Qc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Jr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new rn({vertexShader:ix,fragmentShader:sx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new $r(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},th=class extends pi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,f=null,h=null,m=null,x=null,y=typeof XRWebGLBinding<"u",g=new Qc,u={},v=e.getContextAttributes(),E=null,M=null,A=[],_=[],p=new pe,T=null,U=null,D=new Je;D.viewport=new Ae;let b=new Je;b.viewport=new Ae;let C=[D,b],z=new Sa,W=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let rt=A[J];return rt===void 0&&(rt=new rr,A[J]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(J){let rt=A[J];return rt===void 0&&(rt=new rr,A[J]=rt),rt.getGripSpace()},this.getHand=function(J){let rt=A[J];return rt===void 0&&(rt=new rr,A[J]=rt),rt.getHandSpace()};function lt(J){let rt=_.indexOf(J.inputSource);if(rt===-1)return;let w=A[rt];w!==void 0&&(w.update(J.inputSource,J.frame,c||o),w.dispatchEvent({type:J.type,data:J.inputSource}))}function tt(){s.removeEventListener("select",lt),s.removeEventListener("selectstart",lt),s.removeEventListener("selectend",lt),s.removeEventListener("squeeze",lt),s.removeEventListener("squeezestart",lt),s.removeEventListener("squeezeend",lt),s.removeEventListener("end",tt),s.removeEventListener("inputsourceschange",ct);for(let J=0;J<A.length;J++){let rt=_[J];rt!==null&&(_[J]=null,A[J].disconnect(rt))}W=null,Z=null,g.reset();for(let J in u)delete u[J];if(t.setRenderTarget(E),m=null,h=null,f=null,s=null,M=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(p.width,p.height,!1),U!==null){let J=U.camera;J.fov=U.fov,J.zoom=U.zoom,J.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",lt),s.addEventListener("selectstart",lt),s.addEventListener("selectend",lt),s.addEventListener("squeeze",lt),s.addEventListener("squeezestart",lt),s.addEventListener("squeezeend",lt),s.addEventListener("end",tt),s.addEventListener("inputsourceschange",ct),v.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let w=null,B=null,Y=null;v.depth&&(Y=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,w=v.stencil?xi:fi,B=v.stencil?Ls:An);let S={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(S),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new Ke(h.textureWidth,h.textureHeight,{format:ti,type:En,depthTexture:new Qn(h.textureWidth,h.textureHeight,B,void 0,void 0,void 0,void 0,void 0,void 0,w),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let w={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,w),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Ke(m.framebufferWidth,m.framebufferHeight,{format:ti,type:En,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),xt.setContext(s),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ct(J){for(let rt=0;rt<J.removed.length;rt++){let w=J.removed[rt],B=_.indexOf(w);B>=0&&(_[B]=null,A[B].disconnect(w))}for(let rt=0;rt<J.added.length;rt++){let w=J.added[rt],B=_.indexOf(w);if(B===-1){for(let S=0;S<A.length;S++)if(S>=_.length){_.push(w),B=S;break}else if(_[S]===null){_[S]=w,B=S;break}if(B===-1)break}let Y=A[B];Y&&Y.connect(w)}}function st(J,rt){rt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(rt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let rt=J.near,w=J.far;g.texture!==null&&(g.depthNear>0&&(rt=g.depthNear),g.depthFar>0&&(w=g.depthFar)),z.near=b.near=D.near=rt,z.far=b.far=D.far=w,(W!==z.near||Z!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),W=z.near,Z=z.far),z.layers.mask=J.layers.mask|6,D.layers.mask=z.layers.mask&-5,b.layers.mask=z.layers.mask&-3;let B=J.parent,Y=z.cameras;st(z,B);for(let S=0;S<Y.length;S++)st(Y[S],B);z.projectionMatrix.copy(D.projectionMatrix),z.projectionMatrixInverse.copy(D.projectionMatrixInverse),U===null&&J.isPerspectiveCamera&&(U={camera:J,fov:J.fov,zoom:J.zoom}),mt(J,z,B)};function mt(J,rt,w){w===null?J.matrix.copy(rt.matrixWorld):(J.matrix.copy(w.matrixWorld),J.matrix.invert(),J.matrix.multiply(rt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(rt.projectionMatrix),J.projectionMatrixInverse.copy(rt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ir*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(J){l=J,h!==null&&(h.fixedFoveation=J),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(J){return u[J]};let Dt=null;function Bt(J,rt){if(d=rt.getViewerPose(c||o),x=rt,d!==null){let w=d.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let B=!1;w.length!==z.cameras.length&&(z.cameras.length=0,B=!0);for(let I=0;I<w.length;I++){let V=w[I],O=null;if(m!==null)O=m.getViewport(V);else{let ot=f.getViewSubImage(h,V);O=ot.viewport,I===0&&(t.setRenderTargetTextures(M,ot.colorTexture,ot.depthStencilTexture),t.setRenderTarget(M))}let G=C[I];G===void 0&&(G=new Je,G.layers.enable(I),G.viewport=new Ae,C[I]=G),G.matrix.fromArray(V.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(V.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(O.x,O.y,O.width,O.height),I===0&&(z.matrix.copy(G.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),B===!0&&z.cameras.push(G)}let Y=s.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let I=f.getDepthInformation(w[0]);I&&I.isValid&&I.texture&&g.init(I,s.renderState)}if(Y&&Y.includes("camera-access")&&y){t.state.unbindTexture(),f=n.getBinding();for(let I=0;I<w.length;I++){let V=w[I].camera;if(V){let O=u[V];O||(O=new Jr,u[V]=O);let G=f.getCameraImage(V);O.sourceTexture=G}}}}for(let w=0;w<A.length;w++){let B=_[w],Y=A[w];B!==null&&Y!==void 0&&Y.update(B,rt,c||o)}Dt&&Dt(J,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),x=null}let xt=new Gu;xt.setAnimationLoop(Bt),this.setAnimationLoop=function(J){Dt=J},this.dispose=function(){}}},rx=new Se,Qu=new re;Qu.set(-1,0,0,0,1,0,0,0,1);function ox(i,t){function e(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function n(g,u){u.color.getRGB(g.fogColor.value,Uc(i)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function s(g,u,v,E,M){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(g,u):u.isMeshLambertMaterial?(r(g,u),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(g,u),f(g,u)):u.isMeshPhongMaterial?(r(g,u),d(g,u),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(g,u),h(g,u),u.isMeshPhysicalMaterial&&m(g,u,M)):u.isMeshMatcapMaterial?(r(g,u),x(g,u)):u.isMeshDepthMaterial?r(g,u):u.isMeshDistanceMaterial?(r(g,u),y(g,u)):u.isMeshNormalMaterial?r(g,u):u.isLineBasicMaterial?(o(g,u),u.isLineDashedMaterial&&a(g,u)):u.isPointsMaterial?l(g,u,v,E):u.isSpriteMaterial?c(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,e(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===on&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,e(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===on&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,e(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,e(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let v=t.get(u),E=v.envMap,M=v.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(rx.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Qu),g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,g.aoMapTransform))}function o(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform))}function a(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function l(g,u,v,E){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*v,g.scale.value=E*.5,u.map&&(g.map.value=u.map,e(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function c(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function d(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function f(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function h(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function m(g,u,v){g.ior.value=u.ior,u.diffuseRoughness>0&&(g.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=u.diffuseRoughnessMap,e(u.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===on&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.retroreflectivity>0&&(g.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,u){u.matcap&&(g.matcap.value=u.matcap)}function y(g,u){let v=t.get(u).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ax(i,t,e,n){let s={},r={};function o(v,E){let M=E.program;n.uniformBlockBinding(v,M,s[v.id])}function a(v,E){let M=s[v.id];M===void 0&&(x(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",g));let A=E.program;n.updateUBOMapping(v,A);let _=t.render.frame;r[v.id]!==_&&(c(v),r[v.id]=_)}function l(v){let E=i.createBuffer(),M=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],M=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let _=0,p=M.length;_<p;_++){let T=M[_];if(Array.isArray(T))for(let U=0,D=T.length;U<D;U++)d(T[U],_,U,A);else d(T,_,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,E,M,A){if(h(v,E,M,A)===!0){let _=v.__offset,p=v.value;if(Array.isArray(p)){let T=0;for(let U=0;U<p.length;U++){let D=p[U],b=y(D,!0);f(D,v.__data,T),T+=b.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,v.__data)}}function f(v,E,M){typeof v=="number"||typeof v=="boolean"?E[M]=v:v.isMatrix3?(E[M]=v.elements[0],E[M+1]=v.elements[1],E[M+2]=v.elements[2],E[M+3]=0,E[M+4]=v.elements[3],E[M+5]=v.elements[4],E[M+6]=v.elements[5],E[M+7]=0,E[M+8]=v.elements[6],E[M+9]=v.elements[7],E[M+10]=v.elements[8],E[M+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-M),M):v.toArray(E,M)}function h(v,E,M,A){let _=v.value,p=E+"_"+M;if(Array.isArray(_)){A[p]===void 0&&(A[p]=[]);let T=A[p],U=!1;for(let D=0;D<_.length;D++)m(_[D],T,D)===!0&&(U=!0);return U}return m(_,A,p)}function m(v,E,M){if(E[M]===void 0)return typeof v=="number"||typeof v=="boolean"?E[M]=v:ArrayBuffer.isView(v)?E[M]=v.slice():E[M]=v.clone(),!0;{let A=E[M];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return E[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function x(v){let E=v.uniforms,M=0,A=16;for(let p=0,T=E.length;p<T;p++){let U=Array.isArray(E[p])?E[p]:[E[p]];for(let D=0,b=U.length;D<b;D++){let C=U[D],z=Array.isArray(C.value)?C.value:[C.value],W=Array.isArray(E[p])||Array.isArray(C.value),Z=M;for(let tt=0,ct=z.length;tt<ct;tt++){let st=z[tt],mt=y(st,W),Dt=M%A,Bt=Dt%mt.boundary,xt=Dt+Bt;M+=Bt,xt!==0&&A-xt<mt.storage&&(M+=A-xt),tt===0&&(Z=M),M+=mt.storage}let lt=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new lt((M-Z)/Float32Array.BYTES_PER_ELEMENT),C.__offset=Z}}let _=M%A;return _>0&&(M+=A-_),v.__size=M,v.__cache={},this}function y(v,E){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(v){let E=v.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function u(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:u}}var lx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function cx(){return vi===null&&(vi=new lr(lx,16,16,as,Rn),vi.name="DFG_LUT",vi.minFilter=We,vi.magFilter=We,vi.wrapS=ui,vi.wrapT=ui,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var fl=class{constructor(t={}){let{canvas:e=du(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:m=En}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let y=m,g=new Set([Ia,Pa,Ca]),u=new Set([En,An,mr,Ls,Aa,Ra]),v=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,_=null,p=[],T=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,b=!1,C=null,z=null,W=null,Z=null;this._outputColorSpace=bn;let lt=0,tt=0,ct=null,st=-1,mt=null,Dt=new Ae,Bt=new Ae,xt=null,J=new ye(0),rt=0,w=e.width,B=e.height,Y=1,S=null,N=null,I=new Ae(0,0,w,B),V=new Ae(0,0,w,B),O=!1,G=new As,ot=new la,$=!1,bt=!1,Q=new Se,dt=new K,ft=new Ae,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Lt=!1;function at(){return ct===null?Y:1}let F=n;function gt(P,X){return e.getContext(P,X)}let Pt,Kt,Tt,ee,qt,$t,L,R,j,At,wt,Ut,Vt,vt,Mt,zt,Yt,k,pt,H,yt,Rt,It;try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Qt,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),F===null){let X="webgl2";if(F=gt(X,P),F===null)throw gt(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ht()}catch(P){throw e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),ne("WebGLRenderer: "+P.message),P}function Ht(){Pt=new y0(F),Pt.init(),yt=new nx(F,Pt),Kt=new c0(F,Pt,t,yt),Tt=new tx(F,Pt),Kt.reversedDepthBuffer&&h&&Tt.buffers.depth.setReversed(!0),z=F.createFramebuffer(),W=F.createFramebuffer(),Z=F.createFramebuffer(),ee=new b0(F),qt=new kg,$t=new ex(F,Pt,Tt,qt,Kt,yt,ee),L=new v0(D),R=new Sf(F),Rt=new a0(F,R),j=new M0(F,R,ee,Rt),At=new T0(F,j,R,Rt,ee),k=new w0(F,Kt,$t),Mt=new h0(qt),wt=new Bg(D,L,Pt,Kt,Rt,Mt),Ut=new ox(D,qt),Vt=new Hg,vt=new Zg(Pt),Yt=new o0(D,L,Tt,At,x,l),zt=new Qg(D,At,Kt),It=new ax(F,ee,Kt,Tt),pt=new l0(F,Pt,ee),H=new S0(F,Pt,ee),ee.programs=wt.programs,D.capabilities=Kt,D.extensions=Pt,D.properties=qt,D.renderLists=Vt,D.shadowMap=zt,D.state=Tt,D.info=ee}y!==En&&(U=new A0(y,e.width,e.height,a,s,r));let Ct=new th(D,F);this.xr=Ct,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let P=Pt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Pt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(P){P===void 0||P===Y||(Y=P,this.setSize(w,B,!1))},this.getSize=function(P){return P.set(w,B)},this.setSize=function(P,X,nt=!0){if(Ct.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}w=P,B=X,e.width=Math.floor(P*Y),e.height=Math.floor(X*Y),nt===!0&&(e.style.width=P+"px",e.style.height=X+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,P,X)},this.getDrawingBufferSize=function(P){return P.set(w*Y,B*Y).floor()},this.setDrawingBufferSize=function(P,X,nt){w=P,B=X,Y=nt,e.width=Math.floor(P*nt),e.height=Math.floor(X*nt),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,P,X)},this.setEffects=function(P){if(y===En){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let X=0;X<P.length;X++)if(P[X].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(Dt)},this.getViewport=function(P){return P.copy(I)},this.setViewport=function(P,X,nt,et){P.isVector4?I.set(P.x,P.y,P.z,P.w):I.set(P,X,nt,et),Tt.viewport(Dt.copy(I).multiplyScalar(at()).round())},this.getScissor=function(P){return P.copy(V)},this.setScissor=function(P,X,nt,et){P.isVector4?V.set(P.x,P.y,P.z,P.w):V.set(P,X,nt,et),Tt.scissor(Bt.copy(V).multiplyScalar(at()).round())},this.getScissorTest=function(){return O},this.setScissorTest=function(P){Tt.setScissorTest(O=P)},this.setOpaqueSort=function(P){S=P},this.setTransparentSort=function(P){N=P},this.getClearColor=function(P){return P.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor(...arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha(...arguments)},this.clear=function(P=!0,X=!0,nt=!0){let et=0;if(P){let it=!1;if(ct!==null){let kt=ct.texture.format;it=g.has(kt)}if(it){let kt=ct.texture.type,q=u.has(kt),ht=Yt.getClearColor(),St=Yt.getClearAlpha(),_t=ht.r,Gt=ht.g,Ft=ht.b;q?(v[0]=_t,v[1]=Gt,v[2]=Ft,v[3]=St,F.clearBufferuiv(F.COLOR,0,v)):(E[0]=_t,E[1]=Gt,E[2]=Ft,E[3]=St,F.clearBufferiv(F.COLOR,0,E))}else et|=F.COLOR_BUFFER_BIT}X&&(et|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),nt&&(et|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&F.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),C=P},this.dispose=function(){e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),U!==null&&U.dispose(),Yt.dispose(),Vt.dispose(),vt.dispose(),$t.dispose(),qt.dispose(),L.dispose(),At.dispose(),j.dispose(),Rt.dispose(),It.dispose(),wt.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",Ji),Ct.removeEventListener("sessionend",xn),an.stop()};function Qt(P){P.preventDefault(),Lc("WebGLRenderer: Context Lost."),b=!0}function Jt(){Lc("WebGLRenderer: Context Restored."),b=!1;let P=ee.autoReset,X=zt.enabled,nt=zt.autoUpdate,et=zt.needsUpdate,it=zt.type;Ht(),ee.autoReset=P,zt.enabled=X,zt.autoUpdate=nt,zt.needsUpdate=et,zt.type=it}function Nt(P){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function te(P){let X=P.target;X.removeEventListener("dispose",te),Me(X)}function Me(P){Ee(P),qt.remove(P)}function Ee(P){let X=qt.get(P).programs;X!==void 0&&(X.forEach(function(nt){wt.releaseProgram(nt)}),(P.isShaderMaterial||P.isNodeMaterial)&&wt.releaseShaderCache(P))}this.renderBufferDirect=function(P,X,nt,et,it,kt){X===null&&(X=Et);let q=it.isMesh&&it.matrixWorld.determinantAffine()<0,ht=Cl(P,X,nt,et,it);Tt.setMaterial(et,q);let St=nt.index,_t=1;if(et.wireframe===!0){if(St=j.getWireframeAttribute(nt),St===void 0)return;_t=2}let Gt=nt.drawRange,Ft=nt.attributes.position,Ot=Gt.start*_t,jt=(Gt.start+Gt.count)*_t;kt!==null&&(Ot=Math.max(Ot,kt.start*_t),jt=Math.min(jt,(kt.start+kt.count)*_t)),St!==null?(Ot=Math.max(Ot,0),jt=Math.min(jt,St.count)):Ft!=null&&(Ot=Math.max(Ot,0),jt=Math.min(jt,Ft.count));let le=jt-Ot;if(le<0||le===1/0)return;Rt.setup(it,et,ht,nt,St);let he,ge=pt;if(St!==null&&(he=R.get(St),ge=H,ge.setIndex(he)),it.isMesh)et.wireframe===!0?(Tt.setLineWidth(et.wireframeLinewidth*at()),ge.setMode(F.LINES)):ge.setMode(F.TRIANGLES);else if(it.isLine){let Le=et.linewidth;Le===void 0&&(Le=1),Tt.setLineWidth(Le*at()),it.isLineSegments?ge.setMode(F.LINES):it.isLineLoop?ge.setMode(F.LINE_LOOP):ge.setMode(F.LINE_STRIP)}else it.isPoints?ge.setMode(F.POINTS):it.isSprite&&ge.setMode(F.TRIANGLES);if(it.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))ge.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let Le=it._multiDrawStarts,Zt=it._multiDrawCounts,Ve=it._multiDrawCount,ae=St?R.get(St).bytesPerElement:1,sn=qt.get(et).currentProgram.getUniforms();for(let Ye=0;Ye<Ve;Ye++)sn.setValue(F,"_gl_DrawID",Ye),ge.render(Le[Ye]/ae,Zt[Ye])}else if(it.isInstancedMesh)ge.renderInstances(Ot,le,it.count);else if(nt.isInstancedBufferGeometry){let Le=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Zt=Math.min(nt.instanceCount,Le);ge.renderInstances(Ot,le,Zt)}else ge.render(Ot,le)};function Zi(P,X,nt,et){C!==null&&P.isNodeMaterial&&C.setObject(et,P),$===!0&&Mt.setState(P,nt,!1),P.transparent===!0&&P.side===On&&P.forceSinglePass===!1?(P.side=on,P.needsUpdate=!0,se(P,X,et),P.side=rs,P.needsUpdate=!0,se(P,X,et),P.side=On):se(P,X,et)}this.compile=function(P,X,nt=null){nt===null&&(nt=P),C!==null&&C.renderStart(P,X,nt),_=vt.get(nt),_.init(X),T.push(_),nt.traverseVisible(function(it){it.isLight&&it.layers.test(X.layers)&&(_.pushLight(it),it.castShadow&&_.pushShadow(it))}),P!==nt&&P.traverseVisible(function(it){it.isLight&&it.layers.test(X.layers)&&(_.pushLight(it),it.castShadow&&_.pushShadow(it))}),_.setupLights(),C!==null&&C.updateLights(_.state.lightsArray),bt=this.localClippingEnabled,$=Mt.init(this.clippingPlanes,bt),$===!0&&Mt.setGlobalState(this.clippingPlanes,X),C!==null&&zt.render(_.state.shadowsArray,nt,X);let et=new Set;return P.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let kt=it.material;if(kt)if(Array.isArray(kt))for(let q=0;q<kt.length;q++){let ht=kt[q];Zi(ht,nt,X,it),et.add(ht)}else Zi(kt,nt,X,it),et.add(kt)}),_=T.pop(),C!==null&&C.renderEnd(),et},this.compileAsync=function(P,X,nt=null){let et=this.compile(P,X,nt);return new Promise(it=>{function kt(){if(et.forEach(function(q){let St=qt.get(q).currentProgram;(St===void 0||St.isReady())&&et.delete(q)}),et.size===0){it(P);return}setTimeout(kt,10)}Pt.get("KHR_parallel_shader_compile")!==null?kt():setTimeout(kt,10)})};let qn=null;function Oe(P){qn&&qn(P)}function Ji(){an.stop()}function xn(){an.start()}let an=new Gu;an.setAnimationLoop(Oe),typeof self<"u"&&an.setContext(self),this.setAnimationLoop=function(P){qn=P,Ct.setAnimationLoop(P),P===null?an.stop():an.start()},Ct.addEventListener("sessionstart",Ji),Ct.addEventListener("sessionend",xn),this.render=function(P,X){if(X!==void 0&&X.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;C!==null&&C.renderStart(P,X);let nt=Ct.enabled===!0&&Ct.isPresenting===!0,et=U!==null&&(ct===null||nt)&&U.begin(D,ct);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(X),X=Ct.getCamera()),P.isScene===!0&&P.onBeforeRender(D,P,X,ct),_=vt.get(P,T.length),_.init(X),_.state.textureUnits=$t.getTextureUnits(),T.push(_),Q.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?ot.setFromArrayCamera(X):G.setFromProjectionMatrix(Q,Un,X.reversedDepth),bt=this.localClippingEnabled,$=Mt.init(this.clippingPlanes,bt),A=Vt.get(P,p.length),A.init(),p.push(A),this.info.render.frame++,Ct.enabled===!0&&Ct.isPresenting===!0){let q=D.xr.getDepthSensingMesh();q!==null&&ln(q,X,-1/0,D.sortObjects)}ln(P,X,0,D.sortObjects),A.finish(),C!==null&&C.updateLights(_.state.lightsArray),D.sortObjects===!0&&A.sort(S,N),Lt=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,Lt&&Yt.addToRenderList(A,P),this.info.autoReset===!0&&this.info.reset(),$===!0&&Mt.beginShadows();let it=_.state.shadowsArray;if(zt.render(it,P,X),$===!0&&Mt.endShadows(),(et&&U.hasRenderPass())===!1){let q=A.opaque,ht=A.transmissive;if(_.setupLights(),X.isArrayCamera){let St=X.cameras;if(ht.length>0)for(let _t=0,Gt=St.length;_t<Gt;_t++){let Ft=St[_t];ri(q,ht,P,Ft)}Lt&&Yt.render(P);for(let _t=0,Gt=St.length;_t<Gt;_t++){let Ft=St[_t];ze(A,P,Ft,Ft.viewport)}}else ht.length>0&&ri(q,ht,P,X),Lt&&Yt.render(P),ze(A,P,X)}ct!==null&&tt===0&&($t.updateMultisampleRenderTarget(ct),$t.updateRenderTargetMipmap(ct)),et&&U.end(D),P.isScene===!0&&P.onAfterRender(D,P,X),Rt.resetDefaultState(),st=-1,mt=null,T.pop(),T.length>0?(_=T[T.length-1],$t.setTextureUnits(_.state.textureUnits),$===!0&&Mt.setGlobalState(D.clippingPlanes,_.state.camera)):_=null,p.pop(),p.length>0?A=p[p.length-1]:A=null,C!==null&&C.renderEnd()};function ln(P,X,nt,et){if(P.visible===!1)return;if(P.layers.test(X.layers)){if(P.isGroup)nt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(X);else if(P.isLight)_.pushLight(P),P.castShadow&&_.pushShadow(P);else if(P.isSprite){let q=X.isArrayCamera?ot:G;if(!P.frustumCulled||P.intersectsFrustum(q)){et&&ft.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Q);let ht=At.update(P),St=P.material;St.visible&&A.push(P,ht,St,nt,ft.z,null,X)}}else if(P.isMesh||P.isLine||P.isPoints){let q=X.isArrayCamera?ot:G;if(!P.frustumCulled||P.intersectsFrustum(q)){let ht=At.update(P),St=P.material;if(et&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ft.copy(P.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),ft.copy(ht.boundingSphere.center)),ft.applyMatrix4(P.matrixWorld).applyMatrix4(Q)),Array.isArray(St)){let _t=ht.groups;for(let Gt=0,Ft=_t.length;Gt<Ft;Gt++){let Ot=_t[Gt],jt=St[Ot.materialIndex];jt&&jt.visible&&A.push(P,ht,jt,nt,ft.z,Ot,X)}}else St.visible&&A.push(P,ht,St,nt,ft.z,null,X)}}}let kt=P.children;for(let q=0,ht=kt.length;q<ht;q++)ln(kt[q],X,nt,et)}function ze(P,X,nt,et){let{opaque:it,transmissive:kt,transparent:q}=P;_.setupLightsView(nt),$===!0&&Mt.setGlobalState(D.clippingPlanes,nt),et&&Tt.viewport(Dt.copy(et)),it.length>0&&oi(it,X,nt),kt.length>0&&oi(kt,X,nt),q.length>0&&oi(q,X,nt),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function ri(P,X,nt,et){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[et.id]===void 0){let Ot=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[et.id]=new Ke(1,1,{generateMipmaps:!0,type:Ot?Rn:En,minFilter:Fi,samples:Math.max(4,Kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let kt=_.state.transmissionRenderTarget[et.id],q=et.viewport||Dt;kt.setSize(q.z*D.transmissionResolutionScale,q.w*D.transmissionResolutionScale);let ht=D.getRenderTarget(),St=D.getActiveCubeFace(),_t=D.getActiveMipmapLevel();D.setRenderTarget(kt),D.getClearColor(J),rt=D.getClearAlpha(),rt<1&&D.setClearColor(16777215,.5),D.clear(),Lt&&Yt.render(nt);let Gt=D.toneMapping;D.toneMapping=gi;let Ft=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),_.setupLightsView(et),$===!0&&Mt.setGlobalState(D.clippingPlanes,et),oi(P,nt,et),$t.updateMultisampleRenderTarget(kt),$t.updateRenderTargetMipmap(kt),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let jt=0,le=X.length;jt<le;jt++){let he=X[jt],{object:ge,geometry:Le,material:Zt,group:Ve}=he;if(Zt.side===On&&ge.layers.test(et.layers)){let ae=Zt.side;Zt.side=on,Zt.needsUpdate=!0,vo(ge,nt,et,Le,Zt,Ve),Zt.side=ae,Zt.needsUpdate=!0,Ot=!0}}Ot===!0&&($t.updateMultisampleRenderTarget(kt),$t.updateRenderTargetMipmap(kt))}D.setRenderTarget(ht,St,_t),D.setClearColor(J,rt),Ft!==void 0&&(et.viewport=Ft),D.toneMapping=Gt}function oi(P,X,nt){let et=X.isScene===!0?X.overrideMaterial:null;for(let it=0,kt=P.length;it<kt;it++){let q=P[it],{object:ht,geometry:St,group:_t}=q,Gt=q.material;Gt.allowOverride===!0&&et!==null&&(Gt=et),ht.layers.test(nt.layers)&&vo(ht,X,nt,St,Gt,_t)}}function vo(P,X,nt,et,it,kt){C!==null&&it.isNodeMaterial&&C.setObject(P,it),P.onBeforeRender(D,X,nt,et,it,kt),P.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),it.onBeforeRender(D,X,nt,et,P,kt),it.transparent===!0&&it.side===On&&it.forceSinglePass===!1?(it.side=on,it.needsUpdate=!0,D.renderBufferDirect(nt,X,et,it,P,kt),it.side=rs,it.needsUpdate=!0,D.renderBufferDirect(nt,X,et,it,P,kt),it.side=On):D.renderBufferDirect(nt,X,et,it,P,kt),P.onAfterRender(D,X,nt,et,it,kt)}function Xn(P){let X=0;for(let nt of P)nt.texture!==null&&X++;return X}function se(P,X,nt){X.isScene!==!0&&(X=Et);let et=qt.get(P),it=_.state.lights,kt=_.state.shadowsArray,q=it.state.version,ht=wt.getParameters(P,it.state,kt,X,nt,_.state.lightProbeGridArray),St=wt.getProgramCacheKey(ht),_t=et.programs;et.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?X.environment:null,et.fog=X.fog;let Gt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;et.envMap=L.get(P.envMap||et.environment,Gt),et.envMapRotation=et.environment!==null&&P.envMap===null?X.environmentRotation:P.envMapRotation,_t===void 0&&(P.addEventListener("dispose",te),_t=new Map,et.programs=_t,et.programVariants=new Map);let Ft=_t.get(St);if(Ft!==void 0){if(et.currentProgram===Ft&&et.lightsStateVersion===q)return ai(P,ht),Ft}else ht.uniforms=wt.getUniforms(P),C!==null&&P.isNodeMaterial&&C.build(P,nt,ht),P.onBeforeCompile(ht,D),Ft=wt.acquireProgram(ht,St),_t.set(St,Ft),et.uniforms=ht.uniforms;let Ot=et.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ot.clippingPlanes=Mt.uniform),ai(P,ht),et.needsLights=Il(P),et.lightsStateVersion=q,et.needsLights&&(Ot.ambientLightColor.value=it.state.ambient,Ot.sunLights.value=it.state.sun,Ot.sunLightShadows.value=it.state.sunShadow,Ot.directionalLights.value=it.state.directional,Ot.directionalLightShadows.value=it.state.directionalShadow,Ot.spotLights.value=it.state.spot,Ot.spotLightShadows.value=it.state.spotShadow,Ot.rectAreaLights.value=it.state.rectArea,Ot.ltc_1.value=it.state.rectAreaLTC1,Ot.ltc_2.value=it.state.rectAreaLTC2,Ot.pointLights.value=it.state.point,Ot.pointLightShadows.value=it.state.pointShadow,Ot.hemisphereLights.value=it.state.hemi,Ot.sunShadowMatrix.value=it.state.sunShadowMatrix,Ot.sunShadowCascade.value=it.state.sunShadowCascade,Ot.directionalShadowMatrix.value=it.state.directionalShadowMatrix,Ot.spotLightMatrix.value=it.state.spotLightMatrix,Ot.spotLightMap.value=it.state.spotLightMap,Ot.pointShadowMatrix.value=it.state.pointShadowMatrix),et.numLightProbeGrids=Xn(_.state.lightProbeGridArray),et.currentProgram=Ft,et.uniformsList=null,Ft}function xs(P,X,nt,et,it){let kt=qt.get(P),q=kt.currentProgram.id+","+et+","+it,ht=kt.programVariants.get(q);return ht===void 0?(ht=se(P,X,nt),kt.programVariants.set(q,ht)):(kt.currentProgram=ht,kt.uniformsList=null,kt.outputColorSpace=et,kt.toneMapping=it),ht}function Cr(P){if(P.uniformsList===null){let X=P.currentProgram.getUniforms();P.uniformsList=_r.seqWithValue(X.seq,P.uniforms)}return P.uniformsList}function ai(P,X){let nt=qt.get(P);nt.outputColorSpace=X.outputColorSpace,nt.batching=X.batching,nt.batchingColor=X.batchingColor,nt.instancing=X.instancing,nt.instancingColor=X.instancingColor,nt.instancingMorph=X.instancingMorph,nt.skinning=X.skinning,nt.morphTargets=X.morphTargets,nt.morphNormals=X.morphNormals,nt.morphColors=X.morphColors,nt.morphTargetsCount=X.morphTargetsCount,nt.numClippingPlanes=X.numClippingPlanes,nt.numIntersection=X.numClipIntersection,nt.vertexAlphas=X.vertexAlphas,nt.vertexTangents=X.vertexTangents,nt.toneMapping=X.toneMapping}function Cl(P,X,nt,et,it){X.isScene!==!0&&(X=Et),$t.resetTextureUnits();let kt=X.fog,q=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?X.environment:null,ht=ct===null?D.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:ue.workingColorSpace,St=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,_t=L.get(et.envMap||q,St),Gt=et.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,Ft=!!nt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Ot=!!nt.morphAttributes.position,jt=!!nt.morphAttributes.normal,le=!!nt.morphAttributes.color,he=gi;et.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(he=D.toneMapping);let ge=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Le=ge!==void 0?ge.length:0,Zt=qt.get(et),Ve=_.state.lights;if($===!0&&(bt===!0||P!==mt)){let Ce=P===mt&&et.id===st;Mt.setState(et,P,Ce)}let ae=!1,sn=!1;et.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==Ve.state.version||it.isBatchedMesh&&Zt.batching===!1||!it.isBatchedMesh&&Zt.batching===!0||it.isBatchedMesh&&Zt.batchingColor===!0&&it._colorsTexture===null||it.isBatchedMesh&&Zt.batchingColor===!1&&it._colorsTexture!==null||it.isInstancedMesh&&Zt.instancing===!1||!it.isInstancedMesh&&Zt.instancing===!0||it.isSkinnedMesh&&Zt.skinning===!1||!it.isSkinnedMesh&&Zt.skinning===!0||it.isInstancedMesh&&Zt.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&Zt.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&Zt.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&Zt.instancingMorph===!1&&it.morphTexture!==null||Zt.envMap!==_t||et.fog===!0&&Zt.fog!==kt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==Mt.numPlanes||Zt.numIntersection!==Mt.numIntersection)||Zt.vertexAlphas!==Gt||Zt.vertexTangents!==Ft||Zt.morphTargets!==Ot||Zt.morphNormals!==jt||Zt.morphColors!==le||Zt.morphTargetsCount!==Le||Zt.numLightProbeGrids!==Xn(_.state.lightProbeGridArray)?ae=!0:(Zt.outputColorSpace!==ht||Zt.toneMapping!==he)&&(sn=!0):(ae=!0,Zt.__version=et.version);let Ye=Zt.currentProgram;(ae===!0||sn===!0)&&(Ye=sn===!0?xs(et,X,it,ht,he):se(et,X,it),C&&et.isNodeMaterial&&C.onUpdateProgram(et,Ye,Zt));let yo=!1,$i=!1,_s=!1,ve=Ye.getUniforms(),en=Zt.uniforms;if(Tt.useProgram(Ye.program)&&(yo=!0,$i=!0,_s=!0),et.id!==st&&(st=et.id,$i=!0),yo||mt!==P){Tt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),ve.setValue(F,"projectionMatrix",P.projectionMatrix),ve.setValue(F,"viewMatrix",P.matrixWorldInverse);let Ze=ve.map.cameraPosition;Ze!==void 0&&Ze.setValue(F,dt.setFromMatrixPosition(P.matrixWorld)),Kt.logarithmicDepthBuffer&&ve.setValue(F,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&ve.setValue(F,"isOrthographic",P.isOrthographicCamera===!0),mt!==P&&(mt=P,$i=!0,_s=!0)}if(Zt.needsLights&&(Ve.state.sunShadowMap.length>0&&ve.setValue(F,"sunShadowMap",Ve.state.sunShadowMap,$t),Ve.state.directionalShadowMap.length>0&&ve.setValue(F,"directionalShadowMap",Ve.state.directionalShadowMap,$t),Ve.state.spotShadowMap.length>0&&ve.setValue(F,"spotShadowMap",Ve.state.spotShadowMap,$t),Ve.state.pointShadowMap.length>0&&ve.setValue(F,"pointShadowMap",Ve.state.pointShadowMap,$t)),it.isSkinnedMesh){ve.setOptional(F,it,"bindMatrix"),ve.setOptional(F,it,"bindMatrixInverse");let Ce=it.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),ve.setValue(F,"boneTexture",Ce.boneTexture,$t))}it.isBatchedMesh&&(ve.setOptional(F,it,"batchingTexture"),ve.setValue(F,"batchingTexture",it._matricesTexture,$t),ve.setOptional(F,it,"batchingIdTexture"),ve.setValue(F,"batchingIdTexture",it._indirectTexture,$t),ve.setOptional(F,it,"batchingColorTexture"),it._colorsTexture!==null&&ve.setValue(F,"batchingColorTexture",it._colorsTexture,$t));let Yn=nt.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&k.update(it,nt,Ye),($i||Zt.receiveShadow!==it.receiveShadow)&&(Zt.receiveShadow=it.receiveShadow,ve.setValue(F,"receiveShadow",it.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&X.environment!==null&&(en.envMapIntensity.value=X.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=cx()),$i){if(ve.setValue(F,"toneMappingExposure",D.toneMappingExposure),Zt.needsLights&&Pl(en,_s),kt&&et.fog===!0&&Ut.refreshFogUniforms(en,kt),Ut.refreshMaterialUniforms(en,et,Y,B,_.state.transmissionRenderTarget[P.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){let Ce=M,Ze=0;for(let li of _.state.lightProbeGridArray)li.texture!==null&&(Ce.textures[Ze]=li.texture,Ce.min[Ze]=li.boundingBox.min,Ce.max[Ze]=li.boundingBox.max,Ce.resolution[Ze]=li.resolution,Ce.intensity[Ze]=li.intensity,Ze++);for(let li in Ce)Ce[li].length=Ze;en.probesSH.value=Ce.textures,en.probesMin.value=Ce.min,en.probesMax.value=Ce.max,en.probesResolution.value=Ce.resolution,en.probesIntensity.value=Ce.intensity}_r.upload(F,Cr(Zt),en,$t)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(_r.upload(F,Cr(Zt),en,$t),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&ve.setValue(F,"center",it.center),ve.setValue(F,"modelViewMatrix",it.modelViewMatrix),ve.setValue(F,"normalMatrix",it.normalMatrix),ve.setValue(F,"modelMatrix",it.matrixWorld),et.uniformsGroups!==void 0){let Ce=et.uniformsGroups;for(let Ze=0,li=Ce.length;Ze<li;Ze++){let ch=Ce[Ze];It.update(ch,Ye),It.bind(ch,Ye)}}return Ye}function Pl(P,X){P.ambientLightColor.needsUpdate=X,P.sunLights.needsUpdate=X,P.sunLightShadows.needsUpdate=X,P.directionalLights.needsUpdate=X,P.directionalLightShadows.needsUpdate=X,P.pointLights.needsUpdate=X,P.pointLightShadows.needsUpdate=X,P.spotLights.needsUpdate=X,P.spotLightShadows.needsUpdate=X,P.rectAreaLights.needsUpdate=X,P.hemisphereLights.needsUpdate=X}function Il(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return lt},this.getActiveMipmapLevel=function(){return tt},this.getRenderTarget=function(){return ct},this.setRenderTargetTextures=function(P,X,nt){let et=qt.get(P);et.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),qt.get(P.texture).__webglTexture=X,qt.get(P.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:nt,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,X){let nt=qt.get(P);nt.__webglFramebuffer=X,nt.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(P,X=0,nt=0){ct=P,lt=X,tt=nt;let et=null,it=!1,kt=!1;if(P){let ht=qt.get(P);if(ht.__useDefaultFramebuffer!==void 0){Tt.bindFramebuffer(F.FRAMEBUFFER,ht.__webglFramebuffer),Dt.copy(P.viewport),Bt.copy(P.scissor),xt=P.scissorTest,Tt.viewport(Dt),Tt.scissor(Bt),Tt.setScissorTest(xt),st=-1;return}else if(ht.__webglFramebuffer===void 0)$t.setupRenderTarget(P);else if(ht.__hasExternalTextures)$t.rebindTextures(P,qt.get(P.texture).__webglTexture,qt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Gt=P.depthTexture;if(ht.__boundDepthTexture!==Gt){if(Gt!==null&&qt.has(Gt)&&(P.width!==Gt.image.width||P.height!==Gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(P)}}let St=P.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(kt=!0);let _t=qt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(_t[X])?et=_t[X][nt]:et=_t[X],it=!0):P.samples>0&&$t.useMultisampledRTT(P)===!1?et=qt.get(P).__webglMultisampledFramebuffer:Array.isArray(_t)?et=_t[nt]:et=_t,Dt.copy(P.viewport),Bt.copy(P.scissor),xt=P.scissorTest}else Dt.copy(I).multiplyScalar(Y).round(),Bt.copy(V).multiplyScalar(Y).round(),xt=O;if(nt!==0&&(et=z),Tt.bindFramebuffer(F.FRAMEBUFFER,et)&&Tt.drawBuffers(P,et),Tt.viewport(Dt),Tt.scissor(Bt),Tt.setScissorTest(xt),it){let ht=qt.get(P.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+X,ht.__webglTexture,nt)}else if(kt){let ht=X;for(let St=0;St<P.textures.length;St++){let _t=qt.get(P.textures[St]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+St,_t.__webglTexture,nt,ht)}}else if(P!==null&&nt!==0){let ht=qt.get(P.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ht.__webglTexture,nt)}st=-1};function Pr(P){let X=qt.get(P);return(X.__readFormat!==P.format||X.__readType!==P.type)&&(X.__readFormat=P.format,X.__readType=P.type,X.__formatReadable=Kt.textureFormatReadable(P.format),X.__typeReadable=Kt.textureTypeReadable(P.type)),X}this.readRenderTargetPixels=function(P,X,nt,et,it,kt,q,ht=0){if(!(P&&P.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=qt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&q!==void 0&&(St=St[q]),Array.isArray(St)&&(St=St[0]),St){let _t=Tt.getBoundFramebuffer(F.READ_FRAMEBUFFER);Tt.bindFramebuffer(F.READ_FRAMEBUFFER,St);try{let Gt=P.textures[ht],Ft=Gt.format,Ot=Gt.type;P.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ht);let jt=Pr(Gt);if(jt.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(jt.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=P.width-et&&nt>=0&&nt<=P.height-it&&F.readPixels(X,nt,et,it,yt.convert(Ft),yt.convert(Ot),kt)}finally{Tt.bindFramebuffer(F.READ_FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(P,X,nt,et,it,kt,q,ht=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=qt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&q!==void 0&&(St=St[q]),Array.isArray(St)&&(St=St[0]),St)if(X>=0&&X<=P.width-et&&nt>=0&&nt<=P.height-it){let _t=Tt.getBoundFramebuffer(F.READ_FRAMEBUFFER);Tt.bindFramebuffer(F.READ_FRAMEBUFFER,St);let Gt=P.textures[ht],Ft=Gt.format,Ot=Gt.type;P.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ht);let jt=Pr(Gt);if(jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,le),F.bufferData(F.PIXEL_PACK_BUFFER,kt.byteLength,F.STREAM_READ),F.readPixels(X,nt,et,it,yt.convert(Ft),yt.convert(Ot),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),Tt.bindFramebuffer(F.READ_FRAMEBUFFER,_t);let he=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await pu(F,he,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,le),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,kt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(le),F.deleteSync(he),kt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,X=null,nt=0){let et=Math.pow(2,-nt),it=Math.floor(P.image.width*et),kt=Math.floor(P.image.height*et),q=X!==null?X.x:0,ht=X!==null?X.y:0;$t.setTexture2D(P,0),Tt.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,nt,0,0,q,ht,it,kt),Tt.unbindTexture()},this.copyTextureToTexture=function(P,X,nt=null,et=null,it=0,kt=0){let q,ht,St,_t,Gt,Ft,Ot,jt,le,he=P.isCompressedTexture?P.mipmaps[kt]:P.image;if(nt!==null)q=nt.max.x-nt.min.x,ht=nt.max.y-nt.min.y,St=nt.isBox3?nt.max.z-nt.min.z:1,_t=nt.min.x,Gt=nt.min.y,Ft=nt.isBox3?nt.min.z:0;else{let ve=Math.pow(2,-it);q=Math.floor(P.width*ve),ht=Math.floor(P.height*ve),P.isDataArrayTexture?St=he.depth:P.isData3DTexture?St=Math.floor(he.depth*ve):St=1,_t=0,Gt=0,Ft=0}et!==null?(Ot=et.x,jt=et.y,le=et.z):(Ot=0,jt=0,le=0);let ge=yt.convert(X.format),Le=yt.convert(X.type),Zt;X.isData3DTexture?($t.setTexture3D(X,0),Zt=F.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?($t.setTexture2DArray(X,0),Zt=F.TEXTURE_2D_ARRAY):($t.setTexture2D(X,0),Zt=F.TEXTURE_2D),Tt.activeTexture(F.TEXTURE0),Tt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,X.flipY),Tt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Tt.pixelStorei(F.UNPACK_ALIGNMENT,X.unpackAlignment);let Ve=Tt.getParameter(F.UNPACK_ROW_LENGTH),ae=Tt.getParameter(F.UNPACK_IMAGE_HEIGHT),sn=Tt.getParameter(F.UNPACK_SKIP_PIXELS),Ye=Tt.getParameter(F.UNPACK_SKIP_ROWS),yo=Tt.getParameter(F.UNPACK_SKIP_IMAGES);Tt.pixelStorei(F.UNPACK_ROW_LENGTH,he.width),Tt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,he.height),Tt.pixelStorei(F.UNPACK_SKIP_PIXELS,_t),Tt.pixelStorei(F.UNPACK_SKIP_ROWS,Gt),Tt.pixelStorei(F.UNPACK_SKIP_IMAGES,Ft);let $i=P.isDataArrayTexture||P.isData3DTexture,_s=X.isDataArrayTexture||X.isData3DTexture;if(P.isDepthTexture){let ve=qt.get(P),en=qt.get(X),Yn=qt.get(ve.__renderTarget),Ce=qt.get(en.__renderTarget);Tt.bindFramebuffer(F.READ_FRAMEBUFFER,Yn.__webglFramebuffer),Tt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ze=0;Ze<St;Ze++)$i&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,qt.get(P).__webglTexture,it,Ft+Ze),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,qt.get(X).__webglTexture,kt,le+Ze)),F.blitFramebuffer(_t,Gt,_t+q,Gt+ht,Ot,jt,Ot+q,jt+ht,F.DEPTH_BUFFER_BIT,F.NEAREST);Tt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(it!==0||P.isRenderTargetTexture||qt.has(P)){let ve=qt.get(P),en=qt.get(X);Tt.bindFramebuffer(F.READ_FRAMEBUFFER,W),Tt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Z);for(let Yn=0;Yn<St;Yn++)$i?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ve.__webglTexture,it,Ft+Yn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ve.__webglTexture,it),_s?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,en.__webglTexture,kt,le+Yn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,en.__webglTexture,kt),it!==0?F.blitFramebuffer(_t,Gt,_t+q,Gt+ht,Ot,jt,Ot+q,jt+ht,F.COLOR_BUFFER_BIT,F.NEAREST):_s?F.copyTexSubImage3D(Zt,kt,Ot,jt,le+Yn,_t,Gt,q,ht):F.copyTexSubImage2D(Zt,kt,Ot,jt,_t,Gt,q,ht);Tt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else _s?P.isDataTexture||P.isData3DTexture?F.texSubImage3D(Zt,kt,Ot,jt,le,q,ht,St,ge,Le,he.data):X.isCompressedArrayTexture?F.compressedTexSubImage3D(Zt,kt,Ot,jt,le,he.width,he.height,St,ge,he.data):F.texSubImage3D(Zt,kt,Ot,jt,le,q,ht,St,ge,Le,he):P.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,kt,Ot,jt,q,ht,ge,Le,he.data):P.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,kt,Ot,jt,he.width,he.height,ge,he.data):F.texSubImage2D(F.TEXTURE_2D,kt,Ot,jt,q,ht,ge,Le,he);Tt.pixelStorei(F.UNPACK_ROW_LENGTH,Ve),Tt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ae),Tt.pixelStorei(F.UNPACK_SKIP_PIXELS,sn),Tt.pixelStorei(F.UNPACK_SKIP_ROWS,Ye),Tt.pixelStorei(F.UNPACK_SKIP_IMAGES,yo),kt===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&F.generateMipmap(Zt),Tt.unbindTexture()},this.initRenderTarget=function(P){qt.get(P).__webglFramebuffer===void 0&&$t.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?$t.setTextureCube(P,0):P.isData3DTexture?$t.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?$t.setTexture2DArray(P,0):$t.setTexture2D(P,0),Tt.unbindTexture()},this.resetState=function(){lt=0,tt=0,ct=null,Tt.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var Fe=4,kn=22,Mr=i=>Array.from({length:i},()=>new Ae),hx=new K(.02,.27,-1).normalize(),eh=new K(-.55,.62,-.42).normalize(),_e={uTime:{value:0},uPx:{value:1},uFog:{value:1},uLM:{value:Array.from({length:Fe},()=>new Se)},uLP:{value:Mr(Fe)},uLD:{value:Mr(Fe)},uLS:{value:Mr(Fe)},uLW:{value:Mr(Fe)},uXP:{value:Mr(kn)},uXD:{value:Mr(kn)},uShadow:{value:null},uMoonMap:{value:null},uMoonM:{value:new Se},uMoonL:{value:eh},uMoon:{value:hx},uRefl:{value:null},uReflM:{value:new Se},uSigns:{value:null}},Sr=`
float h1(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
float h2(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y); }
float fbm(vec2 p){ return vn(p)*.5+vn(p*2.03+7.)*.27+vn(p*4.1+3.)*.15+vn(p*8.3)*.08; }`,gl=`
uniform mat4 uLM[${Fe}]; uniform vec4 uLP[${Fe}],uLD[${Fe}],uLS[${Fe}],uLW[${Fe}];
uniform highp sampler2DShadow uShadow;
float beamS(int i,vec3 P,out vec3 l,float slat){ // cone, falloff and blinds, before shadows
  vec3 L=uLP[i].xyz-P; float r=length(L); l=L/r; if(r>uLS[i].y) return 0.;
  float c=dot(-l,uLD[i].xyz), e=smoothstep(uLD[i].w,mix(uLD[i].w,1.,.45),c), a=1.-r/uLS[i].y;
  if(uLS[i].z>.5){ // the lamp stands inside a room; its light passes the slats of a blind
    float k=(uLW[i].x-uLP[i].x)/(P.x-uLP[i].x); if(k<=0.||k>1.) return 0.; vec3 q=mix(uLP[i].xyz,P,k)-uLW[i].xyz; float soft=.02+.012*r;
    e=smoothstep(uLW[i].w+soft,uLW[i].w-soft,abs(q.z))*smoothstep(.85+soft,.85-soft,abs(q.y));
    float s=abs(fract(q.y*9.4)-.5)*2.; e*=mix(.5,smoothstep(.40,.60,s),exp(-r*.022)*slat); }
  return uLP[i].w*e*a*a/(1.+r*r*.035); }
float beam(int i,vec3 P,out vec3 l){ return beamS(i,P,l,1.); }
float shade(int i,vec3 P){ vec4 q=uLM[i]*vec4(P,1.); if(q.w<=0.) return 1.; q.xyz/=q.w; vec2 o=vec2(.5/2048.);
  return .25*(texture(uShadow,q.xyz+vec3(o.x,o.y,0.))+texture(uShadow,q.xyz+vec3(-o.x,o.y*2.,0.))+texture(uShadow,q.xyz+vec3(o.x*2.,-o.y,0.))+texture(uShadow,q.xyz+vec3(-o.x,-o.y,0.))); }`,td=`
// Distance to the nearest stroke of one family, at a spacing that is constant on screen.
float strokes(vec2 p,float ang,float gap,float seed){
  vec2 D=vec2(cos(ang),sin(ang)); float d=dot(p,D), e=dot(p,vec2(-D.y,D.x));
  float f=max(length(vec2(dFdx(d),dFdy(d))),1e-5)*gap*uPx, l=log2(f), s=exp2(floor(l)), b=fract(l);
  d+=(vn(vec2(e*1.7,d*.6)+seed)-.5)*.030+(vn(vec2(e*.35,d*.2)+seed)-.5)*.10;
  float x=d/s, ev=abs(x-2.*floor(x*.5+.5))*s, od=abs(x-1.-2.*floor((x-1.)*.5+.5))*s, u=.5*f;
  float n=floor(x*.5+.5), m=floor((x-1.)*.5+.5)+.37;
  float pe=(vn(vec2(e/s*.055,n*7.7+seed))-.5)*.5, po=(vn(vec2(e/s*.055,m*7.7+seed))-.5)*.5;
  return min(ev/u+pe,od/u+b+po); }
float hatch(vec2 p){
  return max(max(.97-1.12*strokes(p,.86,6.2,1.),.60-.80*strokes(p,2.27,6.6,5.)),.27-.30*strokes(p,1.62,5.4,9.)); }`,ed=`
attribute vec2 aM; out vec3 vP,vW,vN,vL; out vec2 vUv; flat out vec2 vM;
void main(){ vP=position; vL=normal; vUv=uv; vM=aM; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=mat3(modelMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*w; }`,nd=`
precision highp float; layout(location=0) out vec4 o0; layout(location=1) out vec4 o1;
in vec3 vP,vW,vN,vL; in vec2 vUv; flat in vec2 vM;
uniform float uTime,uPx,uFog; uniform vec4 uXP[${kn}],uXD[${kn}]; uniform highp sampler2DShadow uMoonMap; uniform mat4 uMoonM,uReflM; uniform vec3 uMoonL,uMoon; uniform sampler2D uRefl,uSigns;
${Sr}${gl}${td}
float rule(float x,float w){ float f=fwidth(x); return smoothstep(w+f,w,abs(fract(x+.5)-.5))*smoothstep(.55,.12,f); } // a pen line at every whole number
float fogTone(vec3 d){ return .05+.17*exp(-max(d.y,0.)*5.5)+.05*pow(max(dot(d,uMoon),0.),14.); }
void main(){
  vec3 N=normalize(vN), V=cameraPosition-vW; float dist=length(V); V/=dist; if(dot(N,V)<0.&&!gl_FrontFacing) N=-N;
  int m=int(vM.x+.5); float s=vM.y; vec3 an=abs(vL); vec2 p=an.y>max(an.x,an.z)?vP.xz:an.x>an.z?vP.zy:vP.xy;
  float alb=s, line=0., emit=0., wet=0., spec=.0; vec3 bump=vec3(0.);
  if(m==1){ // brick: only some of the courses are drawn, the way a pen would suggest them
    vec2 q=p*vec2(4.1,11.); q.x+=.5*mod(floor(q.y),2.); vec2 c=floor(q); float r=h2(c+s*31.); alb=.44+.20*s+(r-.5)*.26;
    float show=smoothstep(.40,.62,vn(p*.55+s*9.)+.20*r); line=max(rule(q.y,.055),rule(q.x,.035)*step(.25,r))*show; alb*=.80+.35*fbm(p*.25+s*7.);
  } else if(m==2){ vec2 q=p*vec2(.9,2.1); q.x+=.5*mod(floor(q.y),2.); alb=.66+.16*(h2(floor(q))-.5)+.1*s; line=max(rule(q.y,.012),rule(q.x,.007))*.8; alb*=.72+.45*fbm(p*vec2(.7,.12)); }
  else if(m==3||m==8){ // windows
    vec2 q=vUv; float f=fwidth(q.x)+fwidth(q.y), r=h1(s*917.), lit=m==8?1.:step(.80,r), k=h1(s*331.);
    float edge=max(smoothstep(.055+f,.055,min(q.x,1.-q.x)),smoothstep(.035+f,.035,min(q.y,1.-q.y))), bar=smoothstep(.026+f,.026,abs(q.y-.52)), mull=k>.45?smoothstep(.02+f,.02,abs(q.x-.5)):0.;
    float glass=.03+.10*smoothstep(.1,.0,abs(fract(q.x*.8+q.y*.55+k)-.5)-.06)*step(.4,k)+.04*q.y;
    float slat=m==8?smoothstep(.16,.30,abs(fract(q.y*13.)-.5)):k<.55?mix(.35,1.,smoothstep(.25,.5,abs(fract(q.y*(m==8?15.:11.))-.5))):1.-.75*smoothstep(.20,.27,abs(q.x-.5)+.08*(1.-q.y)-.02*sin(q.y*21.));
    slat=mix(slat,.62,smoothstep(.25,.6,f*11.)); float man=m==3&&k>.80?smoothstep(.0,.02,min(length((q-vec2(.42,.40))*vec2(1.,1.9))-.12,max(abs(q.x-.42)-.2,q.y-.27))):1.;
    float shut=step(q.y,.98-.35*k); emit=lit*(m==8?1.5:1.05)*slat*man+(1.-lit)*glass; emit=lit>.5?emit:mix(.20,emit,shut); alb=.05; spec=.5*(1.-lit);
    float fr=max(edge,max(bar,mull)); emit*=1.-fr; alb=mix(alb,.42,fr); line=fr>.5?0.:smoothstep(.02+f*2.,.0,min(min(q.x-.055,.945-q.x),min(q.y-.035,.965-q.y)))*.9; }
  else if(m==4){ // shop windows
    vec2 q=vUv; float f=fwidth(q.x)+fwidth(q.y), k=h1(s*77.), on=step(.42,k); float e=max(smoothstep(.02+f,.02,min(q.x,1.-q.x)),smoothstep(.03+f,.03,min(q.y,1.-q.y))), t=smoothstep(.012+f,.012,abs(q.y-.76));
    float g=floor(q.x*9.), gh=.10+.30*h1(g+s*50.), goods=step(q.y,gh)*step(.14,abs(fract(q.x*9.)-.5)+.32*step(.5,h1(g*3.+s)))*step(abs(fract(q.x*9.)-.5),.40);
    emit=on*(.62+.55*smoothstep(.1,.9,q.y))*(1.-.85*goods)+(1.-on)*(.04+.09*smoothstep(.10,.0,abs(fract(q.x*1.2+q.y*.4+k)-.5)-.05)); emit*=1.-max(e,t); alb=.10; spec=.6; }
  else if(m==5){ float t=texture(uSigns,vUv).r, fl=s>.9?step(.12,h1(floor(uTime*11.)))*.35+.65:1.; emit=t*1.5*fl; alb=.07; }
  else if(m==6){ // car body; vUv holds place along the car and height
    float g=step(1.02,vUv.y)*step(vUv.y,1.36)*step(-1.28,vUv.x)*step(vUv.x,.62)*step(.045,abs(vUv.x+.28))*step(.5,abs(vL.x)); g=max(g,step(1.02,vUv.y)*step(vUv.y,1.35)*step(.55,abs(vL.z))*step(abs(vP.y-vP.y),1.));
    alb=mix(s,.02,g); spec=.55; emit=g*.10*smoothstep(.1,.0,abs(fract(vUv.x*1.1+vUv.y*.9)-.5)-.1); line=smoothstep(.02,.008,abs(vUv.y-.93))+smoothstep(.02,.008,abs(vUv.x+.28))*step(.45,vUv.y); }
  else if(m==7){ emit=s; alb=0.; }
  else if(m==9){ // wet Belgian block
    vec2 q=vW.xz; p=q; bool av=abs(q.x-74.*floor(q.x/74.+.5))<7.; vec2 c=av?q.yx*vec2(4.4,7.6):q*vec2(4.4,7.6); c.x+=.5*mod(floor(c.y),2.)+.12*h1(floor(c.y)); c+=.10*(vec2(vn(q*2.3),vn(q*2.3+9.))-.5);
    vec2 id=floor(c), f=fract(c)-.5; float r=h2(id), w=fwidth(c.x)+fwidth(c.y), far=smoothstep(1.1,.35,w); vec2 a=abs(f)*2.; float gap=smoothstep(.72,1.,max(a.x*a.x,a.y*a.y)+.10*r);
    line=gap*far*.95; alb=.20+.24*r*far; bump=vec3(f.x,0.,f.y)*.42*far+vec3(r-.5,0.,h2(id+3.)-.5)*.16*far; if(av) bump=bump.zyx;
    float g=vn(q*.33)*.65+vn(q*1.1+5.)*.35+.07*step(abs(mod(q.x,74.)-37.),3.3); wet=smoothstep(.56,.63,g); bump*=1.-.94*wet; line*=1.-.9*wet; alb=mix(alb,.10,wet); wet=.20+.80*wet; spec=1.;
    if(av){ float rx=abs(abs(q.x-74.*floor(q.x/74.+.5))-3.), t=min(abs(rx-.72),99.); float k=smoothstep(.07+fwidth(q.x),.07,t); alb=mix(alb,.75,k); line=mix(line,smoothstep(.10,.07,t)*.0,k); bump*=1.-k; } }
  else if(m==10){ vec2 q=p/vec2(1.5); line=max(rule(q.x,.012),rule(q.y,.012)); float r=h2(floor(q)); alb=.50+.14*(r-.5); alb*=.75+.5*fbm(p*.9); wet=.10+.45*smoothstep(.60,.70,vn(p*.6+20.)); spec=.6; bump=vec3(vn(p*7.)-.5,0.,vn(p*7.+4.)-.5)*.05; if(an.y<.5) alb=.62; }
  else if(m==11){ alb=.42+.2*(h1(floor(p.y*6.)+s*9.)-.5); line=rule(p.y*6.,.05); }
  else if(m==12){ alb=mix(.16,.85,step(.5,fract(vUv.x*s))); }

  vec3 n=normalize(N+bump);
  // light
  vec4 mq=uMoonM*vec4(vW+N*.08,1.); float mo=max(dot(n,uMoonL),0.); if(mo>0.&&all(lessThan(abs(mq.xy-.5),vec2(.5)))) mo*=texture(uMoonMap,vec3(mq.xy,mq.z-.0006));
  float lum=.10+.04*n.y+mo*.34, gl=0.; vec3 l;
  for(int i=0;i<${Fe};i++){ float b=beam(i,vW,l); if(b<.002) continue; float nl=dot(N,l), sh=nl>0.||m==0?mix(1.,shade(i,vW+N*(.035+.02*(1.-nl))),uLS[i].x):0.; lum+=b*sh*max(dot(n,l)*.9+.1*step(0.,nl),0.); if(spec>0.) gl+=b*sh*pow(max(dot(n,normalize(l+V)),0.),38.)*spec*2.2; }
  for(int i=0;i<${kn};i++){ vec3 L=uXP[i].xyz-vW; float r=dot(L,L), R=uXD[i].y; if(r>R*R) continue; r=sqrt(r); l=L/r; float a=1.-r/R, b=uXP[i].w*a*a/(1.+r*r*.035)*(uXD[i].x>.5?smoothstep(.30,.72,l.y):1.);
    lum+=b*max(dot(n,l),0.); if(spec>0.) gl+=b*pow(max(dot(n,normalize(l+V)),0.),38.)*spec*2.2; }
  float tone=alb*lum*1.25+emit+gl; if(m==13) tone+=pow(1.-max(dot(N,V),0.),2.6)*(.24+.55*lum);
  if(wet>0.&&an.y>.5){ vec4 q=uReflM*vec4(vW.x,0.,vW.z,1.); vec2 uv=q.xy/q.w+bump.xz*vec2(.10,.30); float fr=.25+.75*pow(1.-max(V.y,0.),3.); tone+=min(texture(uRefl,uv).r,1.6)*wet*fr*.85; }
  vec3 dir=-V; float fog=1.-exp(-pow(dist*uFog/118.,1.7)); tone=mix(tone,fogTone(dir),fog*(1.-.45*min(emit,1.))); line*=1.-fog;
  o0=vec4(tone,hatch(p),line,fog); o1=vec4(N,dist);
}`,xl=new rn({glslVersion:_i,uniforms:_e,vertexShader:ed,fragmentShader:nd}),zi=new rn({glslVersion:_i,uniforms:_e,vertexShader:ed,fragmentShader:nd,side:On});function id(){let i=new Ie(new Kr(900,48,32),new rn({glslVersion:_i,uniforms:_e,side:on,depthWrite:!1,vertexShader:"out vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position=p.xyww; }",fragmentShader:`precision highp float; layout(location=0) out vec4 o0; layout(location=1) out vec4 o1; in vec3 vD; uniform vec3 uMoon; uniform float uTime,uPx;
    ${Sr}${td}
    float tower(vec2 q,float x,float w,float h){ return step(abs(q.x-x),w)*step(q.y,h); }
    float line(vec2 q,float seed,float w,float base,float amp){ float i=floor(q.x/w), r=h1(i*1.7+seed); return step(q.y,base+amp*r*r+.02*step(.6,h1(i+seed*3.))*step(abs(fract(q.x/w)-.5),.25)); }
    void main(){ vec3 d=normalize(vD); float a=atan(d.x,-d.z), y=d.y/length(d.xz); vec2 q=vec2(a,y);
      float md=acos(clamp(dot(d,uMoon),-1.,1.));
      vec2 c=vec2(a*2.2,y*5.5)+vec2(uTime*.006,0.); float cl=fbm(c+1.6*vec2(fbm(c*1.3+3.),fbm(c*1.1+8.)));
      float t=.05+.17*exp(-max(y,0.)*5.5); t+=.20*smoothstep(.42,.70,cl)*exp(-max(y,0.)*1.1); t+=.34*exp(-md*13.)*(.35+smoothstep(.62,.40,cl))+.05*exp(-md*3.5);
      float disc=smoothstep(.0445,.0425,md); t=mix(t,1.55-.38*smoothstep(.45,.62,vn(d.xy*70.)),disc*smoothstep(.74,.55,cl));
      // skyline: far rank, then the two famous spires, then a nearer rank
      float far=line(q,3.,.045,.05,.17), es=max(max(tower(q,.17,.030,.19),tower(q,.17,.020,.265)),max(tower(q,.17,.009,.30),step(abs(q.x-.17),.0022)*step(q.y,.35)));
      float cx=q.x+.27, ch=max(tower(q,-.27,.022,.20),step(abs(cx),.020*pow(max(1.-(y-.20)/.12,0.),.8))*step(.2,y)*step(y,.32)); ch=max(ch,step(abs(cx),.0014)*step(y,.37));
      float s2=max(es,ch); vec2 w=fract(q*vec2(230.,170.)); float win=step(.80,h2(floor(q*vec2(230.,170.))))*step(abs(w.x-.5),.24)*step(abs(w.y-.5),.3);
      t=mix(t,.20,far*.7); t=mix(t,.125+win*.75,s2); float near=line(q,11.,.07,.02,.10); t=mix(t,.10+win*.55,near);
      if(y<0.) t=.2;
      vec2 p=vec2(a*14.+.4*sin(y*9.),y*26.); float H=hatch(p*.5);
      float ink=smoothstep(.0045,.002,abs(md-.0385))*0.;
      o0=vec4(t,H,ink,1.); o1=vec4(-d,900.); }`}));return i.frustumCulled=!1,i.renderOrder=9,i}function sd(i=260){let t=new Qr;t.setAttribute("position",new De([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);let e=new cr(new Float32Array(i*4),4),n=new cr(new Float32Array(i*4),4);t.setAttribute("aP",e),t.setAttribute("aQ",n),e.usage=n.usage=Ic;let s=new Ie(t,new rn({glslVersion:_i,uniforms:_e,transparent:!0,depthWrite:!1,blending:wa,blendSrc:Is,blendDst:Is,blendSrcAlpha:Is,blendDstAlpha:Is,vertexShader:`attribute vec4 aP,aQ; out vec2 vU; out vec3 vA; out float vB; ${gl} uniform vec4 uXP[${kn}],uXD[${kn}];
      void main(){ vec3 c=aP.xyz, V=normalize(cameraPosition-c), R=normalize(cross(vec3(0,1,0),V)), T=cross(V,R); float d=distance(cameraPosition,c); vU=position.xy; vA=vec3(aQ.xyz); vB=1.;
        if(aQ.y>.5){ vB=.10; vec3 l; for(int i=0;i<${Fe};i++) vB+=beam(i,c,l)*.8; for(int i=0;i<${kn};i++){ float r=distance(uXP[i].xyz,c); if(r<uXD[i].y) vB+=uXP[i].w*.35*pow(1.-r/uXD[i].y,2.); } vB=min(vB,1.6)*smoothstep(.6,2.2,d); }
        else c+=V*min(.45,d*.2);
        vec2 q=position.xy; if(aQ.y>.5){ float s=sin(aQ.w),k=cos(aQ.w); q=mat2(k,s,-s,k)*q; } vB*=exp(-pow(d/150.,2.));
        gl_Position=projectionMatrix*viewMatrix*vec4(c+(R*q.x+T*q.y)*aP.w,1.); }`,fragmentShader:`precision highp float; layout(location=0) out vec4 o0; layout(location=1) out vec4 o1; in vec2 vU; in vec3 vA; in float vB; ${Sr}
      void main(){ float r=length(vU), t; if(r>1.) discard; if(vA.y<.5) t=pow(1.-r,2.6)*vA.x+smoothstep(.16,.0,r)*vA.x*.6;
        else { float n=fbm(vU*1.6+vA.z*37.); t=smoothstep(1.,.15,r)*smoothstep(.36,.66,n+.12*(1.-r))*vA.x; }
        o0=vec4(t*vB,0.,0.,0.); o1=vec4(0.); }`}));s.frustumCulled=!1,s.renderOrder=20;let r=0;return{mesh:s,begin(){r=0},add(o,a,l,c,d,f=0,h=0,m=0){r>=i||(e.setXYZW(r,o,a,l,c),n.setXYZW(r,d,f,h,m),r++)},end(){t.instanceCount=r,e.needsUpdate=n.needsUpdate=!0}}}var _l=i=>()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},ut={plain:0,brick:1,stone:2,window:3,shop:4,sign:5,car:6,glow:7,blinds:8,cobble:9,walk:10,wood:11,awning:12,figure:13},Vn=new K,br=new K,Bi=new K,ei=new K,Cn=class{constructor(){this.p=[],this.n=[],this.u=[],this.m=[],this.t=null}at(t=0,e=0,n=0,s=0){return this.t={x:t,y:e,z:n,c:Math.cos(s),s:Math.sin(s)},this}v(t,e,n,s,r,o,a,l,c,d){let f=this.t;f&&([t,n]=[t*f.c+n*f.s+f.x,-t*f.s+n*f.c+f.z],e+=f.y,[s,o]=[s*f.c+o*f.s,-s*f.s+o*f.c]),this.p.push(t,e,n),this.n.push(s,r,o),this.u.push(a,l),this.m.push(c,d)}quad(t,e,n,s,r,o=0,a=[0,0,1,1]){Vn.set(...t),br.set(...e).sub(Vn),Bi.set(...s).sub(Vn),ei.crossVectors(br,Bi).normalize();let{x:l,y:c,z:d}=ei,f=[[t,a[0],a[1]],[e,a[2],a[1]],[n,a[2],a[3]],[s,a[0],a[3]]];for(let h of[0,1,2,0,2,3]){let[m,x,y]=f[h];this.v(m[0],m[1],m[2],l,c,d,x,y,r,o)}return this}box(t,e,n,s,r,o,a=0,l=.4,c=""){t>s&&([t,s]=[s,t]),n>o&&([n,o]=[o,n]);let d=(f,...h)=>c.includes(f)||this.quad(...h,a,l);return d("e",[s,e,o],[s,e,n],[s,r,n],[s,r,o]),d("w",[t,e,n],[t,e,o],[t,r,o],[t,r,n]),d("s",[t,e,o],[s,e,o],[s,r,o],[t,r,o]),d("n",[s,e,n],[t,e,n],[t,r,n],[s,r,n]),d("t",[t,r,o],[s,r,o],[s,r,n],[t,r,n]),d("b",[t,e,n],[s,e,n],[s,e,o],[t,e,o]),this}bar(t,e,n,s=0,r=.1){Vn.set(...e).sub(br.set(...t)).normalize(),Bi.set(Math.abs(Vn.y)>.9?1:0,Math.abs(Vn.y)>.9?0:1,0).cross(Vn).normalize(),ei.crossVectors(Vn,Bi);let o=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([l,c])=>[(Bi.x*l+ei.x*c)*n,(Bi.y*l+ei.y*c)*n,(Bi.z*l+ei.z*c)*n]),a=(l,c)=>[l[0]+o[c][0],l[1]+o[c][1],l[2]+o[c][2]];for(let l=0;l<4;l++){let c=(l+1)%4;this.quad(a(t,l),a(t,c),a(e,c),a(e,l),s,r)}return this}grid(t,e=0,n=.4,s=null,r=!1){let o=t.length,a=t[0].length,l=Math.hypot(...t[1].map?[0,1,2].map(d=>t[o>>1][0][d]-t[o>>1][a-1][d]):[1])<1e-5,c=[];for(let d=0;d<o;d++)for(let f=0;f<a;f++){let h=(x,y)=>t[Math.max(0,Math.min(o-1,x))][l?(y+a-1)%(a-1):Math.max(0,Math.min(a-1,y))],m=d;Vn.set(...h(m,f+1)).sub(br.set(...h(m,f-1))),Vn.lengthSq()<1e-9&&(m=d?d-1:1,Vn.set(...h(m,f+1)).sub(br.set(...h(m,f-1)))),Bi.set(...h(d+1,f)).sub(br.set(...h(d-1,f))),ei.crossVectors(Vn,Bi).normalize(),r&&ei.negate(),c.push([ei.x,ei.y,ei.z])}for(let d=0;d<o-1;d++)for(let f=0;f<a-1;f++)for(let[h,m]of r?[[0,0],[1,1],[0,1],[0,0],[1,0],[1,1]]:[[0,0],[0,1],[1,1],[0,0],[1,1],[1,0]]){let x=t[d+h][f+m],y=c[(d+h)*a+f+m],g=s?s(x):[(f+m)/(a-1),(d+h)/(o-1)];this.v(...x,...y,...g,e,n)}return this}loft(t,e,n,s=14,r=1){return this.grid(t.map(([o,a,l=a,c=0,d=0])=>Array.from({length:s+1},(f,h)=>{let m=-(h%s)/s*Math.PI*2,x=Math.cos(m),y=Math.sin(m);return[c+Math.sign(x)*Math.abs(x)**r*a,o,d+Math.sign(y)*Math.abs(y)**r*l]})),e,n)}ball(t,e,n,s,r,o,a=1,l=1,c=1,d=12){return this.loft(Array.from({length:9},(h,m)=>{let x=-Math.PI/2+Math.PI*m/8,y=Math.max(Math.cos(x),.001);return[e+Math.sin(x)*s*l,y*s*a,y*s*c,t,n]}),r,o,d)}get size(){return this.p.length/9}done(){let t=new un;return t.setAttribute("position",new De(this.p,3)),t.setAttribute("normal",new De(this.n,3)),t.setAttribute("uv",new De(this.u,2)),t.setAttribute("aM",new De(this.m,2)),this.p=this.n=this.u=this.m=null,t}};var ls=ut.figure,ni=(i,t,e,n=8)=>i.loft(t.map(([s,r,o=r])=>[s,r,o]),ls,e,n),Pn={cane:{len:.79,power:1,speed:1,draw(i){ni(i,[[-.1,.016],[-.085,.024],[-.045,.024],[-.03,.013],[.79,.0095],[.795,.013],[.82,.011]],.1),ni(i,[[-.115,.008],[-.1,.021],[-.07,.026],[-.045,.017]],.88)}},club:{len:.5,power:1.05,speed:1.12,draw(i){ni(i,[[-.12,.01],[-.115,.02],[-.09,.016],[.03,.017],[.05,.022],[.47,.024],[.5,.012]],.1),ni(i,[[.035,.024],[.05,.024]],.8)}},knife:{len:.25,power:.85,speed:1.35,draw(i){ni(i,[[-.065,.01,.014],[-.05,.014,.019],[.045,.012,.017]],.12),i.box(-.022,.042,-.008,.022,.052,.008,ls,.5),i.quad([-.014,.05,0],[.014,.05,0],[.01,.19,0],[-.014,.25,0],ls,1.1)}},bat:{len:.72,power:1.4,speed:.86,draw(i){ni(i,[[-.105,.01],[-.1,.025],[-.085,.024],[-.075,.014],[.18,.016],[.48,.031],[.68,.034],[.725,.014]],.72,10),ni(i,[[-.07,.0155],[.1,.0165]],.15,10)}},pipe:{len:.62,power:1.25,speed:.95,draw(i){ni(i,[[-.1,.015],[-.099,.018],[.6,.018],[.601,.01]],.42),ni(i,[[.53,.025],[.62,.027],[.625,.012]],.6)}},bar:{len:.56,power:1.15,speed:1,draw(i){i.bar([0,-.09,0],[0,.5,0],.012,ls,.28),i.bar([0,.5,0],[0,.56,.03],.012,ls,.28),i.bar([0,.56,.03],[0,.55,.085],.012,ls,.28),i.bar([0,.55,.085],[0,.5,.115],.01,ls,.5),i.bar([0,-.09,0],[0,-.13,-.02],.012,ls,.28)}},bottle:{len:.27,power:.9,speed:1.2,draw(i){ni(i,[[-.06,.012],[-.055,.015],[-.045,.013],[.05,.015],[.1,.036],[.255,.038],[.27,.02]],.2,12),ni(i,[[.13,.0385],[.21,.0385]],.9,12)}}},nh=["bat","pipe","bar","bottle"];var vn=74,fn=56,be=.15,wr={x0:11,x1:63,z0:7.5,z1:48.5},Re={x0:33.8,x1:40.2},rd=10,ki=3.3,cs=4.3,ux=["BAR","HOTEL","DINER","JAZZ CLUB","LIQUORS","PAWN SHOP","DRUGS","TORIKU","BARBER","CAFE","CIGARS","TAILOR","LOANS","BOWERY","BILLIARDS","NEWS"],dx=["BAR","HOTEL","JAZZ","LOANS","DRUGS","ROOMS","CAFE","TORIKU"];function fx(){let i=document.createElement("canvas");i.width=2048,i.height=1024;let t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,2048,1024),t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",ux.forEach((n,s)=>{let r=s%2*512,o=(s>>1)*128;t.save(),t.translate(r+256,o+66),t.font=`${s%3?"bold":"900"} 92px ${s%3===1?'Georgia, "Times New Roman", serif':"Arial, Helvetica, sans-serif"}`;let a=Math.min(1.25,440/t.measureText(n).width);t.scale(a,1),t.fillStyle="#e8e8e8",t.fillText(n,0,4),t.restore(),t.strokeStyle="#8a8a8a",t.lineWidth=5,t.strokeRect(r+12,o+10,488,108)}),dx.forEach((n,s)=>{let r=1024+s%8*128,o=512/n.length,a=Math.min(118,o*1.02);t.font=`900 ${a}px Arial, Helvetica, sans-serif`,[...n].forEach((l,c)=>{let d=14+484/n.length*(c+.5);t.save(),t.translate(r+64,d+3),t.scale(Math.min(1.1,88/t.measureText(l).width),484/n.length/a*1.12),t.strokeStyle="#fff",t.lineWidth=9,t.strokeText(l,0,0),t.fillStyle=n==="BAR"?"#fff":"#555",t.fillText(l,0,0),t.restore()}),t.strokeStyle="#aaa",t.lineWidth=6,t.strokeRect(r+6,6,116,500)});let e=new Yr(i);return e.generateMipmaps=!0,e.minFilter=Fi,e.anisotropy=8,e}var od=i=>[i%2*.25,1-((i>>1)+1)*.125,i%2*.25+.25,1-(i>>1)*.125],px=i=>[.5+i*.0625,.5,.5625+i*.0625,1],ih=null,hs=(i,t,e,n)=>ih?.push({x0:Math.min(i[0],t[0]),x1:Math.max(i[0],t[0]),y0:e,y1:n,z0:Math.min(i[2],t[2]),z1:Math.max(i[2],t[2])}),mx=(i,t,e,n,s,r)=>({w:r-s,P(o,a,l){let c=(t==="x"?n<0:n>0)?r-o:s+o;return t==="x"?[e+n*l,a,c]:[c,a,e+n*l]},quad(o,a,l,c,d,f,h,m){i.quad(this.P(o,l,d),this.P(a,l,d),this.P(a,c,d),this.P(o,c,d),f,h,m)},box(o,a,l,c,d,f,h,m,x){let y=this.P(a,c,f),g=this.P(l,d,h);hs(y,g,c,d),o.box(y[0],c,y[2],g[0],d,g[2],m,x)}}),In={w:(i,t,e,n)=>vl(i,"x",t,-1,e,n),e:(i,t,e,n)=>vl(i,"x",t,1,e,n),n:(i,t,e,n)=>vl(i,"z",t,-1,e,n),s:(i,t,e,n)=>vl(i,"z",t,1,e,n)};function vl(i,t,e,n,s,r){let o=mx(i,t,e,n,s,r),a=t==="x"?n>0:n<0;return o.P=(l,c,d)=>{let f=a?r-l:s+l;return t==="x"?[e+n*d,c,f]:[f,c,e+n*d]},o}function sh(i,t=.3){let e=(s,r,o,a,l)=>Array.from({length:17},(c,d)=>{let f=d%16/16*Math.PI*2,h=Math.cos(f),m=Math.sin(f);return[Math.sign(h)*Math.abs(h)**l*r,(o+a)/2+Math.sign(m)*Math.abs(m)**l*(a-o)/2,s]}),n=s=>[s[2],s[1]];i.grid([[-2.42,.3,.42,.62],[-2.36,.62,.36,.84],[-2.05,.76,.32,1.02],[-1.3,.82,.3,1.08],[.5,.82,.3,1.06],[1,.66,.32,1.09],[1.7,.52,.36,1.05],[2.12,.4,.42,.98],[2.24,.28,.5,.86]].map(([s,r,o,a])=>e(s,r,o,a,.55)),ut.car,t,n),i.grid([[-2,.3,.95,1.03],[-1.75,.54,.92,1.22],[-1.3,.65,.9,1.5],[-.6,.69,.9,1.62],[.1,.68,.9,1.6],[.5,.62,.9,1.45],[.92,.55,.9,1.06]].map(([s,r,o,a])=>e(s,r,o,a,.62)),ut.car,t,n);for(let s of[-1,1]){for(let[r,o]of[[1.45,.78],[-1.42,.74]]){i.grid([-1,-.9,-.6,-.2,.2,.6,.9,1].map(c=>{let d=Math.sqrt(Math.max(1-c*c,.003));return e(r+c*o,.17*(.45+.55*d),.4,.42+.5*d,.75).map(f=>[f[0]+s*.74,f[1],f[2]])}),ut.car,t,n);let a=[0,1,2,3,4,5,6,7,8,9,10,11,12].map(c=>c/12*Math.PI*2),l=r>0?1.45:-1.42;i.grid([[.6,.001],[.88,.001],[.9,.16],[.9,.2],[.9,.31],[.72,.34],[.6,.34]].map(([c,d])=>a.map(f=>[s*c,.34+Math.sin(f)*d,l+Math.cos(f)*d])).slice(1),ut.plain,.07,null,s>0),i.ball(s*.885,.34,l,.15,ut.plain,.75,.2,1,1,10)}i.ball(s*.6,.8,2.02,.125,ut.plain,.8,1,1,1.2,10),i.ball(s*.6,.8,2.1,.095,ut.glow,i.lamps?1.6:.35,1,1,.7,10),i.box(s*.72-.05,.56,-2.4,s*.72+.05,.66,-2.34,ut.glow,i.lamps?.8:.12),i.box(s*.8-.1,.3,-.75,s*.8+.14,.36,.8,ut.plain,.12)}for(let s of[2.34,-2.52])i.box(-.82,.4,s-.04,.82,.52,s+.05,ut.plain,.85);for(let s=-4;s<=4;s++)i.box(s*.055-.012,.48,2.16,s*.055+.012,.92-Math.abs(s)*.02,2.27,ut.plain,.8);return i}function gx(i){let t=_l(4200+i*17),e=(S,N)=>S+t()*(N-S),n=S=>t()<S,s=new Cn,r=new Cn,o=new Cn,a=[],l=[],c=[],d=ih=[],f=[],h=[],m=[],x=i===0,y=0,g=S=>f.push({id:i+":"+y++,...S});o.box(7,0,4.5,67,be,7.5,ut.walk,.5,"b"),o.box(7,0,48.5,67,be,51.5,ut.walk,.5,"b"),o.box(7,0,7.5,11,be,48.5,ut.walk,.5,"bns"),o.box(63,0,7.5,67,be,48.5,ut.walk,.5,"bns");let u=(S,N,I,V,O,G,ot={})=>{let $=Math.max(1,Math.floor((I-N)/2.7)),bt=(I-N)/$,Q=ot.ww||1.15,dt=ot.hh||1.85;for(let ft=0;ft<O;ft++)for(let Et=0;Et<$;Et++){let Lt=N+bt*(Et+.5),at=V+ft*ki+.85;ot.skip?.(Lt,ft)||(S.quad(Lt-Q/2,Lt+Q/2,at,at+dt,.025,ut.window,t()),S.box(r,Lt-Q/2-.14,Lt+Q/2+.14,at-.16,at,0,.16,ut.plain,.72),S.box(r,Lt-Q/2-.12,Lt+Q/2+.12,at+dt,at+dt+.24,0,.09,ut.plain,.66),ft===0&&ot.crown&&S.box(r,Lt-Q/2-.2,Lt+Q/2+.2,at+dt+.24,at+dt+.34,0,.22,ut.plain,.75))}},v=(S,N,I,V,O=3.4)=>{let G=(bt,Q,dt=.018)=>r.bar(S.P(...bt),S.P(...Q),dt,ut.plain,.13);for(let bt=0;bt<V;bt++){let Q=I+bt*ki+.55;hs(S.P(N,0,0),S.P(N+O,0,1.15),Q-.1,Q+1),bt<V-1&&hs(S.P(N,0,0),S.P(N+O,0,1.15),Q+1,Q+ki);for(let dt=0;dt<=10;dt++)G([N,Q,.06+dt*(1.15-.06)/10],[N+O,Q,.06+dt*(1.15-.06)/10],dt%10?.014:.032);for(let dt of[.45,.95])G([N,Q+dt,1.15],[N+O,Q+dt,1.15],.02),G([N,Q+dt,0],[N,Q+dt,1.15],.02),G([N+O,Q+dt,0],[N+O,Q+dt,1.15],.02);for(let dt=0;dt<=14;dt++)G([N+O*dt/14,Q,1.15],[N+O*dt/14,Q+.95,1.15],.012);for(let dt of[N,N+O]){for(let ft=1;ft<4;ft++)G([dt,Q,1.15*ft/4],[dt,Q+.95,1.15*ft/4],.012);G([dt,Q-.75,0],[dt,Q-.03,1.15*.9],.024)}if(bt<V-1){let dt=bt%2,ft=dt?N+O-.35:N+.35,Et=dt?N+.75:N+O-.75;for(let Lt of[.42,.95])G([ft,Q,Lt],[Et,Q+ki,Lt],.026),G([ft,Q+.8,Lt],[Et,Q+ki+.8,Lt],.014);for(let Lt=1;Lt<12;Lt++){let at=Lt/12,F=ft+(Et-ft)*at,gt=Q+ki*at;S.box(r,F-.1,F+.1,gt-.015,gt+.015,.42,.95,ut.plain,.13)}}}let $=I+.55;hs(S.P(N+.4,0,0),S.P(N+1.05,0,.85),$-1.7,$);for(let bt of[N+.5,N+.95])G([bt,$-1.7,.8],[bt,$+.9,.8],.02);for(let bt=0;bt<7;bt++)G([N+.5,$-1.6+bt*.3,.8],[N+.95,$-1.6+bt*.3,.8],.013)},E=(S,N,I,V,O,G)=>{for(let[$,bt,Q]of G?[[.12,-.9,-.7],[.22,-.42,-.28],[.42,-.28,-.08],[.52,-.08,.12]]:[[.1,-.5,-.36],[.2,-.12,.1]])s.box(S-$+.05,O+bt,N-$+.05,I+$-.05,O+Q,V+$-.05,ut.plain,.74)},M=(S,N,I)=>{let V=(O,G,ot)=>s.loft(O.map(([$,bt])=>[$,bt,bt,S,N]),G,ot,16);for(let[O,G]of[[-1,-1],[1,-1],[1,1],[-1,1]])s.bar([S+O*1.1,I,N+G*1.1],[S+O*.9,I+2.6,N+G*.9],.07,ut.plain,.12),s.bar([S+O*1.1,I+.3,N+G*1.1],[S-G*.9,I+2.4,N+O*.9],.03,ut.plain,.12);s.box(S-1.3,I+2.55,N-1.3,S+1.3,I+2.7,N+1.3,ut.plain,.15),V([[I+2.7,1.32],[I+5.4,1.24]],ut.wood,.5),V([[I+5.35,1.45],[I+6.4,.02]],ut.plain,.25,16);for(let O of[3.2,4,4.8])V([[I+O,1.33],[I+O+.06,1.33]],ut.plain,.1,16)},A=[wr.z0,wr.z0+e(12.5,15),wr.z1-e(12.5,15),wr.z1];for(let S of[!0,!1])for(let N=0;N<3;N++){let I=S?wr.x0:Re.x1,V=S?Re.x0:wr.x1,O=A[N],G=A[N+1],ot=!x&&n(.3),$=ot?ut.stone:ut.brick,bt=t(),Q=3+Math.floor(t()*5);n(.18)&&(Q+=4),x&&(Q=[[5,4,6],[6,5,4]][S?0:1][N]);let dt=cs+Q*ki+1.1;if(a.push({x0:I,z0:O,x1:V,z1:G,h:dt}),s.box(I,0,O,V,dt,G,$,bt,"b"),E(I,O,V,G,dt,n(.7)),s.box(I+.3,dt,O+.3,V-.3,dt+.02,G-.3,ut.plain,.2,"bnsew"),Q>6&&!x){let gt=dt+ki*(2+Math.floor(t()*4));s.box(I+3,dt,O+2,V-3,gt,G-2,$,bt,"b"),E(I+3,O+2,V-3,G-2,gt,!0);for(let Pt of[In.w(s,I+3,O+2,G-2),In.e(s,V-3,O+2,G-2)])u(Pt,.5,Pt.w-.5,dt-.4,Math.floor((gt-dt)/ki),$);M((I+V)/2,(O+G)/2,gt)}else n(.62)?M(e(I+4,V-4),e(O+4,G-4),dt):s.box(I+6,dt,O+4,I+9,dt+2.6,O+7,$,bt,"b");for(let gt=0;gt<3;gt++){let Pt=e(I+1,V-1.6),Kt=e(O+1,G-1.6);s.box(Pt,dt,Kt,Pt+.7,dt+e(1.1,2),Kt+.5,ut.brick,.4,"b")}let ft=S?In.w(s,I,O,G):In.e(s,V,O,G);u(ft,.5,ft.w-.5,cs,Q,$,{crown:!0,ww:1.25}),_(ft,S?-1:1,S?I:V,O,G),n(.45)&&Q<8&&v(ft,ft.w/2-1.7,cs,Q);let Et=S?In.e(s,V,O,G):In.w(s,I,O,G),Lt=x&&N===1,at=Lt&&S?(gt,Pt)=>Pt===0&&Math.abs(Et.P(gt,0,0)[2]-27)<3.5:null;u(Et,.8,Et.w-.8,cs,Q,$,{skip:at}),(Lt?!S:n(.62))&&v(Et,Lt?Et.w/2-3.6:e(1,Et.w-5),cs-1.1,Q),Lt&&!S&&v(Et,Et.w/2+2.2,cs-1.1,Q,3);let F=e(1.5,Et.w-3);Lt||(Et.quad(F,F+1.1,.1,2.3,.03,ut.wood,t()),Et.box(r,F-.1,F+1.2,2.3,2.5,0,.14,ut.plain,.6)),Et.quad(Et.w-2.6,Et.w-1.5,1.5,2.9,.03,ut.window,t()),r.bar(Et.P(.35,0,.09),Et.P(.35,dt-.6,.09),.06,ut.plain,.16);for(let gt=1.5;gt<dt;gt+=2.4)Et.box(r,.25,.45,gt,gt+.08,0,.17,ut.plain,.16);if(N!==1){let gt=N===0?In.n(s,O,I,V):In.s(s,G,I,V);u(gt,.6,gt.w-.6,cs,Q,$,{crown:!0}),n(.5)&&Q<8&&v(gt,e(3,gt.w-7),cs,Q),T(gt,N===0?-1:1,I,V,N===0?O:G)}}function _(S,N,I,V,O){let G=S.w>13.5?3:2,ot=S.w/G;S.box(r,0,S.w,3.55,3.95,0,.26,ut.plain,.55);for(let $=0;$<=G;$++)S.box(r,Math.max(0,$*ot-.28),Math.min(S.w,$*ot+.28),be,3.55,0,.16,ut.plain,.5);for(let $=0;$<G;$++){let bt=$*ot+.35,Q=($+1)*ot-.35,dt=t(),ft=xx(dt*77)>=.42,Et=n(.5)?bt:Q-1.15,Lt=Et===bt?bt+1.3:bt,at=Et===bt?Q:Q-1.3;S.box(r,Lt,at,be,.65,0,.08,ut.wood,t()),S.quad(Lt,at,.65,2.9,.03,ut.shop,dt),S.quad(Et,Et+1.15,be,2.5,.03,ut.wood,t()),S.quad(Et+.2,Et+.95,1.1,2.3,.045,ut.window,ft?.9:.5);let F=Math.floor(t()*16),gt=(bt+Q)/2,Pt=Math.min(Q-bt,3.1);if(S.box(r,gt-Pt/2,gt+Pt/2,2.98,3.52,0,.1,ut.plain,.08),S.quad(gt-Pt/2,gt+Pt/2,2.98,3.52,.11,ut.sign,.1,od(F)),n(.45)&&(hs(S.P(Lt,0,0),S.P(at,0,1.35),2.1,2.95),s.quad(S.P(Lt,2.35,1.35),S.P(at,2.35,1.35),S.P(at,2.95,.1),S.P(Lt,2.95,.1),ut.awning,5+Math.floor(t()*5)),S.quad(Lt,at,2.13,2.35,1.35,ut.awning,9)),ft){let Kt=S.P((Lt+at)/2,2.1,.7);g({x:Kt[0],y:Kt[1],z:Kt[2],power:.85,range:8})}}n(.55)&&p(S,e(1,S.w-1),4.6,Math.floor(t()*8),n(.3))}function p(S,N,I,V,O,G=3.4,ot=.92){let $=S.P(N-.09,I,.3),bt=S.P(N+.09,I+G,.3+ot);r.box($[0],I,$[2],bt[0],I+G,bt[2],ut.plain,.06),hs(S.P(N-.1,0,0),S.P(N+.1,0,.3+ot),I,I+G);let Q=px(V),dt=O?.95:.1,ft=S.P(N,I,.3),Et=S.P(N,I,.3+ot),Lt=S.P(N+1,I,.3),at=Lt[0]-ft[0],F=Lt[2]-ft[2];for(let Pt of[1,-1]){let Kt=[F*Pt,-at*Pt],Tt=(Et[0]-ft[0])*Kt[0]+(Et[2]-ft[2])*Kt[1]>0,ee=Tt?.3:.3+ot,qt=Tt?.3+ot:.3,$t=N+.1*Pt;s.quad(S.P($t,I,ee),S.P($t,I,qt),S.P($t,I+G,qt),S.P($t,I+G,ee),ut.sign,dt,Q)}for(let Pt of[I+.3,I+G-.3])r.bar(S.P(N,Pt,0),S.P(N,Pt,.32),.025,ut.plain,.15);let gt=S.P(N,I+G/2,.3+ot/2);h.push([gt[0],gt[1],gt[2],G*.75,.26]),g({x:gt[0],y:gt[1],z:gt[2],power:.55,range:9})}function T(S,N,I,V,O){for(let G=3;G<S.w-3;G+=e(5.5,7.5)){if(Math.abs(S.P(G,0,0)[0]-37)<6)continue;let ot=5;for(let $=0;$<ot;$++)S.box(r,G-.8,G+.8,be,be+(ot-$)*.17,$*.27,($+1)*.27,ut.plain,.62);S.quad(G-.6,G+.6,1,3.4,.03,ut.wood,t()),S.quad(G-.4,G+.4,1.7,3,.045,ut.window,t()),S.box(r,G-.95,G+.95,3.4,3.7,0,.34,ut.plain,.74);for(let $ of[-.86,.86])r.bar(S.P(G+$,be,1.4),S.P(G+$,1.15,1.4),.05,ut.plain,.1),r.bar(S.P(G+$,1.1,1.4),S.P(G+$,1.95,.05),.03,ut.plain,.1);for(let $=0;$<ot;$++){let bt=S.P(G-.8,0,0),Q=S.P(G+.8,0,($+1)*.27);a.push({x0:Math.min(bt[0],Q[0]),x1:Math.max(bt[0],Q[0]),z0:Math.min(bt[2],Q[2]),z1:Math.max(bt[2],Q[2]),low:!0,h:be+(ot-$)*.17})}if(n(.7)&&S.quad(G+1.6,G+2.8,1.4,3.1,.03,ut.window,t()),n(.4)){let $=S.P(G,3.2,.5);r.ball($[0],$[1],$[2],.13,ut.glow,1.4),h.push([$[0],$[1],$[2],1.3,.45]),g({x:$[0],y:$[1],z:$[2],power:.7,range:7})}}}let U=(S,N,I,V)=>{let O=be,G=5.6;r.loft([[O,.22],[O+.25,.22],[O+.32,.15],[O+.95,.13],[O+1.05,.16],[O+1.15,.075],[O+G,.05]],ut.plain,.16,8);let ot=[S,O,N],$=Et=>[S+I*(.72-Math.cos(Et)*.72),O+G+Math.sin(Et)*.72,N+V*(.72-Math.cos(Et)*.72)],bt=Et=>[Et[0],Et[1],Et[2]];r.p.length&&b(r,288,S,N),ot=$(0);for(let Et=1;Et<=10;Et++){let Lt=$(Et/10*Math.PI*1.06);r.bar(bt(ot),Lt,.035,ut.plain,.16),ot=Lt}ot=[S+I*.1,O+G-.5,N+V*.1];for(let Et=1;Et<=9;Et++){let Lt=Et/9*5.2,at=.32-Lt*.045,F=[S+I*(.4-Math.cos(Lt)*at),O+G-.12+Math.sin(Lt)*at,N+V*(.4-Math.cos(Lt)*at)];r.bar(ot,F,.018,ut.plain,.16),ot=F}let Q=S+I*1.44,dt=N+V*1.44,ft=O+G-.28;D(Q,ft,dt),l.push({x:S,z:N,r:.24}),g({x:Q,y:ft-.16,z:dt,dx:0,dy:-1,dz:0,power:2.3,range:18,cos:Math.cos(1.12),fov:142,haze:.55,cone:1})},D=(S,N,I,V=2.1,O=.85)=>{r.loft([[N-.02,.3,.3,S,I],[N+.1,.22,.22,S,I],[N+.22,.09,.09,S,I],[N+.36,.05,.05,S,I]],ut.plain,.16,12),r.ball(S,N-.07,I,.13,ut.glow,1.7),h.push([S,N-.09,I,V,O])};function b(S,N,I,V){let O=S.p.length/3;for(let G=O-N;G<O;G++)S.p[G*3]+=I,S.p[G*3+2]+=V}for(let S of[13,29,45])U(7.7,S,-1,0);for(let S of[20,38])U(66.3,S,1,0);U(23,5,0,-1),U(52,5,0,-1),U(30,51,0,1),U(57,51,0,1);let C=Re.x1,z=x?21.5:e(20,36),W=x||n(.5)?1:-1,Z=W>0?Re.x1:Re.x0;{let S=[Z,5.2,z];for(let N=1;N<=9;N++){let I=N/9*Math.PI,V=[Z-W*(.65-Math.cos(I)*.65),5.2+Math.sin(I)*.62,z];r.bar(S,V,.035,ut.plain,.16),S=V}r.bar([Z,4.7,z],[Z-W*.5,5.7,z],.02,ut.plain,.16),D(Z-W*1.3,4.98,z,1.3,.6),g({x:Z-W*1.3,y:4.84,z,dx:0,dy:-1,dz:0,power:1.25,range:14,cos:Math.cos(.86),fov:126,haze:.75,cone:1,bias:5})}f[f.length-1].alley=!0,x&&(r.bar([Re.x0,4.4,12.6],[Re.x0+.9,4.75,12.6],.035,ut.plain,.16),D(Re.x0+.9,4.4,12.6,1.1,.5),hs([Re.x0,0,12.4],[Re.x0+1.2,0,12.8],4,5),g({x:Re.x0+.9,y:4.26,z:12.6,dx:0,dy:-1,dz:0,power:3.4,range:17,cos:Math.cos(1.1),fov:140,haze:.5,cone:1}));let lt=x?27.4:e(14,42),tt=-W,ct=tt>0?Re.x1:Re.x0,st=tt>0?In.w(s,ct,lt-1,lt+1):In.e(s,ct,lt-1,lt+1);st.quad(.15,1.85,1.45,3.15,.035,ut.blinds,.5),st.box(r,0,2,1.28,1.45,0,.2,ut.plain,.75),st.box(r,0,2,3.15,3.38,0,.12,ut.plain,.7);{let S=new K(-tt,-.3,x?-.22:e(-.4,.4)).normalize();g({x:ct-S.x*2.1,y:2.3-S.y*2.1,z:lt-S.z*2.1,dx:S.x,dy:S.y,dz:S.z,power:3.1,range:17,cos:Math.cos(.72),fov:88,blinds:!0,wx:ct,wy:2.3,wz:lt,ww:.85,haze:1.5,bias:7})}let mt=W>0?In.e(s,Re.x0,0,fn):In.w(s,Re.x1,0,fn),Dt=x?23.2:e(12,44);p(mt,W>0?fn-Dt:Dt,x?2.85:3.3,x?0:Math.floor(t()*8),!1,2.3,.82),mt.quad((W>0?fn-Dt:Dt)-.6,(W>0?fn-Dt:Dt)+.6,.05,2.4,.03,ut.wood,.3);let Bt=(S,N)=>{r.loft([[0,.25],[.75,.28],[.76,.31],[.8,.31],[.9,.06]].map(I=>[I[0],I[1],I[1],S,N]),ut.plain,.4,12);for(let I of[.2,.45])r.loft([[I,.285],[I+.03,.285]].map(V=>[V[0],V[1],V[1],S,N]),ut.plain,.2,12);a.push({x0:S-.3,x1:S+.3,z0:N-.3,z1:N+.3,low:!0,h:.86})},xt=(S,N,I,V=0)=>{let O=e(.55,.8);return r.at(S,V,N,I).box(-O/2,0,-O/2,O/2,O*.8,O/2,ut.wood,t(),"b"),r.t=null,a.push({x0:S-O*.6,x1:S+O*.6,z0:N-O*.6,z1:N+O*.6,low:!0,h:V+O*.8}),O*.8};for(let S=0;S<5;S++){let N=n(.5),I=N?Re.x0+.42:Re.x1-.42,V=e(9,47);if((Math.abs(V-lt)<1.8||Math.abs(V-Dt)<1.4||x&&V>24&&V<34)&&(V=11+S*1.1),n(.6))Bt(I,V),n(.6)&&Bt(I+(N?.05:-.05),V+.68);else{let O=xt(N?I+.1:I-.1,V,e(-.3,.3));n(.6)&&xt(N?I+.1:I-.1,V+.05,e(-.4,.4),O)}}for(let S=0;S<2;S++){let N=e(9,47),I=e(8,11),V=12,O=null;for(let G=0;G<=V;G++){let ot=G/V,$=[Re.x0+6.4*ot,I-1.1*4*ot*(1-ot)*.5,N];O&&r.bar(O,$,.012,ut.plain,.1),O=$}if(S)for(let G of[.25,.42,.62,.78]){let ot=Re.x0+6.4*G,$=I-2.2*G*(1-G);r.box(ot-.25,$-.75,N-.01,ot+.25,$,N+.01,ut.plain,.75)}}m.push([Re.x0+(W>0?1.2:5.2),0,x?17.5:e(12,44)]);for(let[S,N]of[[7.6,20],[66.4,30],[40,5.1]])n(.8)&&(r.loft([[be,.17],[be+.08,.17],[be+.1,.11],[be+.52,.11],[be+.56,.15],[be+.66,.12],[be+.76,.02]].map(I=>[I[0],I[1],I[1],S,N]),ut.plain,.55,10),r.bar([S-.2,be+.42,N],[S+.2,be+.42,N],.055,ut.plain,.55),l.push({x:S,z:N,r:.2}));for(let[S,N]of[[8,9.5],[66,46.5]])n(.6)&&(r.box(S-.28,be+.25,N-.25,S+.28,be+1.15,N+.25,ut.plain,.28),r.loft([[be+1.14,.28,.25,S,N],[be+1.32,.22,.24,S,N],[be+1.38,.02,.2,S,N]],ut.plain,.28,12,.5),r.box(S-.24,be,N-.2,S+.24,be+.26,N+.2,ut.plain,.1),a.push({x0:S-.3,x1:S+.3,z0:N-.3,z1:N+.3,low:!0,h:be+1.36}));i%3===1&&(r.box(9.6-.8,be,9.4-1.2,9.6+.8,2.4,9.4+1.2,ut.wood,.7,"b"),r.box(9.6-1,2.4,9.4-1.4,9.6+1,2.52,9.4+1.4,ut.plain,.3),In.w(s,9.6-.8,9.4-1.2,9.4+1.2).quad(.1,2.3,1.95,2.38,.02,ut.sign,.1,od(15)),a.push({x0:9.6-.85,x1:9.6+.85,z0:9.4-1.25,z1:9.4+1.25,low:!0,h:2.52})),m.push([e(1.5,3),0,e(14,40)]),n(.6)&&m.push([e(20,54),0,e(1,2.5)]);let J=(S,N,I)=>{r.at(S,0,N,I),sh(r,[.16,.24,.42,.6,.12][Math.floor(t()*5)]),r.t=null;let V=Math.abs(Math.cos(I))>.5,O=Math.round(Math.sin(I)),G=Math.round(Math.cos(I)),ot=($,bt,Q,dt)=>{let ft=[$,bt].map(Et=>[S+O*Et,N+G*Et]);a.push({x0:Math.min(ft[0][0],ft[1][0])-(V?Q:0),x1:Math.max(ft[0][0],ft[1][0])+(V?Q:0),z0:Math.min(ft[0][1],ft[1][1])-(V?0:Q),z1:Math.max(ft[0][1],ft[1][1])+(V?0:Q),low:!0,h:dt})};ot(-2.5,2.4,.86,1.05),ot(-1.75,.55,.62,1.55)};for(let S of[11.5,17.5,24,34,41])n(.42)&&J(5.95,S,Math.PI),n(.42)&&J(68.05,S,0);for(let S of[16,28,47,57])n(.38)&&J(S,3.5,Math.PI/2),n(.3)&&J(S,52.5,-Math.PI/2);let rt=(S,N,I,V,O)=>{let G=Math.hypot(I-S,V-N),ot=Math.max(1,Math.round(G/1.4)),$=O+.95,bt=(dt,ft)=>[S+(I-S)*dt,ft,N+(V-N)*dt];for(let dt=0;dt<=ot;dt++){r.bar(bt(dt/ot,O),bt(dt/ot,$-.02),.024,ut.plain,.55);let ft=bt(dt/ot,0);r.box(ft[0]-.07,O,ft[2]-.07,ft[0]+.07,O+.03,ft[2]+.07,ut.plain,.3)}r.bar(bt(-.02,$),bt(1.02,$),.03,ut.plain,.92),r.bar(bt(0,O+.5),bt(1,O+.5),.018,ut.plain,.6);let Q=.04;a.push({x0:Math.min(S,I)-Q,x1:Math.max(S,I)+Q,z0:Math.min(N,V)-Q,z1:Math.max(N,V)+Q,low:!0,rail:!0,h:$+.03}),c.push({x0:S,z0:N,x1:I,z1:V,h:$+.03})},w=(S,N,I,V)=>a.every(O=>!O.low||O.x1<S-.5||O.x0>I+.5||O.z1<N-1.6||O.z0>V+1.6)&&l.every(O=>O.x<S-.5||O.x>I+.5||O.z<N-.8||O.z>V+.8);{let S=x?2:1+Math.floor(t()*2);for(let N of x?[17.2,40]:[e(12,17),e(22,30),e(35,44)]){let I=n(.5),V=x?35.4:I?34.6:36.2,O=x?38.6:V+3.2;S>0&&(x||w(V,N,O,N))&&(rt(V,N,O,N,0),S--)}}for(let[S,N,I,V]of[[7.35,31.5,7.35,35.5],[66.65,23,66.65,27],[8.2,24.5,10.4,24.5],[63.6,33,65.8,33],[17,4.9,20.6,4.9],[44,51.1,48,51.1]])n(.6)&&w(S,N,I,V)&&rt(S,N,I,V,be);hs([Z,0,z-.2],[Z-W*1.7,0,z+.2],4.6,6),ih=null;let B=[];for(let S=0;S<60&&B.length<4;S++){let N=B.length%2?1:0,I=N?Re.x1-.62:Re.x0+.62,V=x&&B.length<2?[19.4,14.4][B.length]+S*.23:e(9.5,46.5);a.every(O=>!O.low||I<O.x0-.28||I>O.x1+.28||V<O.z0-.28||V>O.z1+.28)&&B.every(O=>Math.hypot(O.x-I,O.z-V)>4)&&B.push({x:I,z:V,r:t()*6})}let Y=S=>{let N=S.done();return N.computeBoundingSphere(),N};return{solid:Y(s),fine:Y(r),walk:Y(o),solids:a,posts:l,rails:c,juts:d,spots:B,lights:f,glows:h,steam:m}}var xx=i=>{let t=i*.1031;return t-=Math.floor(t),t*=t+33.33,t*=t+t,t-Math.floor(t)};function ad(i){_e.uSigns.value=fx();let t=Array.from({length:rd},(g,u)=>gx(u)),e=3,n=4,s=(g,u)=>g===0&&u===0?0:1+(_l(g*7349+u*9151+5)()*(rd-1)|0),r=[];for(let g=-e;g<=e;g++)for(let u=-n;u<=n;u++){let v={i:g,j:u,m:["solid","fine","walk"].map(E=>{let M=new Ie(t[0][E],E==="solid"?xl:zi);return M.matrixAutoUpdate=!1,E==="walk"&&(M.layers.set(1),M.material=xl),i.add(M),M})};r.push(v)}let o=new Cn;o.quad([-420,0,420],[420,0,420],[420,0,-420],[-420,0,-420],ut.cobble,.5);let a=new Ie(o.done(),xl);a.layers.set(1),a.frustumCulled=!1,i.add(a);let l=1e9,c=1e9,d=[],f=(g,u)=>(g%u+u)%u,h=(g,u,v)=>_l(g*5147+u*3301+v*977+11)(),m=(g,u)=>g===0&&u===0||h(g,u,1)<.5,x=(g,u,v,E)=>{let M=[],A=(p,T)=>{let U=v.spots[p];U&&M.push({id:E+"/"+p,type:T,x:U.x+g*vn,y:0,z:U.z+u*fn,r:U.r})},_=g===0&&u===0;return(_||h(g,u,2)<.7)&&A(0,"note"),(_||h(g,u,3)<.5)&&A(1,_?"pipe":nh[h(g,u,4)*nh.length|0]),M},y=(g,u)=>{let v=Math.floor(g/vn),E=Math.floor(u/fn);return{i:v,j:E,x:g-v*vn,z:u-E*fn,k:t[s(v,E)]}};return{near:d,follow(g){let u=Math.floor(g.x/vn),v=Math.floor(g.z/fn);a.position.set(Math.round(g.x/10)*10,0,Math.round(g.z/10)*10);for(let E of r){let M=Math.hypot((u+E.i+.5)*vn-g.x,(v+E.j+.5)*fn-g.z);E.m[1].visible=M<135}if(u===l&&v===c)return!1;l=u,c=v,d.length=0;for(let E of r){let M=u+E.i,A=v+E.j,_=t[s(M,A)];["solid","fine","walk"].forEach((p,T)=>{let U=E.m[T];U.geometry=_[p],U.matrix.makeTranslation(M*vn,0,A*fn),U.matrixWorldNeedsUpdate=!0}),Math.abs(E.i)<3&&Math.abs(E.j)<4&&d.push({x:M*vn,z:A*fn,k:_,close:Math.abs(E.i)<2&&Math.abs(E.j)<2,id:M+","+A,i:M,j:A,danger:m(M,A),items:x(M,A,_,M+","+A)})}for(let E of d)E.lights=E.k.lights.map(M=>({...M,id:E.id+"/"+M.id,power:M.alley&&E.danger&&E.id!=="0,0"?M.power*.4:M.power,x:M.x+E.x,z:M.z+E.z,wx:(M.wx||0)+E.x,wz:(M.wz||0)+E.z}));return!0},where(g,u){let v=y(g,u),E=v.x>Re.x0&&v.x<Re.x1&&v.z>7.5&&v.z<48.5;return{i:v.i,j:v.j,x:v.x,z:v.z,ox:g-v.x,oz:u-v.z,alley:E,id:v.i+","+v.j,danger:m(v.i,v.j)}},sees(g,u,v,E){let M=Math.hypot(v-g,E-u),A=Math.ceil(M/.7);for(let _=1;_<A;_++)if(this.blocked(g+(v-g)*_/A,u+(E-u)*_/A,0))return!1;return!0},floor(g,u,v=0,E=.24){let M=y(g,u),A=M.x,_=M.z,p=A>7&&A<67&&_>4.5&&_<51.5&&!(A>Re.x0&&A<Re.x1&&_>7.5&&_<48.5)?be:0;for(let T of M.k.solids)T.low&&!T.rail&&T.h>p&&T.h<=v+E&&A>T.x0&&A<T.x1&&_>T.z0&&_<T.z1&&(p=T.h);return p},rail(g,u,v,E,M){let A=null;for(let _ of d)if(_.close)for(let p of _.k.rails){let T=p.z0===p.z1,U=T?E:v,D=(T?p.z0+_.z-u:p.x0+_.x-g)/U;if(Math.abs(U)<.5||!(D>0&&D<(A?A.t:M)))continue;let b=T?g+v*D-_.x:u+E*D-_.z,C=T?Math.min(p.x0,p.x1):Math.min(p.z0,p.z1),z=T?Math.max(p.x0,p.x1):Math.max(p.z0,p.z1);b<C-.15||b>z+.15||(A={t:D,x:g+v*D,z:u+E*D,h:p.h,nx:T?0:Math.sign(v),nz:T?Math.sign(E):0,lo:C+(T?_.x:_.z),hi:z+(T?_.x:_.z),alongX:T})}return A},wall(g,u,v,E){let M=y(g,v),A=null;for(let _ of M.k.solids)if(!(_.low||u>_.h-1.2)){if(M.z>_.z0&&M.z<_.z1)for(let[p,T,U]of[[M.x-_.x1,1,_.x1],[_.x0-M.x,-1,_.x0]])p>-.1&&p<(A?A.d:E)&&(A={d:p,nx:T,nz:0,at:U+g-M.x});if(M.x>_.x0&&M.x<_.x1)for(let[p,T,U]of[[M.z-_.z1,1,_.z1],[_.z0-M.z,-1,_.z0]])p>-.1&&p<(A?A.d:E)&&(A={d:p,nx:0,nz:T,at:U+v-M.z})}return A},relief(g,u,v,E){let M=y(g,v),A=E.nx?"x":"z",_=E.at-(E.nx?g-M.x:v-M.z),p=E.nx||E.nz,T=0;for(let U of M.k.juts){if(u<U.y0||u>U.y1||(E.nx?M.z<U.z0||M.z>U.z1:M.x<U.x0||M.x>U.x1))continue;let D=p>0?U[A+"1"]-_:_-U[A+"0"];D>T&&D<.42&&(p>0?U[A+"0"]-_:_-U[A+"1"])>-.3&&(T=D)}return T},skirtWall(g,u,v){let E=y(g.x,g.z),M=g.x-E.x,A=g.z-E.z,_=u.at-(u.nx?M:A),p=u.nx||u.nz,T=u.nx?"x":"z",U=u.nx?"z":"x",D=!1,b=(C,z,W)=>{let Z=p>0?C[T+"0"]-_:_-C[T+"1"],lt=p>0?C[T+"1"]-_:_-C[T+"0"];if(lt<.42||Z>1.8||lt<0)return;let tt=E[U],ct=Math.max(C[U+"0"],Math.min(C[U+"1"],tt)),st=Math.max(z,Math.min(W,g.y)),mt=tt-ct,Dt=g.y-st,Bt=mt*mt+Dt*Dt;if(!(Bt>=v*v))if(D=!0,Bt>1e-8){let xt=Math.sqrt(Bt);E[U]=ct+mt/xt*v,g.y=st+Dt/xt*v}else{let xt=[tt-C[U+"0"],C[U+"1"]-tt,g.y-z,W-g.y],J=xt.indexOf(Math.min(...xt));J===0?E[U]=C[U+"0"]-v:J===1?E[U]=C[U+"1"]+v:J===2?g.y=z-v:g.y=W+v}};for(let C of E.k.juts)b(C,C.y0,C.y1);for(let C of E.k.solids)C.low&&b(C,0,C.h);return g.x=M+E.x,g.z=A+E.z,D},collide(g,u,v=0,E=.24){let M=y(g.x,g.z),A=g.x-M.x,_=g.z-M.z,p=!1;for(let T of M.k.solids){if(T.low&&T.h<=v+(T.rail?Math.max(E,.3):E))continue;let U=Math.max(T.x0,Math.min(T.x1,M.x)),D=Math.max(T.z0,Math.min(T.z1,M.z)),b=M.x-U,C=M.z-D,z=b*b+C*C;if(!(z>=u*u))if(p=!0,z>1e-8){let W=Math.sqrt(z);M.x=U+b/W*u,M.z=D+C/W*u}else{let W=[M.x-T.x0,T.x1-M.x,M.z-T.z0,T.z1-M.z],Z=W.indexOf(Math.min(...W));Z===0?M.x=T.x0-u:Z===1?M.x=T.x1+u:Z===2?M.z=T.z0-u:M.z=T.z1+u}}if(v<1.2)for(let T of M.k.posts){let U=M.x-T.x,D=M.z-T.z,b=Math.hypot(U,D),C=T.r+u;b<C&&b>1e-4&&(M.x=T.x+U/b*C,M.z=T.z+D/b*C,p=!0)}return g.x=A+M.x,g.z=_+M.z,p},blocked(g,u,v){let E=y(g,u);return E.k.solids.some(M=>!M.low&&E.x>M.x0-v&&E.x<M.x1+v&&E.z>M.z0-v&&E.z<M.z1+v)},kinds:t}}function ld(i,t){let n=(u,v)=>{let E=new Qn(u,v,An);return E.compareFunction=co,E.minFilter=E.magFilter=We,new Ke(u,v,{depthTexture:E})},s=n(2048,2048),r=n(2048,2048);_e.uShadow.value=s.depthTexture,_e.uMoonMap.value=r.depthTexture;let o=new ar({colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.5,polygonOffsetUnits:3}),a=Array.from({length:Fe},()=>new Je(130,1,.12,40)),l=Array(Fe).fill(null),c=Array(Fe).fill(!0),d=new Se,f=new K,h=new ur(-85,85,85,-85,1,320);h.up.set(0,1,0);let m=1e9,x=1e9,y=(u,v,E,M,A)=>{u.viewport.set(E,M,A,A),u.scissor.set(E,M,A,A),u.scissorTest=!0,t.overrideMaterial=o,i.setRenderTarget(u),i.clear(),i.render(t,v),t.overrideMaterial=null},g=[];return{slot:l,hide:g,redraw(){c.fill(!0),m=1e9},update(u,v,E){for(let b of v)b.d=Math.hypot(b.x-u.x,b.z-u.z)-(b.bias||0);v.sort((b,C)=>b.d-C.d);let M=v.filter(b=>b.cos!==void 0),A=M.slice(0,Fe),_=M[Fe]?M[Fe].d:1e3;for(let b=0;b<Fe;b++)A.some(C=>C.id===l[b]?.id)?l[b]=A.find(C=>C.id===l[b].id):l[b]=null;for(let b of A)if(!l.some(C=>C?.id===b.id)){let C=l.indexOf(null);l[C]=b,c[C]=!0}for(let b=0;b<Fe;b++){let C=l[b];if(!C){_e.uLP.value[b].w=0,_e.uLS.value[b].set(0,.01,0,0);continue}let z=xr.clamp((_-C.d)/5,0,1),W=a[b];if(_e.uLP.value[b].set(C.x,C.y,C.z,C.blinds?C.power*z:C.power),_e.uLD.value[b].set(C.dx,C.dy,C.dz,C.cos),_e.uLS.value[b].set(z,C.range,C.blinds?1:0,(C.haze??1)*z),C.blinds&&_e.uLW.value[b].set(C.wx,C.wy,C.wz,C.ww),c[b]||C.move||E.some(Z=>Math.hypot(Z.x-C.x,Z.z-C.z)<C.range)){W.fov=C.fov,W.far=C.range+1,W.position.set(C.x,C.y,C.z),W.up.set(0,Math.abs(C.dy)>.9?0:1,Math.abs(C.dy)>.9?1:0),W.lookAt(f.set(C.x+C.dx,C.y+C.dy,C.z+C.dz)),W.updateProjectionMatrix(),W.updateMatrixWorld();let Z=b%2,lt=b>>1;y(s,W,Z*1024,lt*1024,1024),c[b]=!!C.move,d.set(.25,0,0,.25+Z*.5,0,.25,0,.25+lt*.5,0,0,.5,.5,0,0,0,1),_e.uLM.value[b].copy(d).multiply(W.projectionMatrix).multiply(W.matrixWorldInverse)}}let p=v.filter(b=>!b.blinds&&!l.includes(b)),T=p[kn]?p[kn].d:1e3;for(let b=0;b<kn;b++){let C=p[b];if(!C){_e.uXP.value[b].w=0,_e.uXD.value[b].set(0,.01,0,0);continue}_e.uXP.value[b].set(C.x,C.y,C.z,C.power*xr.clamp((T-C.d)/12,0,1)),_e.uXD.value[b].set(C.cone?1:0,C.range,0,0)}let U=Math.round(u.x/12)*12,D=Math.round(u.z/12)*12;if(U!==m||D!==x){m=U,x=D,h.position.set(U,0,D).addScaledVector(eh,170),h.lookAt(U,0,D),h.updateMatrixWorld();let b=g.map(C=>C.visible);g.forEach(C=>{C.visible=!1}),y(r,h,0,0,2048),g.forEach((C,z)=>{C.visible=b[z]}),d.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_e.uMoonM.value.copy(d).multiply(h.projectionMatrix).multiply(h.matrixWorldInverse)}}}}function cd(i){let t=Rn,e={minFilter:We,magFilter:We},n=new Ke(4,4,{count:2,type:t,samples:4,...e}),s=new Ke(4,4,{count:2,type:t,...e}),r=new Ke(4,4,{type:t,depthBuffer:!1,...e}),o=new lr(new Uint8Array(4),1,1);o.needsUpdate=!0,_e.uRefl.value=o;let a={a:{value:n.textures[0]},b:{value:n.textures[1]},v:{value:r.texture},uInv:{value:new Se},uCam:{value:new K},px:{value:new pe},uFade:{value:0}},l={..._e,...a},c="out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",d="precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D a,b,v; uniform mat4 uInv; uniform vec3 uCam; uniform vec2 px; uniform float uTime,uPx,uFade;",f=_=>new rn({glslVersion:_i,uniforms:l,vertexShader:c,fragmentShader:d+_,depthTest:!1,depthWrite:!1}),h=f(Sr+gl+`
    void main(){ float D=min(texture(b,vUv).w,70.); vec4 q=uInv*vec4(vUv*2.-1.,1.,1.); vec3 R=normalize(q.xyz/q.w-uCam); float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))), sum=0.;
      for(int i=0;i<${Fe};i++){ if(uLS[i].w<.01) continue; vec3 O=uCam-uLP[i].xyz; float bb=dot(O,R), c=dot(O,O)-uLS[i].y*uLS[i].y, h=bb*bb-c; if(h<=0.) continue; h=sqrt(h); float t0=max(-bb-h,0.), t1=min(-bb+h,D); if(t1<=t0) continue;
        float dt=(t1-t0)/18., s=0.; vec3 l; for(int k=0;k<18;k++){ vec3 P=uCam+R*(t0+(float(k)+j)*dt); float e=beamS(i,P,l,.45); if(e>.003) s+=e*shade(i,P)*(.72+.6*vn(P.xz*.5+vec2(P.y*.7-uTime*.12,uTime*.05))); }
        sum+=s*dt*uLS[i].w; }
      o=vec4(sum,0.,0.,1.); }`),m=f(Sr+`
    void main(){
      float beat=floor(uTime*6.); vec2 k=px*uPx, w=vec2(vn(vUv*vec2(38.,24.)+beat*3.1),vn(vUv*vec2(38.,24.)+40.+beat*3.1))-.5; w+=1.6*(vec2(vn(vUv*9.),vn(vUv*9.+70.))-.5);
      vec2 uv=vUv+w*k*1.5; vec4 A=texture(a,uv), B=texture(b,uv); float d=B.w;
      vec2 e=k*.95; vec4 n1=texture(b,uv+vec2(e.x,0.)), n2=texture(b,uv-vec2(e.x,0.)), n3=texture(b,uv+vec2(0.,e.y)), n4=texture(b,uv-vec2(0.,e.y));
      float dd=max(abs(1./n1.w+1./n2.w-2./d),abs(1./n3.w+1./n4.w-2./d))*d, nn=max(distance(n1.xyz,n2.xyz),distance(n3.xyz,n4.xyz));
      float edge=max(smoothstep(.035,.10,dd),smoothstep(.55,1.0,nn)*.85)*(1.-A.a*.92);
      vec2 r=px*2.; float s=(texture(v,uv).r*2.+texture(v,uv+r*vec2(1.,1.)).r+texture(v,uv+r*vec2(-1.,1.)).r+texture(v,uv+r*vec2(1.,-1.)).r+texture(v,uv+r*vec2(-1.,-1.)).r+texture(v,uv+r*vec2(0.,1.8)).r+texture(v,uv+r*vec2(1.8,0.)).r)/8.;
      float t=A.r+s*.105; vec2 c=vUv-.5; t*=1.-dot(c,c)*.75;
      t=1.-exp(-t*1.55); t=mix(t,t*t*(3.-2.*t),.75);
      float ink=smoothstep(-.09,.09,A.g-t); ink=max(ink,smoothstep(.055,.015,t)); 
      float mark=max(edge,A.b*.9); float dark=smoothstep(.34,.16,t);
      ink=max(ink,mark*(1.-dark)); ink-=mark*dark*(.12+.50*smoothstep(.01,.16,t)); ink=clamp(ink,0.,1.);
      vec2 q=gl_FragCoord.xy/uPx; float gr=vn(q*.9)*.5+vn(q*.33)*.5; ink=clamp(ink+(gr-.5)*.10*step(.02,ink)*step(ink,.995),0.,1.); ink*=1.-.05*smoothstep(.70,.9,vn(q*.21+9.));
      vec3 paper=vec3(.945,.925,.880)*(1.-.05*gr); paper*=mix(.62,1.,smoothstep(.0,.62,t)); vec3 col=mix(paper,vec3(.040,.038,.045),ink);
      col=mix(vec3(.040,.038,.045),col,uFade); o=vec4(col,1.); }`),x=new un;x.setAttribute("position",new De([-1,-1,0,3,-1,0,-1,3,0],3));let y=new Rs,g=new Ie(x,m),u=new Ts;g.frustumCulled=!1,u.add(g);let v=new Je,E=new K,M=new K,A=new K;return{fade:a.uFade,resize(_,p){n.setSize(_,p),s.setSize(_>>1,p>>1),r.setSize(_>>1,p>>1),a.px.value.set(1/_,1/p),_e.uPx.value=Math.max(.75,p/900)},render(_,p){p.getWorldDirection(E),M.setFromMatrixColumn(p.matrixWorld,1),v.projectionMatrix.copy(p.projectionMatrix),v.projectionMatrixInverse.copy(p.projectionMatrixInverse),v.position.copy(p.position),v.position.y*=-1,v.up.set(M.x,-M.y,M.z),v.lookAt(A.set(v.position.x+E.x,v.position.y-E.y,v.position.z+E.z)),v.updateMatrixWorld(),_e.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(v.projectionMatrix).multiply(v.matrixWorldInverse);let T=_e.uPx.value;_e.uPx.value=T*.5,_e.uRefl.value=o,i.setRenderTarget(s),i.clear(),i.render(_,v),_e.uPx.value=T,_e.uRefl.value=s.textures[0],i.setRenderTarget(n),i.clear(),i.render(_,p),a.uInv.value.multiplyMatrices(p.matrixWorld,p.projectionMatrixInverse),a.uCam.value.copy(p.position),g.material=h,i.setRenderTarget(r),i.render(u,y),g.material=m,i.setRenderTarget(null),i.render(u,y)}}}var me=(i,t,e)=>Math.min(e,Math.max(t,i)),Xt=(i,t,e)=>i+(t-i)*e,de=(i,t,e)=>(i=me((i-t)/(e-t),0,1),i*i*(3-2*i)),tn=i=>Math.atan2(Math.sin(i),Math.cos(i)),mn=class{constructor(t,e,n=0){this.w=t*Math.PI*2,this.z=e,this.x=n,this.v=0}to(t,e){let n=Math.max(1,Math.ceil(e*120)),s=e/n;for(let r=0;r<n;r++)this.v+=((t-this.x)*this.w*this.w-2*this.z*this.w*this.v)*s,this.x+=this.v*s;return this.x}},yl=class{constructor(t){this.n=t,this.out=new Float64Array(t),this.last=new Float64Array(t),this.off=new Float64Array(t),this.vel=new Float64Array(t),this.speed=new Float64Array(t),this.cut=!1,this.fresh=!0,this.k=14}change(t=.28){this.cut=!0,this.k=4.6/t}apply(t,e){let{n,out:s,last:r,off:o,vel:a,speed:l,k:c}=this;for(let d=0;d<n;d++){this.fresh&&(r[d]=s[d]=t[d]),this.cut&&(o[d]=s[d]-t[d],a[d]=me(l[d],-9,9));let f=a[d]+c*o[d],h=Math.exp(-c*e);o[d]=(o[d]+f*e)*h,a[d]=(a[d]-c*f*e)*h;let m=t[d]+o[d];l[d]=e>0?(m-s[d])/e:0,s[d]=m}return this.cut=this.fresh=!1,s}};function Hn(i,t,e=0,n=0){let s=i.length;if(t<=i[0][0])return i[0][1];if(t>=i[s-1][0])return i[s-1][1];let r=0;for(;t>i[r+1][0];)r++;let[o,a]=i[r],[l,c]=i[r+1],d=l-o,f=y=>{if(y<=0)return e;if(y>=s-1)return n;let g=i[y-1],u=i[y],v=i[y+1],E=(u[1]-g[1])/(u[0]-g[0]),M=(v[1]-u[1])/(v[0]-u[0]);return E*M<=0?0:2*E*M/(E+M)},h=(t-o)/d,m=h*h,x=m*h;return a*(2*x-3*m+1)+f(r)*d*(x-2*m+h)+c*(3*m-2*x)+f(r+1)*d*(x-m)}var us=(i=0,t=0,e=0)=>new K(i,t,e),Ns=.82,Vi=.47,ds=.46,Hi=.3,Ln=.27,rh=us(),Ml=us(),hd=us(),ud=new Se,Mi=us(),dd=us(),Gn=(i,t,e)=>(Ml.copy(t).normalize(),rh.crossVectors(Ml,e).normalize(),hd.crossVectors(rh,Ml),ud.makeBasis(rh,Ml,hd),i.setFromRotationMatrix(ud)),Si=(i,t,e,n)=>{Mi.copy(t).sub(e),Gn(i.quaternion,Mi,n),i.position.copy(t)},Tr=(i,t,e,n,s,r)=>{Mi.copy(e).sub(t);let o=Mi.length(),a=(n+s)*.9985;o>a&&(Mi.multiplyScalar(a/o),o=a,e.copy(t).add(Mi)),o=Math.max(o,Math.abs(n-s)+.01),Mi.normalize();let l=(n*n+o*o-s*s)/(2*o),c=Math.sqrt(Math.max(n*n-l*l,0));return dd.copy(r).addScaledVector(Mi,-r.dot(Mi)).normalize(),i.copy(t).addScaledVector(Mi,l).addScaledVector(dd,c)};function Sl(i,{coat:t=.3,dark:e=.12,felt:n=.2,len:s=.6,hat:r="fedora",arms:o=[],cigar:a=!1,mask:l=!1}={}){let c=new _n;i.add(c);let d=t,f=e,h=n,m=(xt,J)=>{let rt=new Cn;J(rt);let w=new Ie(rt.done(),zi);return w.frustumCulled=!1,xt.add(w),w},x=new _n,y=new _n,g=new _n;c.add(x,y,g),m(g,xt=>xt.ball(0,.075,0,.1,ut.figure,d,1.66,1.1,1.22,14)),m(x,xt=>{xt.loft([[-.05,.172,.128],[.04,.165,.122],[.14,.182,.134],[.27,.205,.142],[.38,.212,.134],[.445,.185,.115],[.48,.12,.092],[.5,.07,.07]],ut.figure,d,20,.85),xt.loft([[-.012,.181,.137],[.045,.177,.134]],ut.figure,f,20,.85),xt.box(-.035,-.018,.13,.035,.052,.15,ut.figure,.7);for(let rt of[-1,1]){{let w=[[rt*.01,.17,.158],[rt*.125,.36,.152],[rt*.11,.475,.118],[rt*.034,.46,.14]];xt.quad(...rt>0?w:[w[0],w[3],w[2],w[1]],ut.figure,Math.min(.75,d+.3))}xt.box(rt*.12,.452,-.03,rt*.2,.468,.03,ut.figure,Math.min(.7,d+.25));for(let w of[.1,.19])xt.ball(rt*.055,w,.15,.013,ut.figure,.1,1,1,.6,6)}xt.quad([-.01,.2,.151],[.01,.2,.151],[.056,.485,.124],[-.056,.485,.124],ut.figure,.92),xt.quad([-.008,.22,.157],[.008,.22,.157],[.015,.48,.131],[-.015,.48,.131],ut.figure,.06);let J=[];for(let rt=0;rt<=14;rt++){let w=.55+rt/14*(Math.PI*2-1.1);J.push([Math.sin(w),Math.cos(w)])}xt.grid([[.445,.105,.092],[.53,.118,.108],[.575,.14,.128]].slice(0,r==="fedora"?3:2).map(([rt,w,B])=>J.map(([Y,S])=>[Y*w,rt-.03*S,S*B-.005])),ut.figure,d+.08)}),m(y,xt=>{xt.loft([[-.05,.055,.058],[.02,.055,.06],[.035,.058,.078,0,.012],[.06,.072,.096,0,.012],[.1,.08,.102,0,.006],[.155,.083,.102],[.21,.078,.096],[.25,.05,.06]],ut.figure,Ns,16,.92),xt.grid([[.158,.012,.098],[.128,.017,.119],[.11,.019,.124],[.1,.013,.106]].map(([rt,w,B])=>[[-w,rt,B-.022],[0,rt,B],[w,rt,B-.022]]),ut.figure,Ns);for(let rt of[-1,1])xt.ball(rt*.083,.125,0,.022,ut.figure,Ns*.9,.4,1.2,.8,7),xt.box(rt*.018,.15,.094,rt*.052,.16,.103,ut.figure,.08),xt.box(rt*.022,.132,.092,rt*.046,.143,.099,ut.figure,.12);if(xt.box(-.026,.078,.1,.026,.084,.108,ut.figure,.15),xt.loft([[.04,.084,.1,0,-.012],[.12,.087,.1,0,-.014],[.2,.086,.102,0,-.006]],ut.figure,.1,14),xt.box(-.05,.02,.05,.05,.19,.101,ut.figure,Ns),l&&xt.loft([[.045,.08,.1,0,.01],[.075,.088,.112,0,.01],[.122,.09,.112,0,.008],[.128,.084,.104,0,.006]],ut.figure,.62,16,.92),r==="police"){xt.loft([[.175,.094,.114],[.225,.098,.118]],ut.figure,.06,18),xt.loft([[.225,.098,.118],[.25,.134,.154,0,.004],[.285,.14,.16,0,.006],[.3,.11,.13,0,.002],[.305,.02,.03]],ut.figure,h,18),xt.grid([[.118,.196],[.185,.172]].map(([rt,w])=>Array.from({length:9},(B,Y)=>{let S=(Y/8-.5)*2;return[Math.sin(S)*.108,w-.014*Math.abs(S),rt*Math.cos(S)+.01]})),ut.figure,.04),xt.ball(0,.25,.15,.026,ut.figure,1.1,1,1.25,.5,7);return}if(r==="cloche"){xt.loft([[.15,.112,.128],[.165,.1,.12],[.215,.1,.12],[.265,.086,.104],[.3,.03,.04]],ut.figure,h,18),xt.loft([[.172,.103,.123],[.2,.103,.123]],ut.figure,.85,18),xt.loft([[.02,.088,.092,0,-.022],[.09,.1,.098,0,-.022],[.17,.098,.1,0,-.014]],ut.figure,.22,14),xt.box(-.05,.03,.06,.05,.16,.101,ut.figure,Ns);return}if(r==="flat"){xt.loft([[.175,.094,.112],[.2,.118,.136,0,.004],[.235,.124,.142,0,.006],[.268,.1,.118,0,.004],[.282,.03,.04]],ut.figure,h,18),xt.grid([[.118,.186],[.178,.172]].map(([rt,w])=>Array.from({length:9},(B,Y)=>{let S=(Y/8-.5)*2.1;return[Math.sin(S)*.112,w-.012*Math.abs(S),rt*Math.cos(S)+.01]})),ut.figure,h*.6);return}xt.loft([[.185,.1,.122],[.222,.101,.123]],ut.figure,.05,20),xt.loft([[.21,.099,.121],[.26,.096,.117],[.31,.084,.106,0,.004],[.342,.064,.092,0,.006],[.344,.04,.074,0,.006],[.312,.01,.055,0,.006]],ut.figure,h,20);let J=rt=>Array.from({length:25},(w,B)=>{let Y=B%24/24*Math.PI*2,S=Math.sin(Y),N=Math.cos(Y);return[S*Xt(.092,.168,rt),.19+rt*(.026*S*S-.034*Math.max(N,0)+.012*Math.max(-N,0)),N*Xt(.114,.19,rt)]});xt.grid([J(0),J(.5),J(1)],ut.figure,h),xt.grid([J(1).map(rt=>[rt[0],rt[1]-.007,rt[2]]),J(0).map(rt=>[rt[0],rt[1]-.007,rt[2]])],ut.figure,.06)});let u=null;a&&(u=new _n,m(u,xt=>{xt.bar([0,0,0],[0,0,.062],.0042,ut.figure,.95),xt.ball(0,0,.064,.0062,ut.glow,1.7,1,1,1,6)}),u.position.set(-.02,.08,.104),u.rotation.set(.16,-.38,0),y.add(u));let v=new _n;v.items={},c.add(v);for(let xt of o){let J=m(v,rt=>Pn[xt].draw(rt));J.visible=!1,v.items[xt]=J}let E=xt=>{for(let J in v.items)v.items[J].visible=J===xt;v.len=Pn[xt]?.len||0};E(o[0]),r==="police"&&m(x,xt=>{xt.ball(.085,.335,.128,.026,ut.figure,1.1,1,1.2,.5,7),xt.quad([.1,.02,.148],[.13,.02,.144],[-.12,.43,.122],[-.15,.43,.112],ut.figure,.55)});let M=(xt,J,[rt,w])=>m(c,B=>{B.loft(xt,ut.figure,J,12),B.ball(0,rt,0,w,ut.figure,J)}),A=[],_=[];for(let xt of[1,-1])A.push({x:xt,a:M([[-Hi-.02,.058,.06],[-Hi*.5,.066,.068],[-.02,.072,.076],[.035,.05,.058],[.05,.01,.01]],d,[-Hi,.06]),b:m(c,J=>{J.loft([[-Ln+.03,.055,.058],[-Ln+.06,.058,.06],[-.1,.056,.06],[.02,.057,.06]],ut.figure,d,12),J.loft([[-Ln+.055,.061,.064],[-Ln+.085,.061,.064]],ut.figure,f+.1,12),J.ball(0,-Ln-.025,.005,.042,ut.figure,Ns,.62,1.35,.95,9),J.ball(0,-Ln-.07,.02,.026,ut.figure,Ns,.8,1.5,.8,7)})}),_.push({x:xt,a:M([[-Vi-.02,.062,.068],[-Vi*.5,.076,.084],[0,.088,.098],[.05,.07,.08]],f,[-Vi,.064]),b:M([[-ds+.02,.062,.078],[-ds*.5,.058,.066],[.02,.062,.068]],f,[0,.062]),foot:m(c,J=>{J.loft([[-.085,.046,.125,0,.055],[-.055,.05,.13,0,.055],[-.03,.044,.105,0,.035],[.02,.038,.05,0,0],[.05,.036,.045,0,0]],ut.figure,.07,12),J.box(-.042,-.088,-.068,.042,-.055,0,ut.figure,.03)})});let p=s>.4?9:6,T=28,U=Array.from({length:p},(xt,J)=>{let rt=J/(p-1),w=rt*s/.6;return{y:.02-rt*s,a:Xt(.17,.262,w**.9),b:Xt(.127,.222,w**.9)}}),D=U.map(()=>({x:0,z:0,vx:0,vz:0})),b=new un,C=new Float32Array((T+1)*p*3),z=new Float32Array(C.length),W=new Float32Array((T+1)*p*2),Z=new Float32Array(W.length),lt=[];for(let xt=0;xt<W.length;xt+=2)W[xt]=ut.figure,W[xt+1]=d;for(let xt=0;xt<p-1;xt++)for(let J=0;J<T;J++){let rt=xt*(T+1)+J,w=rt+T+1;lt.push(rt,w,rt+1,rt+1,w,w+1)}b.setIndex(lt);for(let[xt,J,rt]of[["position",C,3],["normal",z,3],["uv",Z,2],["aM",W,2]])b.setAttribute(xt,new wn(J,rt));let tt=new Ie(b,zi);tt.frustumCulled=!1,g.add(tt);let ct=new $e,st=us(),mt=us(),Dt=us();function Bt(xt,J,rt,w,B){ct.copy(B).multiply(g.quaternion).invert(),st.set(0,-1,0).applyQuaternion(ct),mt.copy(w).applyQuaternion(ct);let Y=Math.sin(J*.9)*.012+Math.sin(J*2.3)*.006,S=g.quaternion.clone().invert(),N=_.map((G,ot)=>(Dt.copy(rt[ot]).sub(g.position).applyQuaternion(S),[Math.atan2(Dt.z,-(Dt.y+.02)),Dt.x])),I=me(st.x,-.9,.9),V=me(st.z,-.9,.9),O=Math.max(0,st.y);U.forEach((G,ot)=>{let $=ot/(p-1)*s/.6,bt=D[ot],Q=ot?D[ot-1]:null,dt=me((-mt.x*.04+I*.42+Y)*$,-.42,.42),ft=me((-mt.z*.05+V*.42)*$,-.42,.42),Et=Math.max(1,Math.ceil(xt*120)),Lt=xt/Et,at=Math.exp(-Lt*6.5);for(let Pt=0;Pt<Et;Pt++)bt.vx+=((dt-bt.x)*55+(Q?(Q.x*1.15-bt.x)*30:0))*Lt,bt.vz+=((ft-bt.z)*55+(Q?(Q.z*1.15-bt.z)*30:0))*Lt,bt.vx*=at,bt.vz*=at,bt.x+=bt.vx*Lt,bt.z+=bt.vz*Lt;let F=G.y+O*$*.28,gt=Math.atan2(bt.z,.6*Math.max($,.2));for(let Pt=0;Pt<=T;Pt++){let Kt=Pt%T/T*Math.PI*2,Tt=Math.sin(Kt),ee=Math.cos(Kt),qt=1+.055*$*Math.sin(Kt*7+ot*.25),$t=Tt*G.a*qt,L=ee*G.b*qt,R=de(Tt,-.35,.35),j=Math[ee>0?"max":"min"](N[0][0],N[1][0]),At=Xt(Xt(N[1][0],N[0][0],R),j,.85*(1-de(Math.abs(Tt),.15,.6))),wt=me(Xt(Math.min(0,N[1][1]+.13),Math.max(0,N[0][1]-.13),R),-.12,.12),Ut=Math.atan2(Math.abs(L)-.115,Math.max(.12,-G.y)),Vt=de(ee,-.6,.6),vt=Math.min(At+Ut,gt),Mt=Math.max(At-Ut,gt),zt=me(Xt(vt,Mt,Vt),-1.1,1.6)*Math.min(1,$*Xt(2.6,5,de(Math.abs(At),.5,1.1))),Yt=Math.cos(zt),k=Math.sin(zt),pt=(ot*(T+1)+Pt)*3,H=F+.02*$*Math.cos(Kt*2)-.012*$*Math.abs(Tt);C[pt]=$t+bt.x+wt*$;let yt=Math.min(0,H+.43),Rt=H-yt,It=Xt(gt,zt,.45),Ht=Math.cos(It),Ct=Math.sin(It);C[pt+1]=Rt*Yt+yt*Ht+L*k,C[pt+2]=L*Yt-Rt*k-yt*Ct}});for(let G=0;G<p;G++)for(let ot=0;ot<=T;ot++)C[(G*(T+1)+ot)*3+1]+=.065;b.attributes.position.needsUpdate=!0,b.computeVertexNormals();for(let G=0;G<p;G++){let ot=G*(T+1)*3,$=ot+T*3;for(let bt=0;bt<3;bt++)z[ot+bt]=z[$+bt]=(z[ot+bt]+z[$+bt])/2}}return{root:c,chest:x,head:y,pelvis:g,arms:A,legs:_,cig:u,cane:v,hold:E,drape:Bt}}var ps=(i=0,t=0,e=0)=>new K(i,t,e),Gi=ps(),fs=ps(),Us=.088,bl=.11,fd=.17,oh=.922,Er=class{constructor(){this.legs=[1,-1].map(t=>({x:t,b:ps(),dir:ps(0,0,1),up:ps(0,1,0),pitch:0,u:-1,b0:ps(),p0:0,d0:ps(0,0,1),ank:ps(),timed:!1,err:0})),this.ph=0,this.gait=!1,this.T=1,this.st=.6,this.run=0,this.g=0}plant(t,e,n){for(let s of this.legs)this.fromAnkle(s,e,n),t(s.b),s.u=-1,s.dir.copy(e),s.up.copy(n);this.gait=!1}lift(t,e,n=.35){for(let s of this.legs)this.fromAnkle(s,t,e),this.start(s),s.u=n,s.timed=!0;this.gait=!1}fromAnkle(t,e,n){t.b.copy(t.ank).addScaledVector(e,bl).addScaledVector(n,-Us)}start(t){t.b0.copy(t.b),t.p0=t.pitch,t.d0.copy(t.dir),t.u=0,t.timed=!1}update(t){let{dt:e,p:n,vel:s,fwd:r,left:o,up:a,place:l,rest:c}=t,d=Math.min(s.length(),6.5),f=this.run=de(d,2.2,3.7),h=this.g=me(d/.9,0,1),m=this.T=Xt(Xt(1.28,.98,me(d/1.7,0,1)),Xt(.72,.6,me((d-3.4)/2,0,1)),f),x=this.st=Xt(.61,.335,f),y=this.legs,g=this.gait;if(this.gait=d>(g?.28:.42),this.gait&&!g){let u=y.findIndex(M=>M.u>=0);u<0&&(u=Gi.copy(y[0].b).sub(y[1].b).dot(s)<0?0:1);let v=Math.max(y[u].u,.02);this.ph=(x+v*(1-x)-u*.5+2)%1;let E=y[1-u];E.u>=0&&(l(E.b),E.u=-1)}this.gait&&(this.ph=(this.ph+e/m)%1),y.forEach((u,v)=>{let E=(this.ph+v*.5)%1,M=d*m*x*.5,A=!1;if(this.gait)E>=x&&u.u<0&&this.start(u),E<x&&u.u>=0&&(A=!0),u.u>=0&&!A&&(u.u=Math.max(u.u,(E-x)/(1-x)));else if(u.u>=0)u.u+=e/.27,u.u>=1&&(A=!0);else{let[_,p,T]=c[v];fs.copy(n).addScaledVector(o,_).addScaledVector(r,p),Gi.copy(u.b).sub(fs),Gi.addScaledVector(a,-Gi.dot(a));let U=y[1-v],D=Gi.length(),b=u.dir.dot(r);U.u<0&&(D>.1&&D>=U.err||b<.8)&&(this.start(u),u.timed=!0),u.err=D}if(u.u>=0){if(this.gait){let b=Xt(.095,.05,f);fs.copy(n).addScaledVector(s,Math.max(0,1-u.u)*(1-x)*m).addScaledVector(s,M/Math.max(d,.01)).addScaledVector(o,u.x*b).addScaledVector(r,.07)}else{let b=c[v];fs.copy(n).addScaledVector(o,b[0]).addScaledVector(r,b[1])}l(fs);let _=me(u.u,0,1),p=_*_*(3-2*_),T=this.gait?Math.sin(_*Math.PI)*Xt(.055,.2,f)+f*.13*Math.sin(Math.min(1,_*1.9)*Math.PI):.06*Math.sin(_*Math.PI);u.b.lerpVectors(u.b0,fs,p);let U=Gi.copy(fs).sub(u.b0).dot(a);u.b.addScaledVector(a,T*(.35+.65*h)+Math.max(0,U)*Math.sin(_*Math.PI)*.7),u.dir.lerpVectors(u.d0,r,p).normalize(),u.up.lerp(a,1-Math.exp(-e*16)).normalize();let D=Xt(.72,1.15,f)*h;u.pitch=this.gait?_<.3?Xt(u.p0,D,de(_,0,.3)):Xt(D,Xt(-.26,-.04,f)*h,de(_,.3,.92)):Xt(u.p0,0,p)+.25*Math.sin(_*Math.PI),A&&(u.b.copy(fs),u.u=-1,u.err=0,u.up.copy(a),t.onStep?.(f,u))}else{let _=this.gait?E/x:0,p=this.gait?de(_,Xt(.6,.45,f),1)*Xt(.55,.75,f)*h-(1-de(_,0,.18))*Xt(.26,.04,f)*h:0;u.pitch+=(p-u.pitch)*(1-Math.exp(-e*40))}this.ankle(u),u.u<0&&(Gi.copy(u.ank).sub(n),Gi.addScaledVector(a,-Gi.dot(a)).length()>.8&&(this.start(u),u.timed=!0,this.gait&&(this.ph=(x+.02-v*.5+2)%1)))})}ankle(t){let e=Math.cos(t.pitch),n=Math.sin(t.pitch),s,r;if(t.pitch>=0)s=-bl*e+Us*n,r=Us*e+bl*n;else{let o=fd-bl;s=-fd+o*e+Us*n,r=Us*e-o*n}t.ank.copy(t.b).addScaledVector(t.dir,s).addScaledVector(t.up,r)}};var xe=(i=0,t=0,e=0)=>new K(i,t,e),wl=()=>new $e,Wn=.93,Ar=Math.PI*2,bi={walk:1.65,run:4.7,jump:4.9,wall:4.4,wallTime:4,wallTop:6.4},ii=0,Rr=1,Fs=2,gn=3,qe=6,Tl=9,nn=12,ms=15,si=18,Os=21,Wi=24,pd=27,_x=[{hips:[-.5,.42,-.32],chest:[-.6,.6,-.1],bow:[.05,.16,.1],arm:[-1.75,.95,-.6],lift:[.3,-.06,-.1],reach:[.36,.5,.34],az:[-2.8,1.9,.1],el:[.75,-.05,1.15]},{hips:[.24,-.34,-.32],chest:[.45,-.4,-.1],bow:[.12,.14,.1],arm:[1,-.95,-.6],lift:[-.05,-.02,-.1],reach:[.36,.54,.34],az:[1.55,-1.3,.1],el:[.3,0,1.15]},{hips:[-.32,.22,-.32],chest:[-.35,.3,-.1],bow:[-.22,.52,.1],arm:[-.55,.02,-.6],lift:[1.35,-.5,-.1],reach:[.33,.54,.34],az:[-.1,.05,.1],el:[2.5,-.45,1.15]}],vx={hips:0,bow:.02,chest:.03,arm:.06,lift:.06,reach:.07,az:.1,el:.1};function md(i,t){let e=Sl(i,{arms:Object.keys(Pn),cigar:!0}),{root:n,chest:s,head:r,pelvis:o,arms:a,legs:l}=e,c=new Er,d=new yl(pd),f=new Float64Array(pd),h=xe(),m=xe(),x=xe(0,1,0),y=xe(0,0,1),g=xe(1,0,0),u=xe(1,0,0),v=xe(0,0,1),E=xe(),M=xe(),A=xe(),_=xe(),p=wl(),T=wl(),U=wl(),D=new Fn(0,0,0,"YXZ"),b={root:n,feet:c,position:h,vel:m,com:E,up:x,fwd:y,heading:0,face:0,speed:0,mode:"ground",smoke:0,hold:0,idle:0,tip:xe(),mouth:xe(),stop:0,jolt:0,guard:0,atk:null,rail:null,wall:null,dive:null,cane:{a:xe(),b:xe(),a0:xe(),b0:xe(),live:!1},on:{},hp:100,inv:0,rest:0,weapon:"cane",stats:{slide:0,plants:0}},C=[xe(),xe()],z=[xe(),xe()],W=[{f:xe(),p:0},{f:xe(),p:0}],Z=[{at:xe(),w:0},{at:xe(),w:0}],lt=new mn(3.4,.55),tt=new mn(3.6,.6),ct=new mn(3.6,.6),st=new mn(2.2,.72),mt=new mn(2,.72),Dt=new mn(2.3,.62),Bt=new mn(3.2,.5),xt=new mn(7,.28),J=new mn(2.8,.42),rt=new mn(2.8,.42),w=new mn(5,1),B=new mn(5,1),Y=0,S=0,N=-1,I=0,V=0,O=0,G=0,ot=0,$=0,bt=xe(),Q=0,dt=0,ft=0,Et=0,Lt=0,at=0,F=0,gt=!0,Pt=!0,Kt=0,Tt=xe(),ee=0,qt=0,$t=xe(),L=wl(),R=xe(),j=xe(),At=()=>{b.mode==="wall"?(x.set(b.wall.nx,0,b.wall.nz),v.set(0,1,0),u.crossVectors(x,v)):(x.set(0,1,0),u.set(1,0,0),v.set(0,0,1)),y.copy(u).multiplyScalar(Math.sin(S)).addScaledVector(v,Math.cos(S)),g.crossVectors(x,y)},wt=H=>{if(b.mode==="wall"){let yt=b.wall,Rt=yt.at+(yt.nx||yt.nz)*t.relief(H.x,H.y,H.z,yt);yt.nx?H.x=Rt:H.z=Rt}else H.y=t.floor(H.x,H.z,Y);return H},Ut=(H,yt)=>{b.mode=H,d.change(yt),gt=!0},Vt=(H,yt)=>{b.on.step?.(H),b.stats.plants++},vt=(H,yt)=>{m.y=H,G=0,dt=h.y,Q=yt??(c.legs[0].b.clone().sub(h).dot(y)>c.legs[1].b.clone().sub(h).dot(y)?1:0),Ut("air",.2),b.on.jump?.()},Mt=()=>{let H=Math.min(14,-m.y),yt=Math.hypot(m.x,m.z);if(h.y=Y=t.floor(h.x,h.z,h.y+.1),m.y=0,N=-1,H>8.4&&yt>2.2){k(!0);return}Ut("ground",.16),At(),c.plant(wt,y,x),Dt.v+=H*.62,Bt.v+=H*.5,at=H>8.4?.75:H>5.5?.16:.07,b.on.land?.(H),yt>1&&(c.gait=!0,c.ph=Q?.5:0,c.start(c.legs[1-Q]),c.legs[1-Q].u=.3)},zt=H=>{E.set(h.x,h.y+Wn,h.z);let yt=Math.max(0,-(m.x*H.nx+m.z*H.nz));b.wall=H,S=0,b.mode="wall",At();let Rt=m.dot(u),It=yt*.55+Math.max(0,m.y)*.25+.5;S=Math.atan2(Rt,It),Kt=me(Math.hypot(Rt,It),3.8,bi.run),h.copy(E),H.nx?h.x=H.at:h.z=H.at,h.y=Math.max(h.y,.75),ot=0,Ut("wall",.26),At(),c.lift(y,x,.45),c.legs[1].u=.1,b.on.land?.(3)},Yt=(H,yt)=>{let Rt=b.wall;bt.set(Rt.nx,0,Rt.nz),$=.45,m.copy(y).multiplyScalar(Kt*(H>2?.75:.9)).addScaledVector(bt,H),m.y=H>2?yt:me(m.y,-3,3)+yt,h.addScaledVector(x,Wn),h.y-=Wn,b.wall=null,Y=t.floor(h.x,h.z,Math.max(0,h.y)),h.y=Math.max(h.y,Y+.02),S=Math.atan2(m.x,m.z),G=.1,Q=1-Q,Ut("air",.34),At(),b.on.jump?.()},k=H=>{let yt=Math.max(Math.hypot(m.x,m.z),3.4),Rt=H?S:b.go,It=xe(Math.sin(Rt),0,Math.cos(Rt)),Ht=H?null:b.rail,Ct=1.35,Qt=.34+h.y,Jt=t.floor(h.x,h.z,h.y);Ht&&(It.set(It.x+Ht.nx*.8,0,It.z+Ht.nz*.8).normalize(),Ht=t.rail(h.x,h.z,It.x,It.z,4)||Ht,Ct=Math.max(.75,Ht.t),Qt=Ht.h);let Nt=Math.max(.22,Ct-.52),te=me((Nt-.1)/yt,.2,.46),Me=Math.max(3.6,yt*.95),Ee=H?{t:[0,.16,.34,.5,.64],s:[0,.55,1.15,1.7,2.2],y:[.86,.4,.36,.62,.8],a:[.55,2.6,4.7,5.95,Ar],F:[0,0,0,0,0]}:{t:[0,.11,.11+te,.11+te+.62/Me,.11+te+1.5/Me,.11+te+2.05/Me,.11+te+2.65/Me,.11+te+3.25/Me,.11+te+3.75/Me],s:[0,.11*yt,Nt+.11*yt*.3,Nt+.62,Nt+1.45,Nt+1.95,Nt+2.5,Nt+3.05,Nt+3.55],y:[Wn-.04,.74,Qt-h.y+.47,Qt-h.y+.5,.68,.36,.36,.62,.8],a:[0,.3,1.42,1.8,2.62,3.75,5.05,5.98,Ar],F:[0,0,0,0,1,1,1,1,1]};H||(Ee.s[2]=Math.max(Ee.s[2],Ee.s[1]+.12));let Zi=H?Jt:t.floor(h.x+It.x*(Nt+1.6),h.z+It.z*(Nt+1.6),h.y+.1),qn=xn=>Ee.t.map((an,ln)=>[an,Ee[xn][ln]+(xn==="y"?Ee.F[ln]?Zi:h.y:0)]),Oe=Ee.t,Ji=b.dive={t:0,v:yt,tail:H,r:Ht,dir:It,D:Ct,H:Qt,s:qn("s"),y:qn("y"),a:qn("a"),T:Oe,end:Oe[Oe.length-1],o:h.clone(),off:xe(),was:S,contact:H?-1:Oe[2],over:H?-1:Oe[3],ground:H?-1:Oe[4],land:Zi,exit:Math.max(yt*.85,2.6),rung:!1,thud:!1};if(Ht){let xn=Ht.alongX?"x":"z",an=me(Ht[xn],Ht.lo+.26,Ht.hi-.26);for(let[ln,ze]of[[0,1],[1,-1]]){let ri=Z[ln].at;ri.set(Ht.x,Ht.h+.055,Ht.z);let oi=Ht.alongX?It.z:-It.x;ri[xn]=an+ze*.21*(Math.sign(oi)||1)}}Ji.g=[1,-1].map(xn=>xe(h.x+It.x*(Nt+1.8)+It.z*xn*.24,Zi+.06,h.z+It.z*(Nt+1.8)-It.x*xn*.24)),S=tn(S),Ut("dive",.16),c.lift(y,x,0),b.on.jump?.()},pt=H=>{Et=Lt>0?(Et+1)%3:0;let yt=Pn[b.weapon].len,Rt=me(.36+yt*.96,.66,1.12),It=null,Ht=3.1,Ct=0;for(let Qt of H){if(!Qt.on||!Qt.up)continue;let Jt=Qt.position.x-h.x,Nt=Qt.position.z-h.z,te=Math.hypot(Jt,Nt),Me=Math.abs(tn(Math.atan2(Jt,Nt)-S)),Ee=Qt.hostile?1:0;te>3.1||Ee<Ct||!(Ee?Me<1.9||te<2.2:Me<.55&&te<2.2)||Ee===Ct&&te>=Ht||(Ct=Ee,Ht=te,It=Qt)}if(b.atk={k:Et,t:0,foe:It,done:new Set},b.guard=3.2,d.change(.16),Tt.set(0,0,0),ee=.24,It){let Qt=It.position.x-h.x,Jt=It.position.z-h.z,Nt=me(Ht-Rt,-.25,1.6)/Ht;Tt.set(Qt*Nt,0,Jt*Nt)}else Tt.copy(y).multiplyScalar(.45)};return b.setWeapon=H=>{b.weapon=H,e.hold(H)},b.hurt=(H,yt)=>b.mode==="dive"||b.mode==="wall"||b.mode==="ko"||b.inv>0?!1:(M.set(h.x-H.x,0,h.z-H.z).normalize(),J.v+=M.dot(y)*7,rt.v+=M.dot(g)*7,m.addScaledVector(M,1.8),b.hp-=yt,b.inv=.4,b.rest=0,b.guard=3,b.atk&&b.atk.t<.14&&(b.atk=null),N=-1,b.hp<=0&&(b.hp=0,b.atk=null,qt=0,m.set(0,0,0),Y=t.floor(h.x,h.z,h.y),Ut("ko",.2),c.lift(y,x,0),b.on.ko?.()),!0),b.revive=(H,yt,Rt)=>{h.set(H,0,yt),m.set(0,0,0),b.heading=Rt,b.hp=100,b.inv=2,b.mode="ground",b.guard=0,b.atk=b.dive=b.wall=null,F=0,c.gait=!1,c.legs.forEach(It=>{It.u=-1,It.pitch=0}),d.fresh=!0,b.hip=void 0,Pt=!0,J.x=rt.x=0},b.step=(H,yt,Rt,It)=>{if(b.inv-=H,b.rest+=H,b.rest>5&&b.mode!=="ko"&&(b.hp=Math.min(100,b.hp+9*H)),Pt){S=b.heading,Y=h.y=t.floor(h.x,h.z,0),At();for(let q of c.legs)q.b.copy(h).addScaledVector(g,q.x*.1).addScaledVector(y,.08),q.dir.copy(y),c.ankle(q)}let Ht=Math.hypot(Rt.x,Rt.z);j.copy(m),Rt.jump&&(I=.16),Rt.dive?V=.45:V>0&&b.rail&&Ht>.1&&(V=Math.max(V,H*3)),Rt.hit&&(O=.3),I-=H,V-=H,O-=H,$-=H,Lt-=H,at-=H,b.guard-=H,b.cane.live=!1;let Ct=b.go=Ht>.1?Math.atan2(Rt.x,Rt.z):S;if(b.rail=b.mode==="ground"?t.rail(h.x,h.z,Math.sin(Ct),Math.cos(Ct),4):null,b.rail&&b.rail.nx*Math.sin(Ct)+b.rail.nz*Math.cos(Ct)<.62&&(b.rail=null),b.mode==="ground"){let q=b.atk,ht=Rt.x,St=Rt.z,_t=Ht>.1?tn(Math.atan2(ht,St)-S):0,Gt=q?.22:at>.3?.25:1;q?.foe&&(_t=tn(Math.atan2(q.foe.position.x-h.x,q.foe.position.z-h.z)-S));let Ft=Rt.run&&Ht>2;ht*=Gt,St*=Gt;let Ot=ht-m.x,jt=St-m.z,le=Math.hypot(Ot,jt),he=Math.min(le,(Ht>.1?Ft?11:7.5:10)*H)/(le||1);m.x+=Ot*he,m.z+=jt*he,m.y=0;let ge=Xt(9,5.2,de(b.speed,1.5,4))*H;S=tn(S+me(_t*(1-Math.exp(-H*10)),-ge,ge));let Le=h.x,Zt=h.z;if(h.x+=m.x*H,h.z+=m.z*H,ee>0&&q){let sn=Math.min(H,ee)/.24;h.x+=Tt.x*sn,h.z+=Tt.z*sn,ee-=H}let Ve=t.collide(h,.3,Y);if(Ve&&t.collide(h,.26,99),Ve){let sn=(h.x-Le)/H,Ye=(h.z-Zt)/H;Math.hypot(sn,Ye)<Math.hypot(m.x,m.z)&&(m.x=sn,m.z=Ye)}b.speed=Math.hypot(m.x,m.z);let ae=t.floor(h.x,h.z,Y);ae<Y-.36?(Y=ae,G=.2,vt(0)):(Y=ae,h.y+=(ae-h.y)*(1-Math.exp(-H*15)),Math.abs(ae-h.y)<.002&&(h.y=ae)),b.mode==="ground"&&(q?(q.t+=H*Pn[b.weapon].speed,q.t>.42&&O>0?(O=0,Lt=1,pt(It)):q.t>.74&&(b.atk=null,d.change(.25),Lt=.5)):O>0&&N<0&&(O=0,pt(It)),N>=0?(N+=H,N>.13&&(N=-1,b.atk=null,vt(bi.jump))):I>0&&at<.3?(I=0,N=0):V>0&&N<0&&(!b.rail||b.rail.t<Math.max(1.5,b.speed*.46)||b.speed<2&&b.rail.t<1.6||V<H*1.5)&&(V=0,b.rail&&b.rail.t>2.6&&(b.rail=null),b.atk=null,k(!1)))}else if(b.mode==="air"){G+=H;let q=m.y>1.4?14:m.y>-1.4?6:17;m.y=Math.max(-15,m.y-q*H);let ht=Math.hypot(Rt.x-m.x,Rt.z-m.z),St=Ht>.1?Math.min(ht,4.5*H)/(ht||1):0;m.x+=(Rt.x-m.x)*St,m.z+=(Rt.z-m.z)*St;let _t=h.x,Gt=h.z,Ft=Rt.run&&Ht>.5&&G>.06&&m.y>-7&&h.y<bi.wallTop-.6?t.wall(h.x,h.y+Wn,h.z,.85):null,Ot=Ft&&!($>0&&Ft.nx===bt.x&&Ft.nz===bt.z),jt=Ft?-(m.x*Ft.nx+m.z*Ft.nz):0,le=Ft?-(Rt.x*Ft.nx+Rt.z*Ft.nz)/Ht:0;Ot&&h.y>t.floor(h.x,h.z,h.y)+.22&&Math.hypot(m.x,m.z)>1.6&&(jt>.5||le>.1)&&jt>-.5?zt(Ft):(h.addScaledVector(m,H),t.collide(h,.3,h.y,.12)&&(t.collide(h,.26,99),m.x=(h.x-_t)/H,m.z=(h.z-Gt)/H),Math.hypot(m.x,m.z)>.8&&(S=tn(S+tn(Math.atan2(m.x,m.z)-S)*(1-Math.exp(-H*5)))),b.speed=Math.hypot(m.x,m.z),Y=t.floor(h.x,h.z,h.y,.12),h.y<=Y&&m.y<=0&&Mt())}else if(b.mode==="wall"){ot+=H;let q=b.wall,ht=de(ot,.4,2.8),St=h.y>bi.wallTop-1&&Math.cos(S)>0;S=tn(S-Rt.ix*1.9*H+(Math.sign(S)||1)*Math.abs(Math.sin(S))*ht*1*H+(St?(Math.sign(S)||1)*3.2*H:0)),Kt=me(Kt+(-Math.cos(S)*3.2+(bi.wall-Kt)*1.1)*H,0,6),At(),m.copy(y).multiplyScalar(Kt),M.copy(h),h.addScaledVector(m,H);let _t=t.skirtWall(h,q,.45);q.nx?h.x=q.at:h.z=q.at;let Gt=M.sub(h).length()/H;if(_t&&Gt<Kt*.35&&(Kt-=14*H),_t){let Ot=h.clone().sub(A.copy(h).add(M));if(Ot.length()>.001){let jt=Math.atan2(Ot.dot(u),Ot.dot(v));S=tn(S+tn(jt-S)*(1-Math.exp(-H*6)))}}b.speed=Kt;let Ft=t.wall(h.x+q.nx*.3,h.y,h.z+q.nz*.3,.6);I>0?(I=0,Yt(4.4,4.4)):!Ft||Ft.nx!==q.nx||Ft.nz!==q.nz?Yt(.4,1.2):Ht<.3||!Rt.run||ot>bi.wallTime||Kt<1.5?Yt(1.3,.6):h.y<.72&&Math.cos(S)<.1?Yt(1.2,0):h.y>bi.wallTop+.3?Yt(1.6,.4):b.wall=Ft}else if(b.mode==="dive"){let q=b.dive;q.t+=H;let ht=Hn(q.s,q.t,q.v,q.exit);M.set(q.o.x+q.dir.x*ht+q.off.x,0,q.o.z+q.dir.z*ht+q.off.z),h.x=M.x,h.z=M.z;let St=Hn(q.y,q.t);t.collide(h,.28,Math.max(St-.9,q.t<q.ground?q.H-.2:0),.2);{let _t=Math.hypot(h.x-M.x,h.z-M.z);_t>.1&&(h.x=M.x+(h.x-M.x)/_t*.1,h.z=M.z+(h.z-M.z)/_t*.1)}t.collide(h,.26,99),q.off.x+=h.x-M.x,q.off.z+=h.z-M.z,S=tn(S+tn(Math.atan2(q.dir.x,q.dir.z)-S)*(1-Math.exp(-H*14))),F=Hn(q.a,q.t),m.copy(q.dir).multiplyScalar((Hn(q.s,q.t+.01,q.v,q.exit)-ht)/.01),b.speed=m.length(),h.y=St-Wn,q.r&&!q.rung&&q.t>q.contact-.03&&(q.rung=!0,b.on.rail?.()),!q.thud&&q.t>(q.tail?.04:q.ground)&&(q.thud=!0,b.on.roll?.()),q.t>=q.end&&(Y=t.floor(h.x,h.z,q.land+.1),h.y=Y,F=0,m.copy(q.dir).multiplyScalar(q.exit),b.speed=q.exit,b.dive=null,Ut("ground",.22),At(),c.plant(wt,y,x),Dt.x=.13,Dt.v=-.2,at=.05)}else b.mode==="ko"&&(qt+=H,b.speed=0,F=-Hn([[0,0],[.3,.45],[.66,1.5]],qt),h.y=Y+Hn([[0,Wn],[.3,.72],[.66,.17]],qt)-Wn);At(),b.heading=S,b.mode==="wall"?Math.abs(Math.sin(S))>.35?b.face=Math.atan2(y.x,y.z):b.face=Math.atan2(-x.x,-x.z):b.face=S;let Qt=(m.x-j.x)/Math.max(H,1e-4),Jt=(m.z-j.z)/Math.max(H,1e-4),Nt=b.mode==="ground";w.to(Nt?me(Qt,-14,14):0,H),B.to(Nt?me(Jt,-14,14):0,H);let te=w.x*y.x+B.x*y.z,Me=w.x*g.x+B.x*g.z,Ee=b.speed,Zi=st.to(me(te*.02,-.2,.2)*(Nt?1:0)+(b.mode==="wall"?.05:0),H)+J.to(0,H)*.22,qn=mt.to(Nt?me(-Me*.034,-.3,.3):b.mode==="wall"?me(Math.sin(S)*-.1,-.12,.12):0,H)-rt.to(0,H)*.22;Gn(T,x,y),b.mode==="dive"||b.mode==="ko"?(p.setFromAxisAngle(M.set(1,0,0),F),T.multiply(p),A.set(h.x,h.y+Wn,h.z)):(p.setFromEuler(D.set(Zi,0,qn)),T.multiply(p),A.set(0,Wn,0).applyQuaternion(T).add(h)),Pt&&(E.copy(A),n.quaternion.copy(T),gt=!1),gt&&($t.copy(E).sub(A),L.copy(n.quaternion).multiply(U.copy(T).invert()),L.w<0&&L.set(-L.x,-L.y,-L.z,-L.w),gt=!1);{let q=1-Math.exp(-H*(b.mode==="dive"?16:11));$t.multiplyScalar(1-q),L.slerp(U.identity(),q)}n.quaternion.copy(L).multiply(T),E.copy(A).add($t),n.position.copy(E).sub(M.set(0,Wn,0).applyQuaternion(n.quaternion)),U.copy(n.quaternion).invert();let Oe=b.mode==="ground"||b.mode==="wall",Ji=b.guard>0&&Ee<2.4&&b.mode==="ground",xn=c.legs.map(q=>q.u<0?q.b.clone():null);Oe&&c.update({dt:H,p:h,vel:m,fwd:y,left:g,up:x,place:wt,rest:Ji?[[.12,.3,0],[-.13,-.16,0]]:[[.1,.1,0],[-.1,.055,0]],onStep:Vt}),c.legs.forEach((q,ht)=>{Oe&&xn[ht]&&q.u<0&&(b.stats.slide=Math.max(b.stats.slide,q.b.distanceTo(xn[ht])))});let an=c.ph,ln=Oe?c.g:0,ze=Oe?c.run:0,ri=Math.cos(an*Ar)*ln,oi=Math.sin(an*Ar)*ln;b.idle=Ee<.12&&Oe&&!b.atk&&b.guard<0?b.idle+H:0,b.smoke>0&&(b.smoke-=H),(!Oe||ze>.3||Ji)&&(b.smoke=0);let vo=b.smoke>0||b.idle>3&&yt%9<3.2;b.hold+=((vo?1:0)-b.hold)*(1-Math.exp(-H*5));let Xn=b.hold,se=(q,ht,St,_t)=>{f[q]=ht,f[q+1]=St,f[q+2]=_t},xs=me(Dt.to(0,H),-.04,.48),Cr=Bt.to(0,H),ai=N>=0?de(N,0,.11):0,Cl=xt.to(0,H),Pl=lt.to(ri*(.2+.24*ze),H),Il=tt.to(-ri,H),Pr=ct.to(ri,H),P=Math.sin(yt*1.5);if(se(nn,0,0,0),Oe){let q=Math.cos(an*2*Ar)*.016*ln*(1-ze)+Math.cos((an-.17)*2*Ar)*.036*ze,ht=1-ln;f[ii]=.012+.022*ln+.035*ze+q+(b.mode==="wall"?.04:0),f[Rr]=oi*.024*(1-.5*ze)+Math.sin(yt*.42)*.012*ht,f[Fs]=0,se(gn,.02*ln+.1*ze,-ri*(.11+.12*ze),oi*.055),se(qe,.03+.02*ln+.09*ze,Pl,-oi*.075);let St=(_t,Gt,Ft)=>[Xt(_t*.275,_t*(.245-.06*Gt),ze),Xt(-.125+Math.abs(Gt)*.02,.13+Gt*.11,ze),Xt(.035+Gt*.21*Ft,.13+Gt*.25,ze)];if(se(nn,...St(1,Il,1)),se(ms,.5,-.3,-1),se(si,...St(-1,Pr,.7)),f[si+1]+=.05*(1-ze),f[si+2]+=.05*(1-ze),se(Os,-.5,-.3,-1),se(Wi,Xt(-.1,-.34,ze),Xt(-1,-.1,ze),Xt(.12+Pr*.45,-.94,ze)),Xn>.001&&(f[nn]=Xt(f[nn],.045,Xn),f[nn+1]=Xt(f[nn+1],.535,Xn),f[nn+2]=Xt(f[nn+2],.195,Xn),se(ms,Xt(.5,.45,Xn),Xt(-.3,-1.6,Xn),Xt(-1,-.2,Xn))),Ji&&!b.atk){let _t=Math.sin(yt*5)*.012;f[ii]=.1+_t,se(gn,.08,-.32,0),se(qe,.1,-.1+P*.02,0),se(nn,.13,.27+_t,.33),se(ms,.6,-1,-.4),se(si,-.36,.32-_t,.25),se(Os,-.6,-.8,-.6),se(Wi,.05,.9,.36)}if(b.atk){let _t=b.atk,Gt=_x[_t.k],Ft=Le=>{let[Zt,Ve,ae]=Gt[Le],sn=vx[Le];return Hn([[0,ae],[.15+sn,Zt],[.27+sn,Ve],[.42+sn,Ve*.85+ae*.15],[.8,ae]],_t.t)},Ot=Ft("arm"),jt=Ft("lift"),le=Ft("reach"),he=Ft("az"),ge=Ft("el");f[ii]=Hn([[0,.1],[.13,.15],[.28,.07+(_t.k===2?.12:0)],[.8,.1]],_t.t),f[Fs]=Hn([[0,0],[.15,-.05],[.3,.08],[.8,0]],_t.t),se(gn,.08,Ft("hips"),0),se(qe,Ft("bow"),Ft("chest"),0),se(si,-.205+Math.sin(Ot)*Math.cos(jt)*le,.405+Math.sin(jt)*le,Math.cos(Ot)*Math.cos(jt)*le),se(Os,-.6,-.7,-.7),se(Wi,Math.sin(he)*Math.cos(ge),Math.sin(ge),Math.cos(he)*Math.cos(ge)),se(nn,.25,.2,.2-f[qe+1]*.22),se(ms,.7,-.6,-.6),_t.t>.17&&_t.t<.2+H&&b.on.swing?.(),b.cane.live=_t.t>.2&&_t.t<.43}if(ai>0){f[ii]=Xt(f[ii],.24,ai),f[gn]=Xt(f[gn],.22,ai),f[qe]=Xt(f[qe],.34,ai);for(let[_t,Gt]of[[nn,1],[si,-1]])f[_t]=Xt(f[_t],Gt*.3,ai),f[_t+1]=Xt(f[_t+1],0,ai),f[_t+2]=Xt(f[_t+2],-.26,ai)}f[qe]+=J.x*.55,f[qe+2]-=rt.x*.5,f[ii]+=Math.min(.1,(Math.abs(J.x)+Math.abs(rt.x))*.1),f[ii]+=xs,f[gn]+=xs*.45,f[qe]+=xs*.95+Cr*.04;for(let[_t,Gt]of[[nn,1],[si,-1]])f[_t]+=Gt*xs*.28,f[_t+1]+=xs*.35}else if(b.mode==="air"){let q=me(m.y/3.2,-1,1),ht=1-Math.abs(q),St=Math.max(0,q),_t=Math.max(0,-q),Gt=de(Ee,.8,2.6);Dt.x=Math.max(0,Dt.x),f[ii]=0,f[Rr]=f[Fs]=0,se(gn,.05+.1*ht*Gt-.06*_t,(Q?.16:-.16)*Gt,0),se(qe,.05+.18*ht+.1*_t,(Q?-.3:.3)*Gt,0);for(let[Ft,Ot,jt]of[[nn,1,0],[si,-1,1]]){let le=(jt===Q?-1:1)*Gt;se(Ft,Ot*(.3+.14*ht+.1*_t),.34*St+.4*ht+.24*_t+.06*le,.16+.2*le*(1-_t)),se(Ft===nn?ms:Os,Ot,-.5,-.7)}se(Wi,-.55,.35*St-.1,-.75),W.forEach((Ft,Ot)=>{let jt=Ot?-1:1,le=Ot===Q?1:-1,he=.17*St+.3*ht+.09*_t,ge=.02-.06*St+.08*ht,Le=le>0?.3+.12*ht-.16*_t:.26+.16*ht-.12*_t,Zt=le>0?.36-.1*_t:-.4+.26*_t;Ft.f.set(jt*.095,Xt(he,Le,Gt),Xt(ge,Zt,Gt)),Ft.p=Xt(.9*St+.3*ht+.12*_t,le>0?.05*St-.1*_t:1.1-.7*_t,Gt)})}else if(b.mode==="ko"){let q=de(qt,0,.6);f[ii]=.1*(1-q),f[Rr]=f[Fs]=0,se(gn,-.05,0,0),se(qe,.3*(1-q)-.05,.15,0),se(nn,.52,.3,-.02),se(ms,.3,-.8,-.6),se(si,-.48,.02,-.02),se(Os,-.3,-.8,-.6),se(Wi,-.8,-.5,.1),W[0].f.set(.16,.06,.02),W[0].p=.3,W[1].f.set(-.15,.22,.16),W[1].p=.2}else{let q=b.dive,ht=q.t,St=q.tail?1-de(ht,.4,.64):de(ht,q.over+.05,q.ground)*(1-de(ht,q.end-.2,q.end)),_t=q.tail?0:de(ht,.03,.22)*(1-St);f[ii]=Xt(q.tail?.05:.12*(1-de(ht,.1,.22)),.04,St),f[Rr]=f[Fs]=0,se(gn,-.25*St,0,0),se(qe,Xt(.1-.16*_t,1.05,St),0,0);for(let[Ft,Ot]of[[nn,1],[si,-1]])se(Ft,Ot*Xt(.22,.19,St),Xt(Xt(.25,.9,_t),.02,St),Xt(.3,.33,St)),se(Ft===nn?ms:Os,Ot,-.2,-.5);se(Wi,-.5,.3,-.8);let Gt=Math.min(...c.legs.map(Ft=>1));W.forEach((Ft,Ot)=>{let jt=Ot?-1:1,le=Ot?.05:0,he=de(ht,q.end-.22-le,q.end-.03);Ft.f.set(jt*Xt(.09,.12,St),Xt(Xt(.1,.12+.1*_t,_t),.52,St),Xt(-.18*_t,.24,St)),Ft.p=Xt(1*_t,.25,St)*Gt,he>0&&(Ft.f.lerp(M.set(jt*.1,Us+.1,jt*-.1+.02),he),Ft.p=Xt(Ft.p,0,he))}),Z.forEach((Ft,Ot)=>{q.r&&ht<q.over+.1?Ft.w=de(ht,q.contact-.14,q.contact-.02)*(1-de(ht,q.over,q.over+.1)):q.tail?Ft.w=0:(ht>q.over+.1&&Ft.at.copy(q.g[Ot]).add(q.off),Ft.w=de(ht,q.ground-.1,q.ground)*(1-de(ht,q.ground+.08,q.ground+.16)))})}b.mode!=="dive"&&Z.forEach(q=>{q.w*=Math.exp(-H*20)}),ft+=((b.idle>1.2?Math.sin(yt*.37)*.5:0)-ft)*(1-Math.exp(-H*2));let X=b.mode==="dive"?1:0;se(Tl,Xt(-(f[gn]+f[qe])*.8+.08-.1*Xn-Cr*.05,-.25+.95*de(f[qe],.3,1),X),-(f[gn+1]+f[qe+1])*.88+ft+(b.mode==="wall"?Math.sin(S)*-.12:0),-(f[gn+2]+f[qe+2])*.7-qn*.6),f[qe+1]+=Cl*.4;let nt=d.apply(f,H),et=Wn+.05-nt[ii],it=q=>l[q].x*.088+nt[Rr];c.legs.forEach((q,ht)=>{let St=z[ht];if(Oe)St.copy(q.ank).sub(n.position).applyQuaternion(U);else{St.copy(q.ank).sub(n.position).applyQuaternion(U);let _t=1-Math.exp(-H*(b.mode==="dive"?20:13));St.lerp(W[ht].f,_t),q.pitch+=(W[ht].p-q.pitch)*_t,q.dir.copy(y),q.ank.copy(St).applyQuaternion(n.quaternion).add(n.position)}if(Oe&&q.u<0){let _t=Math.hypot(St.x-it(ht),St.z-nt[Fs]);et=Math.min(et,St.y+Math.sqrt(Math.max(.05,oh*oh-_t*_t)))}}),b.hip=b.hip===void 0||!Oe?et:Math.min(et,b.hip+1.6*H),et=b.hip,o.position.set(nt[Rr],et,nt[Fs]),o.quaternion.setFromEuler(D.set(nt[gn],nt[gn+1],nt[gn+2])),s.quaternion.setFromEuler(D.set(nt[qe],nt[qe+1],nt[qe+2])).premultiply(o.quaternion),s.position.set(0,.075,0).applyQuaternion(o.quaternion).add(o.position),s.scale.y=1+P*.004,r.quaternion.setFromEuler(D.set(nt[Tl],nt[Tl+1],nt[Tl+2])).premultiply(s.quaternion),r.position.set(0,.5,.01).applyQuaternion(s.quaternion).add(s.position),l.forEach((q,ht)=>{let St=c.legs[ht],_t=z[ht];M.set(q.x*.088,0,0).applyQuaternion(o.quaternion).add(o.position),A.set(q.x*.14,.1,1),Oe||A.applyQuaternion(o.quaternion),Tr(C[ht],M,_t,Vi,ds,A),Si(q.a,M,C[ht],A),Si(q.b,C[ht],_t,A),q.foot.position.copy(_t),Oe?(Gn(p,St.up,St.dir),q.foot.quaternion.copy(U).multiply(p)):q.foot.quaternion.identity(),p.setFromEuler(D.set(St.pitch,q.x*.13,0)),q.foot.quaternion.multiply(p)}),a.forEach((q,ht)=>{let St=ht?si:nn,_t=ht?Os:ms,Gt=xe(q.x*.205,.405,0).applyQuaternion(s.quaternion).add(s.position),Ft=xe(nt[St],nt[St+1],nt[St+2]).applyQuaternion(s.quaternion).add(s.position),Ot=xe(nt[_t],nt[_t+1],nt[_t+2]).applyQuaternion(s.quaternion);Z[ht].w>.001&&Ft.lerp(A.copy(Z[ht].at).sub(n.position).applyQuaternion(U),Z[ht].w),Tr(M,Gt,Ft,Hi,Ln,Ot),Si(q.a,Gt,M,Ot),Si(q.b,M,Ft,Ot),q.w=Ft});{let q=e.cane,ht=a[1].b;if(q.position.set(0,-Ln-.065,.02).applyQuaternion(ht.quaternion).add(ht.position),A.set(nt[Wi],nt[Wi+1],nt[Wi+2]).normalize().applyQuaternion(s.quaternion),Oe){let St=-(q.position.y-.012)/q.len;if(A.y<St){let _t=Math.sqrt(Math.max(0,1-St*St))/(Math.hypot(A.x,A.z)||1);A.set(A.x*_t,St,A.z*_t)}}Gn(q.quaternion,A,M.set(1,.01,0))}R.copy(m),(b.mode==="air"||b.mode==="wall")&&R.multiplyScalar(.75),e.drape(H,yt,C,R,n.quaternion),n.updateMatrixWorld(!0);let kt=b.cane;kt.a0.copy(kt.a),kt.b0.copy(kt.b),kt.a.set(0,Math.min(.15,e.cane.len*.4),0).applyMatrix4(e.cane.matrixWorld),kt.b.set(0,e.cane.len,0).applyMatrix4(e.cane.matrixWorld),b.tip.set(0,0,.068).applyMatrix4(e.cig.matrixWorld),b.mouth.set(0,.08,.13).applyMatrix4(r.matrixWorld),b.turning=qn,b.knees=C,b.ankles=z,b.arms=a,Pt=!1},b.connect=()=>{xt.v+=5,b.stop=b.atk?.k===2?.1:.065},b}var Ne=(i=0,t=0,e=0)=>new K(i,t,e),Be=0,Xe=1,ke=2,He=3,yn=4,zs=5,Bs=6,qi=7,Ei=8,Ri=9,Xi=10,Ai=11,ks=12,wi=13,Ti=[.35,.35,.45,.45,.8,1,1,1.3,1.3,.7,.7,1,1],mo=[.11,.11,.1,.1,.13,.06,.06,.05,.05,.07,.07,.088,.088],yx=[[Be,Xe,.176],[ke,He,.41],[Be,ke,.494],[Xe,He,.494],[Be,He,.562],[Xe,ke,.562],[yn,ke,.29],[yn,He,.29],[ke,zs,Hi],[He,Bs,Hi],[zs,qi,Ln],[Bs,Ei,Ln],[Be,Ri,Vi],[Xe,Xi,Vi],[Ri,Ai,ds],[Xi,ks,ds]],Mx=[[yn,Be,.6],[yn,Xe,.6],[Ri,Xi,.15],[Ai,ks,.15],[ke,Ri,.26],[He,Xi,.26],[qi,Be,.13],[Ei,Xe,.13],[Be,Ai,.3],[Xe,ks,.3],[yn,qi,.15],[yn,Ei,.15]],Sx=[[Be,ke,.17],[Xe,He,.17],[ke,He,.17],[yn,yn,.16],[ke,zs,.1],[He,Bs,.1],[zs,qi,.09],[Bs,Ei,.09],[Be,Ri,.12],[Xe,Xi,.12],[Ri,Ai,.1],[Xi,ks,.1]];function gd(i,t,e){let n=Sl(i,e),s=new Er,r=Array.from({length:wi},()=>Ne()),o=r.map(()=>Ne()),a=r.map(()=>Ne()),l=r.map(()=>Ne()),c=new Float64Array(wi).fill(1),d=new Float64Array(wi),f=Ne(),h=Ne(),m=Ne(0,0,1),x=Ne(1,0,0),y=Ne(0,1,0),g=Ne(),u=Ne(),v=Ne(),E=Ne(),M=Ne(),A=Ne(),_=Ne(),p=new $e,T=new $e,U=[Ne(),Ne()],D=[Ne(),Ne()],b=new Fn,C={root:n.root,position:f,x:r,up:!0,state:"stand",on:!1,hp:3,t:0,tone:c,vel:h,feet:s,fig:n,heading:0,hostile:!1,will:{x:0,z:0,face:null,guard:0,look:null},atk:null,head:r[yn]},z=0,W=0,Z=1,lt=Math.random()*9,tt=0,ct=B=>(B.y=t.floor(B.x,B.z,W),B);function st(B,Y,S){m.set(Math.sin(z),0,Math.cos(z)),x.set(m.z,0,-m.x);let N=Math.sin(B*4.6+lt)*.012*S,I=s.g*(1-S*.6),V=s.run,O=Math.cos(s.ph*6.2832)*I,G=C.atk,ot=G?Hn([[0,0],[.3,-.55],[.48,.75],[.95,0]],G.t):0,$=-.38*S+O*(.16+.14*V)+ot,bt=Xt(.42,.925-.09*S-.03*V,Y)+N+Math.cos(s.ph*12.566)*-.014*I,Q=Xt(1.15,.05+.16*S+.13*V+Math.max(0,ot)*.25,Y)+Math.sin(Y*Math.PI)*.25;A.copy(f).addScaledVector(m,Xt(-.12,0,Y)),A.y=f.y+bt;let dt=(ft,Et,Lt)=>g.copy(x).multiplyScalar(Math.cos(Lt)*ft*Et).addScaledVector(m,-Math.sin(Lt)*ft*Et);l[Be].copy(A).add(dt(1,.088,$*.6-O*.24)),l[Xe].copy(A).add(dt(-1,.088,$*.6-O*.24)),_.copy(A).addScaledVector(m,Math.sin(Q)*.48),_.y+=Math.cos(Q)*.48,l[ke].copy(_).add(dt(1,.205,$)),l[He].copy(_).add(dt(-1,.205,$)),l[yn].copy(_).addScaledVector(m,Math.sin(Q)*.205+.02),l[yn].y+=Math.cos(Q*.8)*.205;for(let[ft,Et,Lt,at]of[[ke,zs,qi,1],[He,Bs,Ei,-1]]){u.copy(l[ft]).addScaledVector(x,at*Xt(.07,-.1,S)).addScaledVector(m,Xt(.05,at>0?.36:.24,S)),u.y+=Xt(-.53,-.06-.02*at,S)+N;let F=-O*at;if(u.addScaledVector(m,F*Xt(.2,.24,V)*(1-S)),u.y+=(.3*V+Math.abs(F)*.03)*(1-S),u.addScaledVector(m,.1*V*(1-S)),G&&at<0){let gt=de(G.t,0,.26)*(1-de(G.t,.34,.46)),Pt=de(G.t,.34,.46)*(1-de(G.t,.62,.95));G.kind==="knife"?(v.copy(l[ft]).addScaledVector(x,-.1).addScaledVector(m,-.14),v.y-=.3,u.lerp(v,gt),v.copy(l[ft]).addScaledVector(x,.16).addScaledVector(m,.54),v.y-=.1,u.lerp(v,Pt)):(v.copy(l[ft]).addScaledVector(x,-.18).addScaledVector(m,-.12),v.y+=.4,u.lerp(v,gt),v.copy(l[ft]).addScaledVector(x,.14).addScaledVector(m,.52),v.y-=.12,u.lerp(v,Pt))}v.copy(l[ft]).addScaledVector(m,.12),v.y=f.y+.07,u.lerp(v,1-de(Y,.05,.55)),l[Lt].copy(u),E.copy(x).multiplyScalar(at*.5).addScaledVector(m,-.7),E.y=-.7,Tr(l[Et],l[ft],l[Lt],Hi,Ln,E)}for(let[ft,Et,Lt,at]of[[Be,Ri,Ai,0],[Xe,Xi,ks,1]])l[Lt].copy(s.legs[at].ank),E.copy(m).addScaledVector(x,(at?-1:1)*.2),E.y=.1,Tr(l[Et],l[ft],l[Lt],Vi,ds,E)}C.place=(B,Y,S)=>{f.set(B,0,Y),W=f.y=t.floor(B,Y,0),z=S,h.set(0,0,0),m.set(Math.sin(z),0,Math.cos(z)),x.set(m.z,0,-m.x),s.legs.forEach(N=>{N.b.copy(f).addScaledVector(x,N.x*.1).addScaledVector(m,.06),N.dir.copy(m),N.u=-1,N.pitch=0,s.ankle(N)}),s.gait=!1,st(0,1,0),r.forEach((N,I)=>{N.copy(l[I]),a[I].set(0,0,0),c[I]=1}),C.state="stand",C.up=C.on=!0,C.hp=3,C.atk=null,C.guard=0,C.hostile=!1,C.will.x=C.will.z=C.will.guard=0,C.will.face=C.will.look=null,Z=1,n.root.visible=!0},C.hide=()=>{C.on=C.up=!1,n.root.visible=!1},C.step=(B,Y,S)=>{C.t+=B,tt+=B;let N=S.position.x-f.x,I=S.position.z-f.z,V=Math.hypot(N,I),O=C.will,G=!!O.look,ot=Math.hypot(O.x,O.z),$=Math.min(...c),bt=1;if(C.state!=="down"){let ft=O.face??(ot>.2?Math.atan2(O.x,O.z):z);z=C.heading=tn(z+me(tn(ft-z),-5.5*B,5.5*B)*$);let Et=C.state==="stand"&&$>.6?C.atk?.35:1:0;if(C.atk){let at=C.atk;$<.3?C.atk=null:(at.t+=B,at.t>.44&&!at.done&&(at.done=!0,C.onBlow?.()),at.t>.95&&(C.atk=null))}g.set(O.x*Et,0,O.z*Et),h.lerp(g,1-Math.exp(-B*Xt(2.2,6,$))),f.x+=h.x*B,f.z+=h.z*B,A.addVectors(r[Be],r[Xe]).multiplyScalar(.5);let Lt=(1-$)*5*B;C.state==="stand"&&(f.x+=(A.x-f.x)*Lt,f.z+=(A.z-f.z)*Lt),V<.55&&V>.01&&S.mode==="ground"&&(f.x-=N/V*(.55-V),f.z-=I/V*(.55-V)),t.collide(f,.3,W),W=t.floor(f.x,f.z,W),f.y+=(W-f.y)*(1-Math.exp(-B*12)),m.set(Math.sin(z),0,Math.cos(z)),x.set(m.z,0,-m.x),C.guard=Xt(C.guard||0,O.guard,1-Math.exp(-B*5)),s.update({dt:B,p:f,vel:h,fwd:m,left:x,up:y,place:ct,rest:[[.12,.06+.2*C.guard,0],[-.12,.06-.2*C.guard,0]]})}if(C.state==="rise")bt=de(C.t,.25,1.7),Z=de(C.t,0,.7),C.t>1.8&&(C.state="stand",C.up=!0,C.hp=3,C.onRise?.());else if(C.state==="down"){Z=0;let ft=r.every((Et,Lt)=>a[Lt].lengthSq()<.5);C.t>2.6&&(ft||C.t>5)&&Dt()}else Z=1;C.state!=="down"?st(Y,bt,C.guard*bt):(A.addVectors(r[Be],r[Xe]).multiplyScalar(.5),_.addVectors(r[ke],r[He]).multiplyScalar(.5));for(let ft=0;ft<wi;ft++)c[ft]=Math.min(1,c[ft]+B*(C.state==="down"?.25:Xt(.7,1.6,c[ft]))),d[ft]=t.floor(r[ft].x,r[ft].z,r[ft].y-mo[ft]+.1,.1);if(V>22&&C.state==="stand"&&$>=1){if(r.forEach((ft,Et)=>{a[Et].subVectors(l[Et],ft).divideScalar(Math.max(B,.004)).clampLength(0,6),ft.copy(l[Et])}),C.tick=!C.tick)return;w(B*2,Y);return}let Q=Math.max(1,Math.ceil(B*150)),dt=B/Q;for(let ft=0;ft<Q;ft++)mt(dt);for(let ft=0;ft<wi;ft++)if(g.copy(r[ft]),t.collide(r[ft],mo[ft],r[ft].y,.02))if(u.copy(r[ft]).sub(g),u.lengthSq()<.09){u.normalize();let Et=a[ft].dot(u);Et<0&&a[ft].addScaledVector(u,-1.3*Et)}else r[ft].copy(g);w(B,Y)};function mt(B){let Y=0,S=0,N=0;for(let I=0;I<wi;I++){if(o[I].copy(r[I]),a[I].y-=9.8*B,Z>0){let V=c[I]**1.5*Z;a[I].y+=9.8*V*B,M.copy(l[I]).sub(r[I]);let O=M.length();O>.5&&M.multiplyScalar(.5/O),a[I].addScaledVector(M,420*V*B).sub(h).multiplyScalar(1-Math.min(.9,30*V*B)).add(h)}a[I].multiplyScalar(1-.5*B)}if(Z===0){let I=26*B;E.subVectors(_,A).normalize(),v.subVectors(r[ke],r[He]).normalize(),M.crossVectors(v,E);for(let[V,O,G]of[[Ri,Be,.3],[Xi,Xe,.16],[qi,ke,.26],[Ei,He,.2]])g.copy(r[O]).addScaledVector(M,G).addScaledVector(E,V===qi||V===Ei?-.18:-.36).sub(r[V]).multiplyScalar(I*.7),a[V].add(g),Y+=g.x,S+=g.y,N+=g.z;for(let V=0;V<4;V++)a[V].add(g.set(-Y/4,-S/4,-N/4))}for(let I=0;I<wi;I++){let V=a[I].length();V>14&&a[I].multiplyScalar(14/V),r[I].addScaledVector(a[I],B)}for(let I=0;I<7;I++){for(let[V,O,G]of yx){g.subVectors(r[O],r[V]);let ot=g.length()||1e-5,$=(ot-G)/ot/(Ti[V]+Ti[O]);r[V].addScaledVector(g,$*Ti[V]),r[O].addScaledVector(g,-$*Ti[O])}for(let[V,O,G]of Mx){g.subVectors(r[O],r[V]);let ot=g.length()||1e-5;if(ot>=G)continue;let $=(ot-G)/ot/(Ti[V]+Ti[O])*.6;r[V].addScaledVector(g,$*Ti[V]),r[O].addScaledVector(g,-$*Ti[O])}g.addVectors(r[ke],r[He]).sub(r[Be]).sub(r[Xe]),u.subVectors(r[ke],r[He]),M.crossVectors(u,g).normalize();for(let[V,O,G,ot]of[[Be,Ri,Ai,1],[Xe,Xi,ks,1],[ke,zs,qi,-1],[He,Bs,Ei,-1]]){u.addVectors(r[V],r[G]).multiplyScalar(.5);let $=v.subVectors(r[O],u).dot(M)*ot;$<0&&(r[O].addScaledVector(M,-$*ot*.5),r[V].addScaledVector(M,$*ot*.15),r[G].addScaledVector(M,$*ot*.25))}for(let V=0;V<wi;V++)r[V].y<d[V]+mo[V]&&(r[V].y=d[V]+mo[V])}for(let I=0;I<wi;I++)if(a[I].subVectors(r[I],o[I]).divideScalar(B),r[I].y<=d[I]+mo[I]+.002){let V=Math.exp(-B*(C.state==="down"?9:5));a[I].x*=V,a[I].z*=V,a[I].y>1.2&&(a[I].y=1.2)}}function Dt(){A.addVectors(r[Be],r[Xe]).multiplyScalar(.5),_.addVectors(r[ke],r[He]).multiplyScalar(.5),g.subVectors(_,A),z=Math.atan2(g.x,g.z),f.copy(A),t.collide(f,.3,0),W=f.y=t.floor(f.x,f.z,A.y-.1),h.set(0,0,0),m.set(Math.sin(z),0,Math.cos(z)),x.set(m.z,0,-m.x),s.legs.forEach((B,Y)=>{B.ank.copy(r[Ai+Y]),s.fromAnkle(B,m,y),B.pitch=0,s.start(B),B.u=0,B.timed=!0}),s.gait=!1,C.state="rise",C.t=0,c.fill(.45)}C.hit=(B,Y,S,N=S?2:1)=>{if(!C.on||C.state==="down")return null;let I=null,V=1;for(let dt=1;dt<=5;dt++)for(let ft=0;ft<=6;ft++){let Et=ft/6;g.lerpVectors(B.a0,B.a,dt/5),u.lerpVectors(B.b0,B.b,dt/5),v.lerpVectors(g,u,Et);for(let[Lt,at,F]of Sx){E.subVectors(r[at],r[Lt]);let gt=Lt===at?0:me(M.subVectors(v,r[Lt]).dot(E)/E.lengthSq(),0,1),Pt=M.copy(r[Lt]).addScaledVector(E,gt).distanceTo(v)/(F+.03+(B.pad||0));Pt<V&&(V=Pt,I={i:Lt,n:at,u:gt,m:Et,at:v.clone()})}}if(!I)return null;let{i:O,n:G,u:ot,m:$}=I;g.subVectors(B.a,B.a0).lerp(u.subVectors(B.b,B.b0),$),g.y*=.5,g.lengthSq()<1e-8&&g.set(f.x-B.a.x,0,f.z-B.a.z),g.normalize(),u.set(f.x-B.a.x,0,f.z-B.a.z).normalize(),g.addScaledVector(u,.55).normalize(),S&&(g.y=-.15),C.hp-=N,C.atk=null;let bt=C.hp<=0,Q=Y*(bt?1.35:1);a[O].addScaledVector(g,Q*(1-ot)*(.6+Ti[O]*.6)),a[G].addScaledVector(g,Q*Math.max(ot,.35)*(.6+Ti[G]*.6));for(let dt=0;dt<wi;dt++){let ft=Math.exp(-((r[dt].distanceTo(I.at)/.42)**2));a[dt].addScaledVector(g,Q*.3*ft),c[dt]=Math.max(.04,Math.min(c[dt],Xt(.62,.05,ft)))}if(h.addScaledVector(g,1.5),h.y=0,bt){C.state="down",C.up=!1,C.t=0,c.fill(.05);for(let dt=0;dt<5;dt++)a[dt].addScaledVector(g,1.6);a[Ai].addScaledVector(g,-1),a[ks].addScaledVector(g,-1)}return I},C.strike=B=>{!C.atk&&C.state==="stand"&&(C.atk={t:0,kind:B,done:!1})},C.knock=(B,Y,S)=>{if(!(!C.on||C.state==="down")){g.set(f.x-B.x,0,f.z-B.z).normalize();for(let[N,I]of[[ke,.8],[He,.8],[yn,1.1],[Be,.3],[Xe,.3]])a[N].addScaledVector(g,Y*I),c[N]=Math.min(c[N],.25);h.addScaledVector(g,1.2),C.atk=null,C.hp-=S,C.hp<=0&&(C.state="down",C.up=!1,C.t=0,c.fill(.05))}};let Bt=Ne(),xt=Ne(),J=Ne(),rt=Ne();function w(B,Y){let S=!!C.will.look;if(A.addVectors(r[Be],r[Xe]).multiplyScalar(.5),_.addVectors(r[ke],r[He]).multiplyScalar(.5),xt.subVectors(_,A).normalize(),Bt.subVectors(r[Be],r[Xe]),J.crossVectors(Bt,xt).normalize(),n.pelvis.position.copy(A),Gn(n.pelvis.quaternion,xt,J),Bt.subVectors(r[ke],r[He]),J.crossVectors(Bt,xt).normalize(),Gn(n.chest.quaternion,xt,J),n.chest.position.copy(_).addScaledVector(xt,-.405),g.copy(n.chest.position).addScaledVector(xt,.5),u.subVectors(r[yn],g).normalize(),v.copy(J),S&&C.state!=="down"&&v.lerp(rt.set(C.will.look?.x-f.x,.1,C.will.look?.z-f.z).normalize(),.6*c[yn]),Gn(n.head.quaternion,u,v),n.head.position.copy(g),n.arms.forEach((N,I)=>{let V=r[ke+I],O=r[zs+I],G=r[qi+I];g.addVectors(V,G).multiplyScalar(.5),u.subVectors(O,g),u.lengthSq()<1e-4&&u.copy(J).negate(),Si(N.a,V,O,u),Si(N.b,O,G,u)}),n.legs.forEach((N,I)=>{let V=r[Be+I],O=r[Ri+I],G=r[Ai+I];g.addVectors(V,G).multiplyScalar(.5),u.subVectors(O,g),u.lengthSq()<1e-4&&u.copy(J),u.normalize().addScaledVector(J,.3),Si(N.a,V,O,u),Si(N.b,O,G,u),N.foot.position.copy(G),Gn(N.foot.quaternion,g.subVectors(O,G),u);let ot=c[Ai+I]*Z;if(ot>.01){let $=s.legs[I];Gn(p,y,$.dir).multiply(T.setFromEuler(b.set($.pitch,N.x*.15,0))),N.foot.quaternion.slerp(p,ot)}U[I].copy(O)}),n.cane.len){let N=n.cane;if(g.subVectors(r[Ei],r[Bs]).normalize(),N.position.copy(r[Ei]).addScaledVector(g,.065),u.copy(g),e.arms[0]!=="knife"&&C.state!=="down"){let I=(C.guard||0)*(C.atk?1-de(C.atk.t,.3,.46)*(1-de(C.atk.t,.6,.9)):1);u.addScaledVector(y,1.5*I).normalize()}Gn(N.quaternion,u,v.set(1,.02,.3))}rt.copy(a[Be]).multiplyScalar(.6),n.drape(B,Y,U,rt,T.identity())}return C.speeds=a,C.hide(),C}var ah=(navigator.language||"").toLowerCase().startsWith("es"),El=(i,t)=>ah?t:i,we=El({start:"Start",help:`WASD walk \xB7 Shift run \xB7 Space jump \xB7 E roll or dive a rail \xB7 click to strike \xB7 R pick up \xB7 I items
Run and jump at a wall to run along it`,helpT:`Left stick to move, push it to the edge to run \xB7 drag to look
Run and jump at a wall to run along it`,jump:"Jump",dive:"Roll",hit:"Strike",sound:"Sound",full:"Full screen",items:"Items",close:"Close",take:"Pick up",fail:"Could not start WebGL 2. Update your browser or turn on hardware acceleration.",weapons:"Weapons",notes:"Notes",none:"No notes yet. Look in the alleys, close to the walls.",found:(i,t)=>`${i} of ${t} found`,inHand:"In hand",wanted:"The police are after you",lost:"You lost them",ko:"You wake up with a headache",got:i=>`${i} picked up`,again:"Start over",sure:"Lose all items and notes?",yes:"Yes, start over",no:"Keep playing",health:"Health"},{start:"Empezar",help:`WASD caminar \xB7 Shift correr \xB7 Espacio saltar \xB7 E rodar o saltar barandas \xB7 clic golpear \xB7 R recoger \xB7 I objetos
Corre y salta contra una pared para correr por ella`,helpT:`Palanca izquierda para moverte, hasta el borde para correr \xB7 arrastra para mirar
Corre y salta contra una pared para correr por ella`,jump:"Saltar",dive:"Rodar",hit:"Golpear",sound:"Sonido",full:"Pantalla completa",items:"Objetos",close:"Cerrar",take:"Recoger",fail:"No se pudo iniciar WebGL 2. Actualiza el navegador o activa la aceleraci\xF3n por hardware.",weapons:"Armas",notes:"Notas",none:"A\xFAn no hay notas. Busca en los callejones, cerca de las paredes.",found:(i,t)=>`${i} de ${t} encontradas`,inHand:"En la mano",wanted:"La polic\xEDa te persigue",lost:"Los perdiste",ko:"Despiertas con dolor de cabeza",got:i=>`${i}: recogido`,again:"Empezar de nuevo",sure:"\xBFPerder todos los objetos y notas?",yes:"S\xED, empezar de nuevo",no:"Seguir jugando",health:"Salud"}),Al=El({cane:"Walking stick",club:"Nightstick",knife:"Knife",bat:"Baseball bat",pipe:"Lead pipe",bar:"Crowbar",bottle:"Bottle"},{cane:"Bast\xF3n",club:"Macana",knife:"Cuchillo",bat:"Bate de b\xE9isbol",pipe:"Tubo de plomo",bar:"Palanca",bottle:"Botella"}),xd=El({far:["Hey! You lost, pal?","Wrong alley, mister.","Who let you in here?"],mid:["Turn around. Walk away.","This is our alley. Beat it!","You better leave. Now."],close:["Last chance. Get out!","I ain't asking again!","You asked for it!"],fight:["Get 'im!","You had your chance!","Now you're gonna get it!"],leave:["Yeah, keep walking!","And don't come back!"],stay:["Cop out there. Forget it.","Not with the law around."],scram:["Cops! Scram!","Beat it, the law!"],beaten:["Okay, okay! I'm going!","You win, mister!"],stop:["Stop! Police!","Hey, you! Hold it!"],halt:["You're under arrest!","Drop it, mister!","Halt!"],where:["Where did he go?","Lost him."],help:["Help! Police!","Somebody call a cop!"],hello:["Evening.","Cold night.","Got a light?","Watch the alleys, mister."],bump:["Watch it!","Hey! Easy!"],beat:["Evening, detective.","Quiet night so far.","Mind the alleys."]},{far:["\xA1Eh! \xBFTe perdiste?","Callej\xF3n equivocado, amigo.","\xBFQui\xE9n te dej\xF3 entrar?"],mid:["Date la vuelta. Vete.","Este callej\xF3n es nuestro. \xA1Largo!","Mejor vete. Ya."],close:["\xDAltima oportunidad. \xA1Fuera!","\xA1No lo repito m\xE1s!","\xA1T\xFA te lo buscaste!"],fight:["\xA1A \xE9l!","\xA1Tuviste tu oportunidad!","\xA1Ahora vas a ver!"],leave:["\xA1Eso, sigue caminando!","\xA1Y no vuelvas!"],stay:["Hay un polic\xEDa. D\xE9jalo.","Con la ley ah\xED, no."],scram:["\xA1La poli! \xA1Corre!","\xA1V\xE1monos, la ley!"],beaten:["\xA1Ya, ya! \xA1Me voy!","\xA1T\xFA ganas!"],stop:["\xA1Alto! \xA1Polic\xEDa!","\xA1Oye, t\xFA! \xA1Quieto!"],halt:["\xA1Quedas arrestado!","\xA1Suelta eso!","\xA1Alto ah\xED!"],where:["\xBFA d\xF3nde se fue?","Lo perd\xED."],help:["\xA1Auxilio! \xA1Polic\xEDa!","\xA1Llamen a la polic\xEDa!"],hello:["Buenas noches.","Qu\xE9 fr\xEDo.","\xBFTiene fuego?","Cuidado con los callejones."],bump:["\xA1Cuidado!","\xA1Oiga!"],beat:["Buenas noches, detective.","Noche tranquila.","Cuidado con los callejones."]}),gs=El([["Matchbook",'Blue Heron Club. Inside the cover, in pencil: "Midnight. Ask for Vera. Come alone."'],["Torn letter",'"\u2026they changed the locks on Pier 9 the same night the watchman vanished. Nobody at the harbor will say his name."'],["Pawn ticket",'No. 417. One gold watch, engraved "To L., for keeping quiet." Never collected.'],["Page from a diary",'"The man in the grey coat was outside again. He never smokes. He only holds the match until it burns his fingers."'],["Betting slip","Fifth race, a horse called Paper Moon. Two thousand dollars, paid by the precinct captain."],["Telegram","SHIPMENT MOVED STOP TRUST NOBODY WITH A BADGE NUMBER UNDER FORTY STOP BURN THIS"],["Napkin",`A map drawn in lipstick: three alleys, one cross. On the back: "He keeps it where the light can't reach." V.`],["Photograph",'Four men on a pier, smiling. One face is scratched out. Written behind: "Pier 9, before the money."'],["Hotel key","Room 212. The tag smells of perfume and gunpowder. The register says the guest was you."],["Last note",'"You were never looking for the watchman, detective. You were the one who let him go. Look at your own watch. V."']],[["Caja de f\xF3sforos",'Club Garza Azul. Dentro, a l\xE1piz: "Medianoche. Pregunta por Vera. Ven solo."'],["Carta rota",'"\u2026cambiaron las cerraduras del Muelle 9 la noche en que desapareci\xF3 el vigilante. En el puerto nadie dice su nombre."'],["Boleta de empe\xF1o",'N.\xBA 417. Un reloj de oro con la inscripci\xF3n "Para L., por guardar silencio". Nunca lo recogieron.'],["P\xE1gina de diario",'"El hombre del abrigo gris estaba afuera otra vez. Nunca fuma. Solo sostiene el f\xF3sforo hasta que le quema los dedos."'],["Boleto de apuestas","Quinta carrera, un caballo llamado Luna de Papel. Dos mil d\xF3lares, pagados por el capit\xE1n de la comisar\xEDa."],["Telegrama","CARGA MOVIDA STOP NO CONFIES EN PLACAS MENORES DE CUARENTA STOP QUEMA ESTO"],["Servilleta",'Un mapa en l\xE1piz labial: tres callejones y una cruz. Detr\xE1s: "Lo guarda donde no llega la luz". V.'],["Fotograf\xEDa",'Cuatro hombres en un muelle, sonriendo. Una cara est\xE1 rayada. Detr\xE1s dice: "Muelle 9, antes del dinero".'],["Llave de hotel","Habitaci\xF3n 212. Huele a perfume y a p\xF3lvora. Seg\xFAn el registro, el hu\xE9sped eras t\xFA."],["\xDAltima nota",'"Nunca buscaste al vigilante, detective. Fuiste t\xFA quien lo dej\xF3 ir. Mira tu propio reloj. V."']]);var bx={coat:.2,dark:.12,felt:.16,len:.3,hat:"police",arms:["club"]},wx=[{coat:.5,dark:.16,felt:.3,len:.24,hat:"flat",mask:!0,arms:["knife"]},{coat:.34,dark:.36,felt:.12,len:.24,hat:"flat",mask:!0,arms:["knife"]}],Tx=[{coat:.62,dark:.22,felt:.5},{coat:.78,dark:.72,felt:.3,len:.52,hat:"cloche"},{coat:.24,dark:.4,felt:.62,len:.34},{coat:.4,dark:.72,felt:.72,len:.56,hat:"cloche"},{coat:.85,dark:.3,felt:.24,len:.46}],go=[[9.2,5.7],[64.8,5.7],[64.8,50.3],[9.2,50.3]],Ex=1.25,Ax=[...go,[37,5.7],[37,50.3],[3.5,3],[70.5,3],[70.5,53],[3.5,53]];function _d(i,t,e,n){let s=(w,B)=>w+Math.random()*(B-w),r=w=>w[Math.random()*w.length|0],o=(w,B)=>Math.hypot(w.x-B.x,w.z-B.z),a=(w,B,Y)=>{let S=gd(i,t,w);return Object.assign(S,{role:B,max:Y,mood:"calm",cool:0,sayT:0,side:1,stuckT:0,ox:0,oz:0,think:Math.random()}),S.onBlow=()=>W(S),S.onRise=()=>lt(S),S},l=[0,1,2].map(()=>a(bx,"cop",4)),c=wx.map(w=>a(w,"crook",3)),d=Tx.map(w=>a(w,"folk",2)),f=[...l,...c,...d],h={list:f,cops:l,crooks:c,folk:d,wanted:0,awake:!1,drops:[],cleared:new Map},m,x=0,y=0,g=0,u=0,v=!1,E=null,M=0,A=(w,B,Y,S)=>{!S&&x<w.sayT||(w.sayT=x+(Y?2.6:3.4),e.say(w,r(xd[B]),Y),n.mutter(w.role==="cop"?120:w.role==="crook"?92:170,Y))},_=(w,B,Y,S,N)=>{w.place(B,Y,S),w.hp=w.max,w.mood=N,w.hostile=!1,w.cool=s(.4,1),w.stuckT=0,w.told=0,w.pathT=0,w.via=null,w.ox=B,w.oz=Y},p={x:0,z:0};function T(w,B,Y,S,N){let I=w.position,V=Math.hypot(B-I.x,Y-I.z),O=w.will;if(V<.12||S<=0)return O.x=O.z=0,V;let G=Math.atan2(B-I.x,Y-I.z),ot=t.rail(I.x,I.z,Math.sin(G),Math.cos(G),Math.min(V,7));if(ot){let Q=1e9;for(let dt of[ot.lo-.5,ot.hi+.5]){let ft=ot.alongX?dt:ot.x+ot.nx*.35,Et=ot.alongX?ot.z+ot.nz*.35:dt;p.x=ft,p.z=Et;let Lt=Math.hypot(ft-I.x,Et-I.z)+(t.collide(p,.3,I.y)?20:0);Lt<Q&&(Q=Lt,G=Math.atan2(ft-I.x,Et-I.z))}}let $=Math.min(V,.55+S*.22),bt=G;for(let Q of[0,.55,-.55,1.1,-1.1,1.7,-1.7]){let dt=G+Q*w.side;if(p.x=I.x+Math.sin(dt)*$,p.z=I.z+Math.cos(dt)*$,!t.collide(p,.29,I.y)){bt=dt;break}}return O.x=Math.sin(bt)*S,O.z=Math.cos(bt)*S,O.face=null,w.stuckT+=N,w.stuckT>1.2&&(Math.hypot(I.x-w.ox,I.z-w.oz)<.35*S?(w.side*=-1,w.jam=(w.jam||0)+1):w.jam=0,w.stuckT=0,w.ox=I.x,w.oz=I.z),V}function U(w,B,Y,S){w.pathT=(w.pathT||0)-S;let N=w.position;if(w.pathT<=0)if(w.pathT=.45,w.clear=t.sees(N.x,N.z,B.x,B.z),w.clear)w.via=null;else{let I=1e9,V=t.where(N.x,N.z);w.via=null;for(let O=-1;O<2;O++)for(let G=-1;G<2;G++)for(let ot of Ax){let $=(V.i+O)*vn+ot[0],bt=(V.j+G)*fn+ot[1],Q=Math.hypot($-N.x,bt-N.z);if(Q>48||Q<.9)continue;let dt=Q+Math.hypot($-B.x,bt-B.z);if(dt>=I||!t.sees(N.x,N.z,$,bt))continue;let ft=dt+(t.sees($,bt,B.x,B.z)?0:22);ft<I&&(I=ft,w.via=[$,bt])}}return w.via?(T(w,w.via[0],w.via[1],Y,S),o(N,B)):T(w,B.x,B.z,Y,S)}function D(w,B,Y){if(!w.beat){let Q=t.where(w.position.x,w.position.z);w.beat={i:Q.i,j:Q.j,n:Math.random()*4|0,d:Math.random()<.5?1:3}}let S=w.beat,N=go[S.n],I=go[(S.n+4-S.d)%4],V=S.i*vn+I[0],O=S.j*fn+I[1],G=N[0]-I[0],ot=N[1]-I[1],$=Math.hypot(G,ot),bt=me(((w.position.x-V)*G+(w.position.z-O)*ot)/$+2.4,0,$);T(w,V+G*bt/$,O+ot*bt/$,Y,B),Math.hypot(w.position.x-V-G,w.position.z-O-ot)<1&&(S.n=(S.n+S.d)%4),w.jam>3&&(S.d=4-S.d,S.n=(S.n+S.d)%4,w.jam=0)}let b=(w,B)=>{w.will.x=w.will.z=0,w.will.face=B??null},C=(w,B)=>Math.atan2(B.x-w.position.x,B.z-w.position.z);function z(w,B,Y,S,N){let I=o(w.position,B.position),V=w.will;V.look=B.position,V.guard=I<3.5?1:0,w.cool-=Y;let O=Math.abs(B.position.y-w.position.y)<1;return I>N*.92||!O?U(w,B.position,I>3.5?S:Math.min(S,2.6),Y):b(w),I<4&&(V.face=C(w,B.position)),I<N*1.08&&O&&w.cool<0&&g<0&&!w.atk&&w.state==="stand"&&(w.strike(w.role==="cop"?"club":"knife"),w.target=B,w.cool=s(1.15,1.9),g=.55),I}function W(w){let B=w.target;if(!B)return;n.whoosh(.8);let Y=w.role==="cop"?1.75:1.5;o(w.position,B.position)>Y||Math.abs(tn(C(w,B.position)-w.heading))>.9||(B===m?Math.abs(m.position.y-w.position.y)<1&&m.hurt(w.position,w.role==="cop"?12:15)&&(n.crack(!1),e.ouch()):(B.knock(w.position,5,2),n.crack(!1),B.state==="down"&&(B.mood="done",Z(B))))}function Z(w){let B=w.role==="cop"?"club":w.role==="crook"?"knife":null;B&&!w.dropped&&(w.dropped=!0,h.drops.push({id:"drop"+x+Math.random(),type:B,x:w.position.x+.5,z:w.position.z+.2,y:0,r:Math.random()*6,t:x}))}function lt(w){w.hp=w.max,w.role==="crook"?(w.mood="flee",w.hostile=!1,w.fleeT=0,w.from=m.position,A(w,"beaten",!1,!0),h.cleared.set(w.home,x)):w.role==="folk"?(w.mood="panic",w.fleeT=0,A(w,"help",!0,!0)):w.mood=h.wanted>0?"chase":"calm"}h.struck=w=>{if(w.heldT=0,w.state==="down"&&Z(w),w.role==="crook"){for(let Y of c)Y.on&&Y.home===w.home&&Y.mood!=="flee"&&(Y.mood="fight",Y.hostile=!0);return}w.role==="folk"&&(w.mood="panic",w.fleeT=0,A(w,"help",!0,!0));for(let Y of d)Y.on&&Y!==w&&o(Y.position,w.position)<12&&Y.mood==="calm"&&(Y.mood="panic",Y.fleeT=0);h.wanted<=0&&(n.whistle(),e.wanted(!0)),h.wanted=1,u=0;let B=0;for(let Y of l)Y.on&&o(Y.position,m.position)<48&&(B++,Y.mood!=="chase"&&(Y.mood="chase",A(Y,"stop",!0,!0)));B<2&&(tt=1.5)};let tt=0,ct=()=>{h.wanted=0;for(let w of l)w.hostile=!1,w.mood==="chase"&&(w.mood="calm",w.beat=null,w.will.look=null,w.will.guard=0,w.on&&w.state==="stand"&&A(w,"where",!1,!0));e.wanted(!1)};h.reset=()=>{h.wanted=0,e.wanted(!1,!0);for(let w of f)w.on&&w.role!=="folk"&&w.hide();y=2.5};function st(w,B){let Y=w.will,S=w.position,N=o(S,m.position);if(Y.look=null,Y.guard=0,h.wanted>0&&w.mood!=="chase"&&N<40&&(N<14||t.sees(S.x,S.z,m.position.x,m.position.z))&&(w.mood="chase",A(w,"stop",!0,!0)),w.mood==="chase"){if(w.hostile=!0,m.mode==="ko")return b(w,C(w,m.position));z(w,m,B,4.05,1.25),N<9&&Math.random()<B*.25&&A(w,"halt",!0);return}if(w.hostile=!1,w.mood==="hunt"){let I=w.prey;if(!I?.on||I.state==="down"||o(S,I.position)>34||(w.huntT+=B)>16){w.mood="calm",w.beat=null;return}z(w,I,B,4,1.25),Math.random()<B*.3&&A(w,"stop",!0);return}if((w.think-=B)<0){w.think=.4;for(let I of c)if(I.on&&I.up&&!E.alley&&I.mood!=="calm"&&I.mood!=="done"&&o(S,I.position)<24&&N<28&&(o(S,I.position)<18||t.sees(S.x,S.z,I.position.x,I.position.z))){w.mood="hunt",w.prey=I,w.huntT=0,A(w,"stop",!0,!0),n.whistle();for(let V of c)V.on&&V.home===I.home&&V.up&&mt(V,w);break}}if(w.mood!=="hunt"){if(N<2.6&&m.mode==="ground"&&(Y.look=m.position,m.speed<.6)){b(w,C(w,m.position)),A(w,"beat");return}D(w,B,1.15)}}let mt=(w,B)=>{w.mood!=="flee"&&A(w,"scram",!0,!0),w.mood="flee",w.hostile=!1,w.from=B.position,w.fleeT=0};function Dt(w,B){let Y=w.will,S=w.position,N=o(S,m.position),I=w.cell,V=E.alley&&E.id===w.home,O=I.z+8.6,G=I.z+47.4,ot=I.x+37;if(Y.look=null,Y.guard=0,w.heldT=(w.heldT||0)+B,w.mood==="flee"){w.fleeT+=B,w.exit===void 0&&(w.exit=w.from.z>S.z?I.z+3:I.z+53),(Math.abs(S.z-w.exit)<2||w.fleeT>9)&&!w.gone&&(w.gone=[S.x+(Math.random()<.5?-60:60),w.exit]);let dt=w.gone||[ot,w.exit];T(w,dt[0],dt[1],3.9,B),h.cleared.set(w.home,x),(N>24&&w.fleeT>4||w.fleeT>26)&&w.hide();return}if(m.mode==="ko")return w.mood="calm",b(w);let $=l.some(Q=>Q.on&&Q.up&&o(Q.position,m.position)<24),bt=!V;if(w.mood==="calm")if(w.hostile=!1,h.awake&&V&&N<11.5&&t.sees(S.x,S.z,m.position.x,m.position.z))w.mood="warn",w.told=0,w.warnT=0,w.cool=0;else{Math.hypot(S.x-w.post[0],S.z-w.post[1])>.8?T(w,w.post[0],w.post[1],1.2,B):b(w,w.post[2]);return}if(w.mood==="warn"){if(w.warnT+=B,Y.look=m.position,bt){N<14&&A(w,"leave",!1,!0),w.mood="calm",w.hostile=!1;return}let Q=N>6.5?1:N>3.6?2:3,dt=c.filter(Et=>Et.on&&Et.home===w.home&&Et.mood==="warn").sort((Et,Lt)=>o(Et.position,m.position)-o(Lt.position,m.position))[0]===w;Q>w.told&&x>(w.toldT||0)&&(w.told=Q,w.toldT=x+1.4,dt&&A(w,["far","mid","close"][Q-1],Q===3,!0)),Q===3&&(Y.guard=.7);let ft=dt?0:1.1*w.side;if(T(w,m.position.x+ft,m.position.z,w.warnT<.9?0:Q===1?1.35:.95,B),Y.face=C(w,m.position),N<2&&w.told>=2){w.mood="fight",dt&&A(w,"fight",!0,!0);for(let Et of c)Et.on&&Et.home===w.home&&Et.mood==="warn"&&o(Et.position,m.position)<6&&(Et.mood="fight")}return}if(w.mood==="fight"){if(w.hostile=!0,bt){let Q=Math.abs(m.position.z-O)<Math.abs(m.position.z-G)?O:G,dt=Math.hypot(m.position.x-ot,m.position.z-Q);if($||dt>11){w.hostile=!1,Y.look=m.position,T(w,ot+w.side*.9,Q,Math.hypot(S.x-ot,S.z-Q)>4?2.6:1.2,B)<1.2&&b(w,C(w,m.position)),N<16&&A(w,$?"stay":"leave"),(w.idleT=(w.idleT||0)+B)>6&&(w.mood="calm",w.idleT=0);return}}w.idleT=0,z(w,m,B,3.75,1.05)}}function Bt(w,B){let Y=w.will,S=w.position,N=o(S,m.position);if(Y.look=null,Y.guard=0,w.mood==="panic"){w.fleeT+=B;let I=Math.atan2(S.x-m.position.x,S.z-m.position.z);T(w,S.x+Math.sin(I)*6,S.z+Math.cos(I)*6,3.4,B),N<10&&Math.random()<B*.3&&A(w,"help",!0),w.fleeT>7&&N>12&&(w.mood="calm",w.beat=null);return}N<.75&&m.speed>2.5?(A(w,"bump",!0),Y.look=m.position):N<3&&m.speed<2&&m.mode==="ground"&&(Y.look=m.position,Math.random()<B*.35&&A(w,"hello")),D(w,B,w.pace||Ex)}let xt=(w,B)=>{let Y=Math.atan2(w-m.position.x,B-m.position.z);return Math.hypot(w-m.position.x,B-m.position.z)<38&&Math.abs(tn(Y-m.view))<.85&&t.sees(m.position.x,m.position.z,w,B)},J=(w,B,Y,S)=>{for(let N=0;N<16;N++){let I=E,V=I.i+(Math.random()*3|0)-1,O=I.j+(Math.random()*3|0)-1,G=Math.random()*4|0,ot=go[G],$=go[(G+1)%4],bt=Math.random(),Q=V*vn+ot[0]+($[0]-ot[0])*bt,dt=O*fn+ot[1]+($[1]-ot[1])*bt,ft=Math.hypot(Q-m.position.x,dt-m.position.z);if(ft<B||ft>Y||S&&G%2===0&&Math.random()<.5||v&&xt(Q,dt)||(p.x=Q,p.z=dt,t.collide(p,.35,.15)||f.some(Lt=>Lt.on&&Math.hypot(Lt.position.x-Q,Lt.position.z-dt)<2)))continue;let Et=Math.random()<.5;return _(w,Q,dt,Math.atan2($[0]-ot[0],$[1]-ot[1])+(Et?0:Math.PI),"calm"),w.beat={i:V,j:O,n:Et?(G+1)%4:G,d:Et?1:3},w.pace=s(1,1.45),!0}return!1};function rt(){let w=m.position;for(let S of f)S.on&&o(S.position,w)>(S.role==="crook"?62:58)&&S.mood!=="chase"?S.hide():S.on&&S.mood==="done"&&S.state==="down"&&S.t>2&&(S.t=1);for(let S of d)S.on||J(S,v?16:8,46);let B=l.filter(S=>S.on).length;for(let S of l)!S.on&&B<(h.wanted>0?3:2)&&J(S,v?18:12,44,!0)&&(B++,S.dropped=!1,h.wanted>0&&(S.mood="chase"));let Y=S=>Math.hypot(S.x+37-w.x,me(w.z,S.z+8,S.z+48)-w.z);for(let S of t.near.filter(N=>N.danger&&N.close).sort((N,I)=>Y(N)-Y(I))){let N=Math.hypot(S.x+37-w.x,me(w.z,S.z+8,S.z+48)-w.z),I=h.cleared.get(S.id);if(N>34||I!==void 0&&x-I<100||c.some(O=>O.on&&O.home===S.id))continue;let V=c.filter(O=>!O.on);V.length<c.length&&c.some(O=>O.on&&o(O.position,w)<40)||V.forEach((O,G)=>{let ot=S.id==="0,0"&&!v,$=S.x+(G?38.6:35.4),bt=ot?S.z+[12.4,10.6][G]:S.z+(Math.abs(S.z+20-w.z)>Math.abs(S.z+36-w.z)?16:34)+G*2.4;if(!ot&&xt($,bt))return;p.x=$,p.z=bt,t.collide(p,.4,0);let Q=G?-1.2:1.2;_(O,p.x,p.z,Q,"calm"),O.home=S.id,O.cell={x:S.x,z:S.z},O.post=[p.x,p.z,Q],O.side=G?1:-1,O.exit=void 0,O.gone=null,O.dropped=!1})}v=!0}return h.step=(w,B,Y)=>{if(m=Y,x+=w,g-=w,E=t.where(Y.position.x,Y.position.z),(y-=w)<0&&t.near.length&&(y=.7,rt()),tt>0&&(tt-=w)<=0&&h.wanted>0){let S=l.find(N=>!N.on);if(S){let N=!1;for(let I=0;I<6&&!N;I++)N=J(S,16,40,!0);N&&(S.mood="chase",S.dropped=!1)}}h.wanted>0&&(u=l.some(N=>N.on&&N.up&&N.mood==="chase"&&o(N.position,Y.position)<30&&(o(N.position,Y.position)<5||N.clear))?0:u+w,u>9&&ct());for(let S of f)S.on&&(S.state==="stand"?(S.role==="cop"?st:S.role==="crook"?Dt:Bt)(S,w):(S.will.x=S.will.z=0,S.will.guard=0),S.on&&S.step(w,B,Y));for(let S=0;S<f.length;S++)for(let N=S+1;N<f.length;N++){let I=f[S],V=f[N];if(!I.on||!V.on||!I.up||!V.up)continue;let O=V.position.x-I.position.x,G=V.position.z-I.position.z,ot=Math.hypot(O,G);if(ot<.8&&ot>.01){let $=(.8-ot)/ot*.5;I.position.x-=O*$+G*$*.7,I.position.z-=G*$-O*$*.7,V.position.x+=O*$+G*$*.7,V.position.z+=G*$-O*$*.7}}h.drops=h.drops.filter(S=>x-S.t<120)},h}function vd(i,t){let e={},n=new Map,s=new $e,r=new K(0,1,0),o=new K(0,0,1),a=l=>e[l]||(e[l]=(()=>{let c=new Cn;if(l==="note"){let d=[[-.13,.012,.17],[.13,.03,.15],[.12,.012,-.17],[-.13,.035,-.16]];c.quad(...d,ut.glow,.85),c.quad(...d.slice().reverse(),ut.glow,.85);for(let f=0;f<5;f++)c.box(-.09,.036,-.11+f*.05,.08-f%2*.05,.04,-.1+f*.05,ut.figure,.05)}else Pn[l].draw(c);return c.done()})());return{live:n,step(l,c,d){let f=new Map;for(let x of t.near)if(x.close)for(let y of x.items)!c.taken.includes(y.id)&&(y.type==="note"?!c.full:!c.w.includes(y.type))&&f.set(y.id,y);for(let x of d)c.w.includes(x.type)||f.set(x.id,x);for(let[x,y]of n)f.has(x)||(i.remove(y),n.delete(x));let h=null,m=3;for(let[x,y]of f){if(!n.has(x)){let u=new Ie(a(y.type),zi);y.y=t.floor(y.x,y.z,.2),u.position.set(y.x,y.y+(y.type==="note"?.01:.035),y.z),u.quaternion.setFromAxisAngle(r,y.r),y.type!=="note"&&u.quaternion.multiply(s.setFromAxisAngle(o,Math.PI/2)),i.add(u),n.set(x,u)}let g=Math.hypot(y.x-l.x,y.z-l.z);g<m&&Math.abs(l.y-y.y)<1.2&&(m=g,h=y)}return h}}}var oe=i=>document.getElementById(i),lh="toriku-noir-walk",Yi=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n},Rx={cane:"M10 54 44 14M44 14q8-10 12-2M7 57l5-5",club:"M12 52 24 40M20 38l6 6M25 39 50 14",knife:"M10 54 24 40M20 36l8 8M25 39 54 10q2 16-24 34",bat:"M8 56 24 40Q46 26 54 16q2-8-6-6Q38 18 24 40",pipe:"M8 56 46 18M42 14l8 8 5-5-8-8zM11 59 49 21",bar:"M10 54 44 20q8-10-2-12M8 48l8 8",bottle:"M14 50 34 30q2-6 8-12l5-9 8 8-9 5q-6 6-12 8L20 56z"};function yd(i){let t={w:["cane"],hand:"cane",n:0,taken:[]};try{Object.assign(t,JSON.parse(localStorage.getItem(lh))||{}),t.w=t.w.filter(_=>Pn[_]),t.w.includes("cane")||t.w.unshift("cane"),t.w.includes(t.hand)||(t.hand="cane"),t.n=Math.min(gs.length,t.n|0),Array.isArray(t.taken)||(t.taken=[])}catch{}let e=()=>{try{localStorage.setItem(lh,JSON.stringify(t))}catch{}},n={save:t,keep:e,open:!1,onHand:null,onReset:null,onClose:null},s=new K,r=oe("bubbles"),o=new Map,a=oe("take"),l=oe("health"),c=oe("message"),d=oe("menu"),f=oe("note"),h=1,m=1,x,y=100,g=null;for(let[_,p]of[["items","items"],["jump","jump"],["dive","dive"],["hit","hit"]])oe(_).setAttribute("aria-label",we[p]);oe("items").title=we.items,a.setAttribute("aria-label",we.take),oe("key").textContent=i?"":"R",oe("hpname").textContent=we.health,a.classList.toggle("touch",i),n.say=(_,p,T)=>{o.get(_)?.e.remove();let D=Yi("div","bubble"+(T?" loud":"")),b=Yi("span","",p);D.append(b),r.append(D),o.set(_,{e:D,t:T?2.4:3.2})};let u=(_,p,T,U)=>(s.set(_,p,T).project(U),s.z<1?[(s.x*.5+.5)*h,(.5-s.y*.5)*m]:null);n.frame=(_,p,T)=>{h=innerWidth,m=innerHeight;let U=[];for(let[b,C]of o){if(C.t-=_,C.t<0||!b.on){C.e.remove(),o.delete(b);continue}let z=u(b.head.x,b.head.y+.3,b.head.z,p),W=p.position.distanceTo(b.head);if(!z||W>30){C.e.style.visibility="hidden";continue}let Z=Math.min(1.1,Math.max(.8,6.5/W)),lt=C.e.offsetWidth*Z/2,tt=Math.min(h-lt-8,Math.max(lt+8,z[0])),ct=Math.min(m-90,Math.max(C.e.offsetHeight*Z+26,z[1])),st=C.e.offsetHeight*Z+8;for(let mt of U)Math.abs(mt[0]-tt)<mt[2]+lt&&ct>mt[1]-mt[3]&&ct-st<mt[1]&&(ct=Math.max(st,mt[1]-mt[3]));U.push([tt,ct,lt,st]),C.e.style.visibility="visible",C.e.style.transform=`translate(${tt}px,${ct}px) translate(-50%,-100%) scale(${Z})`,C.e.classList.toggle("going",C.t<.18)}let D=T&&u(T.x,T.y+.22,T.z,p);D&&(a.style.left=Math.min(h-40,Math.max(40,D[0]))+"px",a.style.top=Math.min(m-40,Math.max(60,D[1]))+"px"),a.classList.toggle("on",!!D)},n.health=_=>{_=Math.round(_),_!==y&&(y=_,oe("hpbar").style.transform=`scaleX(${_/100})`,l.classList.toggle("on",_<100))},n.ouch=()=>{let _=oe("ouch");_.classList.remove("on"),_.offsetWidth,_.classList.add("on")},n.message=(_,p=2600)=>{c.textContent=_,c.classList.add("on"),clearTimeout(x),x=setTimeout(()=>c.classList.remove("on"),p)},n.wanted=(_,p)=>{oe("wanted").classList.toggle("on",_),oe("wanted").textContent=we.wanted,!_&&!p&&n.message(we.lost)},n.reset=()=>{for(let[,_]of o)_.e.remove();o.clear()};let v=_=>{let p=document.createElementNS("http://www.w3.org/2000/svg","svg"),T=document.createElementNS("http://www.w3.org/2000/svg","path");return p.setAttribute("viewBox","0 0 64 64"),p.setAttribute("aria-hidden","true"),T.setAttribute("d",Rx[_]),p.append(T),p};function E(){oe("mtitle").textContent=we.items,oe("wtitle").textContent=we.weapons,oe("ntitle").textContent=we.notes,oe("ncount").textContent=we.found(t.n,gs.length),oe("again").textContent=we.again,oe("mclose").textContent=we.close,oe("nclose").textContent=we.close;let _=oe("weapons");_.replaceChildren(...t.w.map(p=>{let T=Yi("button",p===t.hand?"sel":"");return T.type="button",T.dataset.k=p,T.setAttribute("aria-pressed",p===t.hand),T.append(v(p),Yi("b","",Al[p]),Yi("small","",p===t.hand?we.inHand:"")),T.onclick=()=>{n.pickHand(p),E(),_.querySelector(`[data-k=${p}]`)?.focus()},T})),oe("notes").replaceChildren(...t.n?gs.slice(0,t.n).map(([p,T])=>{let U=Yi("article");return U.append(Yi("h3","",p),Yi("p","",T)),U}):[Yi("p","empty",we.none)])}n.pickHand=_=>{t.w.includes(_)&&(t.hand=_,e(),n.onHand?.(_))},n.cycle=_=>{let p=t.w.indexOf(t.hand);n.pickHand(t.w[(p+_+t.w.length)%t.w.length]),n.message(Al[t.hand],1200)};let M=(_,p)=>{_.hidden=!p,n.open=!d.hidden||!f.hidden,document.body.classList.toggle("paused",n.open),n.open||(document.activeElement?.blur?.(),n.onClose?.())};n.menu=_=>{_&&(E(),oe("ask").hidden=!0,oe("again").hidden=!1),f.hidden=!0,M(d,_),_&&oe("weapons").querySelector(".sel")?.focus()},n.toggle=()=>n.open?n.close():n.menu(!0),n.close=()=>{f.hidden=!0,M(d,!1)},n.collect=_=>{if(_.id.startsWith("drop")||(t.taken.push(_.id),t.taken.length>400&&t.taken.shift()),_.type==="note"){let p=gs[t.n];p&&(t.n++,E(),oe("nname").textContent=p[0],oe("ntext").textContent=p[1],oe("nnum").textContent=we.found(t.n,gs.length),M(f,!0),oe("nclose").focus())}else t.w.includes(_.type)||t.w.push(_.type),t.hand=_.type,n.onHand?.(_.type),n.message(we.got(Al[_.type]));e()};let A=-1e9;addEventListener("pointerup",_=>{if(_.pointerType!=="touch")return;let p=_.target.closest?.("#tools button,#menu button,#note button");!p||!p.contains(document.elementFromPoint(_.clientX,_.clientY))||(A=_.timeStamp,p.click())}),addEventListener("click",_=>{_.isTrusted&&_.detail&&_.timeStamp-A<500&&(_.preventDefault(),_.stopImmediatePropagation())},!0),oe("items").onclick=()=>{n.toggle()},oe("mclose").onclick=oe("nclose").onclick=()=>n.close();for(let _ of[d,f])_.addEventListener("pointerdown",p=>{p.target===_&&n.close()});return oe("again").onclick=()=>{oe("sure").textContent=we.sure,oe("yes").textContent=we.yes,oe("no").textContent=we.no,oe("ask").hidden=!1,oe("again").hidden=!0,oe("no").focus()},oe("no").onclick=()=>{oe("ask").hidden=!0,oe("again").hidden=!1,oe("again").focus()},oe("yes").onclick=()=>{Object.assign(t,{w:["cane"],hand:"cane",n:0,taken:[]});try{localStorage.removeItem(lh)}catch{}n.close(),n.onReset?.()},addEventListener("keydown",_=>{if(n.open&&["Escape","KeyI","Tab","KeyR"].includes(_.code)){if(_.code==="Tab"&&!d.hidden)return;_.preventDefault(),_.stopImmediatePropagation(),n.close()}},!0),E(),n}function Md(i,t,e,n){let s=new Set,r={x:0,y:0,run:!1,smoke:!1,jump:!1,dive:!1,hit:!1,take:!1,menu:!1,cycle:0,slot:0,lookX:0,lookY:0,zoom:0,enabled:!1},o=["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","ShiftLeft","ShiftRight","KeyE","KeyJ","KeyC","KeyR","KeyI","Tab","KeyQ"],a={KeyR:"take",KeyI:"menu",Tab:"menu",Space:"jump",KeyE:"dive",KeyJ:"hit",KeyC:"smoke"};addEventListener("keydown",y=>{r.enabled&&/^Digit[1-9]$/.test(y.code)&&!y.ctrlKey&&!y.metaKey&&!y.altKey&&(r.slot=+y.code[5]),y.code==="KeyQ"&&!y.repeat&&r.enabled&&!y.ctrlKey&&!y.metaKey&&(r.cycle=1),!(!r.enabled||!o.includes(y.code)||y.ctrlKey||y.metaKey||y.altKey)&&(y.target.closest?.("button")&&y.code==="Space"||(y.preventDefault(),a[y.code]&&!y.repeat&&(r[a[y.code]]=!0),s.add(y.code)))}),addEventListener("keyup",y=>s.delete(y.code));let l=()=>{s.clear(),d=f=null,c(),h.x=h.y=0},c=()=>{t.classList.remove("held","fast"),t.style.left=t.style.top=t.style.bottom="",e.style.transform=""};addEventListener("blur",l);for(let[y,g]of Object.entries(n))g.addEventListener("pointerdown",u=>{u.preventDefault(),r.enabled&&(r[y]=!0)});let d=null,f=null,h={x:0,y:0};i.addEventListener("pointerdown",y=>{r.enabled&&(i.setPointerCapture(y.pointerId),y.pointerType==="touch"&&y.clientX<innerWidth*.5&&!d?(d={id:y.pointerId,x:y.clientX,y:y.clientY},t.classList.add("held"),t.style.left=y.clientX+"px",t.style.top=y.clientY+"px",t.style.bottom="auto",e.style.transform=""):f||(f={id:y.pointerId,x:y.clientX,y:y.clientY,x0:y.clientX,y0:y.clientY,t:y.timeStamp}))}),i.addEventListener("pointermove",y=>{if(d?.id===y.pointerId){let g=(y.clientX-d.x)/55,u=(y.clientY-d.y)/55,v=Math.hypot(g,u);v>1&&(g/=v,u/=v),h.x=g,h.y=-u,t.classList.toggle("fast",v>.96),e.style.transform=`translate(${g*38}px,${u*38}px)`}else if(f?.id===y.pointerId){let g=y.pointerType==="touch"?.0062:.0045;r.lookX+=(y.clientX-f.x)*g,r.lookY+=(y.clientY-f.y)*g,f.x=y.clientX,f.y=y.clientY}});let m=y=>{d?.id===y.pointerId&&(d=null,h.x=h.y=0,c()),f?.id===y.pointerId&&(y.type==="pointerup"&&y.pointerType!=="touch"&&y.button===0&&y.timeStamp-f.t<260&&Math.hypot(y.clientX-f.x0,y.clientY-f.y0)<6&&(r.hit=!0),f=null)};i.addEventListener("pointerup",m),i.addEventListener("pointercancel",m),i.addEventListener("wheel",y=>{y.preventDefault(),r.zoom+=Math.sign(y.deltaY)},{passive:!1}),i.addEventListener("contextmenu",y=>y.preventDefault());let x={};return r.poll=y=>{let g=(...E)=>E.some(M=>s.has(M))?1:0;r.x=g("KeyD","ArrowRight")-g("KeyA","ArrowLeft")+h.x,r.y=g("KeyW","ArrowUp")-g("KeyS","ArrowDown")+h.y,r.run=!!g("ShiftLeft","ShiftRight")||Math.hypot(h.x,h.y)>.96;let u=r.enabled&&navigator.getGamepads?[...navigator.getGamepads()].find(E=>E?.mapping==="standard"):null;if(u){let E=M=>Math.abs(M)<.16?0:M;r.x+=E(u.axes[0]),r.y-=E(u.axes[1]),r.lookX+=E(u.axes[2])*2.6*y,r.lookY+=E(u.axes[3])*1.8*y,r.run||(r.run=u.buttons[7].pressed||u.buttons[10].pressed),["jump","dive","hit","smoke"].forEach((M,A)=>{let _=u.buttons[A].pressed;_&&!x[M]&&(r[M]=!0),x[M]=_}),[[14,"cycle",-1],[15,"cycle",1],[12,"take",!0],[4,"take",!0],[9,"menu",!0]].forEach(([M,A,_])=>{let p=!!u.buttons[M]?.pressed;p&&!x[M]&&(r[A]=_),x[M]=p})}let v=Math.hypot(r.x,r.y);v>1&&(r.x/=v,r.y/=v)},r.looking=()=>!!f,r}function Sd(){let i,t,e,n,s=!0,r=0,o=0,a,l=(u,v)=>u+Math.random()*(v-u),c=u=>440*2**((u-69)/12),d=[36,41,36,43,44,43,36,43],f=[[63,67,70,74],[63,68,72,75],[63,67,70,74],[65,68,71,75],[63,67,72,74],[65,68,71,77],[63,67,70,74],[65,71,75,80]],h=[72,75,77,78,79,82,84],m=(u,v,E,M,A)=>{u.gain.setValueAtTime(1e-4,v),u.gain.exponentialRampToValueAtTime(A,v+E),u.gain.exponentialRampToValueAtTime(1e-4,v+E+M)},x=(u,v,E,M,A,_,p,T=0)=>{let U=i.createOscillator(),D=i.createBiquadFilter(),b=i.createGain();if(U.type=u,U.frequency.value=v,D.type="lowpass",D.frequency.value=p,m(b,E,M,A,_),U.connect(D).connect(b).connect(t),T){let C=i.createGain();C.gain.value=T,b.connect(C).connect(n)}return U.start(E),U.stop(E+M+A+.05),U},y=(u,v,E,M,A,_,p="bandpass",T=0)=>{let U=i.createBufferSource(),D=i.createBiquadFilter(),b=i.createGain();if(U.buffer=e,D.type=p,D.frequency.value=v,D.Q.value=E,m(b,u,M,A,_),U.connect(D).connect(b).connect(t),T){let C=i.createGain();C.gain.value=T,b.connect(C).connect(n)}U.start(u,Math.random()*3),U.stop(u+M+A+.05)};function g(){let u=.9090909090909091;for(;r<i.currentTime+.6;){let v=Math.floor(o/4)%8,E=o%4,M=d[v],A=d[(v+1)%8],_=E===0?M:E===1?M+7:E===2?M+(Math.random()<.5?10:12):A+(Math.random()<.5?1:-1),p=r+l(0,.012);if(x("triangle",c(_),p,.012,.75,.2,420),x("sine",c(_),p,.008,.5,.1,900),y(p,7600,.8,.02,.16,E%2?.022:.01,"highpass"),E%2&&y(p+u*.66,8200,.8,.01,.08,.01,"highpass"),y(p,2600,.5,.2,.4,.006),E===0||E===2&&Math.random()<.35)for(let[T,U]of f[v].entries())x("sine",c(U-0),p+u*(E?.66:0)+T*.016,.02,2.4,.028,1500,.5);if(Math.random()<.3&&Math.floor(o/16)%2){let T=h[Math.floor(Math.random()*h.length)],U=l(.7,1.9),D=x("sawtooth",c(T-12),p+u*(Math.random()<.5?.66:0),.09,U,.034,950,.9);D.frequency.setValueAtTime(c(T-12.7),p),D.frequency.linearRampToValueAtTime(c(T-12),p+u*.66+.12)}Math.random()<.012&&x("sine",92,p,.8,2.4,.05,300,1).frequency.linearRampToValueAtTime(88,p+3),r+=u,o++}}return{start(){let u=window.AudioContext||window.webkitAudioContext;if(i||!u)return;i=new u,t=i.createGain(),t.gain.value=s?.9:0,t.connect(i.destination),e=i.createBuffer(1,i.sampleRate*4,i.sampleRate);let v=e.getChannelData(0);for(let A=0;A<v.length;A++)v[A]=Math.random()*2-1;let E=i.createBuffer(2,i.sampleRate*2.4,i.sampleRate);for(let A=0;A<2;A++){let _=E.getChannelData(A);for(let p=0;p<_.length;p++)_[p]=(Math.random()*2-1)*(1-p/_.length)**3}n=i.createConvolver(),n.buffer=E;let M=i.createGain();M.gain.value=.5,n.connect(M).connect(t);for(let[A,_,p]of[[90,.5,.1],[420,.6,.012]]){let T=i.createBufferSource(),U=i.createBiquadFilter(),D=i.createGain();T.buffer=e,T.loop=!0,U.type="bandpass",U.frequency.value=A,U.Q.value=_,D.gain.value=p,T.connect(U).connect(D).connect(t),T.start()}r=i.currentTime+1,a=setInterval(()=>{!document.hidden&&s?g():r=Math.max(r,i.currentTime+.2)},150)},step(u){if(!i||!s)return;let v=i.currentTime;y(v,l(1500,1900),3,.002,.05,.2+.1*u,"bandpass",.8),y(v,260,1,.003,.07,.16),y(v+.045,900,2,.003,.05,.05,"bandpass",.5)},match(){!i||!s||y(i.currentTime,4200,.6,.03,.45,.07)},whoosh(u){if(!i||!s)return;let v=i.currentTime;y(v,900,1.2,.06,.14,.1*u),y(v+.05,2100,1.5,.03,.09,.07*u)},thud(u){if(!i||!s)return;let v=i.currentTime;x("sine",74,v,.004,.16,.34*u,300),y(v,420,.8,.003,.12,.28*u,"bandpass",.4),y(v+.03,1500,2,.003,.06,.08*u)},crack(u){if(!i||!s)return;let v=i.currentTime;y(v,2300,1.4,.001,.05,.42,"bandpass",.5),x("triangle",u?120:165,v,.002,.12,.34,900,.3),y(v,500,.8,.002,.1,.3)},ring(){if(!i||!s)return;let u=i.currentTime;for(let[v,E]of[[410,.07],[1130,.045],[2280,.02]])x("sine",v,u,.002,.55,E,5e3,.6);y(u,1200,1,.002,.05,.15)},pick(){if(!i||!s)return;let u=i.currentTime;x("triangle",660,u,.004,.09,.1,3e3),x("triangle",990,u+.07,.004,.16,.1,3500,.3),y(u,3800,.8,.01,.1,.05)},mutter(u,v){if(!i||!s)return;let E=v?4:3;for(let M=0;M<E;M++){let A=i.currentTime+M*.1;x("sawtooth",u*l(.9,1.25)*(v?1.25:1),A,.012,.07,v?.1:.055,l(500,1100),.3).frequency.linearRampToValueAtTime(u*l(.8,1.1),A+.08)}},whistle(){if(!i||!s)return;let u=i.currentTime;for(let v of[0,.28])for(let E=0;E<9;E++)x("square",E%2?2350:2120,u+v+E*.024,.004,.024,.022,5e3,.7)},engine:null,pass(u,v){if(i){if(!this.engine){let E=i.createBufferSource(),M=i.createBiquadFilter(),A=i.createGain(),_=i.createOscillator(),p=i.createGain();E.buffer=e,E.loop=!0,M.type="lowpass",M.frequency.value=500,A.gain.value=0,_.type="sawtooth",_.frequency.value=46,p.gain.value=.22,_.connect(p).connect(M),E.connect(M),M.connect(A).connect(t),E.start(),_.start(),this.engine={v:A,o:_}}this.engine.v.gain.setTargetAtTime(u*.3,i.currentTime,.1),this.engine.o.frequency.setTargetAtTime(v,i.currentTime,.1)}},horn(){if(!i||!s)return;let u=i.currentTime;for(let v of[311,392])x("sawtooth",v,u,.02,.42,.05,1500,.4)},toggle(){return s=!s,i&&t.gain.setTargetAtTime(s?.9:0,i.currentTime,.1),s}}}var Dn=i=>document.getElementById(i),Rl=matchMedia("(pointer:coarse)").matches,{clamp:xo,lerp:_o}=xr;ah&&(document.documentElement.lang="es");Dn("help").textContent=Rl?we.helpT:we.help;function Cx(){let i=Dn("view"),t=new fl({canvas:i,antialias:!1,powerPreference:"high-performance"});t.autoClear=!1,t.outputColorSpace=ws,ue.enabled=!1,t.info.autoReset=!1,t.setClearColor(0,0);let e=new Ts,n=new Je(48,1,.1,1200);n.layers.enable(1),e.matrixWorldAutoUpdate=!0;let s=ad(e),r=ld(t,e),o=md(e,s),a=sd(),l=cd(t),c=Sd(),d=Md(i,Dn("stick"),Dn("knob"),{jump:Dn("jump"),dive:Dn("dive"),hit:Dn("hit"),take:Dn("take")}),f=yd(Rl),h=_d(e,s,f,c),m=vd(e,s),x=null,y=0;o.setWeapon(f.save.hand),f.onHand=at=>{o.setWeapon(at),c.pick()},f.onReset=()=>{o.setWeapon("cane"),h.cleared.clear(),h.drops.length=0,h.reset(),g(37.1,25.6,Math.PI,.1)};let g=(at,F,gt,Pt)=>{o.revive(at,F,gt),y=0,M=Pt,A=-.02,D.set(at,1.2,F),l.fade.value=0},u=id();u.layers.set(1),a.mesh.layers.set(1),e.add(u,a.mesh),o.position.set(37.1,0,25.6),o.heading=.12;let v=0,E=!1,M=.1,A=-.02,_=4.9,p=4.9,T=0,U=0,D=new K(37.1,1.45,25.6),b={x:0,z:0,ix:0,run:!1},C=0,z=0,W=new Cn;W.lamps=!0;let Z={m:new Ie(sh(W,.2).done(),e.children[0].material),on:!1,wait:6,v:0,dir:1,honk:0};Z.m.visible=!1,Z.m.material=zi,r.hide.push(o.root,Z.m,...h.list.map(at=>at.root)),e.add(Z.m);let lt={id:"car",x:0,y:.8,z:0,dx:0,dy:-.045,dz:1,power:3.2,range:34,cos:Math.cos(.4),fov:50,haze:.45,move:!0,bias:14};function tt(at){let F=o.position,gt=Z;if(!gt.on){if(c.pass(0,46),(gt.wait-=at)>0)return;let R=Math.round(F.x/vn)*vn;gt.dir=Math.random()<.5?1:-1,gt.m.position.set(R-gt.dir*2.9,0,F.z-gt.dir*105),gt.m.rotation.y=gt.dir>0?0:Math.PI,gt.on=gt.m.visible=!0,gt.v=9}let Pt=gt.m.position,Kt=(F.z-Pt.z)*gt.dir,Tt=Math.abs(F.x-Pt.x)<1.7&&Kt>-1&&Kt<13,ee=Tt?Math.max(0,(Kt-5.5)*1.1):9;gt.v+=xo(ee-gt.v,-9*at,3.2*at),Tt&&gt.v<2&&(gt.honk-=at)<0&&(c.horn(),gt.honk=4),Pt.z+=gt.v*gt.dir*at;let qt=Math.hypot(Pt.x-F.x,Pt.z-F.z);c.pass(Math.exp(-qt/13),40+gt.v*3),((Pt.z-F.z)*gt.dir>105||qt>150)&&(gt.on=gt.m.visible=!1,gt.wait=8+Math.random()*14);let $t=F.x-Pt.x,L=F.z-Pt.z;F.y<1.3&&Math.abs($t)<1.25&&Math.abs(L)<2.75&&(Math.abs(L)>2.2?F.z=Pt.z+Math.sign(L)*2.75:F.x=Pt.x+Math.sign($t||1)*1.25);for(let R of h.list)if(R.on&&R.up){let j=R.position,At=j.x-Pt.x,wt=j.z-Pt.z;Math.abs(At)<1.3&&Math.abs(wt)<2.8&&(j.x=Pt.x+Math.sign(At||1)*1.3)}lt.x=Pt.x,lt.z=Pt.z+gt.dir*2.75,lt.dz=gt.dir}let ct=[],st=0,mt=0;function Dt(at){let F=o.position;if(st+=at,st>.16){st=0;for(let gt of s.near)gt.close&&gt.k.steam.forEach((Pt,Kt)=>{let Tt=Pt[0]+gt.x,ee=Pt[2]+gt.z;Math.hypot(Tt-F.x,ee-F.z)<60&&Math.random()<.62&&ct.push({x:Tt+(Math.random()-.5)*.3,y:.1,z:ee+(Math.random()-.5)*.3,vx:.22,vy:.75+Math.random()*.4,vz:.1,s:.28,g:.52,a:.22,l:0,L:4.2,k:Math.random(),r:Math.random()*6,w:(Math.random()-.5)*.4})})}if(mt+=at,mt>.085&&(mt=0,ct.push({x:o.tip.x,y:o.tip.y,z:o.tip.z,vx:.03,vy:.3,vz:.01,s:.015,g:.055,a:.55,l:0,L:2.6,k:Math.random(),r:Math.random()*6,w:.5})),Bt>0&&(Bt-=at)<.9&&Math.random()<at*45){let gt=o.heading;ct.push({x:o.mouth.x,y:o.mouth.y,z:o.mouth.z,vx:Math.sin(gt)*.42+(Math.random()-.5)*.1,vy:.1+Math.random()*.12,vz:Math.cos(gt)*.42+(Math.random()-.5)*.1,s:.04,g:.2,a:.55,l:0,L:3,k:Math.random(),r:Math.random()*6,w:.6})}for(let gt=ct.length;gt--;){let Pt=ct[gt];if(Pt.l+=at,Pt.l>Pt.L){ct.splice(gt,1);continue}let Kt=Math.sin(Pt.y*3.1+v*1.3+Pt.k)*.12*Pt.g*3;Pt.x+=(Pt.vx+Kt)*at,Pt.y+=Pt.vy*at,Pt.z+=Pt.vz*at,Pt.vy*=1-.22*at,Pt.s+=Pt.g*at,Pt.r+=Pt.w*at}}let Bt=0,xt=0,J=(at,F,gt,Pt,Kt)=>{for(let Tt=0;Tt<Pt;Tt++){let ee=Math.random()*6.28,qt=.5+Math.random()*.8;ct.push({x:at,y:F+.05,z:gt,vx:Math.cos(ee)*qt*Kt,vy:.15+Math.random()*.3,vz:Math.sin(ee)*qt*Kt,s:.06,g:.34,a:.34,l:0,L:.7+Math.random()*.4,k:Math.random(),r:Math.random()*6,w:.8})}};Object.assign(o.on,{step:at=>c.step(at),jump:()=>c.whoosh(.5),swing:()=>c.whoosh(1),land:at=>{c.thud(Math.min(1,at/9)),z=Math.max(z,Math.min(1,at/12)),at>4&&J(o.position.x,o.position.y,o.position.z,Math.round(at),1)},roll:()=>{c.thud(.6),J(o.position.x,s.floor(o.position.x,o.position.z,1),o.position.z,6,1)},rail:()=>c.ring(),ko:()=>{y=.001,c.thud(1)}});let rt=new K,w=new K;function B(at){if(v+=at,_e.uTime.value=v,d.poll(at),E){M-=d.lookX,A=xo(A+d.lookY*.8,-.62,.72),d.lookX||d.lookY?T=0:T+=at,_=xo(_+d.zoom*.4,2.2,8);let Tt=d.run?bi.run:bi.walk,ee=Math.sin(M),qt=Math.cos(M);if(b.x=(-ee*d.y+qt*d.x)*Tt,b.z=(-qt*d.y-ee*d.x)*Tt,b.ix=d.x,b.run=d.run,d.menu&&f.menu(!0),d.cycle&&f.cycle(d.cycle),d.slot&&f.save.w[d.slot-1]&&f.pickHand(f.save.w[d.slot-1]),d.take&&x&&(c.pick(),f.collect(x),x=null),b.jump=d.jump,b.dive=d.dive,b.hit=d.hit,d.smoke&&(o.smoke=2.4,c.match()),Math.hypot(d.x,d.y)>.3&&T>1.2&&d.y>-.3){let $t=o.face+Math.PI,L=Math.atan2(Math.sin($t-M),Math.cos($t-M));Math.abs(L)<2.4&&(M+=L*(1-Math.exp(-at*(o.mode==="wall"?1.8:.9))))}}d.lookX=d.lookY=d.zoom=0,d.smoke=d.jump=d.dive=d.hit=d.take=d.menu=!1,d.cycle=d.slot=0;let F=at;if(o.stop>0&&(o.stop-=at,F=at*.06),o.view=M+Math.PI,o.step(F,v,b,h.list),b.jump=b.dive=b.hit=!1,o.cane.live){for(let Tt of h.list)if(Tt.on&&!o.atk.done.has(Tt)&&!(o.atk.foe?.role==="crook"&&Tt.role!=="crook")){let ee=Pn[o.weapon],qt=o.atk.k===2;o.cane.pad=Math.max(0,(.62-ee.len)*.28);let $t=Tt.hit(o.cane,(qt?6.5:5.2)*ee.power,qt,(qt?2:1)*ee.power);if($t){o.atk.done.add(Tt),h.struck(Tt),o.connect(),c.crack(o.atk.k===2),z=1;for(let L=0;L<7;L++){let R=Math.random()*6.28;ct.push({x:$t.at.x,y:$t.at.y,z:$t.at.z,vx:Math.cos(R)*1.4,vy:Math.random()*1.2-.2,vz:Math.sin(R)*1.4,s:.035,g:.25,a:.8,l:0,L:.35,k:Math.random(),r:R,w:3})}}}}if(h.awake=E,h.step(F,v,o),f.save.full=f.save.n>=gs.length,x=E?m.step(o.position,f.save,h.drops):null,f.health(o.hp),y>0&&(y+=at,y>2.7)){let Tt=s.where(o.position.x,o.position.z),ee={x:Tt.ox+9.2,z:Tt.oz+xo(Tt.z,14,42)};s.collide(ee,.4,.15),h.reset(),g(ee.x,ee.z,0,0),f.message(we.ko)}o.hold>.9&&xt<=.9&&(Bt=0),o.hold<.8&&xt>=.8&&(Bt=1),xt=o.hold,tt(at),Dt(at),s.follow(o.position);let gt=o.position,Pt=1-Math.exp(-at*9);w.copy(o.com),w.y+=.25,D.lerp(w,Pt),D.y=_o(D.y,w.y,0),rt.set(Math.sin(M)*Math.cos(A),Math.sin(A),Math.cos(M)*Math.cos(A)),s.blocked(D.x,D.z,.16)&&(D.x=w.x,D.z=w.z);let Kt=_;for(let Tt=.12;Tt<_;Tt+=.1)if(s.blocked(D.x+rt.x*Tt,D.z+rt.z*Tt,.24)){Kt=Math.max(.02,Tt-.14);break}p=Kt<p?_o(p,Kt,1-Math.exp(-at*16)):_o(p,Kt,1-Math.exp(-at*2.5)),s.blocked(D.x+rt.x*p,D.z+rt.z*p,.12)&&(p=Math.min(p,Kt)),o.root.visible=p>.75,n.position.copy(D).addScaledVector(rt,p),n.position.y=Math.max(.28,n.position.y),w.copy(n.position).sub(rt),w.y+=.12/Math.max(1,p),n.lookAt(w),C=_o(C,o.mode==="wall"?xo((o.up.x*Math.cos(M)-o.up.z*Math.sin(M))*.16,-.16,.16):o.turning*.1,1-Math.exp(-at*4)),z*=Math.exp(-at*9),n.rotateZ(C+z*Math.sin(v*61)*.008),n.rotateX(z*Math.sin(v*47)*.006),l.fade.value=y>1.3?Math.max(0,l.fade.value-at*1.1):Math.min(1,l.fade.value+at*.8)}let Y=[],S=[];function N(at=0){let F=o.position;Y.length=0;for(let gt of s.near)for(let Pt of gt.lights)Math.hypot(Pt.x-F.x,Pt.z-F.z)<75&&Y.push(Pt);Z.on&&Y.push(lt),a.begin();for(let gt of s.near)for(let Pt of gt.k.glows)a.add(Pt[0]+gt.x,Pt[1],Pt[2]+gt.z,Pt[3],Pt[4]);if(Z.on)for(let gt of[-.6,.6])a.add(Z.m.position.x+gt,.8,Z.m.position.z+Z.dir*2.2,.9,1);a.add(o.tip.x,o.tip.y,o.tip.z,.03,.4+o.hold*.5);for(let gt of ct)a.add(gt.x,gt.y,gt.z,gt.s,gt.a*Math.min(1,gt.l*3)*(1-gt.l/gt.L),1,gt.k,gt.r);a.end(),t.info.reset(),e.updateMatrixWorld(),u.visible=a.mesh.visible=!0,S.length=0,S.push(o.com),Z.on&&S.push(Z.m.position);for(let gt of h.list)gt.on&&Math.hypot(gt.position.x-F.x,gt.position.z-F.z)<34&&S.push(gt.position);r.update(F,Y,S),u.position.copy(n.position),n.updateMatrixWorld(),E&&f.frame(at,n,f.open?null:x),l.render(e,n)}let I=1,V=0,O=0,G=0;function ot(){O=innerWidth,G=innerHeight;let at=Math.min(devicePixelRatio||1,Rl?1.5:1.25)*I;t.setPixelRatio(1);let F=Math.max(2,Math.round(O*at)),gt=Math.max(2,Math.round(G*at));t.setSize(F,gt,!1),l.resize(F,gt),n.aspect=O/G,n.fov=O<G?58:48,n.updateProjectionMatrix()}addEventListener("resize",ot),ot();let $=Dn("start");$.textContent=we.start,$.disabled=!1;let bt=()=>{E||(E=!0,d.enabled=!0,c.start(),document.body.classList.add("playing"),document.activeElement?.blur?.(),setTimeout(()=>document.body.classList.add("settled"),14e3))};$.onclick=bt;let Q=Dn("sound"),dt=Dn("full");Q.title=we.sound,dt.title=we.full,Q.setAttribute("aria-label",we.sound),dt.setAttribute("aria-label",we.full);let ft=()=>Q.classList.toggle("off",!c.toggle()),Et=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();if(Q.onclick=()=>{ft(),Q.blur()},dt.onclick=()=>{Et(),dt.blur()},document.documentElement.requestFullscreen||(dt.hidden=!0),addEventListener("keydown",at=>{at.repeat||at.ctrlKey||at.metaKey||at.altKey||(at.code==="KeyM"&&ft(),at.code==="KeyF"&&Et())}),Rl&&document.body.classList.add("touch"),new URLSearchParams(location.search).has("debug")){for(let at=0;at<90;at++)B(1/60);N(),window.game={ui:f,items:m,people:h,get near(){return x},hero:o,city:s,lights:r,auto:Z,update:B,draw:N,input:d,camera:n,renderer:t,start:bt,U:_e,post:l,set(at){"yaw"in at&&(M=at.yaw),D.copy(o.com),"pitch"in at&&(A=at.pitch),"zoom"in at&&(_=p=at.zoom)}};return}let Lt=0;t.setAnimationLoop(at=>{if(!Lt||at<=Lt){Lt=Lt||at;return}let F=Math.min(.05,(at-Lt)/1e3);Lt=at,F&&(f.open||B(F),N(f.open?0:F),F<.049&&v>3&&(V=_o(V,F,.03),V>.0225&&I>.5&&(I=Math.max(.5,I-.12),V=.012,ot())))})}try{Cx()}catch(i){console.error(i),Dn("start").hidden=!0,Dn("help").textContent=we.fail}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
