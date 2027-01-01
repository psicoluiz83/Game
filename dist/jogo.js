(()=>{var Gu=0,Bc=1,Vu=2;var is=1,ku=2,Bs=3,ji=0,Qe=1,bi=2,gn=0,zs=1,Hr=2,zc=3,Hc=4,Wu=5;var ns=100,Xu=101,qu=102,Yu=103,$u=104,Zu=200,Ju=201,Ku=202,Qu=203,Gc=204,Vc=205,ju=206,td=207,ed=208,id=209,nd=210,sd=211,rd=212,ad=213,od=214,Xa=0,qa=1,Ya=2,Ts=3,$a=4,Za=5,Ja=6,Ka=7,kc=0,ld=1,cd=2,Ii=0,Wc=1,Xc=2,qc=3,Gr=4,Yc=5,$c=6,Zc=7;var Jc=300,xn=301,Fn=302,Vr=303,kr=304,ws=1e3,$i=1001,Qa=1002,Le=1003,Po=1004;var Kc=1005;var Ke=1006,hd=1007;var _n=1008;var xi=1009,Qc=1010,jc=1011,Hs=1012,Io=1013,Gi=1014,Ei=1015,Ue=1016,Lo=1017,Do=1018,ss=1020,th=35902,eh=35899,ih=1021,nh=1022,Vi=1023,Zi=1026,tn=1027,No=1028,Uo=1029,On=1030,Fo=1031;var Oo=1033,Wr=33776,Xr=33777,qr=33778,Yr=33779,Bo=35840,zo=35841,Ho=35842,Go=35843,Vo=36196,ko=37492,Wo=37496,Xo=37488,qo=37489,$r=37490,Yo=37491,$o=37808,Zo=37809,Jo=37810,Ko=37811,Qo=37812,jo=37813,tl=37814,el=37815,il=37816,nl=37817,sl=37818,rl=37819,al=37820,ol=37821,ll=36492,cl=36494,hl=36495,ul=36283,dl=36284,Zr=36285,fl=36286;var ar=2300,ja=2301,ka=2302,Tc=2303,wc=2400,Ac=2401,Rc=2402;var ud=3200;var pl=0,dd=1,vn="",ni="srgb",or="srgb-linear",lr="linear",ve="srgb";var Wa=7680;var fd=519,pd=512,md=513,gd=514,sh=515,xd=516,_d=517,rh=518,ah=519,oh=35044,lh=35048;var ch="300 es",Ri=2e3,As=2001;function kf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Wf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Wf.Float16Array=Float16Array);function Xf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function cr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function vd(){let n=cr("canvas");return n.style.display="block",n}var iu={},Rs=null;function hr(...n){let t="THREE."+n.shift();Rs?Rs("log",t,...n):console.log(t,...n)}function yd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function qt(...n){n=yd(n);let t="THREE."+n.shift();if(Rs)Rs("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Wt(...n){n=yd(n);let t="THREE."+n.shift();if(Rs)Rs("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ci(...n){let t=n.join(" ");t in iu||(iu[t]=!0,qt(...n))}function Md(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Sd={[Xa]:Xa,[Ya]:Ja,[$a]:$a,[Ts]:Za,[qa]:qa,[Ja]:Ya,[Ka]:Ka,[Za]:Ts},Ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Kl=Math.PI/180,to=180/Math.PI;function Bn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ei[n&255]+ei[n>>8&255]+ei[n>>16&255]+ei[n>>24&255]+"-"+ei[t&255]+ei[t>>8&255]+"-"+ei[t>>16&15|64]+ei[t>>24&255]+"-"+ei[e&63|128]+ei[e>>8&255]+"-"+ei[e>>16&255]+ei[e>>24&255]+ei[i&255]+ei[i>>8&255]+ei[i>>16&255]+ei[i>>24&255]).toLowerCase()}function ie(n,t,e){return Math.max(t,Math.min(e,n))}function qf(n,t){return(n%t+t)%t}function Ql(n,t,e){return(1-e)*n+e*t}function ml(n){return Math.pow(2,Math.floor(Math.log2(n)))}function gl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=gl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Ed(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=gl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var mh=class mh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};mh.prototype.isVector2=!0;var nt=mh,si=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],d=i[s+2],h=i[s+3],u=r[a+0],f=r[a+1],m=r[a+2],y=r[a+3];if(h!==y||l!==u||c!==f||d!==m){let g=l*u+c*f+d*m+h*y;g<0&&(u=-u,f=-f,m=-m,y=-y,g=-g);let x=1-o;if(g<.9995){let b=Math.acos(g),v=Math.sin(b);x=Math.sin(x*b)/v,o=Math.sin(o*b)/v,l=l*x+u*o,c=c*x+f*o,d=d*x+m*o,h=h*x+y*o}else{l=l*x+u*o,c=c*x+f*o,d=d*x+m*o,h=h*x+y*o;let b=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=b,c*=b,d*=b,h*=b}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],d=i[s+3],h=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+d*h+l*f-c*u,t[e+1]=l*m+d*u+c*h-o*f,t[e+2]=c*m+d*f+o*u-l*h,t[e+3]=d*m-o*h-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(s/2),h=o(r/2),u=l(i/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*d*h+c*f*m,this._y=c*f*h-u*d*m,this._z=c*d*m+u*f*h,this._w=c*d*h-u*f*m;break;case"YXZ":this._x=u*d*h+c*f*m,this._y=c*f*h-u*d*m,this._z=c*d*m-u*f*h,this._w=c*d*h+u*f*m;break;case"ZXY":this._x=u*d*h-c*f*m,this._y=c*f*h+u*d*m,this._z=c*d*m+u*f*h,this._w=c*d*h-u*f*m;break;case"ZYX":this._x=u*d*h-c*f*m,this._y=c*f*h+u*d*m,this._z=c*d*m-u*f*h,this._w=c*d*h+u*f*m;break;case"YZX":this._x=u*d*h+c*f*m,this._y=c*f*h+u*d*m,this._z=c*d*m-u*f*h,this._w=c*d*h-u*f*m;break;case"XZY":this._x=u*d*h-c*f*m,this._y=c*f*h-u*d*m,this._z=c*d*m+u*f*h,this._w=c*d*h+u*f*m;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],d=e[6],h=e[10],u=i+o+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>h){let f=2*Math.sqrt(1+i-o-h);this._w=(d-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-i-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+d)/f}else{let f=2*Math.sqrt(1+h-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=i*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-i*c,this._z=r*d+a*c+i*l-s*o,this._w=a*d-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},gh=class gh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),d=2*(o*e-r*s),h=2*(r*i-a*e);return this.x=e+l*c+a*h-o*d,this.y=i+l*d+o*c-r*h,this.z=s+l*h+r*d-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return jl.copy(this).projectOnVector(t),this.sub(jl)}reflect(t){return this.sub(jl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};gh.prototype.isVector3=!0;var N=gh,jl=new N,nu=new si,xh=class xh{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=r,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],h=i[7],u=i[2],f=i[5],m=i[8],y=s[0],g=s[3],x=s[6],b=s[1],v=s[4],_=s[7],w=s[2],M=s[5],p=s[8];return r[0]=a*y+o*b+l*w,r[3]=a*g+o*v+l*M,r[6]=a*x+o*_+l*p,r[1]=c*y+d*b+h*w,r[4]=c*g+d*v+h*M,r[7]=c*x+d*_+h*p,r[2]=u*y+f*b+m*w,r[5]=u*g+f*v+m*M,r[8]=u*x+f*_+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*a*d-e*o*c-i*r*d+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],h=d*a-o*c,u=o*l-d*r,f=c*r-a*l,m=e*h+i*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=h*y,t[1]=(s*c-d*i)*y,t[2]=(o*i-s*a)*y,t[3]=u*y,t[4]=(d*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(tc.makeScale(t,e)),this}rotate(t){return Ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(tc.makeRotation(-t)),this}translate(t,e){return Ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(tc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};xh.prototype.isMatrix3=!0;var Zt=xh,tc=new Zt,su=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yf(){let n={enabled:!0,workingColorSpace:or,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ve&&(s.r=dn(s.r),s.g=dn(s.g),s.b=dn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ve&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vn?lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[or]:{primaries:t,whitePoint:i,transfer:lr,toXYZ:su,fromXYZ:ru,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:t,whitePoint:i,transfer:ve,toXYZ:su,fromXYZ:ru,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}}),n}var de=Yf();function dn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Es(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var as,eo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{as===void 0&&(as=cr("canvas")),as.width=t.width,as.height=t.height;let s=as.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=as}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=cr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=dn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(dn(e[i]/255)*255):e[i]=dn(e[i]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$f=0,Cs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Bn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ec(s[a].image)):r.push(ec(s[a]))}else r=ec(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ec(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?eo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var Zf=0,ic=new N,hi=class n extends Ji{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=$i,s=$i,r=Ke,a=_n,o=Vi,l=xi,c=n.DEFAULT_ANISOTROPY,d=vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=Bn(),this.name="",this.source=new Cs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ic).x}get height(){return this.source.getSize(ic).y}get depth(){return this.source.getSize(ic).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ws:t.x=t.x-Math.floor(t.x);break;case $i:t.x=t.x<0?0:1;break;case Qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ws:t.y=t.y-Math.floor(t.y);break;case $i:t.y=t.y<0?0:1;break;case Qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hi.DEFAULT_IMAGE=null;hi.DEFAULT_MAPPING=Jc;hi.DEFAULT_ANISOTROPY=1;var _h=class _h{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ie(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],d=l[4],h=l[8],u=l[1],f=l[5],m=l[9],y=l[2],g=l[6],x=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,_=(f+1)/2,w=(x+1)/2,M=(d+u)/4,p=(h+y)/4,S=(m+g)/4;return v>_&&v>w?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=M/i,r=p/i):_>w?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=M/s,r=S/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=p/r,s=S/r),this.set(i,s,r,e),this}let b=Math.sqrt((g-m)*(g-m)+(h-y)*(h-y)+(u-d)*(u-d));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(h-y)/b,this.z=(u-d)/b,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};_h.prototype.isVector4=!0;var ye=_h,io=class extends Ji{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new hi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Cs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pe=class extends io{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ur=class extends hi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Le,this.minFilter=Le,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var no=class extends hi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Le,this.minFilter=Le,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Co=class Co{constructor(t,e,i,s,r,a,o,l,c,d,h,u,f,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,d,h,u,f,m,y,g)}set(t,e,i,s,r,a,o,l,c,d,h,u,f,m,y,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=d,x[10]=h,x[14]=u,x[3]=f,x[7]=m,x[11]=y,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Co().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/os.setFromMatrixColumn(t,0).length(),r=1/os.setFromMatrixColumn(t,1).length(),a=1/os.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=a*d,f=a*h,m=o*d,y=o*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=f+m*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*d,f=l*h,m=c*d,y=c*h;e[0]=u+y*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*h,e[5]=a*d,e[9]=-o,e[2]=f*o-m,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*d,f=l*h,m=c*d,y=c*h;e[0]=u-y*o,e[4]=-a*h,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*d,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*d,f=a*h,m=o*d,y=o*h;e[0]=l*d,e[4]=m*c-f,e[8]=u*c+y,e[1]=l*h,e[5]=y*c+u,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,m=o*l,y=o*c;e[0]=l*d,e[4]=y-u*h,e[8]=m*h+f,e[1]=h,e[5]=a*d,e[9]=-o*d,e[2]=-c*d,e[6]=f*h+m,e[10]=u-y*h}else if(t.order==="XZY"){let u=a*l,f=a*c,m=o*l,y=o*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=u*h+y,e[5]=a*d,e[9]=f*h-m,e[2]=m*h-f,e[6]=o*d,e[10]=y*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jf,t,Kf)}lookAt(t,e,i){let s=this.elements;return _i.subVectors(t,e),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),wn.crossVectors(i,_i),wn.lengthSq()===0&&(Math.abs(i.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),wn.crossVectors(i,_i)),wn.normalize(),ha.crossVectors(_i,wn),s[0]=wn.x,s[4]=ha.x,s[8]=_i.x,s[1]=wn.y,s[5]=ha.y,s[9]=_i.y,s[2]=wn.z,s[6]=ha.z,s[10]=_i.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],h=i[5],u=i[9],f=i[13],m=i[2],y=i[6],g=i[10],x=i[14],b=i[3],v=i[7],_=i[11],w=i[15],M=s[0],p=s[4],S=s[8],D=s[12],P=s[1],B=s[5],O=s[9],F=s[13],G=s[2],V=s[6],J=s[10],X=s[14],it=s[3],Y=s[7],rt=s[11],pt=s[15];return r[0]=a*M+o*P+l*G+c*it,r[4]=a*p+o*B+l*V+c*Y,r[8]=a*S+o*O+l*J+c*rt,r[12]=a*D+o*F+l*X+c*pt,r[1]=d*M+h*P+u*G+f*it,r[5]=d*p+h*B+u*V+f*Y,r[9]=d*S+h*O+u*J+f*rt,r[13]=d*D+h*F+u*X+f*pt,r[2]=m*M+y*P+g*G+x*it,r[6]=m*p+y*B+g*V+x*Y,r[10]=m*S+y*O+g*J+x*rt,r[14]=m*D+y*F+g*X+x*pt,r[3]=b*M+v*P+_*G+w*it,r[7]=b*p+v*B+_*V+w*Y,r[11]=b*S+v*O+_*J+w*rt,r[15]=b*D+v*F+_*X+w*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],d=t[2],h=t[6],u=t[10],f=t[14],m=t[3],y=t[7],g=t[11],x=t[15],b=l*f-c*u,v=o*f-c*h,_=o*u-l*h,w=a*f-c*d,M=a*u-l*d,p=a*h-o*d;return e*(y*b-g*v+x*_)-i*(m*b-g*w+x*M)+s*(m*v-y*w+x*p)-r*(m*_-y*M+g*p)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],d=t[10];return e*(a*d-o*c)-i*(r*d-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],h=t[9],u=t[10],f=t[11],m=t[12],y=t[13],g=t[14],x=t[15],b=e*o-i*a,v=e*l-s*a,_=e*c-r*a,w=i*l-s*o,M=i*c-r*o,p=s*c-r*l,S=d*y-h*m,D=d*g-u*m,P=d*x-f*m,B=h*g-u*y,O=h*x-f*y,F=u*x-f*g,G=b*F-v*O+_*B+w*P-M*D+p*S;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/G;return t[0]=(o*F-l*O+c*B)*V,t[1]=(s*O-i*F-r*B)*V,t[2]=(y*p-g*M+x*w)*V,t[3]=(u*M-h*p-f*w)*V,t[4]=(l*P-a*F-c*D)*V,t[5]=(e*F-s*P+r*D)*V,t[6]=(g*_-m*p-x*v)*V,t[7]=(d*p-u*_+f*v)*V,t[8]=(a*O-o*P+c*S)*V,t[9]=(i*P-e*O-r*S)*V,t[10]=(m*M-y*_+x*b)*V,t[11]=(h*_-d*M-f*b)*V,t[12]=(o*D-a*B-l*S)*V,t[13]=(e*B-i*D+s*S)*V,t[14]=(y*v-m*w-g*b)*V,t[15]=(d*w-h*v+u*b)*V,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,d=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+i,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,d=a+a,h=o+o,u=r*c,f=r*d,m=r*h,y=a*d,g=a*h,x=o*h,b=l*c,v=l*d,_=l*h,w=i.x,M=i.y,p=i.z;return s[0]=(1-(y+x))*w,s[1]=(f+_)*w,s[2]=(m-v)*w,s[3]=0,s[4]=(f-_)*M,s[5]=(1-(u+x))*M,s[6]=(g+b)*M,s[7]=0,s[8]=(m+v)*p,s[9]=(g-b)*p,s[10]=(1-(u+y))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=os.set(s[0],s[1],s[2]).length(),o=os.set(s[4],s[5],s[6]).length(),l=os.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ni.copy(this);let c=1/a,d=1/o,h=1/l;return Ni.elements[0]*=c,Ni.elements[1]*=c,Ni.elements[2]*=c,Ni.elements[4]*=d,Ni.elements[5]*=d,Ni.elements[6]*=d,Ni.elements[8]*=h,Ni.elements[9]*=h,Ni.elements[10]*=h,e.setFromRotationMatrix(Ni),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Ri,l=!1){let c=this.elements,d=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===Ri)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===As)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Ri,l=!1){let c=this.elements,d=2/(e-t),h=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===Ri)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===As)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Co.prototype.isMatrix4=!0;var ne=Co,os=new N,Ni=new ne,Jf=new N(0,0,0),Kf=new N(1,1,1),wn=new N,ha=new N,_i=new N,au=new ne,ou=new si,ui=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(au,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ou.setFromEuler(this),this.setFromQuaternion(ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qf=0,lu=new N,ls=new si,on=new ne,ua=new N,$s=new N,jf=new N,tp=new si,cu=new N(1,0,0),hu=new N(0,1,0),uu=new N(0,0,1),du={type:"added"},ep={type:"removed"},cs={type:"childadded",child:null},nc={type:"childremoved",child:null},sc=!0,rc=!0,ri=class n extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new N,e=new ui,i=new si,s=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new Zt}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=sc,this.matrixWorldAutoUpdate=rc,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.multiply(ls),this}rotateOnWorldAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.premultiply(ls),this}rotateX(t){return this.rotateOnAxis(cu,t)}rotateY(t){return this.rotateOnAxis(hu,t)}rotateZ(t){return this.rotateOnAxis(uu,t)}translateOnAxis(t,e){return lu.copy(t).applyQuaternion(this.quaternion),this.position.add(lu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cu,t)}translateY(t){return this.translateOnAxis(hu,t)}translateZ(t){return this.translateOnAxis(uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(on.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ua.copy(t):ua.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?on.lookAt($s,ua,this.up):on.lookAt(ua,$s,this.up),this.quaternion.setFromRotationMatrix(on),s&&(on.extractRotation(s.matrixWorld),ls.setFromRotationMatrix(on),this.quaternion.premultiply(ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(du),cs.child=t,this.dispatchEvent(cs),cs.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ep),nc.child=t,this.dispatchEvent(nc),nc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),on.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),on.multiply(t.parent.matrixWorld)),t.applyMatrix4(on),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(du),cs.child=t,this.dispatchEvent(cs),cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,t,jf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,tp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),d=a(t.images),h=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rc=t}};ri.DEFAULT_UP=new N(0,1,0);var ce=class extends ri{constructor(){super(),this.isGroup=!0,this.type="Group"}},ip={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),x=this._getHandJoint(c,y);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ip)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ce;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},Xn={h:0,s:0,l:0};function ac(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Pt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ni){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=i,de.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=de.workingColorSpace){if(t=qf(t,1),e=ie(e,0,1),i=ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=ac(a,r,t+1/3),this.g=ac(a,r,t),this.b=ac(a,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=ni){function i(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ni){let i=Td[t.toLowerCase()];return i!==void 0?this.setHex(i,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=dn(t.r),this.g=dn(t.g),this.b=dn(t.b),this}copyLinearToSRGB(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ni){return de.workingToColorSpace(ii.copy(this),t),Math.round(ie(ii.r*255,0,255))*65536+Math.round(ie(ii.g*255,0,255))*256+Math.round(ie(ii.b*255,0,255))}getHexString(t=ni){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(ii.copy(this),e);let i=ii.r,s=ii.g,r=ii.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=d<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(ii.copy(this),e),t.r=ii.r,t.g=ii.g,t.b=ii.b,t}getStyle(t=ni){de.workingToColorSpace(ii.copy(this),t);let e=ii.r,i=ii.g,s=ii.b;return t!==ni?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(Xn),Ui.s===0&&(Ui.h=Xn.h),Xn.s===0&&(Xn.h=Ui.h);let i=Ql(Ui.h,Xn.h,e),s=Ql(Ui.s,Xn.s,e),r=Ql(Ui.l,Xn.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ii=new Pt;Pt.NAMES=Td;var fr=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Kn=class extends ri{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fi=new N,ln=new N,oc=new N,cn=new N,hs=new N,us=new N,fu=new N,lc=new N,cc=new N,hc=new N,uc=new ye,dc=new ye,fc=new ye,Is=class n{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Fi.subVectors(t,e),s.cross(Fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Fi.subVectors(s,e),ln.subVectors(i,e),oc.subVectors(t,e);let a=Fi.dot(Fi),o=Fi.dot(ln),l=Fi.dot(oc),c=ln.dot(ln),d=ln.dot(oc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,f=(c*l-o*d)*u,m=(a*d-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,cn)===null?!1:cn.x>=0&&cn.y>=0&&cn.x+cn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,cn.x),l.addScaledVector(a,cn.y),l.addScaledVector(o,cn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return uc.setScalar(0),dc.setScalar(0),fc.setScalar(0),uc.fromBufferAttribute(t,e),dc.fromBufferAttribute(t,i),fc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(uc,r.x),a.addScaledVector(dc,r.y),a.addScaledVector(fc,r.z),a}static isFrontFacing(t,e,i,s){return Fi.subVectors(i,e),ln.subVectors(t,e),Fi.cross(ln).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fi.subVectors(this.c,this.b),ln.subVectors(this.a,this.b),Fi.cross(ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;hs.subVectors(s,i),us.subVectors(r,i),lc.subVectors(t,i);let l=hs.dot(lc),c=us.dot(lc);if(l<=0&&c<=0)return e.copy(i);cc.subVectors(t,s);let d=hs.dot(cc),h=us.dot(cc);if(d>=0&&h<=d)return e.copy(s);let u=l*h-d*c;if(u<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),e.copy(i).addScaledVector(hs,a);hc.subVectors(t,r);let f=hs.dot(hc),m=us.dot(hc);if(m>=0&&f<=m)return e.copy(r);let y=f*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(us,o);let g=d*m-f*h;if(g<=0&&h-d>=0&&f-m>=0)return fu.subVectors(r,s),o=(h-d)/(h-d+(f-m)),e.copy(s).addScaledVector(fu,o);let x=1/(g+y+u);return a=y*x,o=u*x,e.copy(i).addScaledVector(hs,a).addScaledVector(us,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ki=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Oi):Oi.fromBufferAttribute(r,a),Oi.applyMatrix4(t.matrixWorld),this.expandByPoint(Oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),da.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),da.copy(i.boundingBox)),da.applyMatrix4(t.matrixWorld),this.union(da)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Oi),Oi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Zs),fa.subVectors(this.max,Zs),ds.subVectors(t.a,Zs),fs.subVectors(t.b,Zs),ps.subVectors(t.c,Zs),!pc(np,ds,fs,ps,fa)))return!1;An.subVectors(fs,ds),Rn.subVectors(ps,fs),qn.subVectors(ds,ps);let e=[0,-An.z,An.y,0,-Rn.z,Rn.y,0,-qn.z,qn.y,An.z,0,-An.x,Rn.z,0,-Rn.x,qn.z,0,-qn.x,-An.y,An.x,0,-Rn.y,Rn.x,0,-qn.y,qn.x,0];return pc(e,ds,fs,ps,fa)?(pa.crossVectors(An,Rn),e=[pa.x,pa.y,pa.z],pc(e,ds,fs,ps,fa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hn=[new N,new N,new N,new N,new N,new N,new N,new N],Oi=new N,da=new Ki,ds=new N,fs=new N,ps=new N,An=new N,Rn=new N,qn=new N,Zs=new N,fa=new N,pa=new N,Yn=new N,np=[1,0,0,0,1,0,0,0,1];function pc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Yn.fromArray(n,r);let o=s.x*Math.abs(Yn.x)+s.y*Math.abs(Yn.y)+s.z*Math.abs(Yn.z),l=t.dot(Yn),c=e.dot(Yn),d=i.dot(Yn);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var He=new N,ma=new nt,sp=0,Je=class extends Ji{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=oh,this.updateRanges=[],this.gpuType=Ei,this.version=0,this._normalizationScale=t!==void 0?gl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ma.fromBufferAttribute(this,e),ma.applyMatrix3(t),this.setXY(e,ma.x,ma.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ed(t,this.array)}};var pr=class extends Je{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var mr=class extends Je{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var se=class extends Je{constructor(t,e,i){super(new Float32Array(t),e,i)}},rp=new Ki,Js=new N,mc=new N,fn=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):rp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Js.subVectors(t,this.center);let e=Js.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Js,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Js.copy(t.center).add(mc)),this.expandByPoint(Js.copy(t.center).sub(mc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ap=0,Ai=new ne,gc=new ri,ms=new N,vi=new Ki,Ks=new Ki,qi=new N,ga=new N,xa=new N,we=class n extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kf(t)?mr:pr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ai.makeRotationFromQuaternion(t),this.applyMatrix4(Ai),this}rotateX(t){return Ai.makeRotationX(t),this.applyMatrix4(Ai),this}rotateY(t){return Ai.makeRotationY(t),this.applyMatrix4(Ai),this}rotateZ(t){return Ai.makeRotationZ(t),this.applyMatrix4(Ai),this}translate(t,e,i){return Ai.makeTranslation(t,e,i),this.applyMatrix4(Ai),this}scale(t,e,i){return Ai.makeScale(t,e,i),this.applyMatrix4(Ai),this}lookAt(t){return gc.lookAt(t),gc.updateMatrix(),this.applyMatrix4(gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new se(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];vi.setFromBufferAttribute(r),this.morphTargetsRelative?(ga.addVectors(this.boundingBox.min,vi.min),xa.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(ga),this.boundingBox.expandByPoint(xa)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(vi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ks.setFromBufferAttribute(o),this.morphTargetsRelative?(ga.addVectors(vi.min,Ks.min),xa.addVectors(vi.max,Ks.max),vi.expandByPoint(ga),vi.expandByPoint(xa)):(vi.expandByPoint(Ks.min),vi.expandByPoint(Ks.max))}vi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)qi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(qi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)qi.fromBufferAttribute(o,c),l&&(ms.fromBufferAttribute(t,c),qi.add(ms)),s=Math.max(s,i.distanceToSquared(qi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Je(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new N,l[D]=new N;let d=new N,h=new N,u=new N,f=new nt,m=new nt,y=new nt,g=new N,x=new N;function b(D,P,B){c[D]=c[P]=c[B]=1,d.fromBufferAttribute(i,D),h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,B),f.fromBufferAttribute(r,D),m.fromBufferAttribute(r,P),y.fromBufferAttribute(r,B),h.sub(d),u.sub(d),m.sub(f),y.sub(f);let O=1/(m.x*y.y-y.x*m.y);isFinite(O)&&(g.copy(h).multiplyScalar(y.y).addScaledVector(u,-m.y).multiplyScalar(O),x.copy(u).multiplyScalar(m.x).addScaledVector(h,-y.x).multiplyScalar(O),o[D].add(g),o[P].add(g),o[B].add(g),l[D].add(x),l[P].add(x),l[B].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let D=0,P=v.length;D<P;++D){let B=v[D],O=B.start,F=B.count;for(let G=O,V=Math.min(t.count,O+F);G<V;G+=3)b(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let _=new N,w=new N,M=new N,p=new N;function S(D){M.fromBufferAttribute(s,D),p.copy(M);let P=o[D];_.copy(P),_.sub(M.multiplyScalar(M.dot(P))).normalize(),_.lengthSq()===0&&(Math.abs(p.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(p,_).normalize()),w.crossVectors(p,P);let O=w.dot(l[D])<0?-1:1;a.setXYZW(D,_.x,_.y,_.z,O)}for(let D=0,P=i.count;D<P;++D)c[D]&&S(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,d=new N,h=new N;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),y=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),o.add(d),l.add(d),c.add(d),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)qi.fromBufferAttribute(t,e),qi.normalize(),t.setXYZ(e,qi.x,qi.y,qi.z)}toNonIndexed(){function t(o,l){let c=o.array,d=o.itemSize,h=o.normalized,u=new c.constructor(l.length*d),f=0,m=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*d;for(let x=0;x<d;x++)u[m++]=c[f++]}return new Je(u,d,h)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,h=c.length;d<h;d++){let u=c[d],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){let f=c[h];d.push(f.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(e))}let r=t.morphAttributes;for(let c in r){let d=[],h=r[c];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,d=a.length;c<d;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},so=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=oh,this.updateRanges=[],this.version=0,this.uuid=Bn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=pu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=pu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function pu(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Bn()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var ci=new N,gr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?gl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ci.fromBufferAttribute(this,e),ci.applyMatrix4(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ci.fromBufferAttribute(this,e),ci.applyNormalMatrix(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ci.fromBufferAttribute(this,e),ci.transformDirection(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){hr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){hr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ed(t,this.data.array)}},xc=new N,op=new N,lp=new Zt,yi=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=xc.subVectors(i,e).cross(op.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(xc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||lp.getNormalMatrix(t),s=this.coplanarPoint(xc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},cp=0,Qi=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Bn(),this.name="",this.type="Material",this.blending=zs,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gc,this.blendDst=Vc,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wa,this.stencilZFail=Wa,this.stencilZPass=Wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new yi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new nt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ls=class extends Qi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gs,Qs=new N,xs=new N,_s=new N,vs=new nt,js=new nt,wd=new ne,_a=new N,tr=new N,va=new N,mu=new nt,_c=new nt,gu=new nt,xr=class extends ri{constructor(t=new Ls){if(super(),this.isSprite=!0,this.type="Sprite",gs===void 0){gs=new we;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new so(e,5);gs.setIndex([0,1,2,0,2,3]),gs.setAttribute("position",new gr(i,3,0,!1)),gs.setAttribute("uv",new gr(i,2,3,!1))}this.geometry=gs,this.material=t,this.center=new nt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Wt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xs.setFromMatrixScale(this.matrixWorld),wd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),_s.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xs.multiplyScalar(-_s.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;ya(_a.set(-.5,-.5,0),_s,a,xs,s,r),ya(tr.set(.5,-.5,0),_s,a,xs,s,r),ya(va.set(.5,.5,0),_s,a,xs,s,r),mu.set(0,0),_c.set(1,0),gu.set(1,1);let o=t.ray.intersectTriangle(_a,tr,va,!1,Qs);if(o===null&&(ya(tr.set(-.5,.5,0),_s,a,xs,s,r),_c.set(0,1),o=t.ray.intersectTriangle(_a,va,tr,!1,Qs),o===null))return;let l=t.ray.origin.distanceTo(Qs);l<t.near||l>t.far||e.push({distance:l,point:Qs.clone(),uv:Is.getInterpolation(Qs,_a,tr,va,mu,_c,gu,new nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function ya(n,t,e,i,s,r){vs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(js.x=r*vs.x-s*vs.y,js.y=s*vs.x+r*vs.y):js.copy(vs),n.copy(t),n.x+=js.x,n.y+=js.y,n.applyMatrix4(wd)}var un=new N,vc=new N,Ma=new N,Sa=new N,_r=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(un.copy(this.origin).addScaledVector(this.direction,e),un.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){vc.copy(t).add(e).multiplyScalar(.5),Ma.copy(e).sub(t).normalize(),Sa.copy(this.origin).sub(vc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ma),o=Sa.dot(this.direction),l=-Sa.dot(Ma),c=Sa.lengthSq(),d=Math.abs(1-a*a),h,u,f,m;if(d>0)if(h=a*l-o,u=a*o-l,m=r*d,h>=0)if(u>=-m)if(u<=m){let y=1/d;h*=y,u*=y,f=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+c;else u<=-m?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+u*(u+2*l)+c):u<=m?(h=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+u*(u+2*l)+c);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(vc).addScaledVector(Ma,u),f}intersectSphere(t,e){if(t.radius<0)return null;un.subVectors(t.center,this.origin);let i=un.dot(this.direction),s=un.dot(un)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),d>=0?(r=(t.min.y-u.y)*d,a=(t.max.y-u.y)*d):(r=(t.max.y-u.y)*d,a=(t.min.y-u.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,un)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,h=t.x-a.x,u=t.y-a.y,f=t.z-a.z,m=e.x-a.x,y=e.y-a.y,g=e.z-a.z,x=i.x-a.x,b=i.y-a.y,v=i.z-a.z,_=Math.abs(l),w=Math.abs(c),M=Math.abs(d),p,S,D,P,B,O,F,G,V,J,X,it;if(_>=w&&_>=M?(D=l,O=h,V=m,it=x,l>=0?(p=c,S=d,P=u,B=f,F=y,G=g,J=b,X=v):(p=d,S=c,P=f,B=u,F=g,G=y,J=v,X=b)):w>=M?(D=c,O=u,V=y,it=b,c>=0?(p=d,S=l,P=f,B=h,F=g,G=m,J=v,X=x):(p=l,S=d,P=h,B=f,F=m,G=g,J=x,X=v)):(D=d,O=f,V=g,it=v,d>=0?(p=l,S=c,P=h,B=u,F=m,G=y,J=x,X=b):(p=c,S=l,P=u,B=h,F=y,G=m,J=b,X=x)),D===0)return null;let Y=p/D,rt=S/D,pt=1/D,Rt=P-Y*O,Yt=B-rt*O,j=F-Y*V,bt=G-rt*V,It=J-Y*it,zt=X-rt*it,Et=It*bt-zt*j,Ht=Rt*zt-Yt*It,Ae=j*Yt-bt*Rt;if(s){if(Et<0||Ht<0||Ae<0)return null}else if((Et<0||Ht<0||Ae<0)&&(Et>0||Ht>0||Ae>0))return null;let Vt=Et+Ht+Ae;if(Vt===0)return null;let re=pt*(Et*O+Ht*V+Ae*it);return(Vt>0?re<0:re>0)?null:this.at(re/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pn=class extends Qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},xu=new ne,$n=new _r,ba=new fn,_u=new N,Ea=new N,Ta=new N,wa=new N,vu=new N,yu=new N,Mu=new N,Aa=new nt,Ra=new nt,Ca=new nt,yc=new ye,Pa=new ye,Su=new N,Ia=new N,jt=class extends ri{constructor(t=new we,e=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Pa.setScalar(0);for(let c=0,d=a.length;c<d;c++){let h=l[c];h!==0&&(yc.fromBufferAttribute(a[c],e),o?Pa.addScaledVector(yc,h):Pa.addScaledVector(yc.sub(i),h))}i.add(Pa)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ba.copy(i.boundingSphere),ba.applyMatrix4(r),$n.copy(t.ray).recast(t.near),!(ba.containsPoint($n.origin)===!1&&($n.intersectSphere(ba,_u)===null||$n.origin.distanceToSquared(_u)>(t.far-t.near)**2))&&(xu.copy(r).invert(),$n.copy(t.ray).applyMatrix4(xu),!(i.boundingBox!==null&&$n.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,$n)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let g=u[m],x=a[g.materialIndex],b=Math.max(g.start,f.start),v=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=b,w=v;_<w;_+=3){let M=o.getX(_),p=o.getX(_+1),S=o.getX(_+2);s=La(this,x,t,i,c,d,h,M,p,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let g=m,x=y;g<x;g+=3){let b=o.getX(g),v=o.getX(g+1),_=o.getX(g+2);s=La(this,a,t,i,c,d,h,b,v,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let g=u[m],x=a[g.materialIndex],b=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=b,w=v;_<w;_+=3){let M=_,p=_+1,S=_+2;s=La(this,x,t,i,c,d,h,M,p,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=m,x=y;g<x;g+=3){let b=g,v=g+1,_=g+2;s=La(this,a,t,i,c,d,h,b,v,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function hp(n,t,e,i,s,r,a,o){let l;if(t.side===Qe?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ji,o),l===null)return null;Ia.copy(o),Ia.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ia);return c<e.near||c>e.far?null:{distance:c,point:Ia.clone(),object:n}}function La(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Ea),n.getVertexAttribute("position",l,Ta),n.getVertexAttribute("position",c,wa);let d=hp(n,t,e,i,Ea,Ta,wa,Su);if(d){let h=new N;Is.getBarycoord(Su,Ea,Ta,wa,h),s&&(n.getVertexAttribute("uv",o,Aa),n.getVertexAttribute("uv",l,Ra),n.getVertexAttribute("uv",c,Ca),d.uv=new nt().addScaledVector(Aa,h.x).addScaledVector(Ra,h.y).addScaledVector(Ca,h.z)),r&&(n.getVertexAttribute("uv1",o,Aa),n.getVertexAttribute("uv1",l,Ra),n.getVertexAttribute("uv1",c,Ca),d.uv1=new nt().addScaledVector(Aa,h.x).addScaledVector(Ra,h.y).addScaledVector(Ca,h.z)),a&&(n.getVertexAttribute("normal",o,vu),n.getVertexAttribute("normal",l,yu),n.getVertexAttribute("normal",c,Mu),d.normal=new N().addScaledVector(vu,h.x).addScaledVector(yu,h.y).addScaledVector(Mu,h.z),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};Is.getNormal(Ea,Ta,wa,u.normal),d.face=u,d.barycoord=h}return d}var Qn=class extends hi{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Le,d=Le,h,u){super(null,a,o,l,c,d,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vr=class extends Je{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ys=new ne,bu=new ne,Da=[],Eu=new Ki,up=new ne,er=new jt,ir=new fn,jn=class extends jt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,up)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ys),Eu.copy(t.boundingBox).applyMatrix4(ys),this.boundingBox.union(Eu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ys),ir.copy(t.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(ir)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(er.geometry=this.geometry,er.material=this.material,er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(i),t.ray.intersectsSphere(ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ys),bu.multiplyMatrices(i,ys),er.matrixWorld=bu,er.raycast(t,Da);for(let a=0,o=Da.length;a<o;a++){let l=Da[a];l.instanceId=r,l.object=this,e.push(l)}Da.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qn(new Float32Array(s*this.count),s,this.count,No,Ei));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Zn=new fn,dp=new nt(.5,.5),Na=new N,In=class{constructor(t=new yi,e=new yi,i=new yi,s=new yi,r=new yi,a=new yi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ri,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],h=r[5],u=r[6],f=r[7],m=r[8],y=r[9],g=r[10],x=r[11],b=r[12],v=r[13],_=r[14],w=r[15];if(s[0].setComponents(c-a,f-d,x-m,w-b).normalize(),s[1].setComponents(c+a,f+d,x+m,w+b).normalize(),s[2].setComponents(c+o,f+h,x+y,w+v).normalize(),s[3].setComponents(c-o,f-h,x-y,w-v).normalize(),i)s[4].setComponents(l,u,g,_).normalize(),s[5].setComponents(c-l,f-u,x-g,w-_).normalize();else if(s[4].setComponents(c-l,f-u,x-g,w-_).normalize(),e===Ri)s[5].setComponents(c+l,f+u,x+g,w+_).normalize();else if(e===As)s[5].setComponents(l,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zn)}intersectsSprite(t){Zn.center.set(0,0,0);let e=dp.distanceTo(t.center);return Zn.radius=.7071067811865476+e,Zn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zn)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Na.x=s.normal.x>0?t.max.x:t.min.x,Na.y=s.normal.y>0?t.max.y:t.min.y,Na.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Na)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tu=new ne,ro=class n{constructor(){this.coordinateSystem=Ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Tu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new In),i[s].setFromProjectionMatrix(Tu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new In),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var ao=class extends Qi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wu=new ne,Cc=new _r,Ua=new fn,Fa=new N,yr=class extends ri{constructor(t=new we,e=new ao){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ua.copy(i.boundingSphere),Ua.applyMatrix4(s),Ua.radius+=r,t.ray.intersectsSphere(Ua)===!1)return;wu.copy(s).invert(),Cc.copy(t.ray).applyMatrix4(wu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=u,y=f;m<y;m++){let g=c.getX(m);Fa.fromBufferAttribute(h,g),Au(Fa,g,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let m=u,y=f;m<y;m++)Fa.fromBufferAttribute(h,m),Au(Fa,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Au(n,t,e,i,s,r,a){let o=Cc.distanceSqToPoint(n);if(o<e){let l=new N;Cc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Mr=class extends hi{constructor(t=[],e=xn,i,s,r,a,o,l,c,d){super(t,e,i,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Sr=class extends hi{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var pn=class extends hi{constructor(t,e,i=Gi,s,r,a,o=Le,l=Le,c,d=Zi,h=1){if(d!==Zi&&d!==tn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,s,r,a,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},br=class extends pn{constructor(t,e=Gi,i=xn,s,r,a=Le,o=Le,l,c=Zi){let d={width:t,height:t,depth:1},h=[d,d,d,d,d,d];super(t,t,e,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Er=class extends hi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Fe=class n extends we{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],h=[],u=0,f=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(d,3)),this.setAttribute("uv",new se(h,2));function m(y,g,x,b,v,_,w,M,p,S,D){let P=_/p,B=w/S,O=_/2,F=w/2,G=M/2,V=p+1,J=S+1,X=0,it=0,Y=new N;for(let rt=0;rt<J;rt++){let pt=rt*B-F;for(let Rt=0;Rt<V;Rt++){let Yt=Rt*P-O;Y[y]=Yt*b,Y[g]=pt*v,Y[x]=G,c.push(Y.x,Y.y,Y.z),Y[y]=0,Y[g]=0,Y[x]=M>0?1:-1,d.push(Y.x,Y.y,Y.z),h.push(Rt/p),h.push(1-rt/S),X+=1}}for(let rt=0;rt<S;rt++)for(let pt=0;pt<p;pt++){let Rt=u+pt+V*rt,Yt=u+pt+V*(rt+1),j=u+(pt+1)+V*(rt+1),bt=u+(pt+1)+V*rt;l.push(Rt,Yt,bt),l.push(Yt,j,bt),it+=6}o.addGroup(f,it,D),f+=it,u+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Bi=class n extends we{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],d=e/2,h=Math.PI/2*t,u=e,f=2*h+u,m=i*2+r,y=s+1,g=new N,x=new N;for(let b=0;b<=m;b++){let v=0,_=0,w=0,M=0;if(b<=i){let D=b/i,P=D*Math.PI/2;_=-d-t*Math.cos(P),w=t*Math.sin(P),M=-t*Math.cos(P),v=D*h}else if(b<=i+r){let D=(b-i)/r;_=-d+D*e,w=t,M=0,v=h+D*u}else{let D=(b-i-r)/i,P=D*Math.PI/2;_=d+t*Math.sin(P),w=t*Math.cos(P),M=t*Math.sin(P),v=h+u+D*h}let p=Math.max(0,Math.min(1,v/f)),S=0;b===0?S=-.5/s:b===m&&(S=.5/s);for(let D=0;D<=s;D++){let P=D/s,B=P*Math.PI*2,O=Math.sin(B),F=Math.cos(B);x.x=-w*F,x.y=_,x.z=w*O,o.push(x.x,x.y,x.z),g.set(-w*F,M,w*O),g.normalize(),l.push(g.x,g.y,g.z),c.push(P+S,p)}if(b>0){let D=(b-1)*y;for(let P=0;P<s;P++){let B=D+P,O=D+P+1,F=b*y+P,G=b*y+P+1;a.push(B,O,F),a.push(O,G,F)}}}this.setIndex(a),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var Xe=class n extends we{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],h=[],u=[],f=[],m=0,y=[],g=i/2,x=0;b(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(d),this.setAttribute("position",new se(h,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(f,2));function b(){let _=new N,w=new N,M=0,p=(e-t)/i;for(let S=0;S<=r;S++){let D=[],P=S/r,B=P*(e-t)+t;for(let O=0;O<=s;O++){let F=O/s,G=F*l+o,V=Math.sin(G),J=Math.cos(G);w.x=B*V,w.y=-P*i+g,w.z=B*J,h.push(w.x,w.y,w.z),_.set(V,p,J).normalize(),u.push(_.x,_.y,_.z),f.push(F,1-P),D.push(m++)}y.push(D)}for(let S=0;S<s;S++)for(let D=0;D<r;D++){let P=y[D][S],B=y[D+1][S],O=y[D+1][S+1],F=y[D][S+1];(t>0||D!==0)&&(d.push(P,B,F),M+=3),(e>0||D!==r-1)&&(d.push(B,O,F),M+=3)}c.addGroup(x,M,0),x+=M}function v(_){let w=m,M=new nt,p=new N,S=0,D=_===!0?t:e,P=_===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,g*P,0),u.push(0,P,0),f.push(.5,.5),m++;let B=m;for(let O=0;O<=s;O++){let G=O/s*l+o,V=Math.cos(G),J=Math.sin(G);p.x=D*J,p.y=g*P,p.z=D*V,h.push(p.x,p.y,p.z),u.push(0,P,0),M.x=V*.5+.5,M.y=J*.5*P+.5,f.push(M.x,M.y),m++}for(let O=0;O<s;O++){let F=w+O,G=B+O;_===!0?d.push(G,G+1,F):d.push(G+1,G,F),S+=3}c.addGroup(x,S,_===!0?1:2),x+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ge=class n extends Xe{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},oo=class n extends we{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),d(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let v=new N,_=new N,w=new N;for(let M=0;M<e.length;M+=3)f(e[M+0],v),f(e[M+1],_),f(e[M+2],w),l(v,_,w,b)}function l(b,v,_,w){let M=w+1,p=[];for(let S=0;S<=M;S++){p[S]=[];let D=b.clone().lerp(_,S/M),P=v.clone().lerp(_,S/M),B=M-S;for(let O=0;O<=B;O++)O===0&&S===M?p[S][O]=D:p[S][O]=D.clone().lerp(P,O/B)}for(let S=0;S<M;S++)for(let D=0;D<2*(M-S)-1;D++){let P=Math.floor(D/2);D%2===0?(u(p[S][P+1]),u(p[S+1][P]),u(p[S][P])):(u(p[S][P+1]),u(p[S+1][P+1]),u(p[S+1][P]))}}function c(b){let v=new N;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(b),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function d(){let b=new N;for(let v=0;v<r.length;v+=3){b.x=r[v+0],b.y=r[v+1],b.z=r[v+2];let _=g(b)/2/Math.PI+.5,w=x(b)/Math.PI+.5;a.push(_,1-w)}m(),h()}function h(){for(let b=0;b<a.length;b+=6){let v=a[b+0],_=a[b+2],w=a[b+4],M=Math.max(v,_,w),p=Math.min(v,_,w);M>.9&&p<.1&&(v<.2&&(a[b+0]+=1),_<.2&&(a[b+2]+=1),w<.2&&(a[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function f(b,v){let _=b*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function m(){let b=new N,v=new N,_=new N,w=new N,M=new nt,p=new nt,S=new nt;for(let D=0,P=0;D<r.length;D+=9,P+=6){b.set(r[D+0],r[D+1],r[D+2]),v.set(r[D+3],r[D+4],r[D+5]),_.set(r[D+6],r[D+7],r[D+8]),M.set(a[P+0],a[P+1]),p.set(a[P+2],a[P+3]),S.set(a[P+4],a[P+5]),w.copy(b).add(v).add(_).divideScalar(3);let B=g(w);y(M,P+0,b,B),y(p,P+2,v,B),y(S,P+4,_,B)}}function y(b,v,_,w){w<0&&b.x===1&&(a[v]=b.x-1),_.x===0&&_.z===0&&(a[v]=w/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function x(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let d=i[s],u=i[s+1]-d,f=(a-d)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new nt:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new N,s=[],r=[],a=[],o=new N,l=new ne;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=c&&(c=d,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ie(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ie(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ds=class extends Mi{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new nt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*d-f*h+this.aX,c=u*h+f*d+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},lo=class extends Ds{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function hh(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,h){let u=(a-r)/c-(o-r)/(c+d)+(o-a)/d,f=(o-a)/d-(l-a)/(d+h)+(l-o)/h;u*=d,f*=d,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Ru=new N,Cu=new N,Mc=new hh,Sc=new hh,bc=new hh,co=class extends Mi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new N){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%r]:(Cu.subVectors(s[0],s[1]).add(s[0]),c=Cu);let h=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(Ru.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Ru),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),f),y=Math.pow(h.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),Mc.initNonuniformCatmullRom(c.x,h.x,u.x,d.x,m,y,g),Sc.initNonuniformCatmullRom(c.y,h.y,u.y,d.y,m,y,g),bc.initNonuniformCatmullRom(c.z,h.z,u.z,d.z,m,y,g)}else this.curveType==="catmullrom"&&(Mc.initCatmullRom(c.x,h.x,u.x,d.x,this.tension),Sc.initCatmullRom(c.y,h.y,u.y,d.y,this.tension),bc.initCatmullRom(c.z,h.z,u.z,d.z,this.tension));return i.set(Mc.calc(l),Sc.calc(l),bc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Pu(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function fp(n,t){let e=1-n;return e*e*t}function pp(n,t){return 2*(1-n)*n*t}function mp(n,t){return n*n*t}function sr(n,t,e,i){return fp(n,t)+pp(n,e)+mp(n,i)}function gp(n,t){let e=1-n;return e*e*e*t}function xp(n,t){let e=1-n;return 3*e*e*n*t}function _p(n,t){return 3*(1-n)*n*n*t}function vp(n,t){return n*n*n*t}function rr(n,t,e,i,s){return gp(n,t)+xp(n,e)+_p(n,i)+vp(n,s)}var Tr=class extends Mi{constructor(t=new nt,e=new nt,i=new nt,s=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new nt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(rr(t,s.x,r.x,a.x,o.x),rr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ho=class extends Mi{constructor(t=new N,e=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(rr(t,s.x,r.x,a.x,o.x),rr(t,s.y,r.y,a.y,o.y),rr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wr=class extends Mi{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends Mi{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ar=class extends Mi{constructor(t=new nt,e=new nt,i=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new nt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(sr(t,s.x,r.x,a.x),sr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fo=class extends Mi{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(sr(t,s.x,r.x,a.x),sr(t,s.y,r.y,a.y),sr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rr=class extends Mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],d=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(Pu(o,l.x,c.x,d.x,h.x),Pu(o,l.y,c.y,d.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new nt().fromArray(s))}return this}},Pc=Object.freeze({__proto__:null,ArcCurve:lo,CatmullRomCurve3:co,CubicBezierCurve:Tr,CubicBezierCurve3:ho,EllipseCurve:Ds,LineCurve:wr,LineCurve3:uo,QuadraticBezierCurve:Ar,QuadraticBezierCurve3:fo,SplineCurve:Rr}),po=class extends Mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let d=l[c];i&&i.equals(d)||(e.push(d),i=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Pc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Cr=class extends po{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new wr(this.currentPoint.clone(),new nt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ar(this.currentPoint.clone(),new nt(t,e),new nt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Tr(this.currentPoint.clone(),new nt(t,e),new nt(i,s),new nt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Rr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+c,e+d,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Ds(t,e,i,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Pi=class extends Cr{constructor(t){super(t),this.uuid=Bn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Cr().fromJSON(s))}return this}};function yp(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Ad(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Tp(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let d=o,h=l;for(let u=e;u<s;u+=e){let f=n[u],m=n[u+1];f<o&&(o=f),m<l&&(l=m),f>d&&(d=f),m>h&&(h=m)}c=Math.max(d-o,h-l),c=c!==0?32767/c:0}return Pr(r,a,e,o,l,c,0),a}function Ad(n,t,e,i,s){let r;if(s===Fp(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Iu(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Iu(a/i|0,n[a],n[a+1],r);return r&&Ns(r,r.next)&&(Lr(r),r=r.next),r}function ts(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ns(e,e.next)||Ie(e.prev,e,e.next)===0)){if(Lr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Pr(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Pp(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Sp(n,i,s,r):Mp(n)){t.push(l.i,n.i,c.i),Lr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=bp(ts(n),t),Pr(n,t,e,i,s,r,2)):a===2&&Ep(n,t,e,i,s,r):Pr(ts(n),t,e,i,s,r,1);break}}}function Mp(n){let t=n.prev,e=n,i=n.next;if(Ie(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,d=Math.min(s,r,a),h=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),m=i.next;for(;m!==t;){if(m.x>=d&&m.x<=u&&m.y>=h&&m.y<=f&&nr(s,o,r,l,a,c,m.x,m.y)&&Ie(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Sp(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ie(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,d=s.y,h=r.y,u=a.y,f=Math.min(o,l,c),m=Math.min(d,h,u),y=Math.max(o,l,c),g=Math.max(d,h,u),x=Ic(f,m,t,e,i),b=Ic(y,g,t,e,i),v=n.prevZ,_=n.nextZ;for(;v&&v.z>=x&&_&&_.z<=b;){if(v.x>=f&&v.x<=y&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&nr(o,d,l,h,c,u,v.x,v.y)&&Ie(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=y&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&nr(o,d,l,h,c,u,_.x,_.y)&&Ie(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=x;){if(v.x>=f&&v.x<=y&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&nr(o,d,l,h,c,u,v.x,v.y)&&Ie(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=b;){if(_.x>=f&&_.x<=y&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&nr(o,d,l,h,c,u,_.x,_.y)&&Ie(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function bp(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Ns(i,s)&&Cd(i,e,e.next,s)&&Ir(i,s)&&Ir(s,i)&&(t.push(i.i,e.i,s.i),Lr(e),Lr(e.next),e=n=s),e=e.next}while(e!==n);return ts(e)}function Ep(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Dp(a,o)){let l=Pd(a,o);a=ts(a,a.next),l=ts(l,l.next),Pr(a,t,e,i,s,r,0),Pr(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Tp(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Ad(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Lp(c))}s.sort(wp);for(let r=0;r<s.length;r++)e=Ap(s[r],e);return e}function wp(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Ap(n,t){let e=Rp(n,t);if(!e)return t;let i=Pd(e,n);return ts(i,i.next),ts(e,e.next)}function Rp(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Ns(n,e))return e;do{if(Ns(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,d=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Rd(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let h=Math.abs(s-e.y)/(i-e.x);Ir(e,n)&&(h<d||h===d&&(e.x>a.x||e.x===a.x&&Cp(a,e)))&&(a=e,d=h)}e=e.next}while(e!==o);return a}function Cp(n,t){return Ie(n.prev,n,t.prev)<0&&Ie(t.next,n,n.next)<0}function Pp(n,t,e,i){let s=n;do s.z===0&&(s.z=Ic(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Ip(s)}function Ip(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Ic(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Lp(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Rd(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function nr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Rd(n,t,e,i,s,r,a,o)}function Dp(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Np(n,t)&&(Ir(n,t)&&Ir(t,n)&&Up(n,t)&&(Ie(n.prev,n,t.prev)||Ie(n,t.prev,t))||Ns(n,t)&&Ie(n.prev,n,n.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ns(n,t){return n.x===t.x&&n.y===t.y}function Cd(n,t,e,i){let s=Ba(Ie(n,t,e)),r=Ba(Ie(n,t,i)),a=Ba(Ie(e,i,n)),o=Ba(Ie(e,i,t));return!!(s!==r&&a!==o||s===0&&Oa(n,e,t)||r===0&&Oa(n,i,t)||a===0&&Oa(e,n,i)||o===0&&Oa(e,t,i))}function Oa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ba(n){return n>0?1:n<0?-1:0}function Np(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Cd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ir(n,t){return Ie(n.prev,n,n.next)<0?Ie(n,t,n.next)>=0&&Ie(n,n.prev,t)>=0:Ie(n,t,n.prev)<0||Ie(n,n.next,t)<0}function Up(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Pd(n,t){let e=Lc(n.i,n.x,n.y),i=Lc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Iu(n,t,e,i){let s=Lc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Lr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Lc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fp(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Dc=class{static triangulate(t,e,i=2){return yp(t,e,i)}},Jn=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Lu(t),Du(i,t);let a=t.length;e.forEach(Lu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Du(i,e[l]);let o=Dc.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Lu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Du(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var zi=class n extends we{constructor(t=new Pi([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new se(s,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Op,v,_=!1,w,M,p,S;if(x){v=x.getSpacedPoints(d),_=!0,u=!1;let at=x.isCatmullRomCurve3?x.closed:!1;w=x.computeFrenetFrames(d,at),M=new N,p=new N,S=new N}u||(g=0,f=0,m=0,y=0);let D=o.extractPoints(c),P=D.shape,B=D.holes;!Jn.isClockWise(P)&&(P=P.reverse());for(let at=0,mt=B.length;at<mt;at++){let ut=B[at];Jn.isClockWise(ut)&&(B[at]=ut.reverse())}function F(at){let ut=10000000000000001e-36,Ct=at[0];for(let yt=1;yt<=at.length;yt++){let Qt=yt%at.length,Ot=at[Qt],ae=Ot.x-Ct.x,he=Ot.y-Ct.y,ge=ae*ae+he*he,H=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(Ct.x),Math.abs(Ct.y)),Be=ut*H*H;if(ge<=Be){at.splice(Qt,1),yt--;continue}Ct=Ot}}F(P),B.forEach(F);let G=B.length,V=P;for(let at=0;at<G;at++){let mt=B[at];P=P.concat(mt)}function J(at,mt,ut){return mt||Wt("ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(mt,ut)}let X=P.length;function it(at,mt,ut){let Ct,yt,Qt,Ot=at.x-mt.x,ae=at.y-mt.y,he=ut.x-at.x,ge=ut.y-at.y,H=Ot*Ot+ae*ae,Be=Ot*ge-ae*he;if(Math.abs(Be)>Number.EPSILON){let oe=Math.sqrt(H),Me=Math.sqrt(he*he+ge*ge),dt=mt.x-ae/oe,De=mt.y+Ot/oe,kt=ut.x-ge/Me,Jt=ut.y+he/Me,I=((kt-dt)*ge-(Jt-De)*he)/(Ot*ge-ae*he);Ct=dt+Ot*I-at.x,yt=De+ae*I-at.y;let A=Ct*Ct+yt*yt;if(A<=2)return new nt(Ct,yt);Qt=Math.sqrt(A/2)}else{let oe=!1;Ot>Number.EPSILON?he>Number.EPSILON&&(oe=!0):Ot<-Number.EPSILON?he<-Number.EPSILON&&(oe=!0):Math.sign(ae)===Math.sign(ge)&&(oe=!0),oe?(Ct=-ae,yt=Ot,Qt=Math.sqrt(H)):(Ct=Ot,yt=ae,Qt=Math.sqrt(H/2))}return new nt(Ct/Qt,yt/Qt)}let Y=[];for(let at=0,mt=V.length,ut=mt-1,Ct=at+1;at<mt;at++,ut++,Ct++)ut===mt&&(ut=0),Ct===mt&&(Ct=0),Y[at]=it(V[at],V[ut],V[Ct]);let rt=[],pt,Rt=Y.concat();for(let at=0,mt=G;at<mt;at++){let ut=B[at];pt=[];for(let Ct=0,yt=ut.length,Qt=yt-1,Ot=Ct+1;Ct<yt;Ct++,Qt++,Ot++)Qt===yt&&(Qt=0),Ot===yt&&(Ot=0),pt[Ct]=it(ut[Ct],ut[Qt],ut[Ot]);rt.push(pt),Rt=Rt.concat(pt)}let Yt;if(g===0)Yt=Jn.triangulateShape(V,B);else{let at=[],mt=[];for(let ut=0;ut<g;ut++){let Ct=ut/g,yt=f*Math.cos(Ct*Math.PI/2),Qt=m*Math.sin(Ct*Math.PI/2)+y;for(let Ot=0,ae=V.length;Ot<ae;Ot++){let he=J(V[Ot],Y[Ot],Qt);Ht(he.x,he.y,-yt),Ct===0&&at.push(he)}for(let Ot=0,ae=G;Ot<ae;Ot++){let he=B[Ot];pt=rt[Ot];let ge=[];for(let H=0,Be=he.length;H<Be;H++){let oe=J(he[H],pt[H],Qt);Ht(oe.x,oe.y,-yt),Ct===0&&ge.push(oe)}Ct===0&&mt.push(ge)}}Yt=Jn.triangulateShape(at,mt)}let j=Yt.length,bt=m+y;for(let at=0;at<X;at++){let mt=u?J(P[at],Rt[at],bt):P[at];_?(p.copy(w.normals[0]).multiplyScalar(mt.x),M.copy(w.binormals[0]).multiplyScalar(mt.y),S.copy(v[0]).add(p).add(M),Ht(S.x,S.y,S.z)):Ht(mt.x,mt.y,0)}for(let at=1;at<=d;at++)for(let mt=0;mt<X;mt++){let ut=u?J(P[mt],Rt[mt],bt):P[mt];_?(p.copy(w.normals[at]).multiplyScalar(ut.x),M.copy(w.binormals[at]).multiplyScalar(ut.y),S.copy(v[at]).add(p).add(M),Ht(S.x,S.y,S.z)):Ht(ut.x,ut.y,h/d*at)}for(let at=g-1;at>=0;at--){let mt=at/g,ut=f*Math.cos(mt*Math.PI/2),Ct=m*Math.sin(mt*Math.PI/2)+y;for(let yt=0,Qt=V.length;yt<Qt;yt++){let Ot=J(V[yt],Y[yt],Ct);Ht(Ot.x,Ot.y,h+ut)}for(let yt=0,Qt=B.length;yt<Qt;yt++){let Ot=B[yt];pt=rt[yt];for(let ae=0,he=Ot.length;ae<he;ae++){let ge=J(Ot[ae],pt[ae],Ct);_?Ht(ge.x,ge.y+v[d-1].y,v[d-1].x+ut):Ht(ge.x,ge.y,h+ut)}}}It(),zt();function It(){let at=s.length/3;if(u){let mt=0,ut=X*mt;for(let Ct=0;Ct<j;Ct++){let yt=Yt[Ct];Ae(yt[2]+ut,yt[1]+ut,yt[0]+ut)}mt=d+g*2,ut=X*mt;for(let Ct=0;Ct<j;Ct++){let yt=Yt[Ct];Ae(yt[0]+ut,yt[1]+ut,yt[2]+ut)}}else{for(let mt=0;mt<j;mt++){let ut=Yt[mt];Ae(ut[2],ut[1],ut[0])}for(let mt=0;mt<j;mt++){let ut=Yt[mt];Ae(ut[0]+X*d,ut[1]+X*d,ut[2]+X*d)}}i.addGroup(at,s.length/3-at,0)}function zt(){let at=s.length/3,mt=0;Et(V,mt),mt+=V.length;for(let ut=0,Ct=B.length;ut<Ct;ut++){let yt=B[ut];Et(yt,mt),mt+=yt.length}i.addGroup(at,s.length/3-at,1)}function Et(at,mt){let ut=at.length;for(;--ut>=0;){let Ct=ut,yt=ut-1;yt<0&&(yt=at.length-1);for(let Qt=0,Ot=d+g*2;Qt<Ot;Qt++){let ae=X*Qt,he=X*(Qt+1),ge=mt+Ct+ae,H=mt+yt+ae,Be=mt+yt+he,oe=mt+Ct+he;Vt(ge,H,Be,oe)}}}function Ht(at,mt,ut){l.push(at),l.push(mt),l.push(ut)}function Ae(at,mt,ut){re(at),re(mt),re(ut);let Ct=s.length/3,yt=b.generateTopUV(i,s,Ct-3,Ct-2,Ct-1);fe(yt[0]),fe(yt[1]),fe(yt[2])}function Vt(at,mt,ut,Ct){re(at),re(mt),re(Ct),re(mt),re(ut),re(Ct);let yt=s.length/3,Qt=b.generateSideWallUV(i,s,yt-6,yt-3,yt-2,yt-1);fe(Qt[0]),fe(Qt[1]),fe(Qt[3]),fe(Qt[1]),fe(Qt[2]),fe(Qt[3])}function re(at){s.push(l[at*3+0]),s.push(l[at*3+1]),s.push(l[at*3+2])}function fe(at){r.push(at.x),r.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Bp(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Pc[s.type]().fromJSON(s)),new n(i,t.options)}},Op={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],d=t[s*3+1];return[new nt(r,a),new nt(o,l),new nt(c,d)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],d=t[i*3+1],h=t[i*3+2],u=t[s*3],f=t[s*3+1],m=t[s*3+2],y=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new nt(a,1-l),new nt(c,1-h),new nt(u,1-m),new nt(y,1-x)]:[new nt(o,1-l),new nt(d,1-h),new nt(f,1-m),new nt(g,1-x)]}};function Bp(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Us=class n extends oo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ln=class n extends we{constructor(t=[new nt(0,-.5),new nt(.5,0),new nt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ie(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],d=1/e,h=new N,u=new nt,f=new N,m=new N,y=new N,g=0,x=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:g=t[b+1].x-t[b].x,x=t[b+1].y-t[b].y,f.x=x*1,f.y=-g,f.z=x*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=t[b+1].x-t[b].x,x=t[b+1].y-t[b].y,f.x=x*1,f.y=-g,f.z=x*0,m.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(m)}for(let b=0;b<=e;b++){let v=i+b*d*s,_=Math.sin(v),w=Math.cos(v);for(let M=0;M<=t.length-1;M++){h.x=t[M].x*_,h.y=t[M].y,h.z=t[M].x*w,a.push(h.x,h.y,h.z),u.x=b/e,u.y=M/(t.length-1),o.push(u.x,u.y);let p=l[3*M+0]*_,S=l[3*M+1],D=l[3*M+0]*w;c.push(p,S,D)}}for(let b=0;b<e;b++)for(let v=0;v<t.length-1;v++){let _=v+b*t.length,w=_,M=_+t.length,p=_+t.length+1,S=_+1;r.push(w,M,S),r.push(p,S,M)}this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("uv",new se(o,2)),this.setAttribute("normal",new se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var di=class n extends we{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,d=l+1,h=t/o,u=e/l,f=[],m=[],y=[],g=[];for(let x=0;x<d;x++){let b=x*u-a;for(let v=0;v<c;v++){let _=v*h-r;m.push(_,-b,0),y.push(0,0,1),g.push(v/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let b=0;b<o;b++){let v=b+c*x,_=b+c*(x+1),w=b+1+c*(x+1),M=b+1+c*x;f.push(v,_,M),f.push(_,w,M)}this.setIndex(f),this.setAttribute("position",new se(m,3)),this.setAttribute("normal",new se(y,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Oe=class n extends we{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,d=[],h=new N,u=new N,f=[],m=[],y=[],g=[];for(let x=0;x<=i;x++){let b=[],v=x/i,_=a+v*o,w=t*Math.cos(_),M=Math.sqrt(t*t-w*w),p=0;x===0&&a===0?p=.5/e:x===i&&l===Math.PI&&(p=-.5/e);for(let S=0;S<=e;S++){let D=S/e,P=s+D*r;h.x=-M*Math.cos(P),h.y=w,h.z=M*Math.sin(P),m.push(h.x,h.y,h.z),u.copy(h).normalize(),y.push(u.x,u.y,u.z),g.push(D+p,1-v),b.push(c++)}d.push(b)}for(let x=0;x<i;x++)for(let b=0;b<e;b++){let v=d[x][b+1],_=d[x][b],w=d[x+1][b],M=d[x+1][b+1];(x!==0||a>0)&&f.push(v,_,M),(x!==i-1||l<Math.PI)&&f.push(_,w,M)}this.setIndex(f),this.setAttribute("position",new se(m,3)),this.setAttribute("normal",new se(y,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Hi=class n extends we{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],d=[],h=[],u=new N,f=new N,m=new N;for(let y=0;y<=i;y++){let g=a+y/i*o;for(let x=0;x<=s;x++){let b=x/s*r;f.x=(t+e*Math.cos(g))*Math.cos(b),f.y=(t+e*Math.cos(g))*Math.sin(b),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),m.subVectors(f,u).normalize(),d.push(m.x,m.y,m.z),h.push(x/s),h.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=s;g++){let x=(s+1)*y+g-1,b=(s+1)*(y-1)+g-1,v=(s+1)*(y-1)+g,_=(s+1)*y+g;l.push(x,b,_),l.push(b,v,_)}this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(d,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function rs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Nu(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Nu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ai(n){let t={};for(let e=0;e<n.length;e++){let i=rs(n[e]);for(let s in i)t[s]=i[s]}return t}function Nu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function zp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function uh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var en={clone:rs,merge:ai},Hp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,be=class extends Qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hp,this.fragmentShader=Gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=zp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Pt().setHex(s.value);break;case"v2":this.uniforms[i].value=new nt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ye().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ne().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},mo=class extends be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_e=class extends Qi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pl,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},mn=class extends _e{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new nt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ie(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ci('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ci('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var go=class extends Qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xo=class extends Qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ms(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function za(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Dn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_o=class extends Dn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wc,endingEnd:wc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ac:r=t,o=2*e-i;break;case Rc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ac:a=t,l=2*i-e;break;case Rc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,d=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(i-e)/(s-e),y=m*m,g=y*m,x=-u*g+2*u*y-u*m,b=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*m+1,v=(-1-f)*g+(1.5+f)*y+.5*m,_=f*g-f*y;for(let w=0;w!==o;++w)r[w]=x*a[d+w]+b*a[c+w]+v*a[l+w]+_*a[h+w];return r}},vo=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=(i-e)/(s-e),h=1-d;for(let u=0;u!==o;++u)r[u]=a[c+u]*h+a[l+u]*d;return r}},yo=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Mo=class extends Dn{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this.inTangents,h=this.outTangents;if(!d||!h){let m=(i-e)/(s-e),y=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*m;return r}let u=o*2,f=t-1;for(let m=0;m!==o;++m){let y=a[c+m],g=a[l+m],x=f*u+m*2,b=h[x],v=h[x+1],_=t*u+m*2,w=d[_],M=d[_+1],p=kp(i,e,b,w,s);r[m]=Id(p,y,v,M,g)}return r}};function Id(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Vp(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function kp(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Id(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Vp(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Si=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ms(e,this.TimeBufferType),this.values=Ms(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ms(t.times,Array),values:Ms(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),za(t.settings)&&(i.settings={inTangents:Ms(t.settings.inTangents,Array),outTangents:Ms(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Mo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ar:e=this.InterpolantFactoryMethodDiscrete;break;case ja:e=this.InterpolantFactoryMethodLinear;break;case ka:e=this.InterpolantFactoryMethodSmooth;break;case Tc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ar;case this.InterpolantFactoryMethodLinear:return ja;case this.InterpolantFactoryMethodSmooth:return ka;case this.InterpolantFactoryMethodBezier:return Tc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;za(this.settings)&&(Uu(this.settings.inTangents,t),Uu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;za(this.settings)&&(Fu(this.settings.inTangents,t),Fu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Wt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Xf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ka,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],d=t[o+1];if(c!==d&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*i,u=h-i,f=h+i;for(let m=0;m!==i;++m){let y=e[h+m];if(y!==e[u+m]||y!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[h+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,za(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Uu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Fu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Si.prototype.ValueTypeName="";Si.prototype.TimeBufferType=Float32Array;Si.prototype.ValueBufferType=Float32Array;Si.prototype.DefaultInterpolation=ja;var Nn=class extends Si{constructor(t,e,i){super(t,e,i)}};Nn.prototype.ValueTypeName="bool";Nn.prototype.ValueBufferType=Array;Nn.prototype.DefaultInterpolation=ar;Nn.prototype.InterpolantFactoryMethodLinear=void 0;Nn.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends Si{constructor(t,e,i,s){super(t,e,i,s)}};So.prototype.ValueTypeName="color";var bo=class extends Si{constructor(t,e,i,s){super(t,e,i,s)}};bo.prototype.ValueTypeName="number";var Eo=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let d=c+o;c!==d;c+=4)si.slerpFlat(r,0,a,c-o,a,c,l);return r}},Dr=class extends Si{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Eo(this.times,this.values,this.getValueSize(),t)}};Dr.prototype.ValueTypeName="quaternion";Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Un=class extends Si{constructor(t,e,i){super(t,e,i)}};Un.prototype.ValueTypeName="string";Un.prototype.ValueBufferType=Array;Un.prototype.DefaultInterpolation=ar;Un.prototype.InterpolantFactoryMethodLinear=void 0;Un.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends Si{constructor(t,e,i,s){super(t,e,i,s)}};To.prototype.ValueTypeName="vector";var wo=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){let h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=c.length;h<u;h+=2){let f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ld=new wo,Ao=class{constructor(t){this.manager=t!==void 0?t:Ld,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ao.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fs=class extends ri{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Nr=class extends Fs{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ri.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ec=new ne,Ou=new N,Bu=new N,Ur=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new In,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ou.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ou),Bu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Ec.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Ec,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===As||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ec)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ha=new N,Ga=new si,Yi=new N,Fr=class extends ri{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ha,Ga,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Ga,Yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ha,Ga,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Ga,Yi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Cn=new N,zu=new nt,Hu=new nt,Ze=class extends Fr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=to*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Kl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return to*2*Math.atan(Math.tan(Kl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Cn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cn.x,Cn.y).multiplyScalar(-t/Cn.z),Cn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cn.x,Cn.y).multiplyScalar(-t/Cn.z)}getViewSize(t,e){return this.getViewBounds(t,zu,Hu),e.subVectors(Hu,zu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Kl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Nc=class extends Ur{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0}},Or=class extends Fs{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Nc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},es=class extends Fr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Uc=class extends Ur{constructor(){super(new es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Br=class extends Fs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ri.DEFAULT_UP),this.updateMatrix(),this.target=new ri,this.shadow=new Uc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ss=-90,bs=1,Os=class extends ri{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(Ss,bs,t,e);s.layers=this.layers,this.add(s);let r=new Ze(Ss,bs,t,e);r.layers=this.layers,this.add(r);let a=new Ze(Ss,bs,t,e);a.layers=this.layers,this.add(a);let o=new Ze(Ss,bs,t,e);o.layers=this.layers,this.add(o);let l=new Ze(Ss,bs,t,e);l.layers=this.layers,this.add(l);let c=new Ze(Ss,bs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===As)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Ro=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},zr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Wp.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Wp(){this._document.hidden===!1&&this.reset()}var dh="\\[\\]\\.:\\/",Xp=new RegExp("["+dh+"]","g"),fh="[^"+dh+"]",qp="[^"+dh.replace("\\.","")+"]",Yp=/((?:WC+[\/:])*)/.source.replace("WC",fh),$p=/(WCOD+)?/.source.replace("WCOD",qp),Zp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fh),Jp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fh),Kp=new RegExp("^"+Yp+$p+Zp+Jp+"$"),Qp=["material","materials","bones","map"],Va=["__proto__","constructor","prototype"],Fc=class{constructor(t,e,i){let s=i||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ce=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xp,"")}static parseTrackName(t){let e=Kp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Qp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Va.includes(i)||Va.includes(e.objectIndex)||Va.includes(s)||Va.includes(r)){Wt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Wt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=Fc;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gv=new Float32Array(1);var vh=class vh{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};vh.prototype.isMatrix2=!0;var Oc=vh;function ph(n,t,e,i){let s=jp(i);switch(e){case ih:return n*t;case No:return n*t/s.components*s.byteLength;case Uo:return n*t/s.components*s.byteLength;case On:return n*t*2/s.components*s.byteLength;case Fo:return n*t*2/s.components*s.byteLength;case nh:return n*t*3/s.components*s.byteLength;case Vi:return n*t*4/s.components*s.byteLength;case Oo:return n*t*4/s.components*s.byteLength;case Wr:case Xr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qr:case Yr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zo:case Go:return Math.max(n,16)*Math.max(t,8)/4;case Bo:case Ho:return Math.max(n,8)*Math.max(t,8)/2;case Vo:case ko:case Xo:case qo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wo:case $r:case Yo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $o:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case jo:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case tl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case el:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case il:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case nl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case sl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case rl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case al:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ol:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ll:case cl:case hl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ul:case dl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Zr:case fl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jp(n){switch(n){case xi:case Qc:return{byteLength:1,components:1};case Hs:case jc:case Ue:return{byteLength:2,components:1};case Lo:case Do:return{byteLength:2,components:4};case Gi:case Io:case Ei:return{byteLength:4,components:1};case th:case eh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ef(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function tm(n){let t=new WeakMap;function e(l,c){let d=l.array,h=l.usage,u=d.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,d,h),l.onUploadCallback();let m;if(d instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)m=n.HALF_FLOAT;else if(d instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)m=n.SHORT;else if(d instanceof Uint32Array)m=n.UNSIGNED_INT;else if(d instanceof Int32Array)m=n.INT;else if(d instanceof Int8Array)m=n.BYTE;else if(d instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:m,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,d){let h=c.array,u=c.updateRanges;if(n.bindBuffer(d,l),u.length===0)n.bufferSubData(d,0,h);else{u.sort(s);let f=0;for(let m=1;m<u.length;m++){let y=u[f],g=u[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++f,u[f]=g)}u.length=f+1;for(let m=0,y=u.length;m<y;m++){let g=u[m];n.bufferSubData(d,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=t.get(l);if(d===void 0)t.set(l,e(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,l,c),d.version=l.version}}return{get:r,remove:a,update:o}}var em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,im=`#ifdef USE_ALPHAHASH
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
#endif`,nm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,om=`#ifdef USE_AOMAP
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
#endif`,lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cm=`#ifdef USE_BATCHING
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
#endif`,hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pm=`#ifdef USE_IRIDESCENCE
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
#endif`,mm=`#ifdef USE_BUMPMAP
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
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Em=`#define PI 3.141592653589793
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
} // validated`,Tm=`vec3 transformedNormal = objectNormal;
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
#endif`,wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gm=`#ifdef USE_GRADIENTMAP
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
}`,Vm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,km=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qm=`#ifdef USE_ANISOTROPY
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
#endif`,Ym=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Km=`PhysicalMaterial material;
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
#endif`,Qm=`uniform sampler2D dfgLUT;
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
}`,jm=`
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
#endif`,tg=`#if defined( RE_IndirectDiffuse )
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
#endif`,eg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ig=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,og=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hg=`#if defined( USE_POINTS_UV )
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
#endif`,ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pg=`#if defined( USE_MORPHCOLORS )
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
#endif`,mg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`#ifdef USE_MORPHTARGETS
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
#endif`,xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bg=`#ifdef USE_NORMALMAP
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
#endif`,Eg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ig=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zg=`float getShadowMask() {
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
}`,Hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gg=`#ifdef USE_SKINNING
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
#endif`,Vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,Wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$g=`#ifdef USE_TRANSMISSION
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
#endif`,Zg=`#ifdef USE_TRANSMISSION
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,t0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e0=`uniform sampler2D t2D;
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
}`,i0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n0=`uniform float backgroundBlurriness;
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a0=`#include <common>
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
}`,o0=`#if DEPTH_PACKING == 3200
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
}`,l0=`#define DISTANCE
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
}`,c0=`#define DISTANCE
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
}`,h0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d0=`uniform float scale;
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
}`,f0=`uniform vec3 diffuse;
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
}`,p0=`#include <common>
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#define LAMBERT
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
}`,x0=`#define LAMBERT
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
}`,_0=`#define MATCAP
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
}`,v0=`#define MATCAP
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
}`,y0=`#define NORMAL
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
}`,M0=`#define NORMAL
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
}`,S0=`#define PHONG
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
}`,b0=`#define PHONG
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
}`,E0=`#define STANDARD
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
}`,T0=`#define STANDARD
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
}`,w0=`#define TOON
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
}`,A0=`#define TOON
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
}`,R0=`uniform float size;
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
}`,C0=`uniform vec3 diffuse;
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
}`,P0=`#include <common>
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
}`,I0=`uniform vec3 color;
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
}`,L0=`uniform float rotation;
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
}`,D0=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:em,alphahash_pars_fragment:im,alphamap_fragment:nm,alphamap_pars_fragment:sm,alphatest_fragment:rm,alphatest_pars_fragment:am,aomap_fragment:om,aomap_pars_fragment:lm,batching_pars_vertex:cm,batching_vertex:hm,begin_vertex:um,beginnormal_vertex:dm,bsdfs:fm,iridescence_fragment:pm,bumpmap_pars_fragment:mm,clipping_planes_fragment:gm,clipping_planes_pars_fragment:xm,clipping_planes_pars_vertex:_m,clipping_planes_vertex:vm,color_fragment:ym,color_pars_fragment:Mm,color_pars_vertex:Sm,color_vertex:bm,common:Em,defaultnormal_vertex:Tm,displacementmap_pars_vertex:wm,displacementmap_vertex:Am,emissivemap_fragment:Rm,emissivemap_pars_fragment:Cm,colorspace_fragment:Pm,colorspace_pars_fragment:Im,envmap_fragment:Lm,envmap_common_pars_fragment:Dm,envmap_pars_fragment:Nm,envmap_pars_vertex:Um,envmap_physical_pars_fragment:qm,envmap_vertex:Fm,fog_vertex:Om,fog_pars_vertex:Bm,fog_fragment:zm,fog_pars_fragment:Hm,gradientmap_pars_fragment:Gm,lightmap_pars_fragment:Vm,lights_lambert_fragment:km,lights_lambert_pars_fragment:Wm,lights_pars_begin:Xm,lights_toon_fragment:Ym,lights_toon_pars_fragment:$m,lights_phong_fragment:Zm,lights_phong_pars_fragment:Jm,lights_physical_fragment:Km,lights_physical_pars_fragment:Qm,lights_fragment_begin:jm,lights_fragment_maps:tg,lights_fragment_end:eg,lightprobes_pars_fragment:ig,logdepthbuf_fragment:ng,logdepthbuf_pars_fragment:sg,logdepthbuf_pars_vertex:rg,logdepthbuf_vertex:ag,map_fragment:og,map_pars_fragment:lg,map_particle_fragment:cg,map_particle_pars_fragment:hg,metalnessmap_fragment:ug,metalnessmap_pars_fragment:dg,morphinstance_vertex:fg,morphcolor_vertex:pg,morphnormal_vertex:mg,morphtarget_pars_vertex:gg,morphtarget_vertex:xg,normal_fragment_begin:_g,normal_fragment_maps:vg,normal_pars_fragment:yg,normal_pars_vertex:Mg,normal_vertex:Sg,normalmap_pars_fragment:bg,clearcoat_normal_fragment_begin:Eg,clearcoat_normal_fragment_maps:Tg,clearcoat_pars_fragment:wg,iridescence_pars_fragment:Ag,opaque_fragment:Rg,packing:Cg,premultiplied_alpha_fragment:Pg,project_vertex:Ig,dithering_fragment:Lg,dithering_pars_fragment:Dg,roughnessmap_fragment:Ng,roughnessmap_pars_fragment:Ug,shadowmap_pars_fragment:Fg,shadowmap_pars_vertex:Og,shadowmap_vertex:Bg,shadowmask_pars_fragment:zg,skinbase_vertex:Hg,skinning_pars_vertex:Gg,skinning_vertex:Vg,skinnormal_vertex:kg,specularmap_fragment:Wg,specularmap_pars_fragment:Xg,tonemapping_fragment:qg,tonemapping_pars_fragment:Yg,transmission_fragment:$g,transmission_pars_fragment:Zg,uv_pars_fragment:Jg,uv_pars_vertex:Kg,uv_vertex:Qg,worldpos_vertex:jg,background_vert:t0,background_frag:e0,backgroundCube_vert:i0,backgroundCube_frag:n0,cube_vert:s0,cube_frag:r0,depth_vert:a0,depth_frag:o0,distance_vert:l0,distance_frag:c0,equirect_vert:h0,equirect_frag:u0,linedashed_vert:d0,linedashed_frag:f0,meshbasic_vert:p0,meshbasic_frag:m0,meshlambert_vert:g0,meshlambert_frag:x0,meshmatcap_vert:_0,meshmatcap_frag:v0,meshnormal_vert:y0,meshnormal_frag:M0,meshphong_vert:S0,meshphong_frag:b0,meshphysical_vert:E0,meshphysical_frag:T0,meshtoon_vert:w0,meshtoon_frag:A0,points_vert:R0,points_frag:C0,shadow_vert:P0,shadow_frag:I0,sprite_vert:L0,sprite_frag:D0},Qr=class extends Pe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Mr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fe(5,5,5),r=new be({name:"CubemapFromEquirect",uniforms:rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qe,blending:gn});r.uniforms.tEquirect.value=e;let a=new jt(s,r),o=e.minFilter;return e.minFilter===_n&&(e.minFilter=Ke),new Os(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},vl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Os(1,10,null),this._boxMesh=new jt(new Fe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===xn||t.mapping===Fn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Dd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function yl(n,t,e){return new Qr(n,{minFilter:_n,generateMipmaps:t,type:Ue,colorSpace:or,depthBuffer:e})}function ks(n,t,e){return new be({name:n,uniforms:t,vertexShader:Kt.cube_vert,fragmentShader:e,side:Qe,blending:gn,depthTest:!1,depthWrite:!1})}function Dd(n){return ks(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Nd(n){return ks(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var N0=256,Ud=256,U0=512,Sh=class{constructor(t){this._cubeMapGenerator=new vl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ml(6/r),16),N0),o=Math.min(2*a,Ud),l=2/o,c=2/a,d=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=yl(a,!1,!1),i.texture.minFilter=Ke);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=F0());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(d*d),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===xn||t.mapping===Fn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ml(s),Ud),U0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=yl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function F0(){return ks("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var St={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},sn={basic:{uniforms:ai([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:ai([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:ai([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:ai([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:ai([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:ai([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:ai([St.points,St.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:ai([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:ai([St.common,St.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:ai([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:ai([St.sprite,St.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:ai([St.common,St.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:ai([St.lights,St.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};sn.physical={uniforms:ai([sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var xl={r:0,b:0,g:0},O0=new ne,nf=new Zt;nf.set(-1,0,0,0,1,0,0,0,1);function B0(n,t,e,i,s,r){let a=new Pt(0),o=s===!0?0:1,l,c,d=null,h=0,u=null,f=new WeakMap,m=null;function y(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let p=M.mapping;(p===xn||p===Fn||p===Vr||p===kr)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(w):M=t.get(M)}return M}function g(w){let M=w.background,p=f.get(w);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(w,p));let S=w.backgroundBlurriness;if(p.texture!==M||p.version!==M.pmremVersion||p.blurriness!==S){let D=M.image;if(!(D&&(M.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;m===null&&(m=new Sh(n)),p.renderTarget=m.fromTexture(M,S,p.renderTarget),p.texture!==M&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),M.addEventListener("dispose",p.onTextureDispose),p.texture=M),p.version=M.pmremVersion,p.blurriness=S}return p.renderTarget.texture}function x(w){let M=!1,p=y(w);p===null?v(a,o):p&&p.isColor&&(v(p,1),M=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(w,M){let p=y(M);p&&p.isCubeTexture?(c===void 0&&(c=new jt(new Fe(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:rs(sn.backgroundCube.uniforms),vertexShader:sn.backgroundCube.vertexShader,fragmentShader:sn.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,D,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(O0.makeRotationFromEuler(M.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(nf),c.material.toneMapped=de.getTransfer(p.colorSpace)!==ve,(d!==p||h!==p.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,d=p,h=p.version,u=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new jt(new di(2,2),new be({name:"BackgroundMaterial",uniforms:rs(sn.background.uniforms),vertexShader:sn.background.vertexShader,fragmentShader:sn.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=de.getTransfer(p.colorSpace)!==ve,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(d!==p||h!==p.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,d=p,h=p.version,u=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function v(w,M){w.getRGB(xl,uh(n)),e.buffers.color.setClear(xl.r,xl.g,xl.b,M,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),o=M,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,v(a,o)},render:x,addToRenderList:b,dispose:_}}function z0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(B,O,F,G,V){let J=!1,X=h(B,G,F,O);r!==X&&(r=X,c(r.object)),J=f(B,G,F,V),J&&m(B,G,F,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,_(B,O,F,G),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return n.createVertexArray()}function c(B){return n.bindVertexArray(B)}function d(B){return n.deleteVertexArray(B)}function h(B,O,F,G){let V=G.wireframe===!0,J=i[O.id];J===void 0&&(J={},i[O.id]=J);let X=B.isInstancedMesh===!0?B.id:0,it=J[X];it===void 0&&(it={},J[X]=it);let Y=it[F.id];Y===void 0&&(Y={},it[F.id]=Y);let rt=Y[V];return rt===void 0&&(rt=u(l()),Y[V]=rt),rt}function u(B){let O=[],F=[],G=[];for(let V=0;V<e;V++)O[V]=0,F[V]=0,G[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:F,attributeDivisors:G,object:B,attributes:{},index:null}}function f(B,O,F,G){let V=r.attributes,J=O.attributes,X=0,it=F.getAttributes();for(let Y in it)if(it[Y].location>=0){let pt=V[Y],Rt=J[Y];if(Rt===void 0&&(Y==="instanceMatrix"&&B.instanceMatrix&&(Rt=B.instanceMatrix),Y==="instanceColor"&&B.instanceColor&&(Rt=B.instanceColor)),pt===void 0||pt.attribute!==Rt||Rt&&pt.data!==Rt.data)return!0;X++}return r.attributesNum!==X||r.index!==G}function m(B,O,F,G){let V={},J=O.attributes,X=0,it=F.getAttributes();for(let Y in it)if(it[Y].location>=0){let pt=J[Y];pt===void 0&&(Y==="instanceMatrix"&&B.instanceMatrix&&(pt=B.instanceMatrix),Y==="instanceColor"&&B.instanceColor&&(pt=B.instanceColor));let Rt={};Rt.attribute=pt,pt&&pt.data&&(Rt.data=pt.data),V[Y]=Rt,X++}r.attributes=V,r.attributesNum=X,r.index=G}function y(){let B=r.newAttributes;for(let O=0,F=B.length;O<F;O++)B[O]=0}function g(B){x(B,0)}function x(B,O){let F=r.newAttributes,G=r.enabledAttributes,V=r.attributeDivisors;F[B]=1,G[B]===0&&(n.enableVertexAttribArray(B),G[B]=1),V[B]!==O&&(n.vertexAttribDivisor(B,O),V[B]=O)}function b(){let B=r.newAttributes,O=r.enabledAttributes;for(let F=0,G=O.length;F<G;F++)O[F]!==B[F]&&(n.disableVertexAttribArray(F),O[F]=0)}function v(B,O,F,G,V,J,X){X===!0?n.vertexAttribIPointer(B,O,F,V,J):n.vertexAttribPointer(B,O,F,G,V,J)}function _(B,O,F,G){y();let V=G.attributes,J=F.getAttributes(),X=O.defaultAttributeValues;for(let it in J){let Y=J[it];if(Y.location>=0){let rt=V[it];if(rt===void 0&&(it==="instanceMatrix"&&B.instanceMatrix&&(rt=B.instanceMatrix),it==="instanceColor"&&B.instanceColor&&(rt=B.instanceColor)),rt!==void 0){let pt=rt.normalized,Rt=rt.itemSize,Yt=t.get(rt);if(Yt===void 0)continue;let j=Yt.buffer,bt=Yt.type,It=Yt.bytesPerElement,zt=bt===n.INT||bt===n.UNSIGNED_INT||rt.gpuType===Io;if(rt.isInterleavedBufferAttribute){let Et=rt.data,Ht=Et.isInterleavedBuffer===!0?Et.stride:Et.itemSize,Ae=rt.offset;if(Et.isInstancedInterleavedBuffer||Et.isInstancedBufferAttribute){for(let Vt=0;Vt<Y.locationSize;Vt++)x(Y.location+Vt,Et.meshPerAttribute);B.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let Vt=0;Vt<Y.locationSize;Vt++)g(Y.location+Vt);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Vt=0;Vt<Y.locationSize;Vt++)v(Y.location+Vt,Rt/Y.locationSize,bt,pt,Ht*It,(Ae+Rt/Y.locationSize*Vt)*It,zt)}else{if(rt.isInstancedBufferAttribute){for(let Et=0;Et<Y.locationSize;Et++)x(Y.location+Et,rt.meshPerAttribute);B.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Et=0;Et<Y.locationSize;Et++)g(Y.location+Et);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Et=0;Et<Y.locationSize;Et++)v(Y.location+Et,Rt/Y.locationSize,bt,pt,Rt*It,Rt/Y.locationSize*Et*It,zt)}}else if(X!==void 0){let pt=X[it];if(pt!==void 0)switch(pt.length){case 2:n.vertexAttrib2fv(Y.location,pt);break;case 3:n.vertexAttrib3fv(Y.location,pt);break;case 4:n.vertexAttrib4fv(Y.location,pt);break;default:n.vertexAttrib1fv(Y.location,pt)}}}}b()}function w(){D();for(let B in i){let O=i[B];for(let F in O){let G=O[F];for(let V in G){let J=G[V];for(let X in J)d(J[X].object),delete J[X];delete G[V]}}delete i[B]}}function M(B){if(i[B.id]===void 0)return;let O=i[B.id];for(let F in O){let G=O[F];for(let V in G){let J=G[V];for(let X in J)d(J[X].object),delete J[X];delete G[V]}}delete i[B.id]}function p(B){for(let O in i){let F=i[O];for(let G in F){let V=F[G];if(V[B.id]===void 0)continue;let J=V[B.id];for(let X in J)d(J[X].object),delete J[X];delete V[B.id]}}}function S(B){for(let O in i){let F=i[O],G=B.isInstancedMesh===!0?B.id:0,V=F[G];if(V!==void 0){for(let J in V){let X=V[J];for(let it in X)d(X[it].object),delete X[it];delete V[J]}delete F[G],Object.keys(F).length===0&&delete i[O]}}}function D(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:P,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:g,disableUnusedAttributes:b}}function H0(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,d){d!==0&&(n.drawArraysInstanced(i,l,c,d),e.update(c,i,d))}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let u=0;for(let f=0;f<d;f++)u+=c[f];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function G0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Vi&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let S=p===Ue&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==xi&&p!==Ei&&!S&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",d=l(c);d!==c&&(qt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:_,maxSamples:w,samples:M}}function V0(n){let t=this,e=null,i=0,s=!1,r=!1,a=new yi,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||i!==0||s;return s=u,i=h.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){let m=h.clippingPlanes,y=h.clipIntersection,g=h.clipShadows,x=n.get(h);if(!s||m===null||m.length===0||r&&!g)r?d(null):c();else{let b=r?0:i,v=b*4,_=x.clippingState||null;l.value=_,_=d(m,u,v,f);for(let w=0;w!==v;++w)_[w]=e[w];x.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(h,u,f,m){let y=h!==null?h.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let x=f+y*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<x)&&(g=new Float32Array(x));for(let v=0,_=f;v!==y;++v,_+=4)a.copy(h[v]).applyMatrix4(b,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var Fd=256,k0=3,W0=20,sf=256,rf=16,X0=3,q0=new N,Y0=new Pt,Vs=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=q0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Y0));let g=new Os(i,s,d);return g.position.copy(o),g.update(l,t),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,t.background=y,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Fd,ml(t))}_fromTexture(t,e){t.mapping===xn||t.mapping===Fn?this._setSize(t.image.length===0?Fd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=yl(t,!1,!1),i=Math.log2(t)-k0;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=yl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=$0(),this._integrationMaterial=Z0());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/rf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-X0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(sf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=J0());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function $0(){return ks("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sf}u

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
	`)}function Z0(){return ks("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rf}},`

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
	`)}function J0(){return ks("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${W0}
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
	`)}function K0(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Vr||f===kr)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let y=new Qr(m.height);return y.fromEquirectangularTexture(n,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===Vr||f===kr,y=f===xn||f===Fn;if(m||y){let g=e.get(u),x=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return i===null&&(i=new Vs(n)),g=m?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let b=u.image;return m&&b&&b.height>0||y&&b&&l(b)?(i===null&&(i=new Vs(n)),g=m?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",d),g.texture):null}}}return u}function o(u,f){return f===Vr?u.mapping=xn:f===kr&&(u.mapping=Fn),u}function l(u){let f=0,m=6;for(let y=0;y<m;y++)u[y]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(u){let f=u.target;f.removeEventListener("dispose",d);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Q0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ci("WebGLRenderer: "+i+" extension not supported."),s}}}function j0(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function d(m){let y=m.attributes;for(let g in y)t.update(y[g],n.ARRAY_BUFFER)}function h(m){let y=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let b=y!==null?y.count:g.count-1,v=g.count>=65535?mr:pr,_=new v(Math.ceil(b/3)*6,1),w=_.array;if(y!==null){let p=y.array;x=y.version;for(let S=0,D=0;S<b;S+=3){let P=p[S+0],B=p[S+1],O=p[S+2];w[D++]=P,w[D++]=B,w[D++]=B,w[D++]=O,w[D++]=O,w[D++]=P}}else{x=g.version;for(let p=0,S=0;p<b;p+=3){let D=p+0,P=p+1,B=p+2;w[S++]=D,w[S++]=P,w[S++]=P,w[S++]=B,w[S++]=B,w[S++]=D}}_.version=x;let M=r.get(m);M&&t.remove(M),r.set(m,_)}function u(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&h(m)}else h(m);return r.get(m)}function f(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:d,getWireframeAttribute:u,dispose:f}}function tx(n,t,e){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,u){n.drawElements(i,u,r,h*a),e.update(u,i,1)}function c(h,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,h*a,f),e.update(u,i,f))}function d(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,h,0,f);let y=0;for(let g=0;g<f;g++)y+=u[g];e.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function ex(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Wt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ix(n,t,e){let i=new WeakMap,s=new ye;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0,u=i.get(o);if(u===void 0||u.count!==h){let D=function(){p.dispose(),i.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),y===!0&&(v=3);let _=o.attributes.position.count*v,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*w*4*h),p=new ur(M,_,w,h);p.type=Ei,p.needsUpdate=!0;let S=v*4;for(let P=0;P<h;P++){let B=g[P],O=x[P],F=b[P],G=_*w*4*P;for(let V=0;V<B.count;V++){let J=V*S;f===!0&&(s.fromBufferAttribute(B,V),M[G+J+0]=s.x,M[G+J+1]=s.y,M[G+J+2]=s.z,M[G+J+3]=0),m===!0&&(s.fromBufferAttribute(O,V),M[G+J+4]=s.x,M[G+J+5]=s.y,M[G+J+6]=s.z,M[G+J+7]=0),y===!0&&(s.fromBufferAttribute(F,V),M[G+J+8]=s.x,M[G+J+9]=s.y,M[G+J+10]=s.z,M[G+J+11]=F.itemSize===4?s.w:1)}}u={count:h,texture:p,size:new nt(_,w)},i.set(o,u),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function nx(n,t,e,i,s){let r=new WeakMap;function a(c){let d=s.render.frame,h=c.geometry,u=t.get(c,h);if(r.get(u)!==d&&(t.update(u),r.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==d&&(f.update(),r.set(f,d))}return u}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}var sx={[Wc]:"LINEAR_TONE_MAPPING",[Xc]:"REINHARD_TONE_MAPPING",[qc]:"CINEON_TONE_MAPPING",[Gr]:"ACES_FILMIC_TONE_MAPPING",[$c]:"AGX_TONE_MAPPING",[Zc]:"NEUTRAL_TONE_MAPPING",[Yc]:"CUSTOM_TONE_MAPPING"};function rx(n,t,e,i,s,r){let a=new Pe(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new we;d.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new se([0,2,0,0,2,0],2));let h=new mo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new jt(d,h),f=new es(-1,1,1,-1,0,1),m=null,y=null,g=!1,x,b=null,v=[],_=!1,w=performance.now();this.setSize=function(M,p){a.setSize(M,p),o!==null&&o.setSize(M,p),l!==null&&l.setSize(M,p);for(let S=0;S<v.length;S++){let D=v[S];D.setSize&&D.setSize(M,p)}},this.setEffects=function(M){v=M,_=v.length>0&&v[0].isRenderPass===!0;let p=a.width,S=a.height;v.length>0&&o===null&&(o=new Pe(p,S,{type:Ue,depthBuffer:!1,stencilBuffer:!1}),l=new Pe(p,S,{type:Ue,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&v.some(P=>P.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new pn(p,S),r===!0&&(c.format=tn,c.type=ss)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let P=0;P<v.length;P++){let B=v[P];B.setSize&&B.setSize(p,S),D&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(M,p){if(g||M.toneMapping===Ii&&v.length===0)return!1;if(b=p,p!==null){let S=p.width,D=p.height;(a.width!==S||a.height!==D)&&this.setSize(S,D)}return _===!1&&M.setRenderTarget(a),x=M.toneMapping,M.toneMapping=Ii,!0},this.hasRenderPass=function(){return _},this.end=function(M){M.toneMapping=x,g=!0;let p=performance.now(),S=(p-w)/1e3;w=p;let D=a,P=o;for(let B=0;B<v.length;B++){let O=v[B];O.enabled!==!1&&(O.render(M,P,D,S),O.needsSwap!==!1&&(D=P,P=P===o?l:o))}if(m!==M.outputColorSpace||y!==M.toneMapping){m=M.outputColorSpace,y=M.toneMapping,h.defines={},de.getTransfer(m)===ve&&(h.defines.SRGB_TRANSFER="");let B=sx[y];B&&(h.defines[B]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=D.texture,M.setRenderTarget(b),M.render(u,f),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),h.dispose()}}var af=new hi,of=new pn(1,1),lf=new br(1),cf=new ur,hf=new no,uf=new Mr,Od=[],Bd=[],zd=new Float32Array(16),Hd=new Float32Array(9),Gd=new Float32Array(4);function Ws(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Od[s];if(r===void 0&&(r=new Float32Array(s),Od[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ye(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Sl(n,t){let e=Bd[t];e===void 0&&(e=new Int32Array(t),Bd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ax(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ox(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2fv(this.addr,t),Ye(e,t)}}function lx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;n.uniform3fv(this.addr,t),Ye(e,t)}}function cx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4fv(this.addr,t),Ye(e,t)}}function hx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;Gd.set(i),n.uniformMatrix2fv(this.addr,!1,Gd),Ye(e,i)}}function ux(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;Hd.set(i),n.uniformMatrix3fv(this.addr,!1,Hd),Ye(e,i)}}function dx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;zd.set(i),n.uniformMatrix4fv(this.addr,!1,zd),Ye(e,i)}}function fx(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function px(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2iv(this.addr,t),Ye(e,t)}}function mx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3iv(this.addr,t),Ye(e,t)}}function gx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4iv(this.addr,t),Ye(e,t)}}function xx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function _x(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2uiv(this.addr,t),Ye(e,t)}}function vx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3uiv(this.addr,t),Ye(e,t)}}function yx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4uiv(this.addr,t),Ye(e,t)}}function bl(n){return n.version===0&&(n.compareFunction=ah,n.needsUpdate=!0),n}function Mx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=bl(of):r=af,e.setTexture2D(t||r,s)}function Sx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||hf,s)}function bx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=bl(lf):r=uf,e.setTextureCube(t||r,s)}function Ex(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||cf,s)}function Tx(n){switch(n){case 5126:return ax;case 35664:return ox;case 35665:return lx;case 35666:return cx;case 35674:return hx;case 35675:return ux;case 35676:return dx;case 5124:case 35670:return fx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return xx;case 36294:return _x;case 36295:return vx;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return Ex}}function wx(n,t){n.uniform1fv(this.addr,t)}function Ax(n,t){let e=Ws(t,this.size,2);n.uniform2fv(this.addr,e)}function Rx(n,t){let e=Ws(t,this.size,3);n.uniform3fv(this.addr,e)}function Cx(n,t){let e=Ws(t,this.size,4);n.uniform4fv(this.addr,e)}function Px(n,t){let e=Ws(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ix(n,t){let e=Ws(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Lx(n,t){let e=Ws(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Dx(n,t){n.uniform1iv(this.addr,t)}function Nx(n,t){n.uniform2iv(this.addr,t)}function Ux(n,t){n.uniform3iv(this.addr,t)}function Fx(n,t){n.uniform4iv(this.addr,t)}function Ox(n,t){n.uniform1uiv(this.addr,t)}function Bx(n,t){n.uniform2uiv(this.addr,t)}function zx(n,t){n.uniform3uiv(this.addr,t)}function Hx(n,t){n.uniform4uiv(this.addr,t)}function Gx(n,t,e){let i=this.cache,s=t.length,r=Sl(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=bl(of):a=af;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Vx(n,t,e){let i=this.cache,s=t.length,r=Sl(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||hf,r[a])}function kx(n,t,e){let i=this.cache,s=t.length,r=Sl(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=bl(lf):a=uf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Wx(n,t,e){let i=this.cache,s=t.length,r=Sl(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||cf,r[a])}function Xx(n){switch(n){case 5126:return wx;case 35664:return Ax;case 35665:return Rx;case 35666:return Cx;case 35674:return Px;case 35675:return Ix;case 35676:return Lx;case 5124:case 35670:return Dx;case 35667:case 35671:return Nx;case 35668:case 35672:return Ux;case 35669:case 35673:return Fx;case 5125:return Ox;case 36294:return Bx;case 36295:return zx;case 36296:return Hx;case 35678:case 36198:case 36298:case 36306:case 35682:return Gx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return kx;case 36289:case 36303:case 36311:case 36292:return Wx}}var bh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Tx(e.type)}},Eh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xx(e.type)}},Th=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},yh=/(\w+)(\])?(\[|\.)?/g;function Vd(n,t){n.seq.push(t),n.map[t.id]=t}function qx(n,t,e){let i=n.name,s=i.length;for(yh.lastIndex=0;;){let r=yh.exec(i),a=yh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Vd(e,c===void 0?new bh(o,n,t):new Eh(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new Th(o),Vd(e,h)),e=h}}}var Gs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);qx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function kd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Yx=37297,$x=0;function Zx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Wd=new Zt;function Jx(n){de._getMatrix(Wd,de.workingColorSpace,n);let t=`mat3( ${Wd.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(n)){case lr:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Xd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Zx(n.getShaderSource(t),o)}else return r}function Kx(n,t){let e=Jx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Qx={[Wc]:"Linear",[Xc]:"Reinhard",[qc]:"Cineon",[Gr]:"ACESFilmic",[$c]:"AgX",[Zc]:"Neutral",[Yc]:"Custom"};function jx(n,t){let e=Qx[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _l=new N;function t_(){de.getLuminanceCoefficients(_l);let n=_l.x.toFixed(4),t=_l.y.toFixed(4),e=_l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kr).join(`
`)}function i_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function n_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Kr(n){return n!==""}function qd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Yd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var s_=/^[ \t]*#include +<([\w\d./]+)>/gm;function wh(n){return n.replace(s_,r_)}function r_(n,t){let e=Kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wh(e)}var a_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $d(n){return n.replace(a_,o_)}function o_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zd(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var l_={[is]:"SHADOWMAP_TYPE_PCF",[Bs]:"SHADOWMAP_TYPE_VSM"};function c_(n){return l_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var h_={[Fn]:"ENVMAP_MODE_REFRACTION"};function u_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":h_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var d_={[kc]:"ENVMAP_BLENDING_MULTIPLY",[ld]:"ENVMAP_BLENDING_MIX",[cd]:"ENVMAP_BLENDING_ADD"};function f_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":d_[n.combine]||"ENVMAP_BLENDING_NONE"}function p_(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=c_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=u_(e),h=f_(e),u=e_(e),f=i_(r),m=s.createProgram(),y,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Kr).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Kr).join(`
`),g.length>0&&(g+=`
`)):(y=[Zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kr).join(`
`),g=[Zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Ii?jx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,Kx("linearToOutputTexel",e.outputColorSpace),t_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Kr).join(`
`)),a=wh(a),a=qd(a,e),a=Yd(a,e),o=wh(o),o=qd(o,e),o=Yd(o,e),a=$d(a),o=$d(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=x+y+a,v=x+g+o,_=kd(s,s.VERTEX_SHADER,b),w=kd(s,s.FRAGMENT_SHADER,v);s.attachShader(m,_),s.attachShader(m,w),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(P){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(_)||"",F=s.getShaderInfoLog(w)||"",G=B.trim(),V=O.trim(),J=F.trim(),X=!0,it=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,_,w);else{let Y=Xd(s,_,"vertex"),rt=Xd(s,w,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+G+`
`+Y+`
`+rt)}else G!==""?qt("WebGLProgram: Program Info Log:",G):(V===""||J==="")&&(it=!1);it&&(P.diagnostics={runnable:X,programLog:G,vertexShader:{log:V,prefix:y},fragmentShader:{log:J,prefix:g}})}s.deleteShader(_),s.deleteShader(w),p=new Gs(s,m),S=n_(s,m)}let p;this.getUniforms=function(){return p===void 0&&M(this),p};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,Yx)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$x++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=w,this}var m_=0,Ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Rh(t),e.set(t,i)),i}},Rh=class{constructor(t){this.id=m_++,this.code=t,this.usedTimes=0}};function g_(n){return n===On||n===$r||n===Zr}function x_(n,t,e,i,s,r){let a=new dr,o=new Ah,l=new Set,c=[],d=new Map,h=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,S,D,P,B,O){let F=P.fog,G=B.geometry,V=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?P.environment:null,J=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,X=t.get(p.envMap||V,J),it=u[p.type],Y=i.precision;p.precision!==null&&(Y=i.getMaxPrecision(p.precision),Y!==p.precision&&qt("WebGLProgram.getParameters:",p.precision,"not supported, using",Y,"instead."));let rt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,pt=rt!==void 0?rt.length:0,Rt=0;G.morphAttributes.position!==void 0&&(Rt=1),G.morphAttributes.normal!==void 0&&(Rt=2),G.morphAttributes.color!==void 0&&(Rt=3);let Yt,j,bt,It;if(it){let wt=sn[it];Yt=wt.vertexShader,j=wt.fragmentShader}else{Yt=p.vertexShader,j=p.fragmentShader;let wt=o.getVertexShaderStage(p),ee=o.getFragmentShaderStage(p);o.update(p,wt,ee),bt=wt.id,It=ee.id}let zt=n.getRenderTarget(),Et=n.state.buffers.depth.getReversed(),Ht=B.isInstancedMesh===!0,Ae=B.isBatchedMesh===!0,Vt=!!p.map,re=!!p.matcap,fe=!!X,at=fe&&X.isPMREMTexture===!0,mt=!!p.aoMap,ut=!!p.lightMap,Ct=!!p.bumpMap&&p.wireframe===!1,yt=!!p.normalMap,Qt=!!p.displacementMap,Ot=!!p.emissiveMap,ae=!!p.metalnessMap,he=!!p.roughnessMap,ge=p.anisotropy>0,H=p.clearcoat>0,Be=p.diffuseRoughness>0,oe=p.dispersion>0,Me=p.retroreflectivity>0,dt=p.iridescence>0,De=p.sheen>0,kt=p.transmission>0,Jt=ge&&!!p.anisotropyMap,I=H&&!!p.clearcoatMap,A=H&&!!p.clearcoatNormalMap,k=H&&!!p.clearcoatRoughnessMap,ot=Be&&!!p.diffuseRoughnessMap,st=dt&&!!p.iridescenceMap,ft=dt&&!!p.iridescenceThicknessMap,xt=De&&!!p.sheenColorMap,tt=De&&!!p.sheenRoughnessMap,et=!!p.specularMap,gt=!!p.specularColorMap,Lt=!!p.specularIntensityMap,U=kt&&!!p.transmissionMap,K=kt&&!!p.thicknessMap,lt=!!p.gradientMap,ht=!!p.alphaMap,Mt=p.alphaTest>0,Tt=!!p.alphaHash,Xt=!!p.extensions,ct=Ii;p.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(ct=n.toneMapping);let te=at?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Ft={shaderID:it,shaderType:p.type,shaderName:p.name,vertexShader:Yt,fragmentShader:j,defines:p.defines,customVertexShaderID:bt,customFragmentShaderID:It,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:Y,batching:Ae,batchingColor:Ae&&B._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&B.instanceColor!==null,instancingMorph:Ht&&B.morphTexture!==null,outputColorSpace:zt===null?n.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Vt,matcap:re,envMap:fe,envMapMode:fe&&X.mapping,envMapPMREM:at,envMapMaxLod:at?te.length-1:null,envMapSize:at?te[0].width:null,aoMap:mt,lightMap:ut,bumpMap:Ct,normalMap:yt,displacementMap:Qt,emissiveMap:Ot,normalMapObjectSpace:yt&&p.normalMapType===dd,normalMapTangentSpace:yt&&p.normalMapType===pl,packedNormalMap:yt&&p.normalMapType===pl&&g_(p.normalMap.format),metalnessMap:ae,roughnessMap:he,anisotropy:ge,anisotropyMap:Jt,clearcoat:H,clearcoatMap:I,clearcoatNormalMap:A,clearcoatRoughnessMap:k,diffuseRoughness:Be,diffuseRoughnessMap:ot,dispersion:oe,retroreflection:Me,iridescence:dt,iridescenceMap:st,iridescenceThicknessMap:ft,sheen:De,sheenColorMap:xt,sheenRoughnessMap:tt,specularMap:et,specularColorMap:gt,specularIntensityMap:Lt,transmission:kt,transmissionMap:U,thicknessMap:K,gradientMap:lt,opaque:p.transparent===!1&&p.blending===zs&&p.alphaToCoverage===!1,alphaMap:ht,alphaTest:Mt,alphaHash:Tt,combine:p.combine,mapUv:Vt&&f(p.map.channel),aoMapUv:mt&&f(p.aoMap.channel),lightMapUv:ut&&f(p.lightMap.channel),bumpMapUv:Ct&&f(p.bumpMap.channel),normalMapUv:yt&&f(p.normalMap.channel),displacementMapUv:Qt&&f(p.displacementMap.channel),emissiveMapUv:Ot&&f(p.emissiveMap.channel),metalnessMapUv:ae&&f(p.metalnessMap.channel),roughnessMapUv:he&&f(p.roughnessMap.channel),anisotropyMapUv:Jt&&f(p.anisotropyMap.channel),clearcoatMapUv:I&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:st&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:tt&&f(p.sheenRoughnessMap.channel),specularMapUv:et&&f(p.specularMap.channel),specularColorMapUv:gt&&f(p.specularColorMap.channel),specularIntensityMapUv:Lt&&f(p.specularIntensityMap.channel),transmissionMapUv:U&&f(p.transmissionMap.channel),thicknessMapUv:K&&f(p.thicknessMap.channel),alphaMapUv:ht&&f(p.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(yt||ge),vertexNormals:!!G.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!G.attributes.uv&&(Vt||ht),fog:!!F,useFog:p.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||G.attributes.normal===void 0&&yt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Et,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Rt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:ct,decodeVideoTexture:Vt&&p.map.isVideoTexture===!0&&de.getTransfer(p.map.colorSpace)===ve,decodeVideoTextureEmissive:Ot&&p.emissiveMap.isVideoTexture===!0&&de.getTransfer(p.emissiveMap.colorSpace)===ve,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===bi,flipSided:p.side===Qe,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Xt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&p.extensions.multiDraw===!0||Ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function y(p){let S=[];if(p.shaderID?S.push(p.shaderID):(S.push(p.customVertexShaderID),S.push(p.customFragmentShaderID)),p.defines!==void 0)for(let D in p.defines)S.push(D),S.push(p.defines[D]);return p.isRawShaderMaterial===!1&&(g(S,p),x(S,p)),S.push(p.customProgramCacheKey),S.join()}function g(p,S){p.push(S.precision),p.push(S.outputColorSpace),p.push(S.envMapMode),p.push(S.envMapPMREM),p.push(S.envMapMaxLod),p.push(S.envMapSize),p.push(S.mapUv),p.push(S.alphaMapUv),p.push(S.lightMapUv),p.push(S.aoMapUv),p.push(S.bumpMapUv),p.push(S.normalMapUv),p.push(S.displacementMapUv),p.push(S.emissiveMapUv),p.push(S.metalnessMapUv),p.push(S.roughnessMapUv),p.push(S.anisotropyMapUv),p.push(S.clearcoatMapUv),p.push(S.clearcoatNormalMapUv),p.push(S.clearcoatRoughnessMapUv),p.push(S.diffuseRoughnessMapUv),p.push(S.iridescenceMapUv),p.push(S.iridescenceThicknessMapUv),p.push(S.sheenColorMapUv),p.push(S.sheenRoughnessMapUv),p.push(S.specularMapUv),p.push(S.specularColorMapUv),p.push(S.specularIntensityMapUv),p.push(S.transmissionMapUv),p.push(S.thicknessMapUv),p.push(S.combine),p.push(S.fogExp2),p.push(S.sizeAttenuation),p.push(S.morphTargetsCount),p.push(S.numSunLights),p.push(S.numDirLights),p.push(S.numPointLights),p.push(S.numSpotLights),p.push(S.numSpotLightMaps),p.push(S.numHemiLights),p.push(S.numRectAreaLights),p.push(S.numSunLightShadows),p.push(S.numDirLightShadows),p.push(S.numPointLightShadows),p.push(S.numSpotLightShadows),p.push(S.numSpotLightShadowsWithMaps),p.push(S.numLightProbeGrids),p.push(S.shadowMapType),p.push(S.toneMapping),p.push(S.numClippingPlanes),p.push(S.numClipIntersection),p.push(S.depthPacking)}function x(p,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function b(p){let S=u[p.type],D;if(S){let P=sn[S];D=en.clone(P.uniforms)}else D=p.uniforms;return D}function v(p,S){let D=d.get(S);return D!==void 0?++D.usedTimes:(D=new p_(n,S,p,s),c.push(D),d.set(S,D)),D}function _(p){if(--p.usedTimes===0){let S=c.indexOf(p);c[S]=c[c.length-1],c.pop(),d.delete(p.cacheKey),p.destroy()}}function w(p){o.remove(p)}function M(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:b,acquireProgram:v,releaseProgram:_,releaseShaderCache:w,programs:c,dispose:M}}function __(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function v_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Jd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Kd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,y,g,x){let b=n[t];return b===void 0?(b={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:x},n[t]=b):(b.id=u.id,b.object=u,b.geometry=f,b.material=m,b.materialVariant=a(u),b.groupOrder=y,b.renderOrder=u.renderOrder,b.z=g,b.group=x),t++,b}function l(u,f,m,y,g,x,b){b.reversedDepth===!0&&(g=-g);let v=o(u,f,m,y,g,x);m.transmission>0?i.push(v):m.transparent===!0?s.push(v):e.push(v)}function c(u,f,m,y,g,x){let b=o(u,f,m,y,g,x);m.transmission>0?i.unshift(b):m.transparent===!0?s.unshift(b):e.unshift(b)}function d(u,f){e.length>1&&e.sort(u||v_),i.length>1&&i.sort(f||Jd),s.length>1&&s.sort(f||Jd)}function h(){for(let u=t,f=n.length;u<f;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:d}}function y_(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Kd,n.set(i,[a])):s>=r.length?(a=new Kd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function M_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Pt};break;case"SpotLight":e={position:new N,direction:new N,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function S_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var b_=0;function E_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function T_(n){let t=new M_,e=S_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new ne,a=new ne;function o(c){let d=0,h=0,u=0,f=0,m=0,y=0,g=0,x=0,b=0,v=0,_=0,w=0,M=0,p=0,S=0,D=0;c.sort(E_);for(let B=0,O=c.length;B<O;B++){let F=c[B],G=F.color,V=F.intensity,J=F.distance,X=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===On?X=F.shadow.map.texture:X=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)d+=G.r*V,h+=G.g*V,u+=G.b*V;else if(F.isSunLight){let it=t.get(F);if(it.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Y=F.shadow,rt=e.get(F);rt.shadowIntensity=Y.intensity,rt.shadowBias=Y.bias,rt.shadowNormalBias=Y.normalBias,rt.shadowRadius=Y.radius,rt.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[m]=rt,i.sunShadowMap[m]=X;let pt=Y.getViewportCount();for(let Rt=0;Rt<pt;Rt++)i.sunShadowMatrix[y+Rt]=Y.getMatrix(Rt),i.sunShadowCascade[y+Rt]=Y._cascadeData[Rt];y+=pt,m++}i.sun[f]=it,f++}else if(F.isDirectionalLight){let it=t.get(F);if(it.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Y=F.shadow,rt=e.get(F);rt.shadowIntensity=Y.intensity,rt.shadowBias=Y.bias,rt.shadowNormalBias=Y.normalBias,rt.shadowRadius=Y.radius,rt.shadowMapSize=Y.mapSize,i.directionalShadow[g]=rt,i.directionalShadowMap[g]=X,i.directionalShadowMatrix[g]=F.shadow.matrix,w++}i.directional[g]=it,g++}else if(F.isSpotLight){let it=t.get(F);it.position.setFromMatrixPosition(F.matrixWorld),it.color.copy(G).multiplyScalar(V),it.distance=J,it.coneCos=Math.cos(F.angle),it.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),it.decay=F.decay,i.spot[b]=it;let Y=F.shadow;if(F.map&&(i.spotLightMap[S]=F.map,S++,Y.updateMatrices(F),F.castShadow&&D++),i.spotLightMatrix[b]=Y.matrix,F.castShadow){let rt=e.get(F);rt.shadowIntensity=Y.intensity,rt.shadowBias=Y.bias,rt.shadowNormalBias=Y.normalBias,rt.shadowRadius=Y.radius,rt.shadowMapSize=Y.mapSize,i.spotShadow[b]=rt,i.spotShadowMap[b]=X,p++}b++}else if(F.isRectAreaLight){let it=t.get(F);it.color.copy(G).multiplyScalar(V),it.halfWidth.set(F.width*.5,0,0),it.halfHeight.set(0,F.height*.5,0),i.rectArea[v]=it,v++}else if(F.isPointLight){let it=t.get(F);if(it.color.copy(F.color).multiplyScalar(F.intensity),it.distance=F.distance,it.decay=F.decay,F.castShadow){let Y=F.shadow,rt=e.get(F);rt.shadowIntensity=Y.intensity,rt.shadowBias=Y.bias,rt.shadowNormalBias=Y.normalBias,rt.shadowRadius=Y.radius,rt.shadowMapSize=Y.mapSize,rt.shadowCameraNear=Y.camera.near,rt.shadowCameraFar=Y.camera.far,i.pointShadow[x]=rt,i.pointShadowMap[x]=X,i.pointShadowMatrix[x]=F.shadow.matrix,M++}i.point[x]=it,x++}else if(F.isHemisphereLight){let it=t.get(F);it.skyColor.copy(F.color).multiplyScalar(V),it.groundColor.copy(F.groundColor).multiplyScalar(V),i.hemi[_]=it,_++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;let P=i.hash;(P.sunLength!==f||P.directionalLength!==g||P.pointLength!==x||P.spotLength!==b||P.rectAreaLength!==v||P.hemiLength!==_||P.numSunShadows!==m||P.numDirectionalShadows!==w||P.numPointShadows!==M||P.numSpotShadows!==p||P.numSpotMaps!==S)&&(i.sun.length=f,i.directional.length=g,i.spot.length=b,i.rectArea.length=v,i.point.length=x,i.hemi.length=_,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+S-D,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=D,P.sunLength=f,P.directionalLength=g,P.pointLength=x,P.spotLength=b,P.rectAreaLength=v,P.hemiLength=_,P.numSunShadows=m,P.numDirectionalShadows=w,P.numPointShadows=M,P.numSpotShadows=p,P.numSpotMaps=S,i.version=b_++)}function l(c,d){let h=0,u=0,f=0,m=0,y=0,g=0,x=d.matrixWorldInverse;for(let b=0,v=c.length;b<v;b++){let _=c[b];if(_.isSunLight){let w=i.sun[h];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(x),h++}else if(_.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),u++}else if(_.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),m++}else if(_.isRectAreaLight){let w=i.rectArea[y];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(x),a.identity(),r.copy(_.matrixWorld),r.premultiply(x),a.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),y++}else if(_.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(x),f++}else if(_.isHemisphereLight){let w=i.hemi[g];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:i}}function Qd(n){let t=new T_(n),e=[],i=[],s=[];function r(h){d.camera=h,e.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){i.push(h)}function l(){t.setup(e),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){t.setupView(e,h)}let d={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function w_(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Qd(n),t.set(s,[o])):r>=a.length?(o=new Qd(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var A_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R_=`uniform sampler2D shadow_pass;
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
}`,C_=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],P_=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],jd=new ne,Jr=new N,Mh=new N;function I_(n,t,e){let i=new In,s=new nt,r=new nt,a=new ye,o=new go,l=new xo,c={},d=e.maxTextureSize,h={[ji]:Qe,[Qe]:ji,[bi]:bi},u=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:A_,fragmentShader:R_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new we;m.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new jt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=is;let x=this.type;this.render=function(M,p,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===ku&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=is);let D=n.getRenderTarget(),P=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),O=n.state;O.setBlending(gn),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=x!==this.type;F&&p.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(V=>V.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,V=M.length;G<V;G++){let J=M[G],X=J.shadow;if(X===void 0){qt("WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let it=X.getFrameExtents();s.multiply(it),r.copy(X.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/it.x),s.x=r.x*it.x,X.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/it.y),s.y=r.y*it.y,X.mapSize.y=r.y));let Y=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Y,X.map===null||F===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Bs){if(J.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Pe(s.x,s.y,{format:On,type:Ue,minFilter:Ke,magFilter:Ke,generateMipmaps:!1}),X.map.texture.name=J.name+".shadowMap",X.map.depthTexture=new pn(s.x,s.y,Ei),X.map.depthTexture.name=J.name+".shadowMapDepth",X.map.depthTexture.format=Zi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Le,X.map.depthTexture.magFilter=Le}else J.isPointLight?(X.map=new Qr(s.x),X.map.depthTexture=new br(s.x,Gi)):(X.map=new Pe(s.x,s.y),X.map.depthTexture=new pn(s.x,s.y,Gi)),X.map.depthTexture.name=J.name+".shadowMap",X.map.depthTexture.format=Zi,this.type===is?(X.map.depthTexture.compareFunction=Y?rh:sh,X.map.depthTexture.minFilter=Ke,X.map.depthTexture.magFilter=Ke):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Le,X.map.depthTexture.magFilter=Le);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let rt=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();J.isPointLight!==!0&&X.updateMatrices(J,S);let pt=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:S.layers;for(let Rt=0;Rt<rt;Rt++){let Yt=X.getCamera(Rt);if(J.isPointLight){let j=X.camera,bt=X.matrix,It=J.distance||j.far;It!==j.far&&(j.far=It,j.updateProjectionMatrix()),Jr.setFromMatrixPosition(J.matrixWorld),j.position.copy(Jr),Mh.copy(j.position),Mh.add(C_[Rt]),j.up.copy(P_[Rt]),j.lookAt(Mh),j.updateMatrixWorld(),bt.makeTranslation(-Jr.x,-Jr.y,-Jr.z),jd.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),X._frustum.setFromProjectionMatrix(jd,j.coordinateSystem,j.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,Rt),n.clear();else{Rt===0&&(n.setRenderTarget(X.map),n.clear());let j=X.getViewport(Rt);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),O.viewport(a)}i=X.getFrustum(Rt),_(p,S,Yt,J,pt,this.type)}X.isPointLightShadow!==!0&&this.type===Bs&&b(X,S),X.needsUpdate=!1}x=this.type,g.needsUpdate=!1,n.setRenderTarget(D,P,B)};function b(M,p){let S=t.update(y);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Pe(s.x,s.y,{format:On,type:Ue}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(p,null,S,u,y,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(p,null,S,f,y,null)}function v(M,p,S,D){let P=null,B=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(B!==void 0)P=B;else if(P=S.isPointLight===!0?l:o,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let O=P.uuid,F=p.uuid,G=c[O];G===void 0&&(G={},c[O]=G);let V=G[F];V===void 0&&(V=P.clone(),G[F]=V,p.addEventListener("dispose",w)),P=V}if(P.visible=p.visible,P.wireframe=p.wireframe,D===Bs?P.side=p.shadowSide!==null?p.shadowSide:p.side:P.side=p.shadowSide!==null?p.shadowSide:h[p.side],P.alphaMap=p.alphaMap,P.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,P.map=p.map,P.clipShadows=p.clipShadows,P.clippingPlanes=p.clippingPlanes,P.clipIntersection=p.clipIntersection,P.displacementMap=p.displacementMap,P.displacementScale=p.displacementScale,P.displacementBias=p.displacementBias,P.wireframeLinewidth=p.wireframeLinewidth,P.linewidth=p.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let O=n.properties.get(P);O.light=S}return P}function _(M,p,S,D,P,B){if(M.visible===!1)return;if(M.layers.test(P)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&B===Bs)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let G=t.update(M),V=M.material;if(Array.isArray(V)){let J=G.groups;for(let X=0,it=J.length;X<it;X++){let Y=J[X],rt=V[Y.materialIndex];if(rt&&rt.visible){let pt=v(M,rt,D,B);M.onBeforeShadow(n,M,p,S,G,pt,Y),n.renderBufferDirect(S,null,G,pt,M,Y),M.onAfterShadow(n,M,p,S,G,pt,Y)}}}else if(V.visible){let J=v(M,V,D,B);M.onBeforeShadow(n,M,p,S,G,J,null),n.renderBufferDirect(S,null,G,J,M,null),M.onAfterShadow(n,M,p,S,G,J,null)}}let F=M.children;for(let G=0,V=F.length;G<V;G++)_(F[G],p,S,D,P,B)}function w(M){M.target.removeEventListener("dispose",w);for(let S in c){let D=c[S],P=M.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function L_(n,t){function e(){let U=!1,K=new ye,lt=null,ht=new ye(0,0,0,0);return{setMask:function(Mt){lt!==Mt&&!U&&(n.colorMask(Mt,Mt,Mt,Mt),lt=Mt)},setLocked:function(Mt){U=Mt},setClear:function(Mt,Tt,Xt,ct,te){te===!0&&(Mt*=ct,Tt*=ct,Xt*=ct),K.set(Mt,Tt,Xt,ct),ht.equals(K)===!1&&(n.clearColor(Mt,Tt,Xt,ct),ht.copy(K))},reset:function(){U=!1,lt=null,ht.set(-1,0,0,0)}}}function i(){let U=!1,K=!1,lt=null,ht=null,Mt=null;return{setReversed:function(Tt){if(K!==Tt){let Xt=t.get("EXT_clip_control");Tt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),K=Tt;let ct=Mt;Mt=null,this.setClear(ct)}},getReversed:function(){return K},setTest:function(Tt){Tt?Et(n.DEPTH_TEST):Ht(n.DEPTH_TEST)},setMask:function(Tt){lt!==Tt&&!U&&(n.depthMask(Tt),lt=Tt)},setFunc:function(Tt){if(K&&(Tt=Sd[Tt]),ht!==Tt){switch(Tt){case Xa:n.depthFunc(n.NEVER);break;case qa:n.depthFunc(n.ALWAYS);break;case Ya:n.depthFunc(n.LESS);break;case Ts:n.depthFunc(n.LEQUAL);break;case $a:n.depthFunc(n.EQUAL);break;case Za:n.depthFunc(n.GEQUAL);break;case Ja:n.depthFunc(n.GREATER);break;case Ka:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=Tt}},setLocked:function(Tt){U=Tt},setClear:function(Tt){Mt!==Tt&&(Mt=Tt,K&&(Tt=1-Tt),n.clearDepth(Tt))},reset:function(){U=!1,lt=null,ht=null,Mt=null,K=!1}}}function s(){let U=!1,K=null,lt=null,ht=null,Mt=null,Tt=null,Xt=null,ct=null,te=null;return{setTest:function(Ft){U||(Ft?Et(n.STENCIL_TEST):Ht(n.STENCIL_TEST))},setMask:function(Ft){K!==Ft&&!U&&(n.stencilMask(Ft),K=Ft)},setFunc:function(Ft,wt,ee){(lt!==Ft||ht!==wt||Mt!==ee)&&(n.stencilFunc(Ft,wt,ee),lt=Ft,ht=wt,Mt=ee)},setOp:function(Ft,wt,ee){(Tt!==Ft||Xt!==wt||ct!==ee)&&(n.stencilOp(Ft,wt,ee),Tt=Ft,Xt=wt,ct=ee)},setLocked:function(Ft){U=Ft},setClear:function(Ft){te!==Ft&&(n.clearStencil(Ft),te=Ft)},reset:function(){U=!1,K=null,lt=null,ht=null,Mt=null,Tt=null,Xt=null,ct=null,te=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,d={},h={},u={},f=new WeakMap,m=[],y=null,g=!1,x=null,b=null,v=null,_=null,w=null,M=null,p=null,S=new Pt(0,0,0),D=0,P=!1,B=null,O=null,F=null,G=null,V=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,it=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=it>=1):Y.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=it>=2);let rt=null,pt={},Rt=n.getParameter(n.SCISSOR_BOX),Yt=n.getParameter(n.VIEWPORT),j=new ye().fromArray(Rt),bt=new ye().fromArray(Yt);function It(U,K,lt,ht){let Mt=new Uint8Array(4),Tt=n.createTexture();n.bindTexture(U,Tt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xt=0;Xt<lt;Xt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,Mt):n.texImage2D(K+Xt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Mt);return Tt}let zt={};zt[n.TEXTURE_2D]=It(n.TEXTURE_2D,n.TEXTURE_2D,1),zt[n.TEXTURE_CUBE_MAP]=It(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[n.TEXTURE_2D_ARRAY]=It(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),zt[n.TEXTURE_3D]=It(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Et(n.DEPTH_TEST),a.setFunc(Ts),yt(!1),Qt(Bc),Et(n.CULL_FACE),ut(gn);function Et(U){d[U]!==!0&&(n.enable(U),d[U]=!0)}function Ht(U){d[U]!==!1&&(n.disable(U),d[U]=!1)}function Ae(U,K){return U===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===K&&u[n.READ_FRAMEBUFFER]===K?!1:(n.bindFramebuffer(n.FRAMEBUFFER,K),u[n.DRAW_FRAMEBUFFER]=K,u[n.READ_FRAMEBUFFER]=K,!0):u[U]===K?!1:(n.bindFramebuffer(U,K),u[U]=K,!0)}function Vt(U){return U===n.FRAMEBUFFER&&(U=n.DRAW_FRAMEBUFFER),u[U]||null}function re(U,K){let lt=m,ht=!1;if(U){lt=f.get(K),lt===void 0&&(lt=[],f.set(K,lt));let Mt=U.textures;if(lt.length!==Mt.length||lt[0]!==n.COLOR_ATTACHMENT0){for(let Tt=0,Xt=Mt.length;Tt<Xt;Tt++)lt[Tt]=n.COLOR_ATTACHMENT0+Tt;lt.length=Mt.length,ht=!0}}else lt[0]!==n.BACK&&(lt[0]=n.BACK,ht=!0);ht&&n.drawBuffers(lt)}function fe(U){return y!==U?(n.useProgram(U),y=U,!0):!1}let at={[ns]:n.FUNC_ADD,[Xu]:n.FUNC_SUBTRACT,[qu]:n.FUNC_REVERSE_SUBTRACT};at[Yu]=n.MIN,at[$u]=n.MAX;let mt={[Zu]:n.ZERO,[Ju]:n.ONE,[Ku]:n.SRC_COLOR,[Gc]:n.SRC_ALPHA,[nd]:n.SRC_ALPHA_SATURATE,[ed]:n.DST_COLOR,[ju]:n.DST_ALPHA,[Qu]:n.ONE_MINUS_SRC_COLOR,[Vc]:n.ONE_MINUS_SRC_ALPHA,[id]:n.ONE_MINUS_DST_COLOR,[td]:n.ONE_MINUS_DST_ALPHA,[sd]:n.CONSTANT_COLOR,[rd]:n.ONE_MINUS_CONSTANT_COLOR,[ad]:n.CONSTANT_ALPHA,[od]:n.ONE_MINUS_CONSTANT_ALPHA};function ut(U,K,lt,ht,Mt,Tt,Xt,ct,te,Ft){if(U===gn){g===!0&&(Ht(n.BLEND),g=!1);return}if(g===!1&&(Et(n.BLEND),g=!0),U!==Wu){if(U!==x||Ft!==P){if((b!==ns||w!==ns)&&(n.blendEquation(n.FUNC_ADD),b=ns,w=ns),Ft)switch(U){case zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hr:n.blendFunc(n.ONE,n.ONE);break;case zc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Wt("WebGLState: Invalid blending: ",U);break}else switch(U){case zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case zc:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hc:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",U);break}v=null,_=null,M=null,p=null,S.set(0,0,0),D=0,x=U,P=Ft}return}Mt=Mt||K,Tt=Tt||lt,Xt=Xt||ht,(K!==b||Mt!==w)&&(n.blendEquationSeparate(at[K],at[Mt]),b=K,w=Mt),(lt!==v||ht!==_||Tt!==M||Xt!==p)&&(n.blendFuncSeparate(mt[lt],mt[ht],mt[Tt],mt[Xt]),v=lt,_=ht,M=Tt,p=Xt),(ct.equals(S)===!1||te!==D)&&(n.blendColor(ct.r,ct.g,ct.b,te),S.copy(ct),D=te),x=U,P=!1}function Ct(U,K){U.side===bi?Ht(n.CULL_FACE):Et(n.CULL_FACE);let lt=U.side===Qe;K&&(lt=!lt),yt(lt),U.blending===zs&&U.transparent===!1?ut(gn):ut(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let ht=U.stencilWrite;o.setTest(ht),ht&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ae(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Et(n.SAMPLE_ALPHA_TO_COVERAGE):Ht(n.SAMPLE_ALPHA_TO_COVERAGE)}function yt(U){B!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),B=U)}function Qt(U){U!==Gu?(Et(n.CULL_FACE),U!==O&&(U===Bc?n.cullFace(n.BACK):U===Vu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ht(n.CULL_FACE),O=U}function Ot(U){U!==F&&(X&&n.lineWidth(U),F=U)}function ae(U,K,lt){U?(Et(n.POLYGON_OFFSET_FILL),(G!==K||V!==lt)&&(G=K,V=lt,a.getReversed()&&(K=-K,lt=-lt),n.polygonOffset(K,lt))):Ht(n.POLYGON_OFFSET_FILL)}function he(U){U?Et(n.SCISSOR_TEST):Ht(n.SCISSOR_TEST)}function ge(U){U===void 0&&(U=n.TEXTURE0+J-1),rt!==U&&(n.activeTexture(U),rt=U)}function H(U,K,lt){lt===void 0&&(rt===null?lt=n.TEXTURE0+J-1:lt=rt);let ht=pt[lt];ht===void 0&&(ht={type:void 0,texture:void 0},pt[lt]=ht),(ht.type!==U||ht.texture!==K)&&(rt!==lt&&(n.activeTexture(lt),rt=lt),n.bindTexture(U,K||zt[U]),ht.type=U,ht.texture=K)}function Be(){let U=pt[rt];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function oe(){try{n.compressedTexImage2D(...arguments)}catch(U){Wt("WebGLState:",U)}}function Me(){try{n.compressedTexImage3D(...arguments)}catch(U){Wt("WebGLState:",U)}}function dt(){try{n.texSubImage2D(...arguments)}catch(U){Wt("WebGLState:",U)}}function De(){try{n.texSubImage3D(...arguments)}catch(U){Wt("WebGLState:",U)}}function kt(){try{n.compressedTexSubImage2D(...arguments)}catch(U){Wt("WebGLState:",U)}}function Jt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){Wt("WebGLState:",U)}}function I(){try{n.texStorage2D(...arguments)}catch(U){Wt("WebGLState:",U)}}function A(){try{n.texStorage3D(...arguments)}catch(U){Wt("WebGLState:",U)}}function k(){try{n.texImage2D(...arguments)}catch(U){Wt("WebGLState:",U)}}function ot(){try{n.texImage3D(...arguments)}catch(U){Wt("WebGLState:",U)}}function st(U){return h[U]!==void 0?h[U]:n.getParameter(U)}function ft(U,K){h[U]!==K&&(n.pixelStorei(U,K),h[U]=K)}function xt(U){j.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),j.copy(U))}function tt(U){bt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),bt.copy(U))}function et(U,K){let lt=c.get(K);lt===void 0&&(lt=new WeakMap,c.set(K,lt));let ht=lt.get(U);ht===void 0&&(ht=n.getUniformBlockIndex(K,U.name),n.uniformBlockBinding(K,ht,ht),lt.set(U,ht))}function gt(U,K,lt){let Mt=c.get(K).get(U);l[Mt]!==lt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Mt,lt),l[Mt]=lt)}function Lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},h={},rt=null,pt={},u={},l={},f=new WeakMap,m=[],y=null,g=!1,x=null,b=null,v=null,_=null,w=null,M=null,p=null,S=new Pt(0,0,0),D=0,P=!1,B=null,O=null,F=null,G=null,V=null,j.set(0,0,n.canvas.width,n.canvas.height),bt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Et,disable:Ht,bindFramebuffer:Ae,getBoundFramebuffer:Vt,drawBuffers:re,useProgram:fe,setBlending:ut,setMaterial:Ct,setFlipSided:yt,setCullFace:Qt,setLineWidth:Ot,setPolygonOffset:ae,setScissorTest:he,activeTexture:ge,bindTexture:H,unbindTexture:Be,compressedTexImage2D:oe,compressedTexImage3D:Me,texImage2D:k,texImage3D:ot,pixelStorei:ft,getParameter:st,updateUBOMapping:et,uniformBlockBinding:gt,texStorage2D:I,texStorage3D:A,texSubImage2D:dt,texSubImage3D:De,compressedTexSubImage2D:kt,compressedTexSubImage3D:Jt,scissor:xt,viewport:tt,reset:Lt}}function D_(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,d=new WeakMap,h=new Set,u,f=new WeakMap,m=new Set,y=new FinalizationRegistry(I=>m.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,A){return g?new OffscreenCanvas(I,A):cr("canvas")}function b(I,A,k){let ot=1,st=Jt(I);if((st.width>k||st.height>k)&&(ot=k/Math.max(st.width,st.height)),ot<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ft=Math.floor(ot*st.width),xt=Math.floor(ot*st.height);u===void 0&&(u=x(ft,xt));let tt=A?x(ft,xt):u;return tt.width=ft,tt.height=xt,tt.getContext("2d").drawImage(I,0,0,ft,xt),qt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+ft+"x"+xt+")."),tt}else return"data"in I&&qt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),I;return I}function v(I){return I.type===Ei&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function _(I){n.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(I,A,k,ot,st,ft=!1){if(I!==null){if(n[I]!==void 0)return n[I];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let xt;ot&&(xt=t.get("EXT_texture_norm16"),xt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=A;if(A===n.RED&&(k===n.FLOAT&&(tt=n.R32F),k===n.HALF_FLOAT&&(tt=n.R16F),k===n.UNSIGNED_BYTE&&(tt=n.R8),k===n.UNSIGNED_SHORT&&xt&&(tt=xt.R16_EXT),k===n.SHORT&&xt&&(tt=xt.R16_SNORM_EXT)),A===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(tt=n.R8UI),k===n.UNSIGNED_SHORT&&(tt=n.R16UI),k===n.UNSIGNED_INT&&(tt=n.R32UI),k===n.BYTE&&(tt=n.R8I),k===n.SHORT&&(tt=n.R16I),k===n.INT&&(tt=n.R32I)),A===n.RG&&(k===n.FLOAT&&(tt=n.RG32F),k===n.HALF_FLOAT&&(tt=n.RG16F),k===n.UNSIGNED_BYTE&&(tt=n.RG8),k===n.UNSIGNED_SHORT&&xt&&(tt=xt.RG16_EXT),k===n.SHORT&&xt&&(tt=xt.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(tt=n.RG8UI),k===n.UNSIGNED_SHORT&&(tt=n.RG16UI),k===n.UNSIGNED_INT&&(tt=n.RG32UI),k===n.BYTE&&(tt=n.RG8I),k===n.SHORT&&(tt=n.RG16I),k===n.INT&&(tt=n.RG32I)),A===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),k===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),k===n.UNSIGNED_INT&&(tt=n.RGB32UI),k===n.BYTE&&(tt=n.RGB8I),k===n.SHORT&&(tt=n.RGB16I),k===n.INT&&(tt=n.RGB32I)),A===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),k===n.UNSIGNED_INT&&(tt=n.RGBA32UI),k===n.BYTE&&(tt=n.RGBA8I),k===n.SHORT&&(tt=n.RGBA16I),k===n.INT&&(tt=n.RGBA32I)),A===n.RGB&&(k===n.UNSIGNED_SHORT&&xt&&(tt=xt.RGB16_EXT),k===n.SHORT&&xt&&(tt=xt.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(tt=n.R11F_G11F_B10F)),A===n.RGBA){let et=ft?lr:de.getTransfer(st);k===n.FLOAT&&(tt=n.RGBA32F),k===n.HALF_FLOAT&&(tt=n.RGBA16F),k===n.UNSIGNED_BYTE&&(tt=et===ve?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&xt&&(tt=xt.RGBA16_EXT),k===n.SHORT&&xt&&(tt=xt.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function p(I,A){let k;return I?A===null||A===Gi||A===ss?k=n.DEPTH24_STENCIL8:A===Ei?k=n.DEPTH32F_STENCIL8:A===Hs&&(k=n.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Gi||A===ss?k=n.DEPTH_COMPONENT24:A===Ei?k=n.DEPTH_COMPONENT32F:A===Hs&&(k=n.DEPTH_COMPONENT16),k}function S(I,A){return v(I)===!0||I.isFramebufferTexture&&I.minFilter!==Le&&I.minFilter!==Ke?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function D(I){let A=new WeakRef(I);i.get(I).__ref=A,m.add(A),y.register(I,A,A)}function P(I){let A=i.get(I).__ref;A!==void 0&&(m.delete(A),y.unregister(A))}function B(I){F(I.target)}function O(I){G(I.target)}function F(I){I.removeEventListener("dispose",B),P(I),J(I),I.isVideoTexture&&d.delete(I),I.isHTMLTexture&&h.delete(I)}function G(I){I.removeEventListener("dispose",O),P(I),it(I)}function V(){for(let I of m){let A=I.deref();A!==void 0&&(A.isRenderTarget===!0?G(A):F(A))}m.clear(),h.clear()}function J(I){let A=i.get(I);if(A.__webglInit===void 0)return;let k=I.source,ot=f.get(k);if(ot){let st=ot[A.__cacheKey];st.usedTimes--,st.usedTimes===0&&X(I),Object.keys(ot).length===0&&f.delete(k)}i.remove(I)}function X(I){let A=i.get(I);n.deleteTexture(A.__webglTexture);let k=I.source,ot=f.get(k);delete ot[A.__cacheKey],a.memory.textures--}function it(I){let A=i.get(I);A.__depthDisposeCallback&&A.__depthDisposeCallback();let k=I.depthTexture;if(k&&k.renderTarget===I&&F(k),I.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(A.__webglFramebuffer[st]))for(let ft=0;ft<A.__webglFramebuffer[st].length;ft++)n.deleteFramebuffer(A.__webglFramebuffer[st][ft]);else n.deleteFramebuffer(A.__webglFramebuffer[st]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[st])}else{if(Array.isArray(A.__webglFramebuffer))for(let st=0;st<A.__webglFramebuffer.length;st++)n.deleteFramebuffer(A.__webglFramebuffer[st]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let st=0;st<A.__webglColorRenderbuffer.length;st++)A.__webglColorRenderbuffer[st]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[st]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ot=I.textures;for(let st=0,ft=ot.length;st<ft;st++){let xt=i.get(ot[st]);xt.__webglTexture&&(n.deleteTexture(xt.__webglTexture),a.memory.textures--),i.remove(ot[st])}i.remove(I)}let Y=0;function rt(){Y=0}function pt(){return Y}function Rt(I){Y=I}function Yt(){let I=Y;return I>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,I}function j(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.mipmapsAutoUpdate),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function bt(I,A){let k=i.get(I);if(I.isVideoTexture&&De(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&k.__version!==I.version){let ot=I.image;if(ot===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(k,I,A);return}}else I.isExternalTexture&&(k.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+A)}function It(I,A){let k=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){ut(k,I,A);return}else I.isExternalTexture&&(k.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+A)}function zt(I,A){let k=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){ut(k,I,A);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+A)}function Et(I,A){let k=i.get(I);if(I.version>0&&k.__version!==I.version){Ct(k,I,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+A)}let Ht={[ws]:n.REPEAT,[$i]:n.CLAMP_TO_EDGE,[Qa]:n.MIRRORED_REPEAT},Ae={[Le]:n.NEAREST,[Po]:n.NEAREST_MIPMAP_NEAREST,[Kc]:n.NEAREST_MIPMAP_LINEAR,[Ke]:n.LINEAR,[hd]:n.LINEAR_MIPMAP_NEAREST,[_n]:n.LINEAR_MIPMAP_LINEAR},Vt={[pd]:n.NEVER,[ah]:n.ALWAYS,[md]:n.LESS,[sh]:n.LEQUAL,[gd]:n.EQUAL,[rh]:n.GEQUAL,[xd]:n.GREATER,[_d]:n.NOTEQUAL};function re(I,A){let k=A.magFilter,ot=A.minFilter;if(A.type===Ei&&A.format!==Zi&&A.format!==tn&&t.has("OES_texture_float_linear")===!1&&((k!==Le||ot!==Le&&ot!==Po)&&Ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Le,ot=ot!==Le&&ot!==Ke&&A.mipmaps.length>0?Po:Le),n.texParameteri(I,n.TEXTURE_WRAP_S,Ht[A.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Ht[A.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Ht[A.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Ae[k]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Ae[ot]),A.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Vt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Le||A.minFilter!==Kc&&A.minFilter!==_n||A.type===Ei&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function fe(I,A){let k=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",B),D(A));let ot=A.source,st=f.get(ot);st===void 0&&(st={},f.set(ot,st));let ft=j(A);if(ft!==I.__cacheKey){st[ft]===void 0&&(st[ft]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),st[ft].usedTimes++;let xt=st[I.__cacheKey];xt!==void 0&&(st[I.__cacheKey].usedTimes--,xt.usedTimes===0&&X(A)),I.__cacheKey=ft,I.__webglTexture=st[ft].texture}return k}function at(I,A,k){return Math.floor(Math.floor(I/k)/A)}function mt(I,A,k,ot){let ft=I.updateRanges;if(ft.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,k,ot,A.data);else{ft.sort((Lt,U)=>Lt.start-U.start);let xt=0;for(let Lt=1;Lt<ft.length;Lt++){let U=ft[xt],K=ft[Lt],lt=U.start+U.count,ht=at(K.start,A.width,4),Mt=at(U.start,A.width,4);K.start<=lt+1&&ht===Mt&&at(K.start+K.count-1,A.width,4)===ht?U.count=Math.max(U.count,K.start+K.count-U.start):(++xt,ft[xt]=K)}ft.length=xt+1;let tt=e.getParameter(n.UNPACK_ROW_LENGTH),et=e.getParameter(n.UNPACK_SKIP_PIXELS),gt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let Lt=0,U=ft.length;Lt<U;Lt++){let K=ft[Lt],lt=Math.floor(K.start/4),ht=Math.ceil(K.count/4),Mt=lt%A.width,Tt=Math.floor(lt/A.width),Xt=ht,ct=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(n.TEXTURE_2D,0,Mt,Tt,Xt,ct,k,ot,A.data)}I.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,tt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,et),e.pixelStorei(n.UNPACK_SKIP_ROWS,gt)}}function ut(I,A,k){let ot=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ot=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ot=n.TEXTURE_3D);let st=fe(I,A),ft=A.source;e.bindTexture(ot,I.__webglTexture,n.TEXTURE0+k);let xt=i.get(ft);if(ft.version!==xt.__version||st===!0){if(e.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ct=de.getPrimaries(de.workingColorSpace),te=A.colorSpace===vn?null:de.getPrimaries(A.colorSpace),Ft=A.colorSpace===vn||ct===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let et=b(A.image,!1,s.maxTextureSize);et=kt(A,et);let gt=r.convert(A.format,A.colorSpace),Lt=r.convert(A.type),U=M(A.internalFormat,gt,Lt,A.normalized,A.colorSpace,A.isVideoTexture);re(ot,A);let K,lt=A.mipmaps,ht=A.isVideoTexture!==!0,Mt=xt.__version===void 0||st===!0,Tt=ft.dataReady,Xt=S(A,et);if(A.isDepthTexture)U=p(A.format===tn,A.type),Mt&&(ht?e.texStorage2D(n.TEXTURE_2D,1,U,et.width,et.height):e.texImage2D(n.TEXTURE_2D,0,U,et.width,et.height,0,gt,Lt,null));else if(A.isDataTexture)if(lt.length>0){ht&&Mt&&e.texStorage2D(n.TEXTURE_2D,Xt,U,lt[0].width,lt[0].height);for(let ct=0,te=lt.length;ct<te;ct++)K=lt[ct],ht?Tt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,K.width,K.height,gt,Lt,K.data):e.texImage2D(n.TEXTURE_2D,ct,U,K.width,K.height,0,gt,Lt,K.data);A.generateMipmaps=!1}else ht?(Mt&&e.texStorage2D(n.TEXTURE_2D,Xt,U,et.width,et.height),Tt&&mt(A,et,gt,Lt)):e.texImage2D(n.TEXTURE_2D,0,U,et.width,et.height,0,gt,Lt,et.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ht&&Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Xt,U,lt[0].width,lt[0].height,et.depth);for(let ct=0,te=lt.length;ct<te;ct++)if(K=lt[ct],A.format!==Vi)if(gt!==null)if(ht){if(Tt)if(A.layerUpdates.size>0){let Ft=ph(K.width,K.height,A.format,A.type);for(let wt of A.layerUpdates){let ee=K.data.subarray(wt*Ft/K.data.BYTES_PER_ELEMENT,(wt+1)*Ft/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,wt,K.width,K.height,1,gt,ee)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,K.width,K.height,et.depth,gt,K.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,U,K.width,K.height,et.depth,0,K.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Tt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,K.width,K.height,et.depth,gt,Lt,K.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,U,K.width,K.height,et.depth,0,gt,Lt,K.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ht&&Mt&&e.texStorage2D(n.TEXTURE_2D,Xt,U,lt[0].width,lt[0].height);for(let ct=0,te=lt.length;ct<te;ct++)K=lt[ct],A.format!==Vi?gt!==null?ht?Tt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,K.width,K.height,gt,K.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,U,K.width,K.height,0,K.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Tt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,K.width,K.height,gt,Lt,K.data):e.texImage2D(n.TEXTURE_2D,ct,U,K.width,K.height,0,gt,Lt,K.data)}else if(A.isDataArrayTexture)if(ht){if(Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Xt,U,et.width,et.height,et.depth),Tt)if(A.layerUpdates.size>0){let ct=ph(et.width,et.height,A.format,A.type);for(let te of A.layerUpdates){let Ft=et.data.subarray(te*ct/et.data.BYTES_PER_ELEMENT,(te+1)*ct/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,et.width,et.height,1,gt,Lt,Ft)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,gt,Lt,et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,U,et.width,et.height,et.depth,0,gt,Lt,et.data);else if(A.isData3DTexture)ht?(Mt&&e.texStorage3D(n.TEXTURE_3D,Xt,U,et.width,et.height,et.depth),Tt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,gt,Lt,et.data)):e.texImage3D(n.TEXTURE_3D,0,U,et.width,et.height,et.depth,0,gt,Lt,et.data);else if(A.isFramebufferTexture){if(Mt)if(ht)e.texStorage2D(n.TEXTURE_2D,Xt,U,et.width,et.height);else{let ct=et.width,te=et.height;for(let Ft=0;Ft<Xt;Ft++)e.texImage2D(n.TEXTURE_2D,Ft,U,ct,te,0,gt,Lt,null),ct>>=1,te>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ct=n.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==ct){ct.appendChild(et),h.add(A),ct.onpaint=ee=>{let ze=ee.changedElements;for(let Li of h)ze.includes(Li.image)&&(Li.needsUpdate=!0)},ct.requestPaint();return}let te;try{te=ct.getElementImageDefaultSize(et)}catch(ee){if(ee.name!=="InvalidStateError")throw ee;ct.requestPaint();return}let Ft=Math.ceil(te.width),wt=Math.ceil(te.height);if(Ft===0||wt===0)return;(Mt||I.__width!==Ft||I.__height!==wt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ft,wt,0,n.RGBA,n.UNSIGNED_BYTE,null),I.__width=Ft,I.__height=wt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,et,{width:Ft,height:wt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(lt.length>0){if(ht&&Mt){let ct=Jt(lt[0]);e.texStorage2D(n.TEXTURE_2D,Xt,U,ct.width,ct.height)}for(let ct=0,te=lt.length;ct<te;ct++)K=lt[ct],ht?Tt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,gt,Lt,K):e.texImage2D(n.TEXTURE_2D,ct,U,gt,Lt,K);A.generateMipmaps=!1}else if(ht){if(Mt){let ct=Jt(et);e.texStorage2D(n.TEXTURE_2D,Xt,U,ct.width,ct.height)}Tt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,gt,Lt,et)}else e.texImage2D(n.TEXTURE_2D,0,U,gt,Lt,et);v(A)&&A.mipmapsAutoUpdate===!0&&_(ot),xt.__version=ft.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Ct(I,A,k){if(A.image.length!==6)return;let ot=fe(I,A),st=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+k);let ft=i.get(st);if(st.version!==ft.__version||ot===!0){e.activeTexture(n.TEXTURE0+k);let xt=de.getPrimaries(de.workingColorSpace),tt=A.colorSpace===vn?null:de.getPrimaries(A.colorSpace),et=A.colorSpace===vn||xt===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let gt=A.isCompressedTexture||A.image[0].isCompressedTexture,Lt=A.image[0]&&A.image[0].isDataTexture,U=[];for(let wt=0;wt<6;wt++)!gt&&!Lt?U[wt]=b(A.image[wt],!0,s.maxCubemapSize):U[wt]=Lt?A.image[wt].image:A.image[wt],U[wt]=kt(A,U[wt]);let K=U[0],lt=r.convert(A.format,A.colorSpace),ht=r.convert(A.type),Mt=M(A.internalFormat,lt,ht,A.normalized,A.colorSpace),Tt=A.isVideoTexture!==!0,Xt=ft.__version===void 0||ot===!0,ct=st.dataReady,te=S(A,K);re(n.TEXTURE_CUBE_MAP,A);let Ft;if(A.isDepthTexture){if(Mt=p(A.format===tn,A.type),Xt)if(Tt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Mt,K.width,K.height);else for(let wt=0;wt<6;wt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Mt,K.width,K.height,0,lt,ht,null)}else if(gt){Tt&&Xt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,te,Mt,K.width,K.height);for(let wt=0;wt<6;wt++){Ft=U[wt].mipmaps;for(let ee=0;ee<Ft.length;ee++){let ze=Ft[ee];A.format!==Vi?lt!==null?Tt?ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ee,0,0,ze.width,ze.height,lt,ze.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ee,Mt,ze.width,ze.height,0,ze.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ee,0,0,ze.width,ze.height,lt,ht,ze.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ee,Mt,ze.width,ze.height,0,lt,ht,ze.data)}}}else{if(Ft=A.mipmaps,Tt&&Xt){Ft.length>0&&te++;let wt=Jt(U[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,te,Mt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Lt){Tt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,U[wt].width,U[wt].height,lt,ht,U[wt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Mt,U[wt].width,U[wt].height,0,lt,ht,U[wt].data);for(let ee=0;ee<Ft.length;ee++){let Li=Ft[ee].image[wt].image;Tt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ee+1,0,0,Li.width,Li.height,lt,ht,Li.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ee+1,Mt,Li.width,Li.height,0,lt,ht,Li.data)}}else{Tt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,lt,ht,U[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Mt,lt,ht,U[wt]);for(let ee=0;ee<Ft.length;ee++){let ze=Ft[ee];Tt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ee+1,0,0,lt,ht,ze.image[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ee+1,Mt,lt,ht,ze.image[wt])}}}v(A)&&A.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),ft.__version=st.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function yt(I,A,k,ot,st,ft){let xt=r.convert(k.format,k.colorSpace),tt=r.convert(k.type),et=M(k.internalFormat,xt,tt,k.normalized,k.colorSpace),gt=i.get(A),Lt=i.get(k);if(Lt.__renderTarget=A,!gt.__hasExternalTextures){let U=Math.max(1,A.width>>ft),K=Math.max(1,A.height>>ft);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,ft,et,U,K,A.depth,0,xt,tt,null):e.texImage2D(st,ft,et,U,K,0,xt,tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),dt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,st,Lt.__webglTexture,0,Me(A)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ot,st,Lt.__webglTexture,ft),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Qt(I,A,k){if(n.bindRenderbuffer(n.RENDERBUFFER,I),A.depthBuffer){let ot=A.depthTexture,st=ot&&ot.isDepthTexture?ot.type:null,ft=p(A.stencilBuffer,st),xt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;dt(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me(A),ft,A.width,A.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me(A),ft,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ft,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,I)}else{let ot=A.textures;for(let st=0;st<ot.length;st++){let ft=ot[st],xt=r.convert(ft.format,ft.colorSpace),tt=r.convert(ft.type),et=M(ft.internalFormat,xt,tt,ft.normalized,ft.colorSpace);dt(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me(A),et,A.width,A.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me(A),et,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,et,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ot(I,A,k){let ot=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=i.get(A.depthTexture);st.__renderTarget=A;let ft=ot?A.depthTexture.image[0]:A.depthTexture.image;(!st.__webglTexture||ft.width!==A.width||ft.height!==A.height)&&(ft.width=A.width,ft.height=A.height,A.depthTexture.needsUpdate=!0),ot?Et(A.depthTexture,0):bt(A.depthTexture,0);let xt=st.__webglTexture,tt=Me(A),et=ot?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,gt=A.depthTexture.format===tn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Zi)dt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,et,xt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,gt,et,xt,0);else if(A.depthTexture.format===tn)dt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,et,xt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,gt,et,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(I){let A=i.get(I),k=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let ot=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ot){let st=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ot.removeEventListener("dispose",st)};ot.addEventListener("dispose",st),A.__depthDisposeCallback=st}A.__boundDepthTexture=ot}if(I.depthTexture&&!A.__autoAllocateDepthBuffer)if(k)for(let ot=0;ot<6;ot++)Ot(A.__webglFramebuffer[ot],I,ot);else I.texture.mipmaps.length>0?Ot(A.__webglFramebuffer[0],I,0):Ot(A.__webglFramebuffer,I,0);else if(k){A.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ot]),A.__webglDepthbuffer[ot]===void 0)A.__webglDepthbuffer[ot]=n.createRenderbuffer(),Qt(A.__webglDepthbuffer[ot],I,!1);else{let st=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=A.__webglDepthbuffer[ot];n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,ft)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Qt(A.__webglDepthbuffer,I,!1);else{let st=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,ft)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function he(I,A,k){let ot=i.get(I);A!==void 0&&yt(ot.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&ae(I)}function ge(I){let A=I.texture,k=i.get(I),ot=i.get(A);I.addEventListener("dispose",O),D(I);let st=I.textures,ft=I.isWebGLCubeRenderTarget===!0,xt=st.length>1;if(xt||(ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture()),ot.__version=A.version,a.memory.textures++),ft){k.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(A.mipmaps.length>0){k.__webglFramebuffer[tt]=[];for(let et=0;et<A.mipmaps.length;et++)k.__webglFramebuffer[tt][et]=n.createFramebuffer()}else k.__webglFramebuffer[tt]=n.createFramebuffer()}else{if(A.mipmaps.length>0){k.__webglFramebuffer=[];for(let tt=0;tt<A.mipmaps.length;tt++)k.__webglFramebuffer[tt]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(xt)for(let tt=0,et=st.length;tt<et;tt++){let gt=i.get(st[tt]);gt.__webglTexture===void 0&&(gt.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&dt(I)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let tt=0;tt<st.length;tt++){let et=st[tt];k.__webglColorRenderbuffer[tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[tt]);let gt=r.convert(et.format,et.colorSpace),Lt=r.convert(et.type),U=M(et.internalFormat,gt,Lt,et.normalized,et.colorSpace,I.isXRRenderTarget===!0),K=Me(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,U,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,k.__webglColorRenderbuffer[tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Qt(k.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ft){e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture),re(n.TEXTURE_CUBE_MAP,A);for(let tt=0;tt<6;tt++)if(A.mipmaps.length>0)for(let et=0;et<A.mipmaps.length;et++)yt(k.__webglFramebuffer[tt][et],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else yt(k.__webglFramebuffer[tt],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);v(A)?_(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let tt=0,et=st.length;tt<et;tt++){let gt=st[tt],Lt=i.get(gt),U=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(U=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(U,Lt.__webglTexture),re(U,gt),yt(k.__webglFramebuffer,I,gt,n.COLOR_ATTACHMENT0+tt,U,0),v(gt)&&_(U)}e.unbindTexture()}else{let tt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(tt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(tt,ot.__webglTexture),re(tt,A),A.mipmaps.length>0)for(let et=0;et<A.mipmaps.length;et++)yt(k.__webglFramebuffer[et],I,A,n.COLOR_ATTACHMENT0,tt,et);else yt(k.__webglFramebuffer,I,A,n.COLOR_ATTACHMENT0,tt,0);v(A)?_(tt):A.mipmaps.length>0&&n.texParameteri(tt,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&ae(I)}function H(I){let A=I.textures;for(let k=0,ot=A.length;k<ot;k++){let st=A[k];if(v(st)&&st.mipmapsAutoUpdate===!0){let ft=w(I),xt=i.get(st).__webglTexture;e.bindTexture(ft,xt),_(ft),e.unbindTexture()}}}let Be=[];function oe(I){if(I.samples>0){if(dt(I)===!1){let A=I.textures,k=I.width,ot=I.height,st=n.COLOR_BUFFER_BIT,ft=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=i.get(I),tt=A.length>1;if(tt)for(let gt=0;gt<A.length;gt++)e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let gt=0;gt<A.length;gt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xt.__webglColorRenderbuffer[gt]);let Lt=i.get(A[gt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Lt,0)}n.blitFramebuffer(0,0,k,ot,0,0,k,ot,st,n.NEAREST),l===!0&&(Be.length=0,Be.push(n.COLOR_ATTACHMENT0+gt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Be.push(ft),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Be))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),tt)for(let gt=0;gt<A.length;gt++){e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,xt.__webglColorRenderbuffer[gt]);let Lt=i.get(A[gt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,Lt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let A=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Me(I){return Math.min(s.maxSamples,I.samples)}function dt(I){let A=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function De(I){let A=a.render.frame;d.get(I)!==A&&(d.set(I,A),I.update())}function kt(I,A){let k=I.colorSpace,ot=I.format,st=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||k!==or&&k!==vn&&(de.getTransfer(k)===ve?(ot!==Vi||st!==xi)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",k)),A}function Jt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Yt,this.resetTextureUnits=rt,this.getTextureUnits=pt,this.setTextureUnits=Rt,this.setTexture2D=bt,this.setTexture2DArray=It,this.setTexture3D=zt,this.setTextureCube=Et,this.rebindTextures=he,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=dt,this.dispose=V}function N_(n,t){function e(i,s=vn){let r,a=de.getTransfer(s);if(i===xi)return n.UNSIGNED_BYTE;if(i===Lo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Do)return n.UNSIGNED_SHORT_5_5_5_1;if(i===th)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===eh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Qc)return n.BYTE;if(i===jc)return n.SHORT;if(i===Hs)return n.UNSIGNED_SHORT;if(i===Io)return n.INT;if(i===Gi)return n.UNSIGNED_INT;if(i===Ei)return n.FLOAT;if(i===Ue)return n.HALF_FLOAT;if(i===ih)return n.ALPHA;if(i===nh)return n.RGB;if(i===Vi)return n.RGBA;if(i===Zi)return n.DEPTH_COMPONENT;if(i===tn)return n.DEPTH_STENCIL;if(i===No)return n.RED;if(i===Uo)return n.RED_INTEGER;if(i===On)return n.RG;if(i===Fo)return n.RG_INTEGER;if(i===Oo)return n.RGBA_INTEGER;if(i===Wr||i===Xr||i===qr||i===Yr)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bo||i===zo||i===Ho||i===Go)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Bo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ho)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vo||i===ko||i===Wo||i===Xo||i===qo||i===$r||i===Yo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Vo||i===ko)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Wo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Xo)return r.COMPRESSED_R11_EAC;if(i===qo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===$r)return r.COMPRESSED_RG11_EAC;if(i===Yo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===$o||i===Zo||i===Jo||i===Ko||i===Qo||i===jo||i===tl||i===el||i===il||i===nl||i===sl||i===rl||i===al||i===ol)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===$o)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ko)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===el)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===il)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===al)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ol)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ll||i===cl||i===hl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ll)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ul||i===dl||i===Zr||i===fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ul)return r.COMPRESSED_RED_RGTC1_EXT;if(i===dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ss?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var U_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F_=`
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

}`,Ch=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Er(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new be({vertexShader:U_,fragmentShader:F_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new di(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ph=class extends Ji{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,h=null,u=null,f=null,m=null,y=typeof XRWebGLBinding<"u",g=new Ch,x={},b=e.getContextAttributes(),v=null,_=null,w=[],M=[],p=new nt,S=null,D=null,P=new Ze;P.viewport=new ye;let B=new Ze;B.viewport=new ye;let O=[P,B],F=new Ro,G=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let bt=w[j];return bt===void 0&&(bt=new Ps,w[j]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function(j){let bt=w[j];return bt===void 0&&(bt=new Ps,w[j]=bt),bt.getGripSpace()},this.getHand=function(j){let bt=w[j];return bt===void 0&&(bt=new Ps,w[j]=bt),bt.getHandSpace()};function J(j){let bt=M.indexOf(j.inputSource);if(bt===-1)return;let It=w[bt];It!==void 0&&(It.update(j.inputSource,j.frame,c||a),It.dispatchEvent({type:j.type,data:j.inputSource}))}function X(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",it);for(let j=0;j<w.length;j++){let bt=M[j];bt!==null&&(M[j]=null,w[j].disconnect(bt))}G=null,V=null,g.reset();for(let j in x)delete x[j];if(t.setRenderTarget(v),f=null,u=null,h=null,s=null,_=null,Yt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(p.width,p.height,!1),D!==null){let j=D.camera;j.fov=D.fov,j.zoom=D.zoom,j.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",X),s.addEventListener("inputsourceschange",it),b.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,zt=null,Et=null;b.depth&&(Et=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=b.stencil?tn:Zi,zt=b.stencil?ss:Gi);let Ht={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Ht),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Pe(u.textureWidth,u.textureHeight,{format:Vi,type:xi,depthTexture:new pn(u.textureWidth,u.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let It={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,It),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Pe(f.framebufferWidth,f.framebufferHeight,{format:Vi,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Yt.setContext(s),Yt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function it(j){for(let bt=0;bt<j.removed.length;bt++){let It=j.removed[bt],zt=M.indexOf(It);zt>=0&&(M[zt]=null,w[zt].disconnect(It))}for(let bt=0;bt<j.added.length;bt++){let It=j.added[bt],zt=M.indexOf(It);if(zt===-1){for(let Ht=0;Ht<w.length;Ht++)if(Ht>=M.length){M.push(It),zt=Ht;break}else if(M[Ht]===null){M[Ht]=It,zt=Ht;break}if(zt===-1)break}let Et=w[zt];Et&&Et.connect(It)}}function Y(j,bt){bt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(bt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let bt=j.near,It=j.far;g.texture!==null&&(g.depthNear>0&&(bt=g.depthNear),g.depthFar>0&&(It=g.depthFar)),F.near=B.near=P.near=bt,F.far=B.far=P.far=It,(G!==F.near||V!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),G=F.near,V=F.far),F.layers.mask=j.layers.mask|6,P.layers.mask=F.layers.mask&-5,B.layers.mask=F.layers.mask&-3;let zt=j.parent,Et=F.cameras;Y(F,zt);for(let Ht=0;Ht<Et.length;Ht++)Y(Et[Ht],zt);F.projectionMatrix.copy(P.projectionMatrix),F.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&j.isPerspectiveCamera&&(D={camera:j,fov:j.fov,zoom:j.zoom}),rt(j,F,zt)};function rt(j,bt,It){It===null?j.matrix.copy(bt.matrixWorld):(j.matrix.copy(It.matrixWorld),j.matrix.invert(),j.matrix.multiply(bt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(bt.projectionMatrix),j.projectionMatrixInverse.copy(bt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=to*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(j){return x[j]};let pt=null;function Rt(j,bt){if(d=bt.getViewerPose(c||a),m=bt,d!==null){let It=d.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let zt=!1;It.length!==F.cameras.length&&(F.cameras.length=0,zt=!0);for(let Vt=0;Vt<It.length;Vt++){let re=It[Vt],fe=null;if(f!==null)fe=f.getViewport(re);else{let mt=h.getViewSubImage(u,re);fe=mt.viewport,Vt===0&&(t.setRenderTargetTextures(_,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(_))}let at=O[Vt];at===void 0&&(at=new Ze,at.layers.enable(Vt),at.viewport=new ye,O[Vt]=at),at.matrix.fromArray(re.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(re.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(fe.x,fe.y,fe.width,fe.height),Vt===0&&(F.matrix.copy(at.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),zt===!0&&F.cameras.push(at)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=i.getBinding();let Vt=h.getDepthInformation(It[0]);Vt&&Vt.isValid&&Vt.texture&&g.init(Vt,s.renderState)}if(Et&&Et.includes("camera-access")&&y){t.state.unbindTexture(),h=i.getBinding();for(let Vt=0;Vt<It.length;Vt++){let re=It[Vt].camera;if(re){let fe=x[re];fe||(fe=new Er,x[re]=fe);let at=h.getCameraImage(re);fe.sourceTexture=at}}}}for(let It=0;It<w.length;It++){let zt=M[It],Et=w[It];zt!==null&&Et!==void 0&&Et.update(zt,bt,c||a)}pt&&pt(j,bt),bt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:bt}),m=null}let Yt=new ef;Yt.setAnimationLoop(Rt),this.setAnimationLoop=function(j){pt=j},this.dispose=function(){}}},O_=new ne,df=new Zt;df.set(-1,0,0,0,1,0,0,0,1);function B_(n,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,uh(n)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,b,v,_){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),h(g,x)):x.isMeshPhongMaterial?(r(g,x),d(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),u(g,x),x.isMeshPhysicalMaterial&&f(g,x,_)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),y(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,b,v):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===Qe&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===Qe&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let b=t.get(x),v=b.envMap,_=b.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(O_.makeRotationFromEuler(_)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(df),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,b,v){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*b,g.scale.value=v*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function d(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function h(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function u(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function f(g,x,b){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Qe&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function y(g,x){let b=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function z_(n,t,e,i){let s={},r={};function a(b,v){let _=v.program;i.uniformBlockBinding(b,_,s[b.id])}function o(b,v){let _=s[b.id];_===void 0&&(m(b),_=l(b),s[b.id]=_,b.addEventListener("dispose",g));let w=v.program;i.updateUBOMapping(b,w);let M=t.render.frame;r[b.id]!==M&&(c(b),r[b.id]=M)}function l(b){let v=n.createBuffer(),_=b.__size,w=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,_,w),n.bindBuffer(n.UNIFORM_BUFFER,null),v}function c(b){let v=s[b.id],_=b.uniforms,w=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let M=0,p=_.length;M<p;M++){let S=_[M];if(Array.isArray(S))for(let D=0,P=S.length;D<P;D++)d(S[D],M,D,w);else d(S,M,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(b,v,_,w){if(u(b,v,_,w)===!0){let M=b.__offset,p=b.value;if(Array.isArray(p)){let S=0;for(let D=0;D<p.length;D++){let P=p[D],B=y(P,!0);h(P,b.__data,S),S+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else h(p,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,b.__data)}}function h(b,v,_){typeof b=="number"||typeof b=="boolean"?v[_]=b:b.isMatrix3?(v[_]=b.elements[0],v[_+1]=b.elements[1],v[_+2]=b.elements[2],v[_+3]=0,v[_+4]=b.elements[3],v[_+5]=b.elements[4],v[_+6]=b.elements[5],v[_+7]=0,v[_+8]=b.elements[6],v[_+9]=b.elements[7],v[_+10]=b.elements[8],v[_+11]=0):ArrayBuffer.isView(b)?v.set(b.subarray(0,v.length-_),_):b.toArray(v,_)}function u(b,v,_,w){let M=b.value,p=v+"_"+_;if(Array.isArray(M)){w[p]===void 0&&(w[p]=[]);let S=w[p],D=!1;for(let P=0;P<M.length;P++)f(M[P],S,P)===!0&&(D=!0);return D}return f(M,w,p)}function f(b,v,_){if(v[_]===void 0)return typeof b=="number"||typeof b=="boolean"?v[_]=b:ArrayBuffer.isView(b)?v[_]=b.slice():v[_]=b.clone(),!0;{let w=v[_];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return v[_]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(w.equals(b)===!1)return w.copy(b),!0}}return!1}function m(b){let v=b.uniforms,_=0,w=16;for(let p=0,S=v.length;p<S;p++){let D=Array.isArray(v[p])?v[p]:[v[p]];for(let P=0,B=D.length;P<B;P++){let O=D[P],F=Array.isArray(O.value)?O.value:[O.value],G=Array.isArray(v[p])||Array.isArray(O.value),V=_;for(let X=0,it=F.length;X<it;X++){let Y=F[X],rt=y(Y,G),pt=_%w,Rt=pt%rt.boundary,Yt=pt+Rt;_+=Rt,Yt!==0&&w-Yt<rt.storage&&(_+=w-Yt),X===0&&(V=_),_+=rt.storage}let J=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new J((_-V)/Float32Array.BYTES_PER_ELEMENT),O.__offset=V}}let M=_%w;return M>0&&(_+=w-M),b.__size=_,b.__cache={},this}function y(b,v){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=16,_.storage=48):b.isMatrix4?(_.boundary=16,_.storage=64):b.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(_.boundary=16,_.storage=b.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",b),v===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(b){let v=b.target;v.removeEventListener("dispose",g),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function x(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:x}}var H_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),nn=null;function G_(){return nn===null&&(nn=new Qn(H_,16,16,On,Ue),nn.name="DFG_LUT",nn.minFilter=Ke,nn.magFilter=Ke,nn.wrapS=$i,nn.wrapT=$i,nn.generateMipmaps=!1,nn.needsUpdate=!0),nn}var Ml=class{constructor(t={}){let{canvas:e=vd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=xi}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let y=f,g=new Set([Oo,Fo,Uo]),x=new Set([xi,Gi,Hs,ss,Lo,Do]),b=new Uint32Array(4),v=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,p=[],S=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,B=!1,O=null,F=null,G=null,V=null;this._outputColorSpace=ni;let J=0,X=0,it=null,Y=-1,rt=null,pt=new ye,Rt=new ye,Yt=null,j=new Pt(0),bt=0,It=e.width,zt=e.height,Et=1,Ht=null,Ae=null,Vt=new ye(0,0,It,zt),re=new ye(0,0,It,zt),fe=!1,at=new In,mt=new ro,ut=!1,Ct=!1,yt=new ne,Qt=new N,Ot=new ye,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function ge(){return it===null?Et:1}let H=i;function Be(C,z){return e.getContext(C,z)}let oe,Me,dt,De,kt,Jt,I,A,k,ot,st,ft,xt,tt,et,gt,Lt,U,K,lt,ht,Mt,Tt;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",wt,!1),H===null){let z="webgl2";if(H=Be(z,C),H===null)throw Be(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(C){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Wt("WebGLRenderer: "+C.message),C}function Xt(){oe=new Q0(H),oe.init(),ht=new N_(H,oe),Me=new G0(H,oe,t,ht),dt=new L_(H,oe),Me.reversedDepthBuffer&&u&&dt.buffers.depth.setReversed(!0),F=H.createFramebuffer(),G=H.createFramebuffer(),V=H.createFramebuffer(),De=new ex(H),kt=new __,Jt=new D_(H,oe,dt,kt,Me,ht,De),I=new K0(P),A=new tm(H),Mt=new z0(H,A),k=new j0(H,A,De,Mt),ot=new nx(H,k,A,Mt,De),U=new ix(H,Me,Jt),et=new V0(kt),st=new x_(P,I,oe,Me,Mt,et),ft=new B_(P,kt),xt=new y_,tt=new w_(oe),Lt=new B0(P,I,dt,ot,m,l),gt=new I_(P,ot,Me),Tt=new z_(H,De,Me,dt),K=new H0(H,oe,De),lt=new tx(H,oe,De),De.programs=st.programs,P.capabilities=Me,P.extensions=oe,P.properties=kt,P.renderLists=xt,P.shadowMap=gt,P.state=dt,P.info=De}y!==xi&&(D=new rx(y,e.width,e.height,o,s,r));let ct=new Ph(P,H);this.xr=ct,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let C=oe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=oe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Et},this.setPixelRatio=function(C){C===void 0||C===Et||(Et=C,this.setSize(It,zt,!1))},this.getSize=function(C){return C.set(It,zt)},this.setSize=function(C,z,Z=!0){if(ct.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}It=C,zt=z,e.width=Math.floor(C*Et),e.height=Math.floor(z*Et),Z===!0&&(e.style.width=C+"px",e.style.height=z+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(It*Et,zt*Et).floor()},this.setDrawingBufferSize=function(C,z,Z){It=C,zt=z,Et=Z,e.width=Math.floor(C*Z),e.height=Math.floor(z*Z),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,C,z)},this.setEffects=function(C){if(y===xi){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let z=0;z<C.length;z++)if(C[z].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(pt)},this.getViewport=function(C){return C.copy(Vt)},this.setViewport=function(C,z,Z,W){C.isVector4?Vt.set(C.x,C.y,C.z,C.w):Vt.set(C,z,Z,W),dt.viewport(pt.copy(Vt).multiplyScalar(ge()).round())},this.getScissor=function(C){return C.copy(re)},this.setScissor=function(C,z,Z,W){C.isVector4?re.set(C.x,C.y,C.z,C.w):re.set(C,z,Z,W),dt.scissor(Rt.copy(re).multiplyScalar(ge()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(C){dt.setScissorTest(fe=C)},this.setOpaqueSort=function(C){Ht=C},this.setTransparentSort=function(C){Ae=C},this.getClearColor=function(C){return C.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(C=!0,z=!0,Z=!0){let W=0;if(C){let q=!1;if(it!==null){let _t=it.texture.format;q=g.has(_t)}if(q){let _t=it.texture.type,Dt=x.has(_t),vt=Lt.getClearColor(),At=Lt.getClearAlpha(),Bt=vt.r,$t=vt.g,ue=vt.b;Dt?(b[0]=Bt,b[1]=$t,b[2]=ue,b[3]=At,H.clearBufferuiv(H.COLOR,0,b)):(v[0]=Bt,v[1]=$t,v[2]=ue,v[3]=At,H.clearBufferiv(H.COLOR,0,v))}else W|=H.COLOR_BUFFER_BIT}z&&(W|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&H.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),O=C},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),D!==null&&D.dispose(),Lt.dispose(),xt.dispose(),tt.dispose(),Jt.dispose(),kt.dispose(),I.dispose(),ot.dispose(),k.dispose(),Mt.dispose(),Tt.dispose(),st.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",qh),ct.removeEventListener("sessionend",Yh),Vn.stop()};function te(C){C.preventDefault(),hr("WebGLRenderer: Context Lost."),B=!0}function Ft(){hr("WebGLRenderer: Context Restored."),B=!1;let C=De.autoReset,z=gt.enabled,Z=gt.autoUpdate,W=gt.needsUpdate,q=gt.type;Xt(),De.autoReset=C,gt.enabled=z,gt.autoUpdate=Z,gt.needsUpdate=W,gt.type=q}function wt(C){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ee(C){let z=C.target;z.removeEventListener("dispose",ee),ze(z)}function ze(C){Li(C),kt.remove(C)}function Li(C){let z=kt.get(C).programs;z!==void 0&&(z.forEach(function(Z){st.releaseProgram(Z)}),(C.isShaderMaterial||C.isNodeMaterial)&&st.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,Z,W,q,_t){z===null&&(z=ae);let Dt=q.isMesh&&q.matrixWorld.determinantAffine()<0,vt=Hf(C,z,Z,W,q);dt.setMaterial(W,Dt);let At=Z.index,Bt=1;if(W.wireframe===!0){if(At=k.getWireframeAttribute(Z),At===void 0)return;Bt=2}let $t=Z.drawRange,ue=Z.attributes.position,Ut=$t.start*Bt,le=($t.start+$t.count)*Bt;_t!==null&&(Ut=Math.max(Ut,_t.start*Bt),le=Math.min(le,(_t.start+_t.count)*Bt)),At!==null?(Ut=Math.max(Ut,0),le=Math.min(le,At.count)):ue!=null&&(Ut=Math.max(Ut,0),le=Math.min(le,ue.count));let Ne=le-Ut;if(Ne<0||Ne===1/0)return;Mt.setup(q,W,vt,Z,At);let Te,Se=K;if(At!==null&&(Te=A.get(At),Se=lt,Se.setIndex(Te)),q.isMesh)W.wireframe===!0?(dt.setLineWidth(W.wireframeLinewidth*ge()),Se.setMode(H.LINES)):Se.setMode(H.TRIANGLES);else if(q.isLine){let je=W.linewidth;je===void 0&&(je=1),dt.setLineWidth(je*ge()),q.isLineSegments?Se.setMode(H.LINES):q.isLineLoop?Se.setMode(H.LINE_LOOP):Se.setMode(H.LINE_STRIP)}else q.isPoints?Se.setMode(H.POINTS):q.isSprite&&Se.setMode(H.TRIANGLES);if(q.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))Se.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let je=q._multiDrawStarts,Nt=q._multiDrawCounts,li=q._multiDrawCount,xe=At?A.get(At).bytesPerElement:1,kn=kt.get(W).currentProgram.getUniforms();for(let ti=0;ti<li;ti++)kn.setValue(H,"_gl_DrawID",ti),Se.render(je[ti]/xe,Nt[ti])}else if(q.isInstancedMesh)Se.renderInstances(Ut,Ne,q.count);else if(Z.isInstancedBufferGeometry){let je=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Nt=Math.min(Z.instanceCount,je);Se.renderInstances(Ut,Ne,Nt)}else Se.render(Ut,Ne)};function Xh(C,z,Z,W){O!==null&&C.isNodeMaterial&&O.setObject(W,C),ut===!0&&et.setState(C,Z,!1),C.transparent===!0&&C.side===bi&&C.forceSinglePass===!1?(C.side=Qe,C.needsUpdate=!0,Ys(C,z,W),C.side=ji,C.needsUpdate=!0,Ys(C,z,W),C.side=bi):Ys(C,z,W)}this.compile=function(C,z,Z=null){Z===null&&(Z=C),O!==null&&O.renderStart(C,z,Z),M=tt.get(Z),M.init(z),S.push(M),Z.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),C!==Z&&C.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),Ct=this.localClippingEnabled,ut=et.init(this.clippingPlanes,Ct),ut===!0&&et.setGlobalState(this.clippingPlanes,z),O!==null&&gt.render(M.state.shadowsArray,Z,z);let W=new Set;return C.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let _t=q.material;if(_t)if(Array.isArray(_t))for(let Dt=0;Dt<_t.length;Dt++){let vt=_t[Dt];Xh(vt,Z,z,q),W.add(vt)}else Xh(_t,Z,z,q),W.add(_t)}),M=S.pop(),O!==null&&O.renderEnd(),W},this.compileAsync=function(C,z,Z=null){let W=this.compile(C,z,Z);return new Promise(q=>{function _t(){if(W.forEach(function(Dt){let At=kt.get(Dt).currentProgram;(At===void 0||At.isReady())&&W.delete(Dt)}),W.size===0){q(C);return}setTimeout(_t,10)}oe.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Zl=null;function Bf(C){Zl&&Zl(C)}function qh(){Vn.stop()}function Yh(){Vn.start()}let Vn=new ef;Vn.setAnimationLoop(Bf),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(C){Zl=C,ct.setAnimationLoop(C),C===null?Vn.stop():Vn.start()},ct.addEventListener("sessionstart",qh),ct.addEventListener("sessionend",Yh),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;O!==null&&O.renderStart(C,z);let Z=ct.enabled===!0&&ct.isPresenting===!0,W=D!==null&&(it===null||Z)&&D.begin(P,it);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(z),z=ct.getCamera()),C.isScene===!0&&C.onBeforeRender(P,C,z,it),M=tt.get(C,S.length),M.init(z),M.state.textureUnits=Jt.getTextureUnits(),S.push(M),yt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?mt.setFromArrayCamera(z):at.setFromProjectionMatrix(yt,Ri,z.reversedDepth),Ct=this.localClippingEnabled,ut=et.init(this.clippingPlanes,Ct),w=xt.get(C,p.length),w.init(),p.push(w),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Dt=P.xr.getDepthSensingMesh();Dt!==null&&Jl(Dt,z,-1/0,P.sortObjects)}Jl(C,z,0,P.sortObjects),w.finish(),O!==null&&O.updateLights(M.state.lightsArray),P.sortObjects===!0&&w.sort(Ht,Ae),he=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,he&&Lt.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),ut===!0&&et.beginShadows();let q=M.state.shadowsArray;if(gt.render(q,C,z),ut===!0&&et.endShadows(),(W&&D.hasRenderPass())===!1){let Dt=w.opaque,vt=w.transmissive;if(M.setupLights(),z.isArrayCamera){let At=z.cameras;if(vt.length>0)for(let Bt=0,$t=At.length;Bt<$t;Bt++){let ue=At[Bt];Zh(Dt,vt,C,ue)}he&&Lt.render(C);for(let Bt=0,$t=At.length;Bt<$t;Bt++){let ue=At[Bt];$h(w,C,ue,ue.viewport)}}else vt.length>0&&Zh(Dt,vt,C,z),he&&Lt.render(C),$h(w,C,z)}it!==null&&X===0&&(Jt.updateMultisampleRenderTarget(it),Jt.updateRenderTargetMipmap(it)),W&&D.end(P),C.isScene===!0&&C.onAfterRender(P,C,z),Mt.resetDefaultState(),Y=-1,rt=null,S.pop(),S.length>0?(M=S[S.length-1],Jt.setTextureUnits(M.state.textureUnits),ut===!0&&et.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,p.pop(),p.length>0?w=p[p.length-1]:w=null,O!==null&&O.renderEnd()};function Jl(C,z,Z,W){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)Z=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)M.pushLight(C),C.castShadow&&M.pushShadow(C);else if(C.isSprite){let Dt=z.isArrayCamera?mt:at;if(!C.frustumCulled||C.intersectsFrustum(Dt)){W&&Ot.setFromMatrixPosition(C.matrixWorld).applyMatrix4(yt);let vt=ot.update(C),At=C.material;At.visible&&w.push(C,vt,At,Z,Ot.z,null,z)}}else if(C.isMesh||C.isLine||C.isPoints){let Dt=z.isArrayCamera?mt:at;if(!C.frustumCulled||C.intersectsFrustum(Dt)){let vt=ot.update(C),At=C.material;if(W&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ot.copy(C.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Ot.copy(vt.boundingSphere.center)),Ot.applyMatrix4(C.matrixWorld).applyMatrix4(yt)),Array.isArray(At)){let Bt=vt.groups;for(let $t=0,ue=Bt.length;$t<ue;$t++){let Ut=Bt[$t],le=At[Ut.materialIndex];le&&le.visible&&w.push(C,vt,le,Z,Ot.z,Ut,z)}}else At.visible&&w.push(C,vt,At,Z,Ot.z,null,z)}}}let _t=C.children;for(let Dt=0,vt=_t.length;Dt<vt;Dt++)Jl(_t[Dt],z,Z,W)}function $h(C,z,Z,W){let{opaque:q,transmissive:_t,transparent:Dt}=C;M.setupLightsView(Z),ut===!0&&et.setGlobalState(P.clippingPlanes,Z),W&&dt.viewport(pt.copy(W)),q.length>0&&la(q,z,Z),_t.length>0&&la(_t,z,Z),Dt.length>0&&la(Dt,z,Z),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Zh(C,z,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[W.id]===void 0){let Ut=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[W.id]=new Pe(1,1,{generateMipmaps:!0,type:Ut?Ue:xi,minFilter:_n,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let _t=M.state.transmissionRenderTarget[W.id],Dt=W.viewport||pt;_t.setSize(Dt.z*P.transmissionResolutionScale,Dt.w*P.transmissionResolutionScale);let vt=P.getRenderTarget(),At=P.getActiveCubeFace(),Bt=P.getActiveMipmapLevel();P.setRenderTarget(_t),P.getClearColor(j),bt=P.getClearAlpha(),bt<1&&P.setClearColor(16777215,.5),P.clear(),he&&Lt.render(Z);let $t=P.toneMapping;P.toneMapping=Ii;let ue=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),M.setupLightsView(W),ut===!0&&et.setGlobalState(P.clippingPlanes,W),la(C,Z,W),Jt.updateMultisampleRenderTarget(_t),Jt.updateRenderTargetMipmap(_t),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let le=0,Ne=z.length;le<Ne;le++){let Te=z[le],{object:Se,geometry:je,material:Nt,group:li}=Te;if(Nt.side===bi&&Se.layers.test(W.layers)){let xe=Nt.side;Nt.side=Qe,Nt.needsUpdate=!0,Jh(Se,Z,W,je,Nt,li),Nt.side=xe,Nt.needsUpdate=!0,Ut=!0}}Ut===!0&&(Jt.updateMultisampleRenderTarget(_t),Jt.updateRenderTargetMipmap(_t))}P.setRenderTarget(vt,At,Bt),P.setClearColor(j,bt),ue!==void 0&&(W.viewport=ue),P.toneMapping=$t}function la(C,z,Z){let W=z.isScene===!0?z.overrideMaterial:null;for(let q=0,_t=C.length;q<_t;q++){let Dt=C[q],{object:vt,geometry:At,group:Bt}=Dt,$t=Dt.material;$t.allowOverride===!0&&W!==null&&($t=W),vt.layers.test(Z.layers)&&Jh(vt,z,Z,At,$t,Bt)}}function Jh(C,z,Z,W,q,_t){O!==null&&q.isNodeMaterial&&O.setObject(C,q),C.onBeforeRender(P,z,Z,W,q,_t),C.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(P,z,Z,W,C,_t),q.transparent===!0&&q.side===bi&&q.forceSinglePass===!1?(q.side=Qe,q.needsUpdate=!0,P.renderBufferDirect(Z,z,W,q,C,_t),q.side=ji,q.needsUpdate=!0,P.renderBufferDirect(Z,z,W,q,C,_t),q.side=bi):P.renderBufferDirect(Z,z,W,q,C,_t),C.onAfterRender(P,z,Z,W,q,_t)}function Kh(C){let z=0;for(let Z of C)Z.texture!==null&&z++;return z}function Ys(C,z,Z){z.isScene!==!0&&(z=ae);let W=kt.get(C),q=M.state.lights,_t=M.state.shadowsArray,Dt=q.state.version,vt=st.getParameters(C,q.state,_t,z,Z,M.state.lightProbeGridArray),At=st.getProgramCacheKey(vt),Bt=W.programs;W.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?z.environment:null,W.fog=z.fog;let $t=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;W.envMap=I.get(C.envMap||W.environment,$t),W.envMapRotation=W.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,Bt===void 0&&(C.addEventListener("dispose",ee),Bt=new Map,W.programs=Bt,W.programVariants=new Map);let ue=Bt.get(At);if(ue!==void 0){if(W.currentProgram===ue&&W.lightsStateVersion===Dt)return jh(C,vt),ue}else vt.uniforms=st.getUniforms(C),O!==null&&C.isNodeMaterial&&O.build(C,Z,vt),C.onBeforeCompile(vt,P),ue=st.acquireProgram(vt,At),Bt.set(At,ue),W.uniforms=vt.uniforms;let Ut=W.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ut.clippingPlanes=et.uniform),jh(C,vt),W.needsLights=Vf(C),W.lightsStateVersion=Dt,W.needsLights&&(Ut.ambientLightColor.value=q.state.ambient,Ut.sunLights.value=q.state.sun,Ut.sunLightShadows.value=q.state.sunShadow,Ut.directionalLights.value=q.state.directional,Ut.directionalLightShadows.value=q.state.directionalShadow,Ut.spotLights.value=q.state.spot,Ut.spotLightShadows.value=q.state.spotShadow,Ut.rectAreaLights.value=q.state.rectArea,Ut.ltc_1.value=q.state.rectAreaLTC1,Ut.ltc_2.value=q.state.rectAreaLTC2,Ut.pointLights.value=q.state.point,Ut.pointLightShadows.value=q.state.pointShadow,Ut.hemisphereLights.value=q.state.hemi,Ut.sunShadowMatrix.value=q.state.sunShadowMatrix,Ut.sunShadowCascade.value=q.state.sunShadowCascade,Ut.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ut.spotLightMatrix.value=q.state.spotLightMatrix,Ut.spotLightMap.value=q.state.spotLightMap,Ut.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=Kh(M.state.lightProbeGridArray),W.currentProgram=ue,W.uniformsList=null,ue}function zf(C,z,Z,W,q){let _t=kt.get(C),Dt=_t.currentProgram.id+","+W+","+q,vt=_t.programVariants.get(Dt);return vt===void 0?(vt=Ys(C,z,Z),_t.programVariants.set(Dt,vt)):(_t.currentProgram=vt,_t.uniformsList=null,_t.outputColorSpace=W,_t.toneMapping=q),vt}function Qh(C){if(C.uniformsList===null){let z=C.currentProgram.getUniforms();C.uniformsList=Gs.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function jh(C,z){let Z=kt.get(C);Z.outputColorSpace=z.outputColorSpace,Z.batching=z.batching,Z.batchingColor=z.batchingColor,Z.instancing=z.instancing,Z.instancingColor=z.instancingColor,Z.instancingMorph=z.instancingMorph,Z.skinning=z.skinning,Z.morphTargets=z.morphTargets,Z.morphNormals=z.morphNormals,Z.morphColors=z.morphColors,Z.morphTargetsCount=z.morphTargetsCount,Z.numClippingPlanes=z.numClippingPlanes,Z.numIntersection=z.numClipIntersection,Z.vertexAlphas=z.vertexAlphas,Z.vertexTangents=z.vertexTangents,Z.toneMapping=z.toneMapping}function Hf(C,z,Z,W,q){z.isScene!==!0&&(z=ae),Jt.resetTextureUnits();let _t=z.fog,Dt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?z.environment:null,vt=it===null?P.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:de.workingColorSpace,At=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Bt=I.get(W.envMap||Dt,At),$t=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ue=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ut=!!Z.morphAttributes.position,le=!!Z.morphAttributes.normal,Ne=!!Z.morphAttributes.color,Te=Ii;W.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Te=P.toneMapping);let Se=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,je=Se!==void 0?Se.length:0,Nt=kt.get(W),li=M.state.lights;if(ut===!0&&(Ct===!0||C!==rt)){let Re=C===rt&&W.id===Y;et.setState(W,C,Re)}let xe=!1,kn=!1;W.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==li.state.version||q.isBatchedMesh&&Nt.batching===!1||!q.isBatchedMesh&&Nt.batching===!0||q.isBatchedMesh&&Nt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Nt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Nt.instancing===!1||!q.isInstancedMesh&&Nt.instancing===!0||q.isSkinnedMesh&&Nt.skinning===!1||!q.isSkinnedMesh&&Nt.skinning===!0||q.isInstancedMesh&&Nt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Nt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Nt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Nt.instancingMorph===!1&&q.morphTexture!==null||Nt.envMap!==Bt||W.fog===!0&&Nt.fog!==_t||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==et.numPlanes||Nt.numIntersection!==et.numIntersection)||Nt.vertexAlphas!==$t||Nt.vertexTangents!==ue||Nt.morphTargets!==Ut||Nt.morphNormals!==le||Nt.morphColors!==Ne||Nt.morphTargetsCount!==je||Nt.numLightProbeGrids!==Kh(M.state.lightProbeGridArray)?xe=!0:(Nt.outputColorSpace!==vt||Nt.toneMapping!==Te)&&(kn=!0):(xe=!0,Nt.__version=W.version);let ti=Nt.currentProgram;(xe===!0||kn===!0)&&(ti=kn===!0?zf(W,z,q,vt,Te):Ys(W,z,q),O&&W.isNodeMaterial&&O.onUpdateProgram(W,ti,Nt));let ca=!1,Tn=!1,Wn=!1,me=ti.getUniforms(),$e=Nt.uniforms;if(dt.useProgram(ti.program)&&(ca=!0,Tn=!0,Wn=!0),W.id!==Y&&(Y=W.id,Tn=!0),ca||rt!==C){dt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),me.setValue(H,"projectionMatrix",C.projectionMatrix),me.setValue(H,"viewMatrix",C.matrixWorldInverse);let We=me.map.cameraPosition;We!==void 0&&We.setValue(H,Qt.setFromMatrixPosition(C.matrixWorld)),Me.logarithmicDepthBuffer&&me.setValue(H,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&me.setValue(H,"isOrthographic",C.isOrthographicCamera===!0),rt!==C&&(rt=C,Tn=!0,Wn=!0)}if(Nt.needsLights&&(li.state.sunShadowMap.length>0&&me.setValue(H,"sunShadowMap",li.state.sunShadowMap,Jt),li.state.directionalShadowMap.length>0&&me.setValue(H,"directionalShadowMap",li.state.directionalShadowMap,Jt),li.state.spotShadowMap.length>0&&me.setValue(H,"spotShadowMap",li.state.spotShadowMap,Jt),li.state.pointShadowMap.length>0&&me.setValue(H,"pointShadowMap",li.state.pointShadowMap,Jt)),q.isSkinnedMesh){me.setOptional(H,q,"bindMatrix"),me.setOptional(H,q,"bindMatrixInverse");let Re=q.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),me.setValue(H,"boneTexture",Re.boneTexture,Jt))}q.isBatchedMesh&&(me.setOptional(H,q,"batchingTexture"),me.setValue(H,"batchingTexture",q._matricesTexture,Jt),me.setOptional(H,q,"batchingIdTexture"),me.setValue(H,"batchingIdTexture",q._indirectTexture,Jt),me.setOptional(H,q,"batchingColorTexture"),q._colorsTexture!==null&&me.setValue(H,"batchingColorTexture",q._colorsTexture,Jt));let Di=Z.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&U.update(q,Z,ti),(Tn||Nt.receiveShadow!==q.receiveShadow)&&(Nt.receiveShadow=q.receiveShadow,me.setValue(H,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&z.environment!==null&&($e.envMapIntensity.value=z.environmentIntensity),$e.dfgLUT!==void 0&&($e.dfgLUT.value=G_()),Tn){if(me.setValue(H,"toneMappingExposure",P.toneMappingExposure),Nt.needsLights&&Gf($e,Wn),_t&&W.fog===!0&&ft.refreshFogUniforms($e,_t),ft.refreshMaterialUniforms($e,W,Et,zt,M.state.transmissionRenderTarget[C.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let Re=_,We=0;for(let Xi of M.state.lightProbeGridArray)Xi.texture!==null&&(Re.textures[We]=Xi.texture,Re.min[We]=Xi.boundingBox.min,Re.max[We]=Xi.boundingBox.max,Re.resolution[We]=Xi.resolution,Re.intensity[We]=Xi.intensity,We++);for(let Xi in Re)Re[Xi].length=We;$e.probesSH.value=Re.textures,$e.probesMin.value=Re.min,$e.probesMax.value=Re.max,$e.probesResolution.value=Re.resolution,$e.probesIntensity.value=Re.intensity}Gs.upload(H,Qh(Nt),$e,Jt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Gs.upload(H,Qh(Nt),$e,Jt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&me.setValue(H,"center",q.center),me.setValue(H,"modelViewMatrix",q.modelViewMatrix),me.setValue(H,"normalMatrix",q.normalMatrix),me.setValue(H,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Re=W.uniformsGroups;for(let We=0,Xi=Re.length;We<Xi;We++){let eu=Re[We];Tt.update(eu,ti),Tt.bind(eu,ti)}}return ti}function Gf(C,z){C.ambientLightColor.needsUpdate=z,C.sunLights.needsUpdate=z,C.sunLightShadows.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function Vf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(C,z,Z){let W=kt.get(C);W.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),kt.get(C.texture).__webglTexture=z,kt.get(C.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,z){let Z=kt.get(C);Z.__webglFramebuffer=z,Z.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(C,z=0,Z=0){it=C,J=z,X=Z;let W=null,q=!1,_t=!1;if(C){let vt=kt.get(C);if(vt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(H.FRAMEBUFFER,vt.__webglFramebuffer),pt.copy(C.viewport),Rt.copy(C.scissor),Yt=C.scissorTest,dt.viewport(pt),dt.scissor(Rt),dt.setScissorTest(Yt),Y=-1;return}else if(vt.__webglFramebuffer===void 0)Jt.setupRenderTarget(C);else if(vt.__hasExternalTextures)Jt.rebindTextures(C,kt.get(C.texture).__webglTexture,kt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let $t=C.depthTexture;if(vt.__boundDepthTexture!==$t){if($t!==null&&kt.has($t)&&(C.width!==$t.image.width||C.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(C)}}let At=C.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(_t=!0);let Bt=kt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Bt[z])?W=Bt[z][Z]:W=Bt[z],q=!0):C.samples>0&&Jt.useMultisampledRTT(C)===!1?W=kt.get(C).__webglMultisampledFramebuffer:Array.isArray(Bt)?W=Bt[Z]:W=Bt,pt.copy(C.viewport),Rt.copy(C.scissor),Yt=C.scissorTest}else pt.copy(Vt).multiplyScalar(Et).round(),Rt.copy(re).multiplyScalar(Et).round(),Yt=fe;if(Z!==0&&(W=F),dt.bindFramebuffer(H.FRAMEBUFFER,W)&&dt.drawBuffers(C,W),dt.viewport(pt),dt.scissor(Rt),dt.setScissorTest(Yt),q){let vt=kt.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+z,vt.__webglTexture,Z)}else if(_t){let vt=z;for(let At=0;At<C.textures.length;At++){let Bt=kt.get(C.textures[At]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+At,Bt.__webglTexture,Z,vt)}}else if(C!==null&&Z!==0){let vt=kt.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,vt.__webglTexture,Z)}Y=-1};function tu(C){let z=kt.get(C);return(z.__readFormat!==C.format||z.__readType!==C.type)&&(z.__readFormat=C.format,z.__readType=C.type,z.__formatReadable=Me.textureFormatReadable(C.format),z.__typeReadable=Me.textureTypeReadable(C.type)),z}this.readRenderTargetPixels=function(C,z,Z,W,q,_t,Dt,vt=0){if(!(C&&C.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=kt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Dt!==void 0&&(At=At[Dt]),Array.isArray(At)&&(At=At[0]),At){let Bt=dt.getBoundFramebuffer(H.READ_FRAMEBUFFER);dt.bindFramebuffer(H.READ_FRAMEBUFFER,At);try{let $t=C.textures[vt],ue=$t.format,Ut=$t.type;C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+vt);let le=tu($t);if(le.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(le.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-W&&Z>=0&&Z<=C.height-q&&H.readPixels(z,Z,W,q,ht.convert(ue),ht.convert(Ut),_t)}finally{dt.bindFramebuffer(H.READ_FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(C,z,Z,W,q,_t,Dt,vt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=kt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Dt!==void 0&&(At=At[Dt]),Array.isArray(At)&&(At=At[0]),At)if(z>=0&&z<=C.width-W&&Z>=0&&Z<=C.height-q){let Bt=dt.getBoundFramebuffer(H.READ_FRAMEBUFFER);dt.bindFramebuffer(H.READ_FRAMEBUFFER,At);let $t=C.textures[vt],ue=$t.format,Ut=$t.type;C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+vt);let le=tu($t);if(le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ne=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Ne),H.bufferData(H.PIXEL_PACK_BUFFER,_t.byteLength,H.STREAM_READ),H.readPixels(z,Z,W,q,ht.convert(ue),ht.convert(Ut),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(H.READ_FRAMEBUFFER,Bt);let Te=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Md(H,Te,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Ne),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,_t),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Ne),H.deleteSync(Te),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,z=null,Z=0){let W=Math.pow(2,-Z),q=Math.floor(C.image.width*W),_t=Math.floor(C.image.height*W),Dt=z!==null?z.x:0,vt=z!==null?z.y:0;Jt.setTexture2D(C,0),dt.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,Z,0,0,Dt,vt,q,_t),dt.unbindTexture()},this.copyTextureToTexture=function(C,z,Z=null,W=null,q=0,_t=0){let Dt,vt,At,Bt,$t,ue,Ut,le,Ne,Te=C.isCompressedTexture?C.mipmaps[_t]:C.image;if(Z!==null)Dt=Z.max.x-Z.min.x,vt=Z.max.y-Z.min.y,At=Z.isBox3?Z.max.z-Z.min.z:1,Bt=Z.min.x,$t=Z.min.y,ue=Z.isBox3?Z.min.z:0;else{let me=Math.pow(2,-q);Dt=Math.floor(C.width*me),vt=Math.floor(C.height*me),C.isDataArrayTexture?At=Te.depth:C.isData3DTexture?At=Math.floor(Te.depth*me):At=1,Bt=0,$t=0,ue=0}W!==null?(Ut=W.x,le=W.y,Ne=W.z):(Ut=0,le=0,Ne=0);let Se=ht.convert(z.format),je=ht.convert(z.type),Nt;z.isData3DTexture?(Jt.setTexture3D(z,0),Nt=H.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Jt.setTexture2DArray(z,0),Nt=H.TEXTURE_2D_ARRAY):(Jt.setTexture2D(z,0),Nt=H.TEXTURE_2D),dt.activeTexture(H.TEXTURE0),dt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,z.flipY),dt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),dt.pixelStorei(H.UNPACK_ALIGNMENT,z.unpackAlignment);let li=dt.getParameter(H.UNPACK_ROW_LENGTH),xe=dt.getParameter(H.UNPACK_IMAGE_HEIGHT),kn=dt.getParameter(H.UNPACK_SKIP_PIXELS),ti=dt.getParameter(H.UNPACK_SKIP_ROWS),ca=dt.getParameter(H.UNPACK_SKIP_IMAGES);dt.pixelStorei(H.UNPACK_ROW_LENGTH,Te.width),dt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Te.height),dt.pixelStorei(H.UNPACK_SKIP_PIXELS,Bt),dt.pixelStorei(H.UNPACK_SKIP_ROWS,$t),dt.pixelStorei(H.UNPACK_SKIP_IMAGES,ue);let Tn=C.isDataArrayTexture||C.isData3DTexture,Wn=z.isDataArrayTexture||z.isData3DTexture;if(C.isDepthTexture){let me=kt.get(C),$e=kt.get(z),Di=kt.get(me.__renderTarget),Re=kt.get($e.__renderTarget);dt.bindFramebuffer(H.READ_FRAMEBUFFER,Di.__webglFramebuffer),dt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let We=0;We<At;We++)Tn&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,kt.get(C).__webglTexture,q,ue+We),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,kt.get(z).__webglTexture,_t,Ne+We)),H.blitFramebuffer(Bt,$t,Bt+Dt,$t+vt,Ut,le,Ut+Dt,le+vt,H.DEPTH_BUFFER_BIT,H.NEAREST);dt.bindFramebuffer(H.READ_FRAMEBUFFER,null),dt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(q!==0||C.isRenderTargetTexture||kt.has(C)){let me=kt.get(C),$e=kt.get(z);dt.bindFramebuffer(H.READ_FRAMEBUFFER,G),dt.bindFramebuffer(H.DRAW_FRAMEBUFFER,V);for(let Di=0;Di<At;Di++)Tn?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,me.__webglTexture,q,ue+Di):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,me.__webglTexture,q),Wn?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,$e.__webglTexture,_t,Ne+Di):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,$e.__webglTexture,_t),q!==0?H.blitFramebuffer(Bt,$t,Bt+Dt,$t+vt,Ut,le,Ut+Dt,le+vt,H.COLOR_BUFFER_BIT,H.NEAREST):Wn?H.copyTexSubImage3D(Nt,_t,Ut,le,Ne+Di,Bt,$t,Dt,vt):H.copyTexSubImage2D(Nt,_t,Ut,le,Bt,$t,Dt,vt);dt.bindFramebuffer(H.READ_FRAMEBUFFER,null),dt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Wn?C.isDataTexture||C.isData3DTexture?H.texSubImage3D(Nt,_t,Ut,le,Ne,Dt,vt,At,Se,je,Te.data):z.isCompressedArrayTexture?H.compressedTexSubImage3D(Nt,_t,Ut,le,Ne,Te.width,Te.height,At,Se,Te.data):H.texSubImage3D(Nt,_t,Ut,le,Ne,Dt,vt,At,Se,je,Te):C.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,_t,Ut,le,Dt,vt,Se,je,Te.data):C.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,_t,Ut,le,Te.width,Te.height,Se,Te.data):H.texSubImage2D(H.TEXTURE_2D,_t,Ut,le,Dt,vt,Se,je,Te);dt.pixelStorei(H.UNPACK_ROW_LENGTH,li),dt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,xe),dt.pixelStorei(H.UNPACK_SKIP_PIXELS,kn),dt.pixelStorei(H.UNPACK_SKIP_ROWS,ti),dt.pixelStorei(H.UNPACK_SKIP_IMAGES,ca),_t===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&H.generateMipmap(Nt),dt.unbindTexture()},this.initRenderTarget=function(C){kt.get(C).__webglFramebuffer===void 0&&Jt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Jt.setTextureCube(C,0):C.isData3DTexture?Jt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Jt.setTexture2DArray(C,0):Jt.setTexture2D(C,0),dt.unbindTexture()},this.resetState=function(){J=0,X=0,it=null,dt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var Xs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var wi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},V_=new es(-1,1,1,-1,0,1),Ih=class extends we{constructor(){super(),this.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new se([0,2,0,0,2,0],2))}},k_=new Ih,yn=class{constructor(t){this._mesh=new jt(k_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,V_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var El=class extends wi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof be?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=en.clone(t.uniforms),this.material=new be({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new yn(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var jr=class extends wi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Tl=class extends wi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var wl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new nt);this._width=i.width,this._height=i.height,e=new Pe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ue}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new El(Xs),this.copyPass.material.blending=gn,this.timer=new zr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}jr!==void 0&&(a instanceof jr?i=!0:a instanceof Tl&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new nt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Al=class extends wi{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Pt}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var ff={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Pt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var qs=class n extends wi{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new nt(t.x,t.y):new nt(256,256),this.clearColor=new Pt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Pe(r,a,{type:Ue,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let h=new Pe(r,a,{type:Ue,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+d,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let u=new Pe(r,a,{type:Ue,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+d,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=ff;this.highPassUniforms=en.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new be({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new nt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=en.clone(Xs.uniforms),this.blendMaterial=new be({uniforms:this.copyUniforms,vertexShader:Xs.vertexShader,fragmentShader:Xs.fragmentShader,premultipliedAlpha:!0,blending:Hr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Pt,this._oldClearAlpha=1,this._basic=new Pn,this._fsQuad=new yn(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new nt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new be({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new nt(.5,.5)},direction:{value:new nt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new be({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};qs.BlurDirectionX=new nt(1,0);qs.BlurDirectionY=new nt(0,1);var ta=new N(-.62,.5,.6).normalize();function Lh(){let n=new be({side:Qe,depthWrite:!1,fog:!1,uniforms:{uT:{value:0},uLimpo:{value:0}},vertexShader:"varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:`varying vec3 d; uniform float uT,uLimpo;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+7.;a*=.5;}return s;}
      void main(){ vec3 v=normalize(d); float y=v.y;
        vec3 alto=vec3(.16,.36,.68), meio=vec3(.98,.62,.36), hor=vec3(1.25,.82,.5), chao=vec3(.34,.27,.22);
        vec3 c=mix(hor,meio,smoothstep(0.,.08,y)); c=mix(c,vec3(.66,.58,.68),smoothstep(.06,.17,y)); c=mix(c,vec3(.3,.52,.82),smoothstep(.13,.34,y)); c=mix(c,alto,smoothstep(.3,.8,y));
        if(y>0.){ vec2 p=v.xz/(y+.18)*1.1+vec2(uT*.008,0.); float q=smoothstep(.48,.78,fb(p)); float l=smoothstep(.45,.9,fb(p+vec2(.12,-.1))); c=mix(c,mix(vec3(1.3,.86,.62),vec3(.66,.5,.58),l),q*.75*smoothstep(0.,.12,y)); }
        else c=mix(hor,chao,smoothstep(0.,-.25,y));
        vec3 cin=mix(vec3(.55,.5,.66),vec3(.36,.36,.52),smoothstep(0.,.6,y)); c=mix(mix(c,cin,.62),c,uLimpo);
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),t=new jt(new Oe(10,32,24),n);return t.frustumCulled=!1,t.renderOrder=-10,t}function pf(n){let t=new Kn,e=Lh();e.material.uniforms.uLimpo.value=1,t.add(e);let i=new jt(new Oe(.7,16,12),new Pn({color:new Pt(14,9,5)}));i.position.copy(ta).multiplyScalar(8),t.add(i);let s=new Vs(n),r=s.fromScene(t,.03,.1,30);return s.dispose(),r.texture}var Cl={baixa:{dpr:1,tex:256,aniso:1,sombra:1024,reflexo:0,post:!1,pedras:0,mato:.4,clima:!1,ao:!1,aa:!1},media:{dpr:1.4,tex:512,aniso:2,sombra:1024,reflexo:0,post:!1,pedras:1,mato:.7,clima:!0,ao:!0,aa:!0},alta:{dpr:1.75,tex:512,aniso:8,sombra:2048,reflexo:512,post:!0,pedras:1,mato:1,clima:!0,ao:!0,aa:!0}};function W_(){let n=Save.d.opt.qual;if(Cl[n])return n;let t=matchMedia("(pointer:coarse)").matches,e=(navigator.deviceMemory||8)<=3||(navigator.hardwareConcurrency||8)<=4;return t?e?"baixa":"media":e?"media":"alta"}var Dh=class extends wi{constructor(){super();let t="varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",e=()=>new Pe(1,1,{type:Ue,depthBuffer:!1});this.a=e(),this.b=e(),this.novo=!0,this.med=new yn(new be({uniforms:{t:{value:null},ant:{value:null},k:{value:1}},vertexShader:t,fragmentShader:"uniform sampler2D t,ant; uniform float k; void main(){ float s=0.; for(int i=0;i<8;i++)for(int j=0;j<8;j++){ vec3 c=texture2D(t,(vec2(i,j)+.5)/8.).rgb; s+=log(max(dot(min(c,vec3(4.)),vec3(.21,.72,.07)),.01)); } gl_FragColor=vec4(mix(texture2D(ant,vec2(.5)).r,exp(s/64.),k)); }"})),this.q=new yn(new be({uniforms:{t:{value:null},e:{value:null},h:{value:0},lim:{value:0}},vertexShader:t,fragmentShader:`uniform sampler2D t,e; uniform float h,lim; varying vec2 vUv;
        vec3 aces(vec3 x){ mat3 i=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),o=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); x=i*x; x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081); return clamp(o*x,0.,1.); }
        void main(){ vec3 c=texture2D(t,vUv).rgb; float ex=clamp(.36/max(texture2D(e,vec2(.5)).r,.05),.85,1.3);
          c=aces(c*ex*1.25); float l=dot(c,vec3(.21,.72,.07));
          c=mix(vec3(l),c,mix(.98,1.16,lim)); c*=mix(vec3(.94,.98,1.07),vec3(1.05,1.,.93),smoothstep(0.,.65,l)); 
          vec2 q=vUv-.5; c*=1.-dot(q,q)*.5; c=pow(max(c,0.),vec3(1./2.2));
          c+=(fract(sin(dot(gl_FragCoord.xy+h,vec2(12.9898,78.233)))*43758.5453)-.5)*.014; gl_FragColor=vec4(c,1.); }`}))}render(t,e,i,s){let r=this.med.material.uniforms;r.t.value=i.texture,r.ant.value=this.a.texture,r.k.value=this.novo?1:1-Math.exp(-(s||.016)*1.4),this.novo=!1,t.setRenderTarget(this.b),this.med.render(t),[this.a,this.b]=[this.b,this.a];let a=this.q.material.uniforms;a.t.value=i.texture,a.e.value=this.a.texture,a.h.value=Math.random()*100,t.setRenderTarget(this.renderToScreen?null:e),this.q.render(t)}},Rl=class{constructor(t){this.nome=W_(),this.q=Cl[this.nome],this.esc=1,this.amostras=[],this.espera=3;let e=this.r=new Ml({canvas:t,antialias:this.q.aa&&!this.q.post,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=is,e.toneMapping=this.q.post?Ii:Gr,e.toneMappingExposure=1.25,e.info.autoReset=!1,this.cena=new Kn,this.cena.fog=new fr("#cdb0b0",.02),this.cam=new Ze(32,1,.5,400);let i=this.sol=new Br("#ffcf9a",3.6);i.castShadow=!0,i.shadow.mapSize.set(this.q.sombra,this.q.sombra),i.shadow.radius=2.5,i.shadow.bias=-4e-4,i.shadow.normalBias=.035,Object.assign(i.shadow.camera,{left:-19,right:19,top:14,bottom:-14,near:1,far:75}),this.cena.add(i,i.target),this.hemi=new Nr("#a9c4ea","#a87d58",.5),this.cena.add(this.hemi),addEventListener("resize",()=>this.tamanho()),this.tamanho()}tamanho(){let t=innerWidth,e=innerHeight,i=Math.min(devicePixelRatio||1,this.q.dpr)*this.esc;this.r.setPixelRatio(i),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.q.post&&(this.comp||(this.comp=new wl(this.r,new Pe(4,4,{type:Ue,samples:4})),this.comp.addPass(new Al(this.cena,this.cam)),this.bloom=new qs(new nt(t/2,e/2),.38,.55,1.7),this.comp.addPass(this.bloom),this.final=new Dh,this.comp.addPass(this.final)),this.comp.setPixelRatio(i),this.comp.setSize(t,e),this.bloom.setSize(t*i/2,e*i/2))}foco(t,e){let i=this.sol,s=i.target.position,r=38/this.q.sombra;s.set(t,e+2,-2);let a=new N(1,0,0),o=new N(0,1,0),l=ta;a.crossVectors(o,l).normalize(),o.crossVectors(l,a);let c=s.dot(a),d=s.dot(o);s.addScaledVector(a,Math.round(c/r)*r-c).addScaledVector(o,Math.round(d/r)*r-d),i.position.copy(s).addScaledVector(l,38)}ritmo(t){if(Save.d.opt.qual||(this.espera-=t)>0||t>.25||(this.amostras.push(t),this.amostras.length<90))return;let e=this.amostras.sort((i,s)=>i-s)[45];this.amostras=[],this.espera=1,e>1/50?this.esc>.62?(this.esc-=.12,this.tamanho()):this.lagoa&&this.lagoa.planar&&this.lagoa.planar.visible?this.lagoa.modo(0):this.sol.shadow.autoUpdate&&(this.sol.shadow.autoUpdate=!1,this.meia=!0):e<1/58&&this.esc<.8&&!this.subiu&&(this.esc+=.1,this.subiu=!0,this.tamanho())}desenha(t){this.meia&&(this.qd=!this.qd,this.qd&&(this.sol.shadow.needsUpdate=!0)),this.r.info.reset(),this.q.post?this.comp.render(t):this.r.render(this.cena,this.cam)}};var Gt=512,Uh,ea={};function Nh(n,t,e){let i=new Float32Array(Gt*Gt),s=.5,r=0;for(let a=0;a<e;a++,t*=2,s*=.5){let o=rng(n+a*97),l=new Float32Array(t*t).map(()=>o());r+=s;for(let c=0;c<Gt;c++){let d=c/Gt*t,h=d|0,u=(h+1)%t,f=d-h;f=f*f*(3-2*f);for(let m=0;m<Gt;m++){let y=m/Gt*t,g=y|0,x=(g+1)%t,b=y-g;b=b*b*(3-2*b);let v=l[h*t+g],_=l[h*t+x],w=l[u*t+g],M=l[u*t+x];i[c*Gt+m]+=s*(v+(_-v)*b+(w-v)*f+(v-_-w+M)*b*f)}}}for(let a=0;a<i.length;a++)i[a]/=r;return i}function gf(n){Gt=n,Uh=[Nh(3,4,5),Nh(11,16,4),Nh(29,64,2)];for(let t in ea)delete ea[t]}var Mn=(n,t,e)=>(e=Math.max(0,Math.min(1,(e-n)/(t-n))),e*e*(3-2*e)),ia=(n,t,e)=>n+(t-n)*e,zn=(n,t,e)=>[ia(n[0],t[0],e),ia(n[1],t[1],e),ia(n[2],t[2],e)],Pl=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.545;return e-Math.floor(e)};function mf(n,t,e,i,s){let r=t*i,a=Math.floor(r),o=n*e+a%2*.5,l=Math.floor(o),c=o-l,d=r-a;return[Mn(0,s,Math.min(c,1-c)*i/e*1.4)*Mn(0,s,Math.min(d,1-d)),Pl((l+e)%e,a)]}var X_={calcada(n,t,e,i,s){let[r,a]=mf(n,t,6,8,.16),o=.44+a*.2+(s-.5)*.16,l=[o*1.05,o*.99,o*.92];return{h:r*.8+i*.2+s*.1,c:zn([.25,.21,.16],l,r),r:ia(.95,.62+s*.2-e*.12,r),m:0}},cantaria(n,t,e,i,s){let[r,a]=mf(n,t,3,5,.07),o=.6+a*.16+(s-.5)*.18,l=Mn(.52,.72,e);return{h:r*.7+i*.35+s*.12,c:zn(zn([.36,.33,.28],[o,o*.95,o*.85],r),[.38,.43,.27],l*.4),r:.7+s*.25,m:0}},reboco(n,t,e,i,s){let r=Mn(.63,.72,e*.7+i*.3),a=Mn(.45,.75,i)*.1;return{h:.6+i*.25+s*.1-r*.35,c:zn([1-a,.985-a,.96-a],[.72,.6,.48],r*.8),r:.78+s*.18,m:0}},telha(n,t,e,i,s){let r=n*8,a=r-Math.floor(r),o=Math.sin(a*Math.PI),l=t*4,c=l-Math.floor(l),d=Pl(Math.floor(r),Math.floor(l)),h=.72+d*.35+(s-.5)*.2,u=Mn(.55,.75,e);return{h:o*.9+c*.35+s*.05,c:zn([.74*h,.33*h,.2*h],[.3,.3,.22],u*.55+(1-o)*.35),r:.72+s*.2,m:0}},madeira(n,t,e,i,s){let r=t*5,a=Math.floor(r),o=r-a,l=Mn(0,.07,Math.min(o,1-o)),c=.5+.5*Math.sin((n*2+e*2.2+Pl(a,3))*24+i*5),d=.72+Pl(a,1)*.3+c*.16;return{h:l*.7+c*.18+s*.12,c:zn([.14,.09,.05],[.6*d,.4*d,.24*d],l),r:.62+c*.16+s*.12,m:0}},ferro(n,t,e,i,s){let r=Mn(.5,.68,i*.6+e*.4);return{h:.5+r*i*.6+s*.1,c:zn([.16,.18,.2],[.42,.2,.09],r),r:ia(.38,.92,r),m:1-r*.9}},areia(n,t,e,i,s){let r=.5+.5*Math.sin((t+e*.35)*TAU*9),a=.86+(s-.5)*.22+r*.06;return{h:r*.4+s*.3+i*.3,c:[.9*a,.76*a,.54*a],r:.9+s*.1,m:0}},terra(n,t,e,i,s){let r=.7+i*.5+(s-.5)*.3;return{h:i*.8+s*.3,c:zn([.3*r,.42*r,.17*r],[.44*r,.33*r,.2*r],Mn(.5,.66,e)),r:.92,m:0}},tecido(n,t,e,i,s){let r=Math.sin(n*TAU*64),a=Math.sin(t*TAU*64),o=r*a;return{h:.5+o*.3+i*.25,c:[.93+o*.05+(i-.5)*.1,.93+o*.05+(i-.5)*.1,.93+o*.05+(i-.5)*.1],r:.86+s*.1,m:0}},palha(n,t,e,i,s){let r=Math.sin(n*TAU*32),a=Math.sin(t*TAU*32),o=Math.max(r*a,0);return{h:o,c:[.8+o*.2,.8+o*.2,.8+o*.2],r:.8,m:0}},folha(n,t,e,i,s){let r=.55+i*.7+(s-.5)*.5;return{h:i*.6+s*.9,c:[r,r,r*.9],r:.72+s*.2,m:0}},cabelo(n,t,e,i,s){let r=.5+.5*Math.sin((n+(e-.5)*.05)*TAU*46+i*4),a=.86+r*.14;return{h:r,c:[a,a,a],r:.5+s*.2,m:0}},liso(n,t,e,i,s){return{h:i*.15+s*.08,c:[.98,.98,.98],r:.5+s*.1+i*.1,m:0}}},q_={calcada:3,cantaria:3,reboco:1.2,telha:4,madeira:2,ferro:1.2,areia:1.5,terra:2,tecido:.9,palha:1.6,folha:3,cabelo:1.4,liso:.3};function Il(n,t,e){let i=new Qn(n,Gt,Gt);return i.wrapS=i.wrapT=ws,i.generateMipmaps=!0,i.minFilter=_n,i.magFilter=Ke,i.anisotropy=e,t&&(i.colorSpace=ni),i.needsUpdate=!0,i}function na(n,t=4){if(ea[n])return ea[n];let e=X_[n],i=new Float32Array(Gt*Gt),s=new Uint8Array(Gt*Gt*4),r=new Uint8Array(Gt*Gt*4),a=new Uint8Array(Gt*Gt*4),[o,l,c]=Uh;for(let h=0,u=0;h<Gt;h++)for(let f=0;f<Gt;f++,u++){let m=e(f/Gt,h/Gt,o[u],l[u],c[u]),y=u*4;i[u]=m.h;for(let g=0;g<3;g++)s[y+g]=clamp(m.c[g],0,1)*255;r[y]=255,r[y+1]=clamp(m.r,.04,1)*255,r[y+2]=clamp(m.m,0,1)*255,s[y+3]=r[y+3]=a[y+3]=255}let d=q_[n]*Gt/256;for(let h=0,u=0;h<Gt;h++)for(let f=0;f<Gt;f++,u++){let m=i[h*Gt+(f+Gt-1)%Gt],y=i[h*Gt+(f+1)%Gt],g=i[(h+Gt-1)%Gt*Gt+f],x=i[(h+1)%Gt*Gt+f],b=(m-y)*d,v=(g-x)*d,_=1/Math.hypot(b,v,1),w=u*4;a[w]=(b*_*.5+.5)*255,a[w+1]=(v*_*.5+.5)*255,a[w+2]=(_*.5+.5)*255,r[w]=clamp(1-Math.max(0,(m+y+g+x)/4-i[u])*3.5,.35,1)*255}return ea[n]={map:Il(s,!0,t),normalMap:Il(a,!1,t),orm:Il(r,!1,t)}}function xf(){let n=new Float32Array(Gt*Gt),t=new Uint8Array(Gt*Gt*4),[e,i]=Uh;for(let s=0;s<n.length;s++)n[s]=e[s]*1.2+i[s]*.6;for(let s=0,r=0;s<Gt;s++)for(let a=0;a<Gt;a++,r++){let o=(n[s*Gt+(a+Gt-1)%Gt]-n[s*Gt+(a+1)%Gt])*5*Gt/256,l=(n[(s+Gt-1)%Gt*Gt+a]-n[(s+1)%Gt*Gt+a])*5*Gt/256,c=1/Math.hypot(o,l,1),d=r*4;t[d]=(o*c*.5+.5)*255,t[d+1]=(l*c*.5+.5)*255,t[d+2]=(c*.5+.5)*255,t[d+3]=255}return Il(t,!1,4)}function Hn(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t;let s=i.getContext("2d");s.lineJoin=s.lineCap="round",Art.use(s),e(s,n,t);let r=new Sr(i);return r.colorSpace=ni,r.anisotropy=4,r}var Fh={uAgua:{value:-1.5},uLimpo:{value:0}};Kt.fog_pars_vertex=`#ifdef USE_FOG
varying float vFogDepth; varying vec3 vFogW;
#endif`;Kt.fog_vertex=`#ifdef USE_FOG
vFogDepth = -mvPosition.z; vFogW = (inverse(viewMatrix) * mvPosition).xyz;
#endif`;Kt.fog_pars_fragment=Kt.fog_pars_fragment.replace("varying float vFogDepth;","varying float vFogDepth; varying vec3 vFogW;");Kt.fog_fragment=`#ifdef USE_FOG
float fAlt = mix(1.0, .35, smoothstep(-1.0, 14.0, vFogW.y));
float fD = vFogDepth * fAlt * fogDensity;
gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, 1.0 - exp(-fD * fD));
#endif`;function Y_(n,{molha:t=0,poeira:e=0,poca:i=0}){n.onBeforeCompile=s=>{Object.assign(s.uniforms,{uAgua:Fh.uAgua,uT:{value:new N(t,e,i)}}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vWN;`).replace("#include <project_vertex>",`#include <project_vertex>
vWP=(inverse(viewMatrix)*mvPosition).xyz; vWN=inverseTransformDirection(transformedNormal,viewMatrix);`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vWP; varying vec3 vWN; uniform float uAgua; uniform vec3 uT; float tMolha; float tPoca;
      float h31(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      float ru(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace("#include <color_fragment>",`#include <color_fragment>
      float mac=ru(vWP*.55), cima=clamp(vWN.y,0.,1.);
      diffuseColor.rgb*=mix(.84,1.1,mac);
      float po=uT.y*cima*smoothstep(.45,.8,ru(vWP*1.3+7.));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.44,.3),po*.5);
      tMolha=uT.x*(1.-smoothstep(uAgua+.1,uAgua+1.1+mac*.5,vWP.y));
      tPoca=uT.z*smoothstep(.93,.99,cima)*smoothstep(.62,.7,ru(vWP*vec3(.5,.0,.9)+3.));
      tMolha=max(tMolha,tPoca); diffuseColor.rgb*=mix(1.,.5,tMolha);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,mix(.28,.05,tPoca),tMolha);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=normalize(mix(normal,nonPerturbedNormal,tPoca*.94));`)},n.customProgramCacheKey=()=>`t${t}|${e}|${i}`}var _f={calcada:["calcada",.36,{poca:1,poeira:.5}],pedra:["liso",1.2,{poca:.8,poeira:.6,molha:1},{roughness:1.3}],cantaria:["cantaria",.4,{molha:1}],reboco:["reboco",.22,{poeira:.5}],telha:["telha",.45,{poeira:.5}],madeira:["madeira",.5,{molha:1,poeira:.5}],ferro:["ferro",.9,{}],bronze:["liso",.8,{},{roughness:.8}],areia:["areia",.3,{molha:1}],terra:["terra",.25,{molha:1}],folha:["folha",.7,{}],tecido:["tecido",.9,{}],liso:["liso",.8,{}],palha:["palha",1,{}]};function vf(n){let t={};for(let e in _f){let[i,s,r,a]=_f[e],o=na(i,n.aniso);t[e]=new _e({map:o.map,normalMap:o.normalMap,roughnessMap:o.orm,metalnessMap:o.orm,aoMap:n.ao?o.orm:null,roughness:1,metalness:e==="ferro"?1:0,vertexColors:!0,...a}),t[e].userData.esc=s,n.clima&&Y_(t[e],r)}return t.vidro=new _e({color:"#33475a",roughness:.08,metalness:.55,vertexColors:!0}),t.vidro.userData.esc=1,t.luz=new _e({color:"#ffcf87",emissive:"#ffb04a",emissiveIntensity:3.2,vertexColors:!0}),t.luz.userData.esc=1,t.ouro=new _e({color:"#ffc02e",roughness:.24,metalness:1,vertexColors:!0}),t.ouro.userData.esc=1,t}var Ll=(n,t=.6,e={})=>new _e({color:n,roughness:t,...e});var Dl=class extends jt{constructor(t,e={}){super(t),this.isWater=!0;let i=this,s=e.textureWidth!==void 0?e.textureWidth:512,r=e.textureHeight!==void 0?e.textureHeight:512,a=e.clipBias!==void 0?e.clipBias:0,o=e.alpha!==void 0?e.alpha:1,l=e.time!==void 0?e.time:0,c=e.waterNormals!==void 0?e.waterNormals:null,d=e.sunDirection!==void 0?e.sunDirection:new N(.70707,.70707,0),h=new Pt(e.sunColor!==void 0?e.sunColor:16777215),u=new Pt(e.waterColor!==void 0?e.waterColor:8355711),f=e.eye!==void 0?e.eye:new N(0,0,0),m=e.distortionScale!==void 0?e.distortionScale:20,y=e.side!==void 0?e.side:ji,g=e.fog!==void 0?e.fog:!1,x=new yi,b=new N,v=new N,_=new N,w=new ne,M=new N(0,0,-1),p=new ye,S=new N,D=new N,P=new ye,B=new ne,O=new Ze,F=new Pe(s,r,{type:Ue}),G={name:"MirrorShader",uniforms:en.merge([St.fog,St.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new ne},sunColor:{value:new Pt(8355711)},sunDirection:{value:new N(.70707,.70707,0)},eye:{value:new N},waterColor:{value:new Pt(5592405)}}]),vertexShader:`
				uniform mat4 textureMatrix;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				#include <common>
				#include <fog_pars_vertex>
				#include <shadowmap_pars_vertex>
				#include <logdepthbuf_pars_vertex>

				void main() {
					mirrorCoord = modelMatrix * vec4( position, 1.0 );
					worldPosition = mirrorCoord.xyzw;
					mirrorCoord = textureMatrix * mirrorCoord;
					vec4 mvPosition =  modelViewMatrix * vec4( position, 1.0 );
					gl_Position = projectionMatrix * mvPosition;

				#include <beginnormal_vertex>
				#include <defaultnormal_vertex>
				#include <logdepthbuf_vertex>
				#include <fog_vertex>
				#include <shadowmap_vertex>
			}`,fragmentShader:`
				uniform sampler2D mirrorSampler;
				uniform float alpha;
				uniform float time;
				uniform float size;
				uniform float distortionScale;
				uniform sampler2D normalSampler;
				uniform vec3 sunColor;
				uniform vec3 sunDirection;
				uniform vec3 eye;
				uniform vec3 waterColor;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				vec4 getNoise( vec2 uv ) {
					vec2 uv0 = uv * ( 1.0 / 103.0 ) + time * vec2( 1.0 / 17.0, 1.0 / 29.0 );
					vec2 uv1 = uv * ( 1.0 / 107.0 ) - time * vec2( - 1.0 / 19.0, 1.0 / 31.0 );
					vec2 uv2 = uv * vec2( 1.0 / 8907.0, 1.0 / 9803.0 ) + time * vec2( 1.0 / 101.0, 1.0 / 97.0 );
					vec2 uv3 = uv * vec2( 1.0 / 1091.0, 1.0 / 1027.0 ) - time * vec2( 1.0 / 109.0, - 1.0 / 113.0 );
					vec4 noise = texture2D( normalSampler, uv0 ) +
						texture2D( normalSampler, uv1 ) +
						texture2D( normalSampler, uv2 ) +
						texture2D( normalSampler, uv3 );
					return noise * 0.5 - 1.0;
				}

				void sunLight( const vec3 surfaceNormal, const vec3 eyeDirection, float shiny, float spec, float diffuse, inout vec3 diffuseColor, inout vec3 specularColor ) {
					vec3 reflection = reflect( - sunDirection, surfaceNormal );
					float direction = max( 0.0, dot( eyeDirection, reflection ) );
					specularColor += pow( direction, shiny ) * sunColor * spec;
					diffuseColor += max( dot( sunDirection, surfaceNormal ), 0.0 ) * sunColor * diffuse;
				}

				#include <common>
				#include <packing>
				#include <bsdfs>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <lights_pars_begin>
				#include <shadowmap_pars_fragment>
				#include <shadowmask_pars_fragment>

				void main() {

					#include <logdepthbuf_fragment>
					vec4 noise = getNoise( worldPosition.xz * size );
					vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );

					vec3 diffuseLight = vec3(0.0);
					vec3 specularLight = vec3(0.0);

					vec3 worldToEye = eye - worldPosition.xyz;
					float invDistance = inversesqrt( dot( worldToEye, worldToEye ) );
					vec3 eyeDirection = worldToEye * invDistance;
					sunLight( surfaceNormal, eyeDirection, 100.0, 2.0, 0.5, diffuseLight, specularLight );

					vec2 viewRight = vec2( viewMatrix[ 0 ][ 0 ], viewMatrix[ 2 ][ 0 ] );
					vec2 normalTilt = vec2(
						surfaceNormal.x * viewRight.x + surfaceNormal.z * viewRight.y,
						surfaceNormal.z * viewRight.x - surfaceNormal.x * viewRight.y
					);
					vec2 distortion = - normalTilt * ( 0.001 + invDistance ) * distortionScale;
					vec3 reflectionSample = vec3( texture2D( mirrorSampler, mirrorCoord.xy / mirrorCoord.w + distortion ) );

					float theta = max( dot( eyeDirection, surfaceNormal ), 0.0 );
					float oneMinusTheta = 1.0 - theta;
					float oneMinusTheta2 = oneMinusTheta * oneMinusTheta;
					float reflectance = 0.02 + 0.98 * ( oneMinusTheta2 * oneMinusTheta2 * oneMinusTheta );
					vec3 scatter = theta * waterColor;
					float shadowMask = getShadowMask();
					vec3 albedo = mix( ( diffuseLight * 0.3 + scatter ) * shadowMask, reflectionSample + specularLight * shadowMask, reflectance );
					vec3 outgoingLight = albedo;
					gl_FragColor = vec4( outgoingLight, alpha );

					#include <tonemapping_fragment>
					#include <colorspace_fragment>
					#include <fog_fragment>	
				}`},V=new be({name:G.name,uniforms:en.clone(G.uniforms),vertexShader:G.vertexShader,fragmentShader:G.fragmentShader,transparent:o<1,lights:!0,side:y,fog:g});V.uniforms.mirrorSampler.value=F.texture,V.uniforms.textureMatrix.value=B,V.uniforms.alpha.value=o,V.uniforms.time.value=l,V.uniforms.normalSampler.value=c,V.uniforms.sunColor.value=h,V.uniforms.waterColor.value=u,V.uniforms.sunDirection.value=d,V.uniforms.distortionScale.value=m,V.uniforms.eye.value=f,i.material=V,i.onBeforeRender=function(J,X,it){if(v.setFromMatrixPosition(i.matrixWorld),_.setFromMatrixPosition(it.matrixWorld),w.extractRotation(i.matrixWorld),b.set(0,0,1),b.applyMatrix4(w),S.subVectors(v,_),S.dot(b)>0)return;S.reflect(b).negate(),S.add(v),w.extractRotation(it.matrixWorld),M.set(0,0,-1),M.applyMatrix4(w),M.add(_),D.subVectors(v,M),D.reflect(b).negate(),D.add(v),O.position.copy(S),O.up.set(0,1,0),O.up.applyMatrix4(w),O.up.reflect(b),O.lookAt(D),O.far=it.far,O.updateMatrixWorld(),O.projectionMatrix.copy(it.projectionMatrix),B.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),B.multiply(O.projectionMatrix),B.multiply(O.matrixWorldInverse),x.setFromNormalAndCoplanarPoint(b,v),x.applyMatrix4(O.matrixWorldInverse),p.set(x.normal.x,x.normal.y,x.normal.z,x.constant);let Y=O.projectionMatrix;P.x=(Math.sign(p.x)+Y.elements[8])/Y.elements[0],P.y=(Math.sign(p.y)+Y.elements[9])/Y.elements[5],P.z=-1,P.w=(1+Y.elements[10])/Y.elements[14],p.multiplyScalar(2/p.dot(P)),Y.elements[2]=p.x,Y.elements[6]=p.y,Y.elements[10]=p.z+1-a,Y.elements[14]=p.w,f.setFromMatrixPosition(it.matrixWorld);let rt=J.getRenderTarget(),pt=J.xr.enabled,Rt=J.shadowMap.autoUpdate;i.visible=!1,J.xr.enabled=!1,J.shadowMap.autoUpdate=!1,J.setRenderTarget(F),J.state.buffers.depth.setMask(!0),J.autoClear===!1&&J.clear(),J.render(X,O),i.visible=!0,J.xr.enabled=pt,J.shadowMap.autoUpdate=Rt,J.setRenderTarget(rt);let Yt=it.viewport;Yt!==void 0&&J.state.viewport(Yt)},this.dispose=()=>{super.dispose(),F.dispose(),i.material.dispose()}}};var Nl=class{constructor(t,e,i){this.cena=t,this.y=e,this.tex=xf(),this.planar=null,this.leve=null,this.modo(i.reflexo)}modo(t){if(this.planar&&(this.planar.visible=!1),this.leve&&(this.leve.visible=!1),t)this.planar||(this.planar=new Dl(new di(420,260),{textureWidth:t,textureHeight:t,waterNormals:this.tex,sunDirection:ta,sunColor:16761466,waterColor:1736588,distortionScale:1.6,fog:!0}),this.planar.rotation.x=-Math.PI/2,this.planar.material.uniforms.size.value=2.2,this.cena.add(this.planar)),this.planar.visible=!0;else{if(!this.leve){let e=this.tex;e.repeat.set(60,38),this.leve=new jt(new di(420,260),new _e({color:"#2b8a94",roughness:.12,metalness:.35,normalMap:e,normalScale:new nt(.32,.32),envMapIntensity:1.25})),this.leve.rotation.x=-Math.PI/2,this.cena.add(this.leve)}this.leve.visible=!0}}update(t,e){for(let i of[this.planar,this.leve])i&&i.position.set(e,this.y,-40);this.planar&&(this.planar.material.uniforms.time.value=t*.55),this.leve&&this.leve.visible&&this.tex.offset.set(e/7+t*.02,t*.014)}};var Ul=420,Fl=class{constructor(t){let e=this.g=new we;this.p=[],this.i=0;for(let[s,r]of[["position",3],["cor",4],["tam",1]]){let a=new Je(new Float32Array(Ul*r),r);a.setUsage(lh),e.setAttribute(s,a)}for(let s=0;s<Ul;s++)this.p.push({v:0});let i=new be({transparent:!0,depthWrite:!1,uniforms:{uE:{value:600}},vertexShader:"attribute vec4 cor; attribute float tam; varying vec4 vC; uniform float uE; void main(){ vC=cor; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=tam*uE/-p.z; }",fragmentShader:`varying vec4 vC; void main(){ float d=length(gl_PointCoord-.5); float a=smoothstep(.5,.12,d)*vC.a; if(a<.01) discard; gl_FragColor=vec4(vC.rgb,a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});this.m=new yr(e,i),this.m.frustumCulled=!1,this.m.renderOrder=5,t.add(this.m)}um(t,e,i,s,r,a,o,l,c,d,h=1,u=0){let f=this.p[this.i=(this.i+1)%Ul];Object.assign(f,{x:t,y:e,z:i,vx:s,vy:r,vz:a,r:o[0],g:o[1],b:o[2],tam:l,v:c,V:c,grav:d,alfa:h,cresce:u})}solta(t,e,i,s=8,r=.2){let a=Math.random,o=()=>a()*2-1;for(let l=0;l<s;l++)({poeira:()=>this.um(e+o()*.2,i+.06,r+o()*.3,o()*1.1,.3+a()*.7,o()*.5,[.72,.6,.44],.14+a()*.14,.45+a()*.3,-.4,.5,.5),agua:()=>this.um(e+o()*.3,i,r+o()*.4,o()*2,3+a()*3.5,o()*1.2,[.8,.95,1],.08+a()*.1,.8,11,.9),folha:()=>this.um(e+o()*.5,i+a()*.5,r+o()*.6,o()*1.3,.8+a()*1.4,o(),a()<.5?[.45,.6,.18]:[.95,.7,.1],.09+a()*.05,1.3,1.6,.95),brilho:()=>this.um(e+o()*.2,i+o()*.2,r+o()*.2,o()*2.2,o()*2.2+.6,o(),[3,2.1,.7],.07+a()*.07,.5+a()*.25,1,1),limpa:()=>this.um(e+o()*.3,i+o()*.3,r+o()*.3,o()*1.8,a()*2.2,o(),[.5,1.3,1],.1+a()*.1,.6,-.5,.9),nevoa:()=>this.um(e+o()*.5,i+o()*.3,r+o()*.4,o()*1.6,.5+a(),o()*.8,[.6,.52,.78],.45+a()*.4,.9,-.6,.4,1)})[t]()}update(t){let{position:e,cor:i,tam:s}=this.g.attributes;for(let r=0;r<Ul;r++){let a=this.p[r];if(a.v<=0){a.on&&(s.array[r]=0,a.on=!1);continue}a.on=!0,a.v-=t,a.vy-=a.grav*t,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.vx*=1-t*1.5;let o=Math.max(0,a.v/a.V);e.array.set([a.x,a.y,a.z],r*3),i.array.set([a.r,a.g,a.b,a.alfa*Math.min(1,o*2)],r*4),s.array[r]=Math.max(0,a.tam+a.cresce*(1-o))}e.needsUpdate=i.needsUpdate=s.needsUpdate=!0}};var Ol=class{constructor(t){this.c=t,this.x=0,this.y=2,this.d=15,this.olha=0,this.tr=0,this.t=0}tremer(t){this.tr=Math.min(1,this.tr+t)}meia(t=this.d){return Math.tan(this.c.fov*Math.PI/360)*t*this.c.aspect}segue(t,e,i){let s=t.map(g=>g.x),r=t.map(g=>g.yc),a=Math.min(...s),o=Math.max(...s),l=Math.min(...r),c=Math.max(...r),d=this.c.aspect,h=Math.tan(this.c.fov*Math.PI/360),u=t.reduce((g,x)=>g+x.vx,0)/t.length;this.olha+=(clamp(u*.42,-2,2.4)-this.olha)*(1-Math.exp(-e*2));let f=clamp(Math.max(13.5,(o-a+7)/2/h/d,(c-l+6)/2/h,5.6/h/d),13.5,27),m=i?1:1-Math.exp(-e*4),y=i?1:1-Math.exp(-e*(f>this.d?3:1.1));this.d+=(f-this.d)*y,this.x+=((a+o)/2+this.olha-this.x)*m,this.y+=((l+c)/2+2.35+(this.d-13.5)*.1-this.y)*(i?1:1-Math.exp(-e*3)),this.aplica(e)}aplica(t){this.t+=t,this.tr=Math.max(0,this.tr-t*2.2);let e=this.tr*this.tr*.22,i=this.t*38;this.c.position.set(this.x+Math.sin(i)*e,this.y+1.5+Math.sin(i*1.3+1)*e,this.d),this.c.lookAt(this.x+Math.sin(i)*e*.6,this.y-.1,0)}plano(t,e,i,s,r,a,o,l=1.5){let c=1-Math.exp(-o*l),d=this.c;this.p=this.p||d.position.clone(),this.a=this.a||new N(s,r,a),this.p.lerp(new N(t,e,i),c),this.a.lerp(new N(s,r,a),c),d.position.copy(this.p),d.lookAt(this.a)}solta(){this.p=this.a=null}};var yf=24,Ee=new N,ki=new N,Mf=new Zt,Sn=new Pt,rn=new Fe(1,1,1),Sf={},Bl=(n,t)=>Sf[n]||(Sf[n]=t());function zl(n,t,e,i=.22){let s=new Pi;return s.moveTo(-n/2,0),s.lineTo(n/2,0),s.lineTo(n/2,t-n*i),s.quadraticCurveTo(0,t+n*i*.55,-n/2,t-n*i),s.closePath(),new zi(s,{depth:e,bevelEnabled:!1,curveSegments:5})}function pe(n){let t=[],e=[],i=[],s=[];for(let[a,o,l=0,c=0,d=0,h=1,u=1,f=1]of n){let m=a.index?a.toNonIndexed():a,y=m.attributes.position,g=m.attributes.normal;Sn.set(o);for(let x=0;x<y.count;x++){let b=y.getX(x)*h+l,v=y.getY(x)*u+c,_=y.getZ(x)*f+d;t.push(b,v,_),ki.set(g.getX(x)/h,g.getY(x)/u,g.getZ(x)/f).normalize(),e.push(ki.x,ki.y,ki.z),i.push((b+_)*.6,v*.6),s.push(Sn.r,Sn.g,Sn.b)}}let r=new we;for(let[a,o,l]of[["position",t,3],["normal",e,3],["uv",i,2],["color",s,3]])r.setAttribute(a,new se(o,l));return r}var $_={mold:["liso",()=>pe([[zl(1.2,1.74,.09),"#fff"]])],folhas:["liso",()=>pe([[zl(.94,1.5,.05),"#fff",0,0,.07],[rn,"#b9b9b9",0,.72,.13,.07,1.36,.04],[rn,"#d8d8d8",0,.08,.13,.94,.09,.05],[rn,"#d8d8d8",0,.72,.13,.94,.07,.05],...[-.24,.24].flatMap(n=>[[rn,"#8d8d8d",n,.4,.125,.3,.46,.02],[rn,"#3c4a55",n,1.04,.125,.3,.42,.02]])])],moldP:["liso",()=>pe([[zl(1.46,2.8,.1),"#fff"]])],porta:["liso",()=>pe([[zl(1.16,2.58,.05),"#fff",0,0,.08],[rn,"#a9a9a9",0,1.1,.14,.06,2.2,.04],...[-.29,.29].flatMap(n=>[[rn,"#cfcfcf",n,.5,.14,.36,.62,.04],[rn,"#cfcfcf",n,1.45,.14,.36,.86,.04]])])],peitoril:["cantaria",()=>pe([[rn,"#fff",0,0,.12,1.34,.12,.26]])],baluste:["ferro",()=>pe([[new Xe(.018,.018,.82,5),"#fff",0,.41,0],[new Hi(.055,.012,4,8),"#fff",0,.55,0]])],paralelo:["pedra",()=>{let n=new Fe(.385,.12,.275).toNonIndexed(),t=n.attributes.position;for(let e=0;e<t.count;e++)t.getY(e)>0&&(t.setX(e,t.getX(e)*.93),t.setZ(e,t.getZ(e)*.9));return n.computeVertexNormals(),pe([[n,"#fff"]])}],mato:["folha",()=>pe([0,1,2,3,4].map(n=>[new Ge(.035,.3+n%3*.08,3).rotateZ((n-2)*.22).rotateY(n*1.3),n%2?"#fff":"#b8c890",(n-2)*.05,.13,Math.sin(n*2)*.05]))],copa:["folha",()=>{let n=new Us(1,2),t=n.attributes.position;for(let e=0;e<t.count;e++){Ee.fromBufferAttribute(t,e);let i=1+.13*Math.sin(Ee.x*7+Ee.y*5)*Math.cos(Ee.z*6+Ee.y*3);t.setXYZ(e,Ee.x*i,Ee.y*i*.8,Ee.z*i);let s=n.attributes.normal,r=Math.sin(Ee.x*9)*.25;Ee.set(Ee.x+r,Ee.y+.25,Ee.z-r).normalize(),s.setXYZ(e,Ee.x,Ee.y,Ee.z)}return pe([[n,"#fff"]])}],fronde:["folha",()=>{let n=new di(2.2,.5,7,2),t=n.attributes.position;for(let s=0;s<t.count;s++){let r=t.getX(s)+1.1,a=t.getY(s),o=Math.sin(Math.min(1,r/2.2+.12)*Math.PI)+.08;t.setXYZ(s,r,.5*Math.sin(r*1.5)-r*r*.28-Math.abs(a)*.35,a*o)}n.computeVertexNormals();let e=pe([[n,"#fff"]]),i=n.clone();return i.scale(1,1,-1),i.translate(0,-.01,0),i.computeVertexNormals(),pe([[e,"#fff"],[i,"#c8d8a8"]])}],flor:["folha",()=>pe([[new Us(.09,0),"#fff"]])],bandeira:["tecido",()=>pe([[new Ge(.2,.42,3,1).scale(1,-1,.12).rotateY(.5),"#fff"]])],vaso:["telha",()=>pe([[new Xe(.24,.16,.36,10),"#fff",0,.18,0],[new Xe(.27,.27,.07,10),"#fff",0,.36,0]])]},Hl=class{constructor(t){this.mats=t,this.b={},this.ins={},this.m=new ne,this.pilha=[],this.extra=[]}em(t,e,i,s,r,a){this.pilha.push(this.m.clone()),this.m.multiply(new ne().compose(Ee.set(t,e,i),new si().setFromEuler(new ui(0,s,0)),new N(r,r,r))),a(),this.m=this.pilha.pop()}mat(t,e,i,s,r,a,o,l,c){return this.m.clone().multiply(new ne().compose(new N(t,e,i),new si().setFromEuler(new ui(o,l,c)),new N(s,r,a)))}geo(t,e,i,s=0,r=0,a=0,o={}){let{sx:l=1,sy:c=1,sz:d=1,rx:h=0,ry:u=0,rz:f=0}=o,m=this.mat(s,r,a,l,c,d,h,u,f),y=e+"|"+Math.floor(m.elements[12]/yf),g=this.b[y]||(this.b[y]={p:[],n:[],u:[],c:[],mat:e}),x=t.attributes.position,b=t.attributes.normal,v=t.attributes.color,_=t.index,w=this.mats[e].userData.esc||1,M=m.determinant()<0;Mf.getNormalMatrix(m),Sn.set(i);let p=_?_.count:x.count;for(let S=0;S<p;S++){let D=M?S-S%3+(2-S%3):S,P=_?_.getX(D):D;Ee.fromBufferAttribute(x,P).applyMatrix4(m),ki.fromBufferAttribute(b,P).applyMatrix3(Mf).normalize(),g.p.push(Ee.x,Ee.y,Ee.z),g.n.push(ki.x,ki.y,ki.z);let B=Math.abs(ki.x),O=Math.abs(ki.y),F=Math.abs(ki.z);O>.55&&O>=Math.max(B,F)*.8?g.u.push(Ee.x*w,Ee.z*w):B>F?g.u.push(Ee.z*w,Ee.y*w):g.u.push(Ee.x*w,Ee.y*w),g.c.push(Sn.r*(v?v.getX(P):1),Sn.g*(v?v.getY(P):1),Sn.b*(v?v.getZ(P):1))}return this}cx(t,e,i,s,r,a,o,l="#fff",c){return this.geo(rn,o,l,t,e+r/2,i,{...c,sx:s,sy:r,sz:a})}cil(t,e,i,s,r,a,o,l="#fff",c=12,d){return this.geo(Bl(`c${(s/r).toFixed(2)},${c}`,()=>new Xe(s/r,1,1,c)),o,l,t,e+a/2,i,{...d,sx:r,sy:a,sz:r})}esf(t,e,i,s,r,a="#fff",o={}){return this.geo(Bl("e",()=>new Oe(1,16,12)),r,a,t,e,i,{...o,sx:s*(o.sx||1),sy:s*(o.sy||1),sz:s*(o.sz||1)})}barra(t,e,i,s,r,a,o,l,c="#fff"){let d=new N(t,e,i),h=new N(s,r,a),u=h.clone().sub(d),f=new ui().setFromQuaternion(new si().setFromUnitVectors(new N(0,1,0),u.clone().normalize())),m=d.add(h).multiplyScalar(.5);return this.geo(Bl("b",()=>new Xe(1,1,1,7)),l,c,m.x,m.y,m.z,{sx:o,sy:u.length(),sz:o,rx:f.x,ry:f.y,rz:f.z})}prisma(t,e,i,s,r,a,o,l){let c=new Pi(t.map(d=>new nt(...d)));return this.geo(new zi(c,{depth:e,bevelEnabled:!1,curveSegments:6}),i,s,r,a,o,l)}telhado(t,e,i,s,r,a,o="#fff"){this.prisma([[-.35,0],[i/2,e],[i+.35,0],[i+.35,-.12],[i/2,e-.14],[-.35,-.12]],t+.5,"telha",o,s+t/2+.25,r,a,{ry:-Math.PI/2,sx:-1}),this.barra(s-t/2-.25,r+e,a-i/2,s+t/2+.25,r+e,a-i/2,.13,"telha","#e8b49a")}inst(t,e,i,s,r,a={}){let{sx:o=a.s||1,sy:l=a.s||1,sz:c=a.s||1,rx:d=0,ry:h=0,rz:u=0}=a,f=this.mat(i,s,r,o,l,c,d,h,u),m=t+"|"+Math.floor(f.elements[12]/yf);return(this.ins[m]||(this.ins[m]={t,l:[]})).l.push([f,e]),this}janela(t,e,i,s,r="#fff",a=1){this.inst("mold",r,t,e,i,{s:a}),this.inst("folhas",s,t,e+.06*a,i,{s:a}),this.inst("peitoril","#fff",t,e,i,{s:a})}porta(t,e,i,s,r="#fff",a=1){this.inst("moldP",r,t,e,i,{s:a}),this.inst("porta",s,t,e,i,{s:a})}placa(t,e,i,s,r,a,o="#1463a5",l="#fff",c=0){this.extra.push({txt:t,w:e,h:i,fundo:o,letra:l,M:this.mat(s,r,a,1,1,1,0,c,0)})}fecha(t){let e=new ce,i=0;for(let s of Object.values(this.b)){let r=new we;for(let[o,l,c]of[["position",s.p,3],["normal",s.n,3],["uv",s.u,2],["color",s.c,3]])r.setAttribute(o,new Je(new Float32Array(l),c));r.computeBoundingSphere();let a=new jt(r,this.mats[s.mat]);a.castShadow=s.mat!=="luz",a.receiveShadow=!0,a.matrixAutoUpdate=!1,e.add(a),i+=s.p.length/9}for(let{t:s,l:r}of Object.values(this.ins)){let[a,o]=$_[s],l=new jn(Bl("p"+s,o),this.mats[a],r.length);r.forEach(([c,d],h)=>{l.setMatrixAt(h,c),l.setColorAt(h,Sn.set(d))}),l.castShadow=!["paralelo","mato","peitoril","mold","moldP"].includes(s),l.receiveShadow=!0,l.matrixAutoUpdate=!1,l.computeBoundingSphere(),e.add(l)}for(let s of this.extra){let r=t(512,Math.round(512*s.h/s.w),(o,l,c)=>{o.fillStyle=s.fundo,o.fillRect(0,0,l,c),o.strokeStyle=s.letra,o.lineWidth=c*.05,o.strokeRect(c*.07,c*.07,l-c*.14,c-c*.14);let d=c*.6;o.textAlign="center",o.textBaseline="middle";do o.font=`800 ${d}px Grandstander, sans-serif`,d*=.94;while(o.measureText(s.txt).width>l*.88);o.fillStyle=s.letra,o.fillText(s.txt,l/2,c*.54)}),a=new jt(new di(s.w,s.h),new _e({map:r,roughness:.55}));a.applyMatrix4(s.M),a.receiveShadow=!0,e.add(a)}return this.tri=i,e}};var bn=.36,o1=bn/20,pi=(n,t=20,e=16)=>new Oe(n,t,e),fi=(n,t,e,i=18)=>new Xe(n,t,e,i),Z_=(n,t,e)=>new Fe(n,t,e),J_=(n,t,e)=>new N(n,t,e);function K_(n,t){let e=LOOK[n];return Hn(512,390,(i,s,r)=>{i.translate(s/2,r/2-8),i.scale(12.2,12.2);for(let a of[-1,1]){let o=a*8.3,l=i.createRadialGradient(a*13,9,0,a*13,9,4.5);l.addColorStop(0,"rgba(238,100,85,.42)"),l.addColorStop(1,"rgba(238,100,85,0)"),i.fillStyle=l,i.fillRect(a*13-5,4,10,10),t==="feliz"?(i.beginPath(),i.arc(o,4,4,Math.PI*1.05,TAU*.975),line("#2b211d",1.7)):t==="pisca"?L([o-4,3.2,o,4,o+4,3.2],"#2b211d",1.5):t==="tonto"?(L([o-3,-1,o+3,5],"#2b211d",1.6),L([o+3,-1,o-3,5],"#2b211d",1.6)):(E(o,2,5,5.9,"#fff"),E(o,2.5,3.9,4.7,e.olho),E(o,3.4,3,3,"rgba(255,255,255,.22)"),E(o,2.6,2.1,2.8,"#1a1412"),E(o+1.4,.6,1.3,1.4,"#fff"),E(o-1.3,4.3,.6,.6,"#fff"),i.beginPath(),i.ellipse(o,1.6,5.2,5.9,0,Math.PI*1.1,TAU*.95),line("#3a2a22",1.1)),i.beginPath(),i.ellipse(o,t==="feliz"?-6.5:-5.5,4.8,2,0,Math.PI*1.1,TAU*.95),line(n?e.cab:"#a98250",1.5)}t==="tonto"?E(0,13,2.6,2.4,"#8d2f33"):n||t==="feliz"?(Q("M-7 10.500q7 2.800 14 0q-1 7.800-7 7.800t-7-7.800z","#8d2f33"),Q("M-6.200 11q6.200 2.300 12.400 0l-.7 2.400q-5.500 1.500-11 0z","#fff"),E(0,16.6,3,1.3,"#e2747a")):Q("M-4.500 12.800q4.500 3.200 9 0",null,"#a4544a",1.3)})}function Q_(n){let t=LOOK[n],e=1024,i=420;return Hn(e,i,s=>{R(0,0,e,i,t.camisa);let r=rng(4);if(n)for(let a=0;a<46;a++){let o=a*173%e,l=a*97%i;s.save(),s.translate(o,l),s.rotate(r()*1-.5),s.scale(1.5,1.5),s.strokeStyle="#7f9ad6",s.lineWidth=2.2;for(let c=0;c<6;c++)s.beginPath(),s.moveTo(0,0),s.quadraticCurveTo(Math.cos(c)*12,Math.sin(c)*12-6,Math.cos(c)*18,Math.sin(c)*18+3),s.stroke();s.beginPath(),s.moveTo(0,0),s.lineTo(3,24),s.stroke(),s.restore()}else for(let a=0;a<2600;a++)R(r()*e,r()*i,7,1.5,a%2?"rgba(255,255,255,.13)":"rgba(50,55,70,.13)");if(s.save(),s.translate(e/2,i*.5),n){R(-120,-4,236,62,"#fff",12),Q("M-104-2l14-66h96l30 66z","#fff"),R(-78,-54,42,40,t.camisa,5),Q("M-24-54h24l20 40h-44z",t.camisa);for(let a of[-68,70])E(a,62,33,33,t.camisa),E(a,62,27,27,"#fff"),E(a,62,12,12,t.camisa);R(-128,28,12,20,"#fff",3),R(-96,-82,108,8,"#fff",3),T("AVENTURA",0,-98,40,"#fff")}else{let a=new Path2D("M-120 92l34-54 44-22 30-44 22-58 20-22h72l14 30-12 16-44 8-4 20 36 4 0 16-38 8-20 52 12 40 30 18-40 10-34-30-44-2-16 34-46 2 10-36-22 4z");s.save(),s.clip(a),["#e8434f","#f58a35","#ffcf3f","#45c2b0","#2f6fc4","#8257c2"].forEach((o,l)=>R(-140,-112+l*37,300,38,o)),s.fillStyle="rgba(255,255,255,.38)";for(let o=-104;o<120;o+=18)for(let l=-130;l<150;l+=20)s.beginPath(),s.arc(l,o,5,0,TAU),s.fill();s.restore(),s.strokeStyle="#fff",s.lineWidth=4,s.stroke(a)}s.restore(),n?(R(0,0,e,20,"#2c4480"),R(0,20,e,7,"#fff")):R(0,0,e,16,t.manga)})}function j_(n){let t=LOOK[n];return Hn(256,256,e=>{if(R(0,0,256,256,t.berm),n)R(0,0,256,34,t.berm2);else for(let i=0;i<11;i++){let s=i*25;Q(`M-10 ${s}q40 30 80 4t80 4 80-6 50 6`,null,i%2?t.berm2:"#2f7f55",9)}})}function tv(n){let t=new Oe(1,48,30),e=t.attributes.position,i=J_();for(let s=0;s<e.count;s++){i.fromBufferAttribute(e,s).normalize();let r=Math.atan2(i.x,i.z),a=Math.abs(r),o=(u,f,m)=>(m=clamp((m-u)/(f-u),0,1),m*m*(3-2*m)),l=lerp(n?.6:.56,0,o(.78,1.15,a));l=lerp(l,-.5,o(1.5,2.1,a)),a>1.18&&a<1.42&&(l-=.14),l+=a<1?.035*Math.sin(r*(n?9:17)+1):.02*Math.sin(r*13);let c=o(l-.02,l+.1,i.y),d=o(.3,1,i.y),h=lerp(.93,1.035+d*(n?.1:.05),c);if(h+=c*(.005*Math.sin(r*21+i.y*9)+.009*Math.sin(i.x*11+i.z*8+i.y*5)),n){let u=Math.exp(-((i.x-.22)**2)*5-(i.y-.72)**2*9)*o(.1,.6,i.z)*c;h+=u*.2+c*.018*Math.sin(i.x*13-i.z*9)}e.setXYZ(s,i.x*h,i.y*h,i.z*h*.97)}return t.computeVertexNormals(),t}var ev=[{cor:"#f7f7f2",det:"#2fae6b",sola:"#ffffff",bico:"#2fae6b"},{cor:"#e8402f",det:"#ffd23e",sola:"#ffffff",bico:"#f7f7f2"}];function iv(n,t,e){let i=ev[n],s=Ef;e(t,fi(.064,.064,.1,16),s("#fff"),0,.085,0),e(t,fi(.082,.092,.075,18).scale(1,1,1.12),s(i.cor),0,.035,-.005),e(t,pi(.1,20,14).scale(.9,.66,1.55),s(i.cor),0,.002,.055),e(t,pi(.088,18,12).scale(.98,.55,.8),s(i.bico),0,-.012,.15),e(t,new Bi(.088,.13,6,18).rotateX(Math.PI/2).scale(1.06,.36,1),s(i.sola),0,-.038,.06),e(t,new Bi(.09,.13,4,18).rotateX(Math.PI/2).scale(1.05,.1,1),s(i.det),0,-.034,.06);for(let r=0;r<3;r++)e(t,new Bi(.009,.07,3,6).rotateZ(Math.PI/2+(r%2?.25:-.25)),s(n?"#fff":i.det),0,.068-r*.012,.065+r*.033);for(let r of[-1,1])for(let a of[.02,.055])e(t,new Fe(.012,.06,.016).rotateX(.45),s(i.det),r*.09,.01,a)}var nv={pescador:n=>[[new Ln([[0,.36],[.16,.35],[.3,.27],[.36,.1],[.38,.03],[.66,-.05],[.67,-.03],[.4,.07]].map(t=>new nt(...t)),30),"#efc76f","palha"],[fi(.385,.395,.08,30).translate(0,.08,0),"#ef5b3f","tecido"]],bone:()=>[[new Oe(.43,28,12,0,TAU,0,Math.PI/2).scale(1,.86,1),"#1463a5","tecido"],[fi(.3,.3,.035,26).scale(1,1,1.15).translate(0,.03,.36),"#ef5b3f","tecido"],[pi(.035).translate(0,.37,0),"#ef5b3f","tecido"],[fi(.1,.1,.03,20).rotateX(1.25).translate(0,.2,.405),"#ffc533","liso"]],pirata:()=>{let n=new Pi;n.moveTo(-.58,.1),n.quadraticCurveTo(-.36,.5,0,.5),n.quadraticCurveTo(.36,.5,.58,.1),n.quadraticCurveTo(0,.2,-.58,.1);let t=new zi(n,{depth:.05,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,curveSegments:14});return[[new Oe(.43,24,10,0,TAU,0,Math.PI/2).scale(1,.8,1),"#24262e","tecido"],[t.clone().rotateX(-.12).translate(0,-.02,.36),"#2a2d36","tecido"],[t.clone().rotateX(.12).translate(0,-.02,-.42),"#24262e","tecido"],[pi(.085).scale(1,1,.5).translate(0,.27,.42),"#fff","liso"],[Z_(.09,.05,.05).translate(0,.18,.435),"#fff","liso"],...[-1,1].map(e=>[pi(.022).translate(e*.032,.27,.465),"#111","liso"])]},faroleiro:()=>[[fi(.5,.42,.2,30).translate(0,.27,0),"#fff","tecido"],[fi(.425,.425,.17,30).translate(0,.1,0),"#0d2b4e","tecido"],[fi(.33,.33,.03,26).scale(1,1,.8).rotateX(.25).translate(0,.01,.3),"#15171d","liso"],[pi(.07).scale(1,1,.5).translate(0,.2,.44),"#ffc533","ouro"]],boto:()=>[[new Oe(.45,28,14,0,TAU,0,Math.PI*.56),"#6f8ba3","tecido"],[new Ge(.15,.34,10).scale(.35,1,1).rotateX(-.5).translate(0,.52,-.08),"#587489","tecido"],[pi(.15).scale(1,.6,1.3).translate(0,.1,.46),"#dbe7ee","tecido"],...[-1,1].map(n=>[pi(.04).translate(n*.19,.2,.38),"#16222e","liso"])],carnaval:()=>[[fi(.36,.33,.52,30).translate(0,.32,0),"#7d3cae","tecido"],[fi(.58,.58,.035,34).translate(0,.06,0),"#7d3cae","tecido"],[fi(.345,.345,.1,30).translate(0,.13,0),"#ffc533","ouro"],...[0,1,2,3,4].map(n=>[pi(.05).translate(Math.sin(n*1.2)*.35,.3+n%2*.14,Math.cos(n*1.2)*.35),["#3ad0c0","#ef5b3f","#ffc533"][n%3],"liso"]),...[0,1,2].map(n=>[new Ge(.09,.6,8).scale(1,1,.3).rotateZ(-.5+n*.22).translate(.38,.5+n*.05,-.06),["#3ad0c0","#ffc533","#ef5b3f"][n],"tecido"])],coroa:()=>[[fi(.42,.4,.13,30,1).translate(0,.12,0),"#ffc533","ouro"],...[...Array(9)].flatMap((n,t)=>{let e=t*TAU/9,i=Math.sin(e)*.41,s=Math.cos(e)*.41;return[[new Ge(.09,.26,8).translate(i,.29,s),"#ffc533","ouro"],[pi(.05,10,8).translate(i,.43,s),t%2?"#ff9fb0":"#fff","liso"]]})]},Gl=class{constructor(t,e){this.i=t,this.mats=e;let i=LOOK[t],s=this.g=new ce,r=na("tecido"),a=na("cabelo"),o=this.corpo=new ce;s.add(o);let l=new mn({color:i.pele,roughness:.58,sheen:.5,sheenColor:"#ff9a78",sheenRoughness:.5}),c=(v,_="#fff")=>new _e({map:v,color:_,normalMap:r.normalMap,normalScale:new nt(.7,.7),roughness:.88}),d=(v,_,w,M=0,p=0,S=0)=>{let D=new jt(_,w);return D.position.set(M,p,S),D.castShadow=D.receiveShadow=!0,v.add(D),D},h=this.tronco=new ce;h.position.y=.5,o.add(h);let u=new Ln([[.245,-.03],[.25,.06],[.235,.22],[.215,.34],[.15,.415],[.1,.43]].map(v=>new nt(...v)),30,Math.PI);u.scale(1,1,.8);{let v=u.attributes.uv,_=u.attributes.position;for(let w=0;w<v.count;w++)v.setY(w,(_.getY(w)+.03)/.46)}d(h,u,c(Q_(t)));let f=c(j_(t));d(h,fi(.235,.24,.14,26).scale(1,1,.8),f,0,-.05,0),d(h,fi(.085,.1,.14,14),l,0,.45,0);let m=c(null,i.manga);this.br=[-1,1].map(v=>{let _=new ce;_.position.set(v*.215,.35,0),h.add(_),d(_,new Bi(.082,.1,6,14),m,0,-.05,0);let w=new ce;return w.position.y=-.14,_.add(w),d(w,new Bi(.05,.17,6,12),l,0,-.07,0),d(w,pi(.07,14,10),l,0,-.2,0),_.q=v,_.ante=w,_}),this.pe=[-1,1].map(v=>{let _=new ce;_.position.set(v*.115,.5,0),o.add(_),d(_,fi(.115,.125,.2,16),f,0,-.07,0),d(_,new Bi(.06,.16,6,12),l,0,-.14,0);let w=new ce;w.position.y=-.235,_.add(w),d(w,new Bi(.056,.15,6,12),l,0,-.1,0);let M=new ce;return M.position.y=-.225,w.add(M),iv(t,M,d),{a:_,j:w,p:M,q:v}});let y=this.cab=new ce;y.position.y=.78,h.add(y),d(y,pi(bn,30,22).scale(1,1,.95),l);for(let v of[-1,1])d(y,pi(.085,14,10).scale(.5,1,.8),l,v*bn*1,-.03,-.01),d(y,pi(.045,10,8).scale(.4,1,.8),Ef(i.somb),v*bn*1.085,-.03,.01);d(y,pi(.045,14,10).scale(1.05,.8,.8),l,0,-.075,bn*.97),this.face={};for(let v of["normal","pisca","feliz","tonto"])this.face[v]=K_(t,v);this.fm=new _e({map:this.face.normal,transparent:!0,roughness:.35,polygonOffset:!0,polygonOffsetFactor:-2});let g=d(y,new Oe(bn*1.006,32,24,Math.PI/2-1.05,2.1,.75,1.6).scale(1,1,.955),this.fm);g.castShadow=!1;let x=new _e({map:a.map,normalMap:a.normalMap,normalScale:new nt(.3,.3),roughness:.6,color:new Pt(i.cab).lerp(new Pt(i.luz),t?.25:.55)});this.cabelo=d(y,tv(t).scale(bn,bn,bn),x);let b=[];o.traverse(v=>{v.isGroup&&b.push(v)});for(let v of b){let _={};for(let w of[...v.children])w.isMesh&&!w.material.map&&w.material.color&&(_[w.material===l?"pele":"cor"]||=[]).push(w);for(let w in _){let M=_[w];if(M.length<2&&w==="pele")continue;let p=new jt(pe(M.map(S=>[S.geometry,w==="pele"?"#fff":S.material.color,S.position.x,S.position.y,S.position.z])),w==="pele"?l:sv);p.castShadow=p.receiveShadow=!0,M.forEach(S=>v.remove(S)),v.add(p)}}this.hat=null,this.alt=i.alt,s.scale.setScalar(i.alt),this.fase=0,this.yaw=.5,this.esq=0,this.vEsq=0,this.t=t*1.7,this.ar=0,this.fel=0,this.incl=0,this.pitch=0,this.ult=0}chapeu(t){this.hat&&(this.cab.remove(this.hat),this.hat=null);let e=nv[t];if(!e)return;let i=this.hat=new ce,s={};for(let[r,a,o]of e())(s[o]||(s[o]=[])).push([r,a]);for(let r in s){let a=new jt(pe(s[r]),this.mats[r]);a.castShadow=!0,i.add(a)}i.position.set(0,.15,-.015),i.rotation.x=-.1,this.cab.add(i)}anima(t,e){let s=v=>1-Math.exp(-e*v),r=Math.abs(t.vx),a=clamp(r/5,0,1.15);this.t+=e;let o=this.fase;this.fase+=r*e*2.9/this.alt,this.passo=t.chao&&r>.6&&Math.floor(o/Math.PI)!==Math.floor(this.fase/Math.PI);let l=t.olhar!==void 0?t.olhar:t.dir*lerp(.55,1.12,clamp(r/2,0,1));this.yaw+=(l-this.yaw)*s(12),this.ar+=((t.chao?0:1)-this.ar)*s(t.chao?18:12),this.fel+=((t.feliz?1:0)-this.fel)*s(9);let c=(t.vx-this.ult)/Math.max(e,.001);this.ult=t.vx,this.incl+=(clamp(c*.012,-.28,.28)-this.incl)*s(7);let d=t.chao&&t.solo?Math.atan2(t.solo(t.x+.25)-t.solo(t.x-.25),.5):0;this.pitch+=(d-this.pitch)*s(10),this.vEsq+=(-this.esq*260-this.vEsq*17)*e,this.esq=clamp(this.esq+this.vEsq*e,-.3,.25),this.g.position.set(t.x,t.y,t.z||0),this.g.rotation.y=this.yaw;let h=this.corpo;h.scale.set(1-this.esq*.5,1+this.esq,1-this.esq*.5);let u=Math.sign(this.yaw)||1,f=Math.abs(Math.sin(this.fase))*.05*a*(1-this.ar),m=Math.sin(this.t*2.4)*.006*(1-a),y=this.fel*(t.chao?Math.abs(Math.sin(this.t*7))*.12:0);h.position.y=-.03*a+y;let g=this.tronco;g.position.y=.5+f+m,g.rotation.x=a*.16+this.incl*u-this.pitch*u*.35-this.ar*clamp(t.vy*.012,-.16,.16),g.rotation.z=Math.sin(this.fase)*.05*a,g.rotation.y=Math.sin(this.fase)*.14*a,this.cab.rotation.x=-g.rotation.x*.7+Math.sin(this.t*1.3)*.025,this.cab.rotation.y=-this.yaw*.28+Math.sin(this.t*.7)*.07*(1-a),this.cab.rotation.z=-g.rotation.z+Math.sin(this.t*.9)*.025+(t.tonto?Math.sin(this.t*22)*.15:0);for(let v of this.br){let _=Math.sin(this.fase+(v.q>0?0:Math.PI))*a;v.rotation.x=lerp(_*.95,-.5,this.ar)*(1-this.fel),v.rotation.z=v.q*lerp(lerp(.13,1.5,this.ar*.8),2.6+Math.sin(this.t*14)*.2,this.fel),v.ante.rotation.x=-lerp(.25+a*.9,.2,Math.max(this.ar,this.fel))}for(let v of this.pe){let _=this.fase+(v.q>0?Math.PI:0),w=Math.cos(_)*.3*a,M=Math.max(0,-Math.sin(_))*.17*a;t.chao&&t.solo&&(M+=clamp((t.solo(t.x+u*w*.9)-t.y)/this.alt,-.16,.2)),w=lerp(w,v.q*.16,this.ar),M=lerp(M,v.q>0?.2:.1,this.ar),M-=y;let p=.5+f-M-.05,S=clamp(Math.hypot(w,p),.1,.235*2-.004),D=Math.atan2(w,p),P=Math.acos(S/2/.235);v.a.position.y=.5+f,v.a.rotation.x=-(D+P),v.j.rotation.x=2*P,v.p.rotation.x=-(D+P)*-1-2*P-this.pitch*u*(1-this.ar)+Math.max(0,-Math.sin(_))*.5*a}let x=this.t%3.6<.13,b=t.tonto?"tonto":t.feliz?"feliz":x?"pisca":"normal";this.fm.map!==this.face[b]&&(this.fm.map=this.face[b])}pancada(t){this.vEsq-=t}},sv=new _e({vertexColors:!0,roughness:.6}),bf={},Ef=n=>bf[n]||(bf[n]=new _e({color:n,roughness:.6}));var Wi={vel:5.3,acel:34,freio:30,ar:20,g:34,pulo:12.1,coyote:.11,buffer:.13,queda:19},Vl=class{constructor(t,e,i,s){Object.assign(this,{i:t,dif:e,x:i,y:s,vx:0,vy:0,dir:1,chao:!0,coy:0,buf:0,z:t?.55:-.25,hp:DIFS[e].hp,inv:0,conchas:0,lixo:0,estrelas:0,ouro:0,pontos:0,bolha:null,seguro:[i,s],poder:null,tp:0,duplo:!1,plat:null,auto:0,tonto:0,feliz:0,fora:0,chegou:!1,seg:!1})}get yc(){return this.y}get filhote(){return this.dif===0}passo(t,e,i){let s=i.ev;if(this.inv=Math.max(0,this.inv-t),this.tonto=Math.max(0,this.tonto-t),this.feliz=Math.max(0,this.feliz-t),this.tp>0&&(this.tp-=t)<=0&&(this.poder=null),this.bolha)return this.naBolha(t,e,i);let r=(e.r?1:0)-(e.l?1:0);this.tonto>.9&&(r=0),r&&(this.dir=r);let a=e.ja,o=e.a||e.u;if(a?this.buf=Wi.buffer:this.buf-=t,this.filhote&&this.chao&&r){let y=this.x+r*.55;(this.beira(y,i)||i.perigo(this,r))&&(this.buf=.05,this.auto=r)}this.auto&&!this.chao?(r=r||(i.solo(this.x)===null?this.auto:0),i.solo(this.x)===null&&(this.vx=this.auto*Math.max(Math.abs(this.vx),Wi.vel*.96))):this.chao&&this.buf<=0&&(this.auto=0);let l=r*Wi.vel,c=(this.chao?r&&Math.sign(r)===Math.sign(this.vx||r)?Wi.acel:Wi.freio*1.25:Wi.ar)*t;this.vx+=clamp(l-this.vx,-c,c),this.coy=this.chao?Wi.coyote:this.coy-t,this.buf>0&&(this.coy>0||this.poder==="asa"&&this.duplo)&&(this.coy<=0&&(this.duplo=!1),this.vy=Wi.pulo,this.buf=this.coy=0,this.chao=!1,this.plat=null,this.seg=!0,s("pulo",this),this.auto&&(this.vx=this.auto*Wi.vel)),this.seg&&!o&&this.vy>5&&!this.auto&&!this.filhote&&(this.vy*=.5,this.seg=!1),this.vy=Math.max(-Wi.queda,this.vy-Wi.g*(this.vy<0?1.12:1)*t),this.plat&&this.chao&&(this.x+=this.plat.dx||0);let d=this.x+this.vx*t,h=i.solo(d,.12);h!==null&&this.y<h-.35?this.vx=0:this.x=clamp(d,i.ini,i.fim);for(let y of i.portoes)!y.aberto&&Math.abs(this.x-y.x)<.55&&(this.x=y.x+(this.x<y.x?-.55:.55),this.vx=0);let u=this.y,f=this.chao;this.y+=this.vy*t,this.chao=!1,this.plat=null;let m=i.solo(this.x,.2);if(m!==null&&this.vy<=0&&(this.y<=m||f&&this.y-m<.3)&&u>=m-.5)this.pousa(m,f,i);else if(this.vy<=0){for(let y of i.plats)if(this.x>y.x0-.22&&this.x<y.x1+.22&&u>=y.y-.06-Math.abs(y.dy||0)&&this.y<=y.y+(f?.12:0)&&!(e.d&&e.a)){this.pousa(y.y,f,i),this.plat=y;break}}this.chao&&(this.duplo=!0,!this.plat&&i.solo(this.x-.7)!==null&&i.solo(this.x+.7)!==null&&!i.perto(this)&&(this.seguro=[this.x,this.y])),this.y<i.agua-.3&&(s("agua",this),this.cai(i))}beira(t,e){if(e.solo(t)!==null&&Math.abs(e.solo(t)-this.y)<.6||e.solo(t)!==null&&this.plat)return!1;let i=this.plat;return i?t>i.x1+.1||t<i.x0-.1:!e.plats.some(s=>t>s.x0&&t<s.x1&&Math.abs(s.y-this.y)<.3)}pousa(t,e,i){let s=this.vy;this.y=t,this.vy=0,this.chao=!0,e||i.ev("pouso",this,-s)}cai(t){this.filhote||this.dano(t,!0),this.embolha()}embolha(){this.bolha||(this.bolha={t:0},this.vx=this.vy=0,this.auto=0,this.chao=!1)}dano(t,e){return this.filhote||this.inv>0||this.poder==="escudo"?!1:(this.hp--,this.inv=1.7,this.tonto=1.15,e||(this.vy=7,this.vx=-this.dir*4,this.chao=!1),t.ev("dano",this),this.hp<=0&&(this.hp=DIFS[this.dif].hp,this.seguro=[...t.check],this.embolha(),t.ev("volta",this)),!0)}naBolha(t,e,i){let s=this.bolha,r=i.js.find(m=>m!==this&&!m.bolha);s.t+=t;let a=r?r.x-(r.chegou?0:.9):this.seguro[0],o=(r?r.y:this.seguro[1])+2,l=a-this.x,c=o-this.y,d=Math.hypot(l,c),h=Math.min(d/t,clamp(d*3,4,26));d>.01&&(this.x+=l/d*h*t,this.y+=c/d*h*t);let u=i.solo(this.x,.3),f=r&&Math.hypot(r.x-this.x,r.y+.9-this.y)<1.3;d<1.2&&u!==null&&s.t>.6&&(e.ja||s.t>2||f)&&(this.bolha=null,this.vy=0,this.inv=1.5,i.ev("estoura",this))}};var ra=[["#f6c95c","#2c6e9e"],["#e88468","#2f7a53"],["#86c2dd","#8c3b2b"],["#f3ecdc","#1463a5"],["#e9a6a0","#35506e"],["#a9cf9f","#7b4b2c"],["#f0b27a","#2f6f4f"],["#c5b4dc","#5b3f78"]];function kl(n,t,e,i,[s,r],a={}){n.cx(0,0,-i/2,t,e,i,"reboco",s),n.cx(0,0,-i/2+.04,t+.06,.55,i,"cantaria","#cfc6b8");for(let c of[-1,1])n.cx(c*(t/2-.14),0,-i/2+.06,.32,e,i,"liso","#fffaf0");n.cx(0,e-.28,-i/2+.1,t+.14,.3,i+.1,"liso","#fffaf0"),n.telhado(t,1.35,i,0,e,0);let o=Math.max(2,Math.round(t/1.95)),l=e>5;l&&n.cx(0,3.15,.03,t,.16,.1,"liso","#fffaf0");for(let c=0;c<o;c++){let d=-t/2+t*(c+.5)/o;c===o>>1&&!a.semPorta?n.porta(d,0,0,r):n.janela(d,1.05,0,r),l&&!a.semAlto&&n.janela(d,3.75,0,r)}}function Tf(n,t,e,i){n.cil(t,e,i,.12,.2,.4,"ferro","#9aa",8),n.cil(t,e+.4,i,.05,.07,2.7,"ferro","#9aa",8),n.cil(t,e+3.1,i,.17,.1,.42,"luz","#fff",6),n.cil(t,e+3.52,i,.03,.24,.22,"ferro","#9aa",6),n.barra(t-.3,e+2.95,i,t+.3,e+2.95,i,.025,"ferro","#9aa")}function wf(n,t,e,i,s,r){let a=t,o=e;for(let l=0;l<7;l++){let c=t+Math.sin(l*.25+r())*.1*l*s,d=e+(l+1)*.68*s;n.barra(a,o,i,c,d+.04,i,(.17-l*.012)*s,"madeira",l%2?"#c9b090":"#b59c7c"),a=c,o=d}for(let l=0;l<11;l++)n.inst("fronde",l%2?"#6fa04a":"#86b455",a,o,i,{s:s*(.9+r()*.25),ry:l*TAU/11+r()*.3,rz:l%3*.2-.05})}function Af(n,t,e,i,s,r,a){n.barra(t,e,i,t+.1,e+2.2*s,i,.17*s,"madeira","#a08668"),n.barra(t,e+1.6*s,i,t+.8*s,e+2.7*s,i,.08*s,"madeira","#a08668");for(let[o,l,c,d]of[[0,3.1,0,1.15],[-.95,2.75,.2,.85],[.95,2.8,-.1,.9],[.25,2.6,.7,.8],[0,3.8,-.2,.75]])n.inst("copa",a[Math.floor(r()*a.length)],t+o*s,e+l*s,i+c*s,{s:d*s,ry:r()*6})}var sa="#7fa58a";function Wl(n,t,e,i,s){n.barra(t-s/2,e+.86,i,t+s/2,e+.86,i,.035,"ferro","#889");for(let r=0;r<=s/.2;r++)n.inst("baluste","#889",t-s/2+r*.2,e,i)}var Oh={casario:[0,()=>{}],museu:[14,n=>{let t="#e2ad3e",e="#2f6f4f";n.cx(0,0,-4,12,6.9,8,"reboco","#fdf8ea"),n.cx(0,0,-3.95,12.1,.6,8,"cantaria","#cfc6b8"),n.cx(0,3.35,-3.94,12.05,.2,8,"liso",t);for(let i of[-5.85,-1.95,1.95,5.85])n.cx(i,0,.03,.32,6.9,.14,"liso",t);n.cx(0,6.6,-3.9,12.3,.34,8.1,"liso",t),n.telhado(12,1.9,8,0,6.9,0);for(let i=0;i<5;i++){let s=-4.7+i*2.35;n.porta(s,3.55,.02,e,t,.95),n.cx(s,3.45,.35,1.5,.1,.7,"cantaria","#ddd"),Wl(n,s,3.52,.66,1.4),i%2?n.porta(s,0,.02,e,t):n.janela(s,1.1,.02,e,t)}for(let i=0;i<9;i++)n.cx(7.5-i*.22,0,-1-i*0,.24,.38*(i+1),1.5,"cantaria","#d8cfbd");n.cil(0,8.2,-.6,.04,.05,2.2,"madeira","#fff",6),n.cx(.62,9.9,-.6,1.2,.25,.03,"tecido","#2d9a4b"),n.cx(.62,9.65,-.6,1.2,.25,.03,"tecido","#fff"),n.cx(.62,9.4,-.6,1.2,.25,.03,"tecido","#ffd23e"),n.placa("MUSEU ANITA GARIBALDI",4.6,.52,0,3.03,.16,"#fff6dd","#6b4b1e")}],anita:[6,n=>{n.cx(0,0,0,3.4,.3,3,"cantaria","#ddd"),n.cx(0,.3,0,2.6,.28,2.2,"cantaria","#eee"),n.cx(0,.58,0,1.6,2,1.3,"cantaria","#f2ebdf"),n.cx(0,2.5,0,1.9,.2,1.6,"cantaria","#ddd"),n.placa("ANITA GARIBALDI",1.35,.34,0,1.7,.67,"#5c4a2c","#ffe7ae"),n.cil(0,2.7,0,.24,.62,1.15,"bronze",sa,14),n.cil(0,3.75,0,.3,.24,.62,"bronze",sa,12),n.esf(0,4.68,0,.22,"bronze",sa),n.esf(0,4.75,-.11,.25,"bronze","#4f6b58"),n.esf(0,4.5,-.25,.17,"bronze","#4f6b58",{sy:1.6}),n.barra(.28,4.25,0,.85,4.75,.1,.085,"bronze",sa),n.barra(-.28,4.25,0,-.55,3.7,.2,.085,"bronze",sa),n.barra(.85,3.1,.1,.85,6.3,.1,.035,"ferro","#997");for(let[t,e]of["#2d9a4b","#fff","#ffd23e"].entries())n.cx(1.45,6-t*.24,.1,1.15,.24,.04,"tecido",e)}],igreja:[14,n=>{let t="#e2b04a",e="#1463a5";n.cx(0,0,-5,7,7.2,10,"reboco","#fffdf3"),n.prisma([[-3.7,0],[3.7,0],[0,2.4]],10,"reboco","#fffdf3",0,7.2,-10);for(let i of[-1,1])n.barra(i*3.75,7.2,.08,0,9.65,.08,.13,"liso",t);n.cx(0,9.6,0,.13,1.3,.13,"liso","#fff"),n.cx(0,10.25,0,.7,.13,.13,"liso","#fff");for(let i of[-1,1]){let s=i*4.9;n.cx(s,0,-1.4,2.8,9,2.9,"reboco","#fff8e3");for(let r of[3.4,6,8.9])n.cx(s,r,-1.4,3.05,.24,3.1,"liso",t);for(let r of[-1,1])n.cx(s+r*1.3,0,.04,.24,9,.14,"liso",t);n.cx(s,6.5,.03,1.1,1.9,.08,"liso","#4a3a2a"),n.cil(s,7,.12,.18,.38,.6,"ouro","#fff",12),n.janela(s,3.9,0,e,t),n.janela(s,1.1,0,e,t),n.geo(new Oe(1.35,14,8,0,TAU,0,Math.PI/2),"liso","#e6ecec",s,9.15,-1.4,{sy:1.25}),n.cil(s,10.8,-1.4,.06,.22,.6,"liso",t,8),n.cx(s,11.3,-1.4,.09,.9,.09,"liso","#fff"),n.cx(s,11.8,-1.4,.5,.09,.09,"liso","#fff")}n.porta(0,0,.02,"#3d6f9c",t,1.5);for(let i of[-2,0,2])n.janela(i,4.75,.02,e,t);n.geo(new Hi(.5,.12,8,20),"liso",t,0,8.1,.05),n.barra(0,8.1,-.02,0,8.1,.06,.46,"vidro");for(let i=0;i<3;i++)n.cx(0,0,.9-i*.3,5-i*.7,.16*(i+1),.4,"cantaria","#ddd")}],casaanita:[9,n=>{kl(n,8,3.9,6,["#fbf5e4","#2c6e9e"]),n.placa("CASA DE ANITA",2.6,.42,0,3.22,.12,"#2c6e9e","#fff")}],carioca:[11,n=>{n.prisma([[-4.6,0],[4.6,0],[4.6,3.3],[3,3.6],[1.9,4.6],[0,5.1],[-1.9,4.6],[-3,3.6],[-4.6,3.3]],.7,"reboco","#f7f2e4",0,0,-.7);for(let[t,e,i,s]of[[-4.6,3.3,-3,3.6],[-3,3.6,-1.9,4.6],[-1.9,4.6,0,5.1],[0,5.1,1.9,4.6],[1.9,4.6,3,3.6],[3,3.6,4.6,3.3]])n.barra(t,e,-.3,i,s,-.3,.2,"cantaria","#d8cfbd");for(let t=0;t<11;t++)for(let e=0;e<4;e++){let i=-3+t*.6,s=1.35+e*.55;n.cx(i,s,.03,.56,.51,.05,"liso","#eaf2fb"),n.cx(i,s+.13,.05,.24,.24,.04,"liso",(t+e)%2?"#1463a5":"#5f9fd4",{rz:Math.PI/4})}n.placa("1863",1.5,.6,0,4.1,.05,"#fffaf0","#1463a5"),n.cx(0,0,.8,5,.85,1.5,"cantaria","#cfc6b8"),n.cx(0,.8,.8,4.6,.06,1.1,"vidro","#8fe3ff");for(let t of[-1.1,1.1])n.esf(t,1.9,.12,.24,"ouro"),n.barra(t,1.82,.2,t,1.75,.6,.05,"ouro"),n.barra(t,1.75,.6,t,.85,.75,.045,"vidro","#d8f6ff")}],mussi:[11,n=>{n.cx(0,0,-4,10,5.6,8,"reboco","#f6dfb4"),n.cx(0,0,-3.8,3.4,7.6,8,"reboco","#fbeccb");for(let t of[-1,0,1])n.cx(t,4,.24,.36,3.4,.1,"liso","#d9795a");for(let t of[-1,1])n.cx(t*3.4,5.5,-3.95,3.5,.3,8.1,"liso","#d9795a"),n.cx(t*3.4,3.9,.04,2.2,1.1,.08,"vidro"),n.cx(t*3.4,4.4,.09,2.2,.06,.06,"liso","#fff"),n.cx(t*3.4,.9,.05,1.5,1.7,.12,"madeira","#a06040"),n.placa(t<0?"HOJE":"AMIGOS",1.2,1.4,t*3.4,1.75,.13,"#fff3cf","#ef5b3f");n.cx(0,2.85,.7,7.4,.5,1.5,"liso","#1f5f86"),n.placa("CINE TEATRO MUSSI",5,.46,0,3.1,1.47,"#1f5f86","#fff3cf");for(let t=0;t<12;t++)n.esf(-3.5+t*.636,2.82,1.4,.075,"luz");n.porta(-.7,0,.22,"#8a4632","#fbeccb",.95),n.porta(.7,0,.22,"#8a4632","#fbeccb",.95)}],docas:[15,n=>{n.cx(0,0,-3.5,13.4,4.2,7,"reboco","#f2c04d"),n.cx(0,0,-3.45,13.5,.6,7,"cantaria","#cfc6b8"),n.telhado(13.4,1.7,7,0,4.2,0),n.cx(0,3.9,-3.4,13.7,.3,7.1,"liso","#fffaf0");for(let t=0;t<5;t++){let e=-5.2+t*2.6;n.porta(e,0,.02,"#7b4b2c","#fff8e3",1.06)}n.placa("MERCADO P\xDABLICO",5.4,.62,0,3.42,.14);for(let t of[-4,-2.9,3.1]){n.cx(t,0,1.5,.9,.5,.7,"madeira","#d8b080");for(let e=0;e<7;e++)n.esf(t-.3+e%4*.2,.55,1.35+(e>>2)*.25,.13,"liso",t>0?"#ff9a3a":t<-3.5?"#e8503a":"#8fb54a")}}],marco:[7,n=>{n.cx(0,0,0,4,.35,3.4,"cantaria","#ddd"),n.cx(0,.35,0,2.6,.4,2.2,"cantaria","#eee"),n.geo(new Xe(.5,.75,5,4,1).rotateY(Math.PI/4),"cantaria","#f2ece0",0,3.2,0),n.esf(0,6.1,0,.55,"liso","#1463a5"),n.geo(new Hi(.56,.035,6,28),"ouro","#fff",0,6.1,0),n.geo(new Hi(.56,.035,6,28),"ouro","#fff",0,6.1,0,{rx:1.5708}),n.placa("TORDESILHAS 1494",2,.42,0,.56,1.12,"#7a5a2c","#fff3cf")}]};function Rf(n,t){let e=new ce,i=rng(8),s=(r,a,o,l,c,d)=>{let h=t+260,u=90,f=new di(h,30,u,5),m=f.attributes.position,y=new Float32Array(m.count*3),g=new Pt;f.rotateX(-Math.PI/2);for(let v=0;v<m.count;v++){let _=m.getX(v),w=(m.getZ(v)+15)/30,M=Math.sin(w*Math.PI),p=M*a*(.45+.3*Math.sin(_*c)+.2*Math.sin(_*c*2.7+2)+.07*i());m.setY(v,o+p+(d?M*15*Math.exp(-((_-d)**2)/700):0)),g.set(l).multiplyScalar(.85+i()*.3),y.set([g.r,g.g,g.b],v*3)}f.setAttribute("color",new Je(y,3)),f.computeVertexNormals();let x=f.attributes.uv;for(let v=0;v<x.count;v++)x.setXY(v,x.getX(v)*h*.1,x.getY(v)*3);let b=new jt(f,n.terra);return b.position.set(t/2,0,r),e.add(b),b};return s(-88,17,-2.2,"#86a36a",.03),s(-66,9,-2.2,"#8fae62",.05,18),e}var ke={},Xl={},Ve=(n,t=14,e=10)=>new Oe(n,t,e),aa=(n,t,e)=>new Fe(n,t,e),oi=(n,t,e,i=12)=>new Xe(n,t,e,i),If=()=>ke.v||(ke.v=new _e({vertexColors:!0,roughness:.5})),mi=(n,t,e)=>{let i=new jt(Xl[n]||(Xl[n]=t()),e||If());return i.castShadow=!0,i},Cf=(n,t,e=0,i=0)=>n.rotateX(t).rotateY(e).rotateZ(i);function Bh(n,t,e=.06){let i=new Pi;for(let s=0;s<10;s++){let r=Math.PI/2+s*Math.PI/5,a=s%2?n*.52:n;i[s?"lineTo":"moveTo"](Math.cos(r)*a,Math.sin(r)*a)}return i.closePath(),new zi(i,{depth:t,bevelEnabled:!0,bevelSize:e,bevelThickness:e,bevelSegments:2}).translate(0,0,-t/2)}var rv=()=>{let e=[],i=[],s=[];for(let o=0;o<2;o++)for(let l=0;l<=4;l++)for(let c=0;c<=24;c++){let d=(c/24-.5)*2.5,h=Math.cos(d*11.3),u=l/4,f=u*(.43+.025*h)*(1-Math.abs(d)*.1),m=.5+.5*h;e.push(Math.sin(d)*f,Math.cos(d)*f-.2,(o?-1:1)*(Math.sin(Math.min(1,u*1.08)*Math.PI)*.1*(1-(d/1.5)**2*.6)+.022*h*u*(1-u*.6)+.012));let y=.55+u*.45;i.push(1,(.34+m*.3)*y+.1,(.27+m*.25)*y+.12)}let r=125;for(let o=0;o<2;o++)for(let l=0;l<4;l++)for(let c=0;c<24;c++){let d=o*r+l*25+c,h=d+1,u=d+24+1,f=u+1;o?s.push(d,u,h,h,u,f):s.push(d,h,u,h,f,u)}let a=new we;return a.setAttribute("position",new se(e,3)),a.setAttribute("color",new se(i,3)),a.setIndex(s),a.computeVertexNormals(),a},gi={concha(){return mi("concha",rv,ke.co||(ke.co=new mn({vertexColors:!0,roughness:.25,clearcoat:.6,iridescence:.5,side:bi})))},estrela(){return mi("estr",()=>Bh(.27,.08),ke.es||(ke.es=new _e({color:"#ffc21f",emissive:"#ff9a10",emissiveIntensity:.55,roughness:.25,metalness:.45})))},dourado(){let n=new ce,t=ke.ou||(ke.ou=new _e({color:"#ffb81e",roughness:.2,metalness:1,emissive:"#a85c00",emissiveIntensity:.35}));return n.add(Pf(t,t)),n.children[0].scale.setScalar(.42),n},lixo(n){return mi("lixo"+n,[()=>pe([[oi(.13,.13,.42),"#6fd6b0"],[oi(.05,.11,.14),"#6fd6b0",0,.28],[oi(.065,.065,.08),"#e8434f",0,.38],[oi(.135,.135,.15),"#fff",0,-.02]]),()=>pe([[oi(.16,.16,.38),"#d2d8de"],[oi(.163,.163,.2),"#ef5b3f"],[oi(.14,.14,.4),"#eef2f5"]]),()=>pe([[Ve(.28,10,8),"#e6ebef",0,0,0,1,1.05,.8],[new Ge(.12,.24,7),"#dfe5ea",0,.36],[oi(.05,.05,.05,8),"#ef5b3f",0,.27]]),()=>pe([[new Hi(.24,.1,8,18),"#33383f"]])][n],ke.lx||(ke.lx=new _e({vertexColors:!0,roughness:.35})))},siri(){let n=new ce,t="#f0703f",e="#c94a2a";return n.add(mi("siri",()=>pe([[Ve(.34,16,10),t,0,.27,0,1,.62,.72],[Ve(.24),"#ff9a68",0,.36,.02,1,.5,.7],...[-1,1].flatMap(i=>[[oi(.025,.03,.2,6),e,i*.11,.52,.12],[Ve(.085),"#fff",i*.11,.64,.13],[Ve(.045),"#151515",i*.11,.645,.195]]),[aa(.16,.025,.03),"#7c2812",0,.22,.25]]))),n.pin=[-1,1].map(i=>{let s=mi("pinca"+i,()=>pe([[Ve(.14,10,8),"#e8603a",0,.1,0,1,1.25,.6],[new Ge(.055,.2,6),"#ffb38c",-.06,.29],[new Ge(.055,.2,6),"#ffb38c",.07,.28],[oi(.045,.045,.22,6),e,0,-.05]]));return s.position.set(i*.42,.36,.08),n.add(s),s}),n.pern=[-1,1].flatMap(i=>[0,1,2].map(s=>{let r=mi("perna",()=>pe([[oi(.03,.018,.32,5).translate(0,-.16,0),e]]));return r.position.set(i*.28,.24,.12-s*.13),r.q=i,r.rotation.z=i*.9,n.add(r),r})),n.scale.setScalar(1.25),n},gaivota(){let n=new ce;return n.add(mi("gaiv",()=>pe([[Ve(.26,14,10),"#fff",0,0,0,1.55,.8,.85],[Ve(.16),"#fff",.42,.16,0],[Cf(new Ge(.06,.26,7),0,0,-Math.PI/2),"#f5a623",.64,.13],...[-1,1].map(t=>[Ve(.03,8,6),"#111",.5,.2,t*.12]),[Cf(new Ge(.16,.34,4),0,0,Math.PI/2),"#e4eaee",-.5,.02,0,1,.3,1]]))),n.asas=[-1,1].map(t=>{let e=new ce;return e.add(mi("asa"+t,()=>pe([[Ve(.2,10,6),"#b6c3cc",0,0,t*.4,1,.16,2.3],[Ve(.14,10,6),"#3d4853",-.04,0,t*.86,1,.14,1.3]]))),e.position.set(0,.1,t*.12),n.add(e),e}),n},nevoinha(){let n=new ce,t=ke.nv||(ke.nv=new _e({roughness:.9,emissive:"#40306a",emissiveIntensity:.3,vertexColors:!0}));return n.add(mi("nev",()=>pe([[Ve(.34),"#8b7cb2",0,.36],[Ve(.26),"#7c6da6",-.3,.24,.05],[Ve(.26),"#7c6da6",.3,.24,.05],[Ve(.22),"#9486bd",0,.2,.2],...[-1,1].flatMap(e=>[[new Ge(.08,.22,6),"#5c4c88",e*.2,.72,0],[Ve(.085,10,8),"#ffffff",e*.13,.44,.3,1,1.2,.6],[Ve(.045,8,6),"#1c1230",e*.12,.42,.36]])]),t)),n},bolha(){return new jt(Xl.bo||(Xl.bo=Ve(1,24,18)),ke.bo||(ke.bo=new mn({color:"#bfeaff",transparent:!0,opacity:.32,roughness:.03,metalness:0,clearcoat:1,iridescence:1,depthWrite:!1})))},bandeira(){let n=new ce;n.add(mi("mastro",()=>pe([[oi(.05,.06,2.6,8),"#e8dcc8",0,1.3],[Ve(.1),"#ffc533",0,2.65],[oi(.28,.34,.16,12),"#9a938a",0,.08]])));let t=mi("pano",()=>new di(.95,.6,8,1).translate(.5,0,0),new _e({color:"#7d8794",side:bi,roughness:.8}));return t.material=t.material.clone(),t.geometry=t.geometry.clone(),t.position.y=2.2,n.add(t),n.pano=t,n},caixa(){return mi("caixa",()=>pe([[aa(.9,.9,.9),"#1b74b8"],...[-1,1].flatMap(n=>[[aa(.98,.14,.98),"#ffc533",0,n*.4,0],[aa(.14,.98,.98),"#ffc533",n*.42,0,0]]),[Bh(.24,.05,.02),"#fff3cf",0,0,.47]]))},sombrinha(n){let t=new ce;t.add(mi("gsol",()=>{let i=["#ef5b3f","#fff6e0"],s=[];for(let r=0;r<10;r++)s.push([new Ge(1.15,.55,2,1,!1,r*TAU/10,TAU/10),i[r%2],0,0,0]);return pe([...s,[Ve(.1),"#ffc533",0,.3]])},n.tecido)),t.children[0].position.y=1.5;let e=mi("hast",()=>pe([[oi(.05,.05,1.5,8),"#e9e2d4",0,.75],[oi(.3,.36,.18,12),"#8f8a86",0,.09]]));return t.add(e),t.topo=t.children[0],t},cristal(){let n=new ce,t=new jt(pe([[new Xe(.34,.2,.8,6),"#ffe15a"],[new Ge(.34,.5,6),"#fff3a8",0,.65]]),new mn({vertexColors:!0,emissive:"#ffb01e",emissiveIntensity:2.2,roughness:.08,clearcoat:1,flatShading:!0}));n.add(t);let e=new Or("#ffc860",14,9);return n.add(e),n},boto(){return Pf(ke.b1||(ke.b1=Ll("#6f8ba3",.22)),ke.b2||(ke.b2=Ll("#dbe7ee",.3)))},bateira(n){let t=new ce,e=new Pi;e.moveTo(-2,.7),e.quadraticCurveTo(0,.28,2,.7),e.quadraticCurveTo(1.5,0,1.1,0),e.lineTo(-1.1,0),e.quadraticCurveTo(-1.5,0,-2,.7);let i=new zi(e,{depth:.9,bevelEnabled:!0,bevelSize:.1,bevelThickness:.25,bevelSegments:3});return i.translate(0,0,-.45),t.add(new jt(pe([[i,n],[aa(1.6,.08,1.1),"#a07848",0,.5],[oi(.05,.06,2.6,7),"#a07848",.4,1.6]]),If())),t.children[0].castShadow=!0,t},tenda(){return mi("asa-sym",()=>Bh(.2,.05))}};function Pf(n,t){let e=new ce,i=[[0,-1.5],[.1,-1.3],[.27,-.8],[.38,-.1],[.36,.4],[.26,.8],[.12,1.02],[.08,1.25],[0,1.32]].map(o=>new nt(...o)),s=new Ln(i,18);s.rotateZ(-Math.PI/2),e.add(new jt(s,n));let r=new jt(new Oe(.34,14,10),t);r.scale.set(2.4,.7,.8),r.position.set(.05,-.13,0),e.add(r);let a=(o,l,c,d,h,u,f)=>{let m=new jt(new Ge(.2,.55,8),n);m.scale.set(1,1,.25),m.position.set(o,l,c),m.rotation.set(d,0,h),m.scale.multiplyScalar(u),e.add(m)};a(-.1,.48,0,0,.55,1),a(.3,-.25,.36,2.1,.4,.8),a(.3,-.25,-.36,-2.1,.4,.8),a(-1.55,.02,.25,1.45,.8,.9),a(-1.55,.02,-.25,-1.45,.8,.9);for(let o of[-1,1]){let l=new jt(new Oe(.035,8,6),ke.ol||(ke.ol=Ll("#101418",.1)));l.position.set(.86,.03,o*.215),e.add(l)}return e.traverse(o=>{o.castShadow=!0}),e}var zh;function Hh(n,t){zh=zh||Hn(128,128,(i,s)=>{for(let r=0;r<26;r++){let a=r*2.4,o=Math.sqrt(r/26)*30,l=s/2+Math.cos(a)*o,c=s/2+Math.sin(a)*o*.7,d=30-o*.35,h=i.createRadialGradient(l,c,0,l,c,d);h.addColorStop(0,"rgba(255,255,255,.17)"),h.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=h,i.fillRect(0,0,s,s)}});let e=new xr(new Ls({map:zh,color:"#a596c0",transparent:!0,opacity:t,depthWrite:!1}));return e.scale.set(n*1.7,n,1),e.renderOrder=4,e}var av={F:7,G:2.4,u:4.5,d:4.5,P:10,C:8,B:8,S:6,M:7.5,H:6.5,K:4.5,D:7.5,X:5.5,O:11},En=-1.35;function Lf(n,t,e,i){let s=rng(41),r=new Hl(t),a={segs:[],plats:[],itens:[],bichos:[],perigos:[],molas:[],portoes:[],bandeiras:[],caixas:[],pontos:[],vistas:[],grupo:new ce,def:n},o=-14,l=0,c=[2.3,2.8,3.2][i],d=[],h=(v,_,w,M=0)=>a.itens.push({t:v,x:_,y:w,n:a.itens.length,e:M}),u=(v,_=l)=>{let w=a.segs[a.segs.length-1];w&&w.x1===o&&w.y0===w.y1&&_===l&&w.y1===l?w.x1+=v:a.segs.push({x0:o,x1:o+v,y0:l,y1:_})},f=(v,_,w=.55,M=4)=>{for(let p=0;p<M;p++)h("concha",lerp(v,_,M>1?p/(M-1):.5),l+w)},m=v=>h("lixo",v,l+.32,Math.floor(s()*4)),y=(v,_,w,M)=>{a.plats.push({x0:v,x1:v+_,y:l+w});let p=v+_/2;if(M)r.cx(p,l+w-.12,-.45,_,.12,2.7,"telha"),r.cx(p,l+w-.24,-.45,_+.06,.12,2.76,"madeira","#c9a070");else{r.cx(p,l+w-.16,-.45,_,.16,2.7,"madeira","#d9b080"),r.cx(p,l+w-.2,.88,_+.06,.2,.08,"liso","#fffaf0"),Wl(r,p,l+w,.84,_);for(let S of[-1.5])Wl(r,p,l+w,S,_)}for(let S of[v+.3,v+_-.3])r.barra(S,l+w-.2,.5,S,l+w-1.1,-1.72,.05,"ferro","#778")},g=(v,_,w)=>{let M=ra[Math.floor(s()*ra.length)],p=o+v/2+1;return r.em(p,l,-1.78,0,1,()=>{kl(r,v,_,4,M,{semAlto:!0})}),[p,M]};u(14),o+=14;for(let v of("F "+n.t+" F").split(/\s+/)){let _=o,w=v[0]==="*"?Oh[v.slice(1)][0]||8:v==="G"?c:av[v],M=_+w/2;if(v!=="G"&&v!=="M"){let p=l+(v==="u"?1.15:v==="d"?-1.15:0);if(u(w,p),"FCBHXDud".includes(v)&&d.push([_,_+w,Math.min(l,p)]),v==="u"||v==="d"){for(let S=0;S<3;S++)h("concha",_+1+S*1.2,lerp(l,p,(1+S*1.2)/w)+.55);l=p}}else a.vistas.push(M);if(v[0]==="*"){let p=v.slice(1);a.pontos.push({id:p,x:M,y:l}),r.em(M,l,p==="marco"||p==="anita"?-3.6:-5.6,0,1,()=>Oh[p][1](r)),p==="casario"&&d.push([_,_+w,l]),f(_+1.5,_+w-1.5,.55,4),w>9&&m(M+1.5)}({F(){f(_+1,_+4,.55,3),m(_+5.5)},G(){for(let p=0;p<3;p++)h("concha",_+w*(p+.5)/3,l+1.5+(p===1?.45:0))},P(){let[,p]=g(8,5.4);y(_+1.6,3,1.9),y(_+5.4,3,3.7),r.porta(_+3.1,l+1.9,-1.76,p[1],"#fff",.8),r.porta(_+6.9,l+3.7,-1.76,p[1],"#fff",.6),h("estrela",_+3.1,l+2.7),h("estrela",_+6.3,l+4.5),h("estrela",_+7.5,l+4.5),m(_+5),f(_+1,_+3,.55,2)},O(){let[,p]=g(9,6);y(_+1,2.8,1.9),y(_+4.5,2.6,3.7),y(_+7.6,2.8,5.4,!0),r.porta(_+2.4,l+1.9,-1.76,p[1],"#fff",.8),r.porta(_+5.8,l+3.7,-1.76,p[1],"#fff",.7),h("estrela",_+2.4,l+2.7),h("estrela",_+5.8,l+4.5),h("dourado",_+9,l+6.4),m(_+6)},C(){a.bichos.push({t:"siri",x:M,y:l,a:_+1,b:_+w-1,d:1}),f(_+2,_+w-2,1.5,4),m(_+w-1.2)},B(){a.bichos.push({t:"gaivota",x:M,y:l+1.9,y0:l+1.9,a:_+.5,b:_+w-.5,d:-1}),f(_+1.5,_+w-1.5,.55,4),s()<.6&&m(M)},S(){let p=gi.sombrinha(t);p.position.set(M,l,0),a.grupo.add(p),a.molas.push({x:M,y:l+1.62,g:p,q:0});for(let S=0;S<3;S++)h("estrela",M-.9+S*.9,l+4.5+(S===1?.7:0));f(_+.6,_+1.2,.55,1)},M(){if(i){let p=gi.bateira("#1463a5");p.scale.set(.72,.72,1.5),a.grupo.add(p),a.plats.push({x0:_+.6,x1:_+3,w:2.4,y:l-.1,mov:[_+.3,_+w-2.7],g:p,f:s()*3})}else{let p={x0:_+1.3,x1:_+w-1.3,y:l-.05};a.plats.push(p),r.cx((p.x0+p.x1)/2,p.y-.3,0,w-2.6,.3,2.2,"madeira","#d0a878");for(let S of[-.9,.9])for(let D of[p.x0+.2,p.x1-.2])r.cil(D,En-1,S,.1,.1,l-En+.8,"madeira","#8a6a48",8)}for(let p=0;p<4;p++)h("concha",_+1.2+p*1.7,l+1.3)},H(){a.perigos.push({x:M,y:l,f:s()*6});for(let p of[-1,0,1])h("concha",M+p*.7,l+1.9-Math.abs(p)*.5);m(_+w-1)},K(){a.bandeiras.push({x:M,y:l})},D(){a.portoes.push({x:_+5.6,y:l,placas:[_+2,_+4],aberto:!1,h:0}),f(_+6.2,_+7,.55,2)},X(){a.caixas.push({x:M,y:l+2.55,tipo:["ima","escudo","asa"][a.caixas.length%3]}),m(M+1.6)},u(){},d(){}}[v]||(()=>{}))(),o+=w}u(14),o+=14,a.ini=0,a.fim=o-15.5,a.larg=o,a.solo=(v,_=0)=>{let w=null;for(let M of a.segs){if(M.x0-_>v)break;if(v<=M.x1+_){let p=lerp(M.y0,M.y1,clamp((v-M.x0)/(M.x1-M.x0),0,1));w=w===null?p:Math.max(w,p)}}return w};for(let v of a.segs){let _=v.x1-v.x0,w=(v.x0+v.x1)/2,M=(S,D)=>{let P=S.attributes.position;for(let B=0;B<P.count;B++)P.getY(B)>0?P.setY(B,lerp(v.y0,v.y1,P.getX(B)/_+.5)-D):P.setY(B,D?-4:lerp(v.y0,v.y1,P.getX(B)/_+.5)-.12);return S.computeVertexNormals(),S};r.geo(M(new Fe(_,1,15.5,1,1,1).toNonIndexed(),.12),"cantaria","#fff",w,0,-5.35),r.geo(M(new Fe(_,1,15.4,Math.max(1,Math.round(_/8)),1,1).toNonIndexed(),0),"calcada","#fff",w,e.pedras?-.045:0,-5.3);let p=Math.atan2(v.y1-v.y0,_);if(r.geo(new Fe(Math.hypot(_,v.y1-v.y0),.2,.36),"cantaria","#e6dfd2",w,(v.y0+v.y1)/2-.06,2.34,{rz:p}),r.geo(new Fe(Math.hypot(_,v.y1-v.y0),.22,.3),"cantaria","#d8d0c2",w,(v.y0+v.y1)/2-.04,-2.5,{rz:p}),e.pedras){let S=0;for(let D=-2.2;D<2.1;D+=.285,S++)for(let P=v.x0+.2+S%2*.2;P<v.x1-.1;P+=.4){let B=.5+s()*.26;r.inst("paralelo",new Pt(B*1.06,B,B*.92),P,lerp(v.y0,v.y1,(P-v.x0)/_)-.045-s()*.012,D,{rz:p,ry:(s()-.5)*.09})}}for(let S=0;S<_*1.3*e.mato;S++){let D=v.x0+s()*_,P=s()<.5;r.inst("mato",P?"#a8cc60":"#bdd468",D,lerp(v.y0,v.y1,(D-v.x0)/_)-.02,P?2.1+s()*.1:-2.75-s()*.3,{s:.6+s()*.6,ry:s()*6})}}let x=0;for(let[v,_,w]of d){let M=v+.2;for(;M<_-3;){let p=Math.min(_-M-.1,3.9+s()*2.6);if(p<3)break;let S=s()<.45?5.5+s()*.5:3.7+s()*.3;r.em(M+p/2,w,-6.4-s()*.5,0,1,()=>{r.cx(0,-.6,-2.5,p,.65,5,"cantaria","#bbb"),kl(r,p,S,5,ra[(x*3+Math.floor(s()*2))%ra.length])}),x++,M+=p+.12}}let b=0;for(let v=3;v<a.larg-16;v+=8.5){let _=a.solo(v),w=(S,D)=>a.pontos.some(P=>P.id!=="casario"&&Math.abs(P.x-S)<D);if(_===null||a.portoes.some(S=>Math.abs(S.x-v)<2)||w(v,3.6))continue;if(Tf(r,v,_,-2.95),s()<.6){let S=v+1.1;if(a.solo(S)!==null){let D=a.solo(S);r.inst("vaso","#e09a78",S,D,-2.95);for(let P=0;P<9;P++)r.inst(P<4?"mato":"flor",P<4?"#6f9c48":["#ff5f8a","#ffd23e","#fff"][b%3],S+(s()-.5)*.35,D+.38+s()*.28*(P>3),-2.95+(s()-.5)*.3,{s:1,ry:s()*6})}}let M=v+8.5,p=a.solo(M);if(p!==null&&!w(v+2,5)&&!w(v+6.5,5)){let S=D=>lerp(_,p,D)+3.5-Math.sin(D*Math.PI)*.6;for(let D=0;D<12;D++)r.barra(lerp(v,M,D/12),S(D/12),-2.95,lerp(v,M,(D+1)/12),S((D+1)/12),-2.95,.012,"liso","#fff"),D&&r.inst("bandeira",["#ef5b3f","#ffc533","#1463a5","#fff","#3f9b46"][D%5],lerp(v,M,D/12),S(D/12)-.2,-2.95)}b++}for(let v of a.segs)for(let _=v.x0+1.5;_<v.x1-1;_+=7+s()*5){let M=a.solo(_);d.some(([p,S])=>_>p-1&&_<S+1)||(s()<.55?wf(r,_,M,-11.6,1+s()*.35,s):Af(r,_,M,-11.6,1,s,s()<.5?["#f5b81e","#ffcc3d","#e0a012"]:["#6f9a3f","#5f8a38","#84ab4c"]))}a.grupo.add(r.fecha(Hn),Rf(t,a.larg));for(let v=0,_=10;_<a.larg;_+=21,v++){let w=gi.bateira(["#ef5b3f","#1463a5","#ffc533","#2f8f5a"][v%4]);w.position.set(_,En-.15,-18-v*7%16),w.rotation.y=.4+v,w.scale.setScalar(1.3),w.flut=v,a.grupo.add(w),(a.barcos||(a.barcos=[])).push(w)}return a.tri=r.tri,a}var ov={concha:1,lixo:2,estrela:5,dourado:10},Df=new ne,Nf=new si,lv=new ui,cv=new N,hv=new N,ql=class{constructor(t,e,i){Object.assign(this,{def:t,ctx:e,cfg:i,t:0,agua:En,estado:"jogo",tempo:0,figs:[],limpo:0,ordem:[]});let{motor:s,mats:r,herois:a}=e;this.difMundo=Math.min(...i.quem.map(c=>i.dif[c]));let o=this.L=Lf(t,r,s.q,this.difMundo);s.cena.add(o.grupo),Object.assign(this,{solo:o.solo,plats:o.plats,portoes:o.portoes,ini:o.ini,fim:o.fim}),this.js=i.quem.map((c,d)=>new Vl(c,i.dif[c],2.4+(i.quem.length-d)*1.1,0)),this.check=[3,0],a.forEach((c,d)=>{c.g.visible=i.quem.includes(d),c.chapeu(Save.d.hat[d])}),this.marco=o.pontos[o.pontos.length-1],this.total=o.itens.filter(c=>c.t==="lixo").length,this.dourados=o.itens.filter(c=>c.t==="dourado").length,this.lotes={};let l=this.g=new ce;s.cena.add(l);for(let c of o.itens){let d=c.t==="lixo"?"lixo"+c.e:c.t;if(c.t==="dourado"){c.m=gi.dourado(),c.m.position.set(c.x,c.y,0),l.add(c.m);continue}let h=this.lotes[d]||(this.lotes[d]=[]);c.k=h.length,h.push(c),c.t==="lixo"&&(c.nev=Hh(2.5,.5),c.nev.position.set(c.x,c.y+.3,.5),l.add(c.nev))}for(let c in this.lotes){let d=this.lotes[c],h=c.startsWith("lixo")?gi.lixo(+c[4]):gi[c](),u=new jn(h.geometry,h.material,d.length);u.castShadow=!0,u.frustumCulled=!1,u.instanceMatrix.array.fill(0),d.m=u,l.add(u)}for(let c of o.bichos)c.m=gi[c.t](),c.m.position.set(c.x,c.y,0),l.add(c.m),c.t0=c.x,c.fuga=0;for(let c of o.perigos)c.m=gi.nevoinha(),c.m.position.set(c.x,c.y,0),l.add(c.m);for(let c of o.caixas)c.m=gi.caixa(),c.m.position.set(c.x,c.y,0),l.add(c.m);for(let c of o.bandeiras)c.m=gi.bandeira(),c.m.position.set(c.x,c.y,-1.5),l.add(c.m);for(let c of o.portoes)this.fazPortao(c);for(let c of o.plats)c.mov&&(c.x0i=c.mov[0]);this.bolhas=this.js.map(()=>{let c=gi.bolha();return c.visible=!1,l.add(c),c}),this.botos=[0,1,2].map(c=>{let d=gi.boto();return d.scale.setScalar(1.25),d.f=c*2.3,l.add(d),d}),this.nuv=[];for(let c=0;c<26;c++){let d=Hh(9+c%4*3,.34);d.position.set(0,1+c%3,-4-c*5%22),d.off=c*5.3,l.add(d),this.nuv.push(d)}this.cam().segue(this.js,1,!0),this.atualiza3D(0)}cam(){return this.ctx.camera}fazPortao(t){let e=new ce,i=this.ctx.mats,s=(l,c,d,h,u,f,m)=>{let y=new jt(new Fe(l,c,d),m);return y.position.set(h,u,f),y.castShadow=y.receiveShadow=!0,e.add(y),y},r=this.mad||(this.mad=new _e({map:i.liso.map,normalMap:i.madeira.normalMap,color:"#2f86cf",roughness:.6})),a=this.ped||(this.ped=new _e({map:i.cantaria.map,normalMap:i.cantaria.normalMap,color:"#eee4d2"}));for(let l of[-2.1,1.9])s(.7,3.4,.5,0,1.7,l,a);s(.8,.4,4.9,0,3.55,-.1,a),t.folha=s(.18,3.1,3.6,0,1.58,-.1,r);let o=this.js.length<2||this.cfg.modo==="comp";t.usa=o?[t.placas[1]]:t.placas,t.pl=t.usa.map((l,c)=>{let d=new jt(new Xe(.6,.68,.16,24),new _e({color:o?"#ffc533":c?"#3f5fa8":"#4fae74",emissive:"#000",roughness:.4}));return d.position.set(l-t.x,.07,0),d.receiveShadow=!0,e.add(d),d}),e.position.set(t.x,t.y,0),this.g.add(e)}perto(t){return this.L.perigos.some(e=>Math.abs(e.x-t.x)<1.4)||this.L.bichos.some(e=>!e.fuga&&Math.abs(e.x-t.x)<1.6)}perigo(t,e){let i=(s,r)=>{let a=(s-t.x)*e;return a>0&&a<1.55&&Math.abs(r-t.y)<.9};return this.L.perigos.some(s=>i(s.x,s.y))||this.L.bichos.some(s=>s.t==="siri"&&!s.fuga&&i(s.x,s.y))}ev=(t,e,i)=>{let{part:s,camera:r}=this.ctx,a=(o,l)=>Snd.fx(o,l);({pulo:()=>{a("jump",{tom:e.i?1.18:1}),s.solta("poeira",e.x,e.y,5,e.z),this.ctx.herois[e.i].pancada(-2.6)},pouso:()=>{i>3&&(s.solta("poeira",e.x,e.y,i>13?12:5,e.z),this.ctx.herois[e.i].pancada(Math.min(4.2,i*.3)),a("pouso",{v:i/18})),i>15&&r.tremer(.35)},agua:()=>{s.solta("agua",e.x,En,22,e.z),a("splash"),r.tremer(.25)},dano:()=>{a("hit"),r.tremer(.6),s.solta("nevoa",e.x,e.y+.8,6,e.z),this.ctx.ui.hud(this)},estoura:()=>{a("pop"),s.solta("agua",e.x,e.y+.8,8,e.z)},volta:()=>this.ctx.ui.aviso("Vamos de novo! Voc\xEA consegue.",!0)}[t]||(()=>{}))()};pega(t,e){t.ok=!0;let{part:i,ui:s}=this.ctx;if(t.nev&&(t.nev.some=1),t.m&&(t.m.visible=!1),e.pontos+=ov[t.t],t.t==="concha"&&(e.conchas++,e.seq=this.t-(e.ts||0)<.7?Math.min(e.seq+1,9):0,e.ts=this.t,Snd.fx("shell",{tom:1+e.seq*.06}),i.solta("brilho",t.x,t.y,3,0)),t.t==="estrela"&&(e.estrelas++,Snd.fx("power"),i.solta("brilho",t.x,t.y,10,0)),t.t==="dourado"&&(e.ouro++,Snd.fx("gold"),Snd.fx("boto"),i.solta("brilho",t.x,t.y,18,0),e.feliz=1,s.aviso("Boto dourado!",!0)),t.t==="lixo"){e.lixo++,Snd.fx("trash"),i.solta("limpa",t.x,t.y,9,0),i.solta("nevoa",t.x,t.y,4,0);let r=this.feitos=(this.feitos||0)+1;r===Math.ceil(this.total/2)&&s.aviso("Metade do lixo j\xE1 foi! A n\xE9voa est\xE1 sumindo.",!0),r===this.total&&(s.aviso("Tudo limpo! Os botos agradecem.",!0),Snd.fx("win"))}s.hud(this)}passo(t){this.t+=t,this.estado==="jogo"&&(this.tempo+=t);let e=this.L,i=this.js,{part:s,ui:r}=this.ctx,a=[.55,1,1.45][this.difMundo];for(let o of e.plats)if(o.mov){let l=.5-.5*Math.cos((this.t+o.f)*(.55+this.difMundo*.12)),c=lerp(o.mov[0],o.mov[1],l);o.dx=c-o.x0,o.x0=c,o.x1=c+o.w,o.g.position.set(c+o.w/2,o.y-.42+Math.sin(this.t*2)*.03,0)}for(let o of e.bichos){if(o.fuga>0){o.fuga-=t,o.y+=o.vy*t,o.vy-=22*t,o.fuga<=0&&(o.fora=!0);continue}o.fora||(o.t==="siri"?(o.x+=o.d*1.5*a*t,o.x>o.b&&(o.d=-1),o.x<o.a&&(o.d=1),o.y=this.solo(o.x)??o.y):(o.x+=o.d*2.3*a*t,o.x>o.b&&(o.d=-1),o.x<o.a&&(o.d=1),o.y=o.y0+Math.sin(this.t*1.7+o.t0)*.85))}i.forEach(o=>{let l=this.estado==="jogo"&&!(o.chegou&&i.length>1),c=l?Inp.now[o.i]:{};if(o.passo(t,{...c,ja:l&&Inp.act(o.i)},this),o.bolha||!l)return;let d=o.y+.8,h=o.poder==="ima"?4:o.filhote?1.15:.85;for(let u of e.itens){if(u.ok||Math.abs(u.x-o.x)>4.2)continue;let f=Math.hypot(u.x-o.x,(u.y-d)*.75);f<h&&(o.poder==="ima"&&f>.8&&u.t!=="dourado"?(u.x+=(o.x-u.x)*t*7,u.y+=(d-u.y)*t*7):this.pega(u,o))}for(let u of e.bichos){if(u.fuga||u.fora||Math.abs(u.x-o.x)>.72)continue;let f=o.y-u.y;f>(u.t==="siri"?.25:-.1)&&f<.95&&o.vy<-.5?(o.vy=9.5,o.chao=!1,this.espanta(u,o,!0)):(u.t==="siri"?f>-.6&&f<.55:f<.3&&f>-1.45)&&(o.filhote||o.poder==="escudo"?this.espanta(u,o):o.dano(this))}for(let u of e.perigos)u.fora||Math.abs(u.x-o.x)>.6||o.y-u.y>.75||o.y-u.y<-1||(o.filhote||o.poder==="escudo"?(u.fora=!0,s.solta("nevoa",u.x,u.y+.4,10,0),Snd.fx("pop")):o.dano(this));for(let u of e.molas)Math.abs(u.x-o.x)<1.15&&o.vy<=0&&o.y<u.y+.25&&o.y>u.y-.55&&(o.y=u.y,o.vy=17.5,o.seg=!1,o.chao=!1,o.duplo=!0,u.q=1,Snd.fx("spring"),s.solta("folha",u.x,u.y,6,0),this.cam().tremer(.15));for(let u of e.caixas)!u.ok&&Math.abs(u.x-o.x)<.85&&o.y+1.55*(o.i?.84:1)>u.y-.5&&o.y<u.y+.5&&(u.ok=!0,u.m.visible=!1,o.poder=u.tipo,o.tp=12,o.vy>0&&(o.vy=-1),Snd.fx("power"),s.solta("brilho",u.x,u.y,20,0),this.cam().tremer(.2),r.aviso({ima:"\xCDm\xE3 de conchas!",escudo:"Escudo de estrela!",asa:"Asas de gaivota: pule duas vezes!"}[u.tipo],!0),r.hud(this));for(let u of e.bandeiras)!u.ok&&o.x>u.x-.3&&(u.ok=!0,u.m.pano.material.color.set("#ef5b3f"),this.check=[u.x,u.y],Snd.fx("gold"),s.solta("brilho",u.x,u.y+2,12,-1));for(let u of e.pontos)!u.ok&&u.id!=="casario"&&Math.abs(u.x-o.x)<2&&(u.ok=!0,Save.sticker(u.id)&&this.figs.push(u.id),Snd.fx("boto"),r.lugar(u.id))});for(let o of e.portoes){if(!o.aberto){let l=o.usa.length<2,c=o.usa.map(d=>i.some(h=>Math.abs(h.x-d)<.8&&h.chao));o.pl.forEach((d,h)=>{d.position.y=c[h]?.01:.07,d.material.emissive.set(c[h]?"#a06000":"#000")}),c.every(Boolean)?(o.aberto=!0,Snd.fx("gold"),this.cam().tremer(.3),l||(r.aviso("Trabalho em equipe!",!0),i.forEach(d=>{d.feliz=.8,d.pontos+=3}))):!l&&!o.dica&&c.some(Boolean)&&(o.dica=!0,r.aviso("Cada irm\xE3o numa placa para abrir o port\xE3o!",!0)),!l&&c.some(Boolean)&&(o.esp=(o.esp||0)+t,o.esp>15&&(o.aberto=!0))}o.h+=((o.aberto?1:0)-o.h)*Math.min(1,t*3)}i.length>1&&this.estado==="jogo"&&this.dupla(t),this.chegada(t)}espanta(t,e,i){t.fuga=.9,t.vy=7,Snd.fx("stomp"),this.ctx.part.solta("poeira",t.x,t.y+.3,8,0),i&&(e.pontos+=3,this.cam().tremer(.18))}dupla(t){let[e,i]=this.js,s=e.x<i.x?e:i,r=s===e?i:e,a=this.cam().meia()+.4;for(let o of[e,i]){let l=!o.bolha&&!o.chegou&&Math.abs(o.x-this.cam().x)>a;o.fora=l?o.fora+t:0}if(s.fora>.7&&!r.bolha?s.embolha():r.fora>2.5&&!s.bolha&&r.embolha(),e.bolha&&i.bolha){let o=e.bolha.t>i.bolha.t?e:i;o.bolha=null,[o.x,o.y]=o.seguro}}chegada(t){if(this.estado!=="jogo")return;let e=this.marco;for(let i of this.js)!i.chegou&&!i.bolha&&i.x>e.x-.6&&(i.chegou=!0,this.ordem.push(i.i),this.js.length>1&&this.ordem.length===1&&(i.pontos+=10,this.ctx.ui.aviso(NOMES[i.i]+" chegou ao Marco!",!0)),i.feliz=2);if(this.ordem.length){this.fimT=(this.fimT||0)+t;let i=this.js.find(s=>!s.chegou);i&&this.fimT>7&&!i.bolha&&i.embolha(),!i&&(this.fimD=(this.fimD||0)+t)>1.3&&(this.estado="mini",this.ctx.chegou(this))}}premio(){this.estado="premio";let t=this.cr=gi.cristal();t.position.set(this.marco.x,this.marco.y+6,-.6),t.alvo=this.marco.y+2.9,t.t=0,this.g.add(t),this.js.forEach((e,i)=>{e.bolha=null,e.x=this.marco.x-1.1+i*2.2+(this.js.length<2,0),e.y=this.solo(e.x),e.feliz=99}),Snd.fx("win"),this.cam().tremer(.3)}atualiza3D(t){let e=this.L,i=this.t,s=this.cam().x,{herois:r,part:a,motor:o}=this.ctx,l=this.cam().meia()+4;for(let h in this.lotes){let u=this.lotes[h],f=0;for(let m of u){if(m.ok||Math.abs(m.x-s)>l)continue;let y=m.t==="estrela"?1.15:1,g=m.t==="lixo";Nf.setFromEuler(lv.set(0,g?m.n:m.t!=="lixo"?Math.sin(i*2+m.x)*.7:i*2.2+m.x*.5,g?.22:0)),Df.compose(cv.set(m.x,m.y+(g?0:Math.sin(i*3+m.x)*.06),0),Nf,hv.setScalar(y)),u.m.setMatrixAt(f++,Df)}u.m.count=f,u.m.visible=f>0,u.m.instanceMatrix.needsUpdate=!0}for(let h of e.itens)h.m&&!h.ok&&(h.m.rotation.y=i*1.5,h.m.position.y=h.y+Math.sin(i*2.4)*.12),h.nev&&(h.nev.some?(h.nev.some-=t*1.6,h.nev.material.opacity=Math.max(0,h.nev.some*.5),h.nev.scale.multiplyScalar(1+t*1.4),h.nev.some<=0&&(this.g.remove(h.nev),h.nev.material.dispose(),h.nev=null)):h.nev.visible=Math.abs(h.x-s)<24);for(let h of e.bichos)h.m.visible=!h.fora&&Math.abs(h.x-s)<26,h.m.visible&&(h.m.position.set(h.x,h.y,0),h.t==="siri"?(h.m.rotation.z=h.fuga?i*9:0,h.m.pern.forEach((u,f)=>{u.rotation.z=u.q*(.9+Math.sin(i*16+f*2)*.3)}),h.m.pin.forEach((u,f)=>{u.rotation.z=Math.sin(i*5+f)*.25})):(h.m.rotation.y=h.d>0?0:Math.PI,h.m.rotation.z=h.fuga?i*8:0,h.m.asas.forEach((u,f)=>{u.rotation.x=(f?-1:1)*Math.sin(i*9)*.55})));for(let h of e.perigos){h.m.visible=!h.fora;let u=1+Math.sin(i*3+h.f)*.06;h.m.scale.set(u,2-u,u)}for(let h of e.caixas)h.m.rotation.y=Math.sin(i*1.5)*.35,h.m.position.y=h.y+Math.sin(i*2+h.x)*.07;for(let h of e.molas)h.q*=Math.exp(-t*7),h.g.topo.position.y=1.5+Math.sin(i*32)*.28*h.q,h.g.topo.scale.y=1-Math.sin(i*32)*.4*h.q;for(let h of e.bandeiras){let u=h.m.pano.geometry.attributes.position;for(let f=0;f<u.count;f++)u.setZ(f,Math.sin(u.getX(f)*5-i*6)*.12*u.getX(f));u.needsUpdate=!0}for(let h of e.portoes)h.folha.position.y=1.58+h.h*3.1;for(let h of e.barcos)h.position.y=En-.15+Math.sin(i*1.1+h.flut)*.07,h.rotation.z=Math.sin(i*.9+h.flut)*.035;this.botos.forEach((h,u)=>{let f=(i*.42+h.f)%3.2,m=s-9+u*9+f*3.4;h.visible=f<1,h.position.set(m,En+Math.sin(f*Math.PI)*2.4-.5,-16-u*3),h.rotation.z=Math.cos(f*Math.PI)*.9,h.visible&&!h.on&&(h.on=!0),!h.visible&&h.on&&(h.on=!1,a.solta("agua",m,En,10,-16-u*3))});let c=(this.feitos||0)/this.total;this.limpo+=(c-this.limpo)*Math.min(1,t*.9);let d=this.limpo;if(Fh.uLimpo.value=d,this.nuv.forEach(h=>{let f=((h.off-s*0+i*.35-s)%138+207)%138-69;h.position.x=s+f*.4,h.material.opacity=.34*(1-d)**1.3,h.visible=h.material.opacity>.01}),o.cena.fog.density=lerp(.02,.0065,d),o.cena.fog.color.setRGB(lerp(.6,.95,d),lerp(.47,.62,d),lerp(.56,.46,d)),o.sol.intensity=lerp(2.9,3.9,d),this.ctx.ceu.material.uniforms.uLimpo.value=d,o.final&&(o.final.q.material.uniforms.lim.value=d),this.js.forEach((h,u)=>{let f=r[h.i],m=!!h.bolha,y=Math.abs(h.vx)<.3;f.anima({x:h.x,y:h.y,z:h.z,vx:m?0:h.vx,vy:h.vy,chao:h.chao,dir:h.dir,feliz:h.feliz>0,tonto:h.tonto>0,solo:h.plat?null:x=>this.solo(x)??h.y,olhar:h.feliz>0||this.estado!=="jogo"?0:y&&h.chao&&i-(h.mov||0)>2.5?.1:void 0},t||.016),y||(h.mov=i),f.g.visible=!(h.inv>0&&h.tonto<=0&&i*12%1<.4&&!m),f.passo&&(Snd.fx("passo",{tom:h.i?1.25:1,mat:h.plat?"madeira":"pedra"}),Math.abs(h.vx)>4&&a.solta("poeira",h.x-h.dir*.2,h.y,1,h.z));let g=this.bolhas[u];g.visible=m||h.poder==="escudo",g.visible&&(g.position.set(h.x,h.y+.82*f.alt,h.z),g.scale.setScalar((m?1.25:1.1)*(1+Math.sin(i*5)*.03))),h.poder&&h.poder!=="escudo"&&Math.random()<t*14&&a.solta("brilho",h.x,h.y+.8,1,h.z)}),this.cr){let h=this.cr;h.t+=t,h.position.y+=(h.alvo-h.position.y)*Math.min(1,t*1.6),h.rotation.y=h.t*1.6,Math.random()<t*20&&a.solta("brilho",h.position.x,h.position.y,1,-.5)}}camera3D(t){if(this.estado==="premio"){let e=this.marco;this.cam().plano(e.x,e.y+2.4,9.5+(this.cam().c.aspect<1?6:0),e.x,e.y+1.9,0,t,2)}else this.cam().segue(this.js.map(e=>e),t)}desmonta(){let t=this.ctx.motor.cena,e=new Set(Object.values(this.ctx.mats));for(let i of[this.L.grupo,this.g])t.remove(i),i.traverse(s=>{s.isInstancedMesh?s.dispose():s.geometry&&s.parent===this.L.grupo.children.find(r=>r===s.parent)&&s.geometry.dispose()});e.clear()}};var uv=["museu","anita","igreja","casaanita","carioca","mussi","docas","marco"];function Gh(n,t){let[e,i]=MARCO[t],s=n.getContext("2d");Art.use(s),s.setTransform(1,0,0,1,0,0);let r=n.width,a=n.height,o=s.createLinearGradient(0,0,0,a);o.addColorStop(0,"#7cc8ea"),o.addColorStop(.75,"#ffe6b0"),o.addColorStop(.76,"#c9b48c"),o.addColorStop(1,"#a8926c"),s.fillStyle=o,s.fillRect(0,0,r,a);let l=Math.min(r*.94/e,a*.86/i);s.translate(r/2,a*.9),s.scale(l,l),s.lineJoin=s.lineCap="round",MARCO[t][2]()}function Uf(n,{modo:t,quem:e,dif:i}){return new Promise(s=>{let r=Math.min(...e.map(O=>i[O])),a=[4,6,8][r],o=[4,4,4][r],l=[...uv].sort(()=>Math.random()-.5).slice(0,a),c=[...l,...l].sort(()=>Math.random()-.5),d=c.length/o,h=document.createElement("section");h.className="mem",h.innerHTML=`<header><div class="vez"></div><h2>${MINIS.memoria.nome}</h2><div class="placar"></div></header><div class="cartas" style="--c:${o};--l:${d}">${c.map((O,F)=>`<button class="carta" data-i="${F}" aria-label="Carta ${F+1}"><span class="dentro"><span class="verso"></span><span class="frente"><canvas width="360" height="270"></canvas><b>${LUGARES[O][0]}</b></span></span></button>`).join("")}</div><p class="como">${MINIS.memoria.como}</p>`,$("#ui").append(h),UI.open=!0;let u=[...h.querySelectorAll(".carta")];u.forEach((O,F)=>Gh(O.querySelector("canvas"),c[F]));let f=0,m=0,y=[],g=!0,x=[0,0],b=0,v=0,_=0,w,M=!0,p=()=>e[f],S={},D=()=>{u.forEach((O,F)=>O.classList.toggle("cur",F===m)),h.dataset.j=p(),h.querySelector(".vez").innerHTML=e.length>1?`Vez de <b>${NOMES[p()]}</b>`:`<b>${NOMES[p()]}</b>`,h.querySelector(".placar").textContent=t==="comp"?e.map(O=>`${NOMES[O]} ${x[O]}`).join("  "):`${_} de ${a} pares`},P=O=>{if(g||y.includes(O)||u[O].classList.contains("par"))return;if(m=O,u[O].classList.add("ab"),u[O].classList.remove("dica"),y.push(O),Snd.fx("click"),D(),y.length<2){let V=c.findIndex((J,X)=>J===c[O]&&X!==O);i[p()]===0&&(v>=1||S[V])&&u[V].classList.add("dica"),S[O]=!0;return}g=!0;let[F,G]=y;u.forEach(V=>V.classList.remove("dica")),c[F]===c[G]?setTimeout(()=>{M&&(u[F].classList.add("par"),u[G].classList.add("par"),x[p()]++,_++,v=0,y=[],g=!1,Snd.fx("gold"),Voz.say(LUGARES[c[F]][0]),t==="coop"&&(f=(f+1)%e.length),D(),_===a&&(g=!0,setTimeout(()=>{M=!1,cancelAnimationFrame(w),h.remove(),UI.open=!1,Inp.tap=null,s({pares:x,erros:b,np:a})},1500)))},450):(b++,v++,S[F]=S[G]=!0,setTimeout(()=>{M&&(u[F].classList.remove("ab"),u[G].classList.remove("ab"),y=[],g=!1,f=(f+1)%e.length,Snd.fx("no"),D())},1050+(2-r)*250))};u.forEach((O,F)=>O.addEventListener("click",()=>P(F))),u.forEach(O=>O.classList.add("ab")),Voz.say(MINIS.memoria.como),setTimeout(()=>{M&&(u.forEach(O=>O.classList.remove("ab")),g=!1,D())},[3600,2400,1500][r]),D();let B=()=>{if(!M||(w=requestAnimationFrame(B),n.pausado()))return;let O=p(),F=m%o,G=Math.floor(m/o),V=m;Inp.hit(O,"l")&&(F=(F+o-1)%o),Inp.hit(O,"r")&&(F=(F+1)%o),Inp.hit(O,"u")&&(G=(G+d-1)%d),Inp.hit(O,"d")&&(G=(G+1)%d),m=G*o+F,m!==V&&(Snd.fx("click"),D()),Inp.hit(O,"a")&&P(m)};B(),n.saiMem=()=>{M=!1,cancelAnimationFrame(w),h.remove(),UI.open=!1}})}var dv=[["solo","Individual","Um her\xF3i, no seu ritmo"],["coop","Cooperativo","Os dois juntos, um ajuda o outro"],["comp","Competitivo","Quem faz mais pontos?"]],fv={concha:n=>{concha(40,42,2.3,0)},estrela:n=>{estrela(40,42,26)},lixo:n=>{lixo(40,44,0,1.5)},ouro:n=>{boto(40,42,.75,-.2)},cristal:n=>{cristal(40,42,1.25,0)}},an=(n,t="")=>`<canvas class="ic ${t}" width="80" height="80" data-ic="${n}"></canvas>`,Yl=class{constructor(t){this.app=t,this.open=!0,this.el=$("#ui"),this.hudEl=$("#hud"),this.cfg=Save.d.cfg||{modo:"coop",um:0},this.foco=null,this.el.addEventListener("click",e=>{let i=e.target.closest("[data-v]");i&&(Snd.wake(),Snd.fx("click"),this.acao(i.dataset.v,i.dataset.a,i))}),this.el.addEventListener("input",e=>this.muda(e.target)),this.el.addEventListener("change",e=>this.muda(e.target))}tela(t,e,i){this.open=!0,Inp.clear(),this.el.innerHTML=`<section class="tela ${e}">${t}</section>`,this.pinta(this.el);let s=this.el.querySelector("[data-foco]")||this.el.querySelector("button");s&&s.focus({preventScroll:!0}),i&&Voz.say(i)}fecha(){this.el.innerHTML="",this.open=!1,Inp.clear()}pinta(t){t.querySelectorAll("[data-ic]").forEach(e=>{let i=e.getContext("2d");i.clearRect(0,0,80,80),Art.use(i),fv[e.dataset.ic](i)}),t.querySelectorAll("[data-heroi]").forEach(e=>{let i=e.getContext("2d"),s=+e.dataset.heroi;i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,e.width,e.height),Art.use(i);let r=e.dataset.rosto;hero(s,e.width/2,r?e.height*(s?1.62:1.78):e.height*.95,e.height/(r?66:128),{t:.5,hat:e.dataset.hat||Save.d.hat[s],feliz:!!e.dataset.feliz})}),t.querySelectorAll("[data-lugar]").forEach(e=>Gh(e,e.dataset.lugar))}inicio(){this.qual="inicio";let t=Save.d.stars.centro;this.tela(`<h1><span>Guardi\xF5es</span> <span>de Laguna</span></h1><nav><button class="ir" data-v="preparar" data-foco>Jogar</button><button data-v="album">\xC1lbum de figurinhas</button><button data-v="opcoes">Op\xE7\xF5es</button></nav><p class="saldo">${an("concha")}<b>${Save.d.shells}</b>${t?an("cristal")+"<b>1 de 7</b>":""}</p>`,"inicio")}preparar(){this.qual="preparar";let t=this.cfg.modo,e=this.app.quem(),i=Save.d;this.tela(`<header><button class="volta" data-v="inicio" aria-label="Voltar"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><h2>${LEVELS[0].nome}</h2><p class="saldo">${an("concha")}<b>${i.shells}</b></p></header>
      <div class="modos" role="group" aria-label="Modo de jogo">${dv.map(([s,r,a])=>`<button data-v="modo" data-a="${s}" aria-pressed="${t===s}"><b>${r}</b><small>${a}</small></button>`).join("")}</div>
      <div class="herois">${[0,1].map(s=>{let r=this.ver?this.ver[s]:HATS.findIndex(h=>h[0]===i.hat[s]),[a,o,l]=HATS[r],c=i.hats.includes(a),d=e.includes(s);return`<article class="j${s} ${d?"":"fora"}"><button class="foto" data-v="escolhe" data-a="${s}" aria-label="Escolher ${NOMES[s]}" ${t==="solo"?"":'tabindex="-1"'}><canvas width="220" height="260" data-heroi="${s}" data-hat="${a}"></canvas></button><div><h3>${NOMES[s]}</h3>
        <div class="difs" role="group" aria-label="Dificuldade">${DIFS.map((h,u)=>`<button data-v="dif" data-a="${s}${u}" aria-pressed="${i.diff[s]===u}">${h.nome}</button>`).join("")}</div><small class="ds">${DIFS[i.diff[s]].desc}</small>
        <div class="chap"><button data-v="hat" data-a="${s}-" aria-label="Chap\xE9u anterior">\u2039</button><span>${o}</span><button data-v="hat" data-a="${s}+" aria-label="Pr\xF3ximo chap\xE9u">\u203A</button></div>${c?"":`<button class="compra" data-v="compra" data-a="${s}" ${i.shells<l?"disabled":""}>${i.shells<l?`Faltam ${l-i.shells} conchas`:`Trocar por ${l} conchas`}</button>`}</div></article>`}).join("")}</div>
      <footer><button class="ir" data-v="jogar" data-foco>Come\xE7ar a aventura</button></footer>`,"preparar")}album(){let t=Save.d,e=Object.keys(LUGARES);this.qual="album",this.tela(`<header><button class="volta" data-v="inicio" data-foco aria-label="Voltar"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><h2>\xC1lbum de figurinhas</h2><p class="saldo"><b>${t.stickers.length} de ${e.length}</b></p></header><div class="figs">${e.map(i=>t.stickers.includes(i)?`<button class="fig" data-v="fig" data-a="${i}"><canvas width="320" height="240" data-lugar="${i}"></canvas><b>${LUGARES[i][0]}</b></button>`:'<div class="fig falta"><span>?</span><b>Ainda n\xE3o encontrada</b></div>').join("")}</div>`,"album")}fig(t){let e=document.createElement("div");e.className="ver",e.innerHTML=`<div><canvas width="720" height="480" data-lugar="${t}"></canvas><h2>${LUGARES[t][0]}</h2><p>${LUGARES[t][1]}</p><button data-v="ouvir" data-a="${t}">Ouvir de novo</button><button class="ir" data-v="fechafig">Fechar</button></div>`,this.el.append(e),this.pinta(e),e.querySelector(".ir").focus(),this.daFig=t,Voz.say(LUGARES[t].join(". "))}opcoes(t){let e=Save.d.opt,i=(s,r)=>`<label>${r}<input type="range" id="o-${s}" min="0" max="1" step=".1" value="${e[s]}"></label>`;this.qual="opcoes",this.dePausa=t,this.conf=!1,this.tela(`<header><button class="volta" data-v="${t?"pausa":"inicio"}" data-foco aria-label="Voltar"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><h2>Op\xE7\xF5es</h2></header><div class="ops">${i("music","M\xFAsica")}${i("sfx","Efeitos")}<label>Narra\xE7\xE3o<input type="checkbox" id="o-voice" ${e.voice?"checked":""}></label><label>Qualidade da imagem<select id="o-qual"><option value="">Autom\xE1tica</option>${Object.keys(Cl).map(s=>`<option value="${s}" ${e.qual===s?"selected":""}>${{baixa:"Leve",media:"M\xE9dia",alta:"Alta"}[s]}</option>`).join("")}</select></label><label>Aviso de descanso<select id="o-limit">${[[0,"Desligado"],[15,"A cada 15 minutos"],[30,"A cada 30 minutos"],[45,"A cada 45 minutos"]].map(([s,r])=>`<option value="${s}" ${+e.limit===s?"selected":""}>${r}</option>`).join("")}</select></label><button data-v="cheia">Tela cheia</button>${t?"":'<button data-v="apaga">Apagar progresso</button>'}</div><p class="teclas"><b>Bernardo</b> A e D andam, W ou espa\xE7o pula. <b>Joaquim</b> setas andam, seta para cima ou Enter pula. <b>Controle</b> direcional anda, A pula, Start pausa. Sozinho, todos os bot\xF5es servem.</p>`,"opcoes")}muda(t){let e=t.id&&t.id.slice(2),i=Save.d.opt;if(!(!t.id||!t.id.startsWith("o-"))){if(e==="voice")i.voice=t.checked,t.checked||Voz.stop();else if(e==="qual"){if((i.qual||"")===t.value)return;i.qual=t.value,Save.put(),this.dePausa?(this.aviso("A nova qualidade vale ao voltar para o in\xEDcio."),this.app.recarrega=!0):location.reload();return}else i[e]=+t.value;Save.put(),Snd.wake(),Snd.vol()}}pausa(){this.qual="pausa",this.tela('<h2>Pausa</h2><nav><button class="ir" data-v="segue" data-foco>Continuar</button><button data-v="oppausa">Op\xE7\xF5es</button><button data-v="refaz">Recome\xE7ar a fase</button><button data-v="sair">Voltar ao in\xEDcio</button></nav>',"pausa")}historia(t){let e=HISTORIA[t][1];this.qual="historia",this.tela(`<div class="fala"><p>${e}</p><button data-v="pula">Pular</button><button class="ir" data-v="prox" data-foco>${t<2?"Continuar":"Vamos l\xE1!"}</button></div>`,"hist",e)}resultado(t){let{fase:e,est:i,figs:s}=t,r=e.js,a=e.cfg.modo==="comp";this.qual="resultado";let o=r[0],l=r[1],c=l&&o.pontos===l.pontos,d=l&&!c?o.pontos>l.pontos?o:l:null,h=a?c?"Empate de campe\xF5es!":`${NOMES[d.i]} venceu!`:"Primeiro cristal de luz!";this.tela(`<div class="res"><h2>${h}</h2><div class="est">${[1,2,3].map(u=>`<canvas width="80" height="80" class="ic ${u<=i?"":"nao"}" data-ic="estrela"></canvas>`).join("")}</div><div class="quem">${r.map(u=>`<div class="j${u.i}"><canvas width="150" height="150" data-heroi="${u.i}" data-rosto="1" data-feliz="1"></canvas><div><b>${NOMES[u.i]}</b>${a?`<strong>${u.pontos} pontos</strong>`:""}<span>${an("concha")}${u.conchas} ${an("estrela")}${u.estrelas} ${an("lixo")}${u.lixo}</span><em>${this.titulo(u,r)}</em></div></div>`).join("")}</div><p class="metas">Lixo recolhido: ${e.feitos||0} de ${e.total}. Botos dourados: ${r.reduce((u,f)=>u+f.ouro,0)} de ${e.dourados}.</p><div class="novas">${s.slice(0,5).map(u=>`<div class="fig"><canvas width="240" height="180" data-lugar="${u}"></canvas><b>${LUGARES[u][0]}</b></div>`).join("")}</div><p class="pista">Pr\xF3xima pista de Anita: ${PISTAS[1]}</p><nav><button class="ir" data-v="refaz" data-foco>Jogar de novo</button><button data-v="sairalbum">Ver o \xE1lbum</button><button data-v="sair">In\xEDcio</button></nav></div>`,"resultado",`${h} Voc\xEAs ganharam a figurinha do Centro Hist\xF3rico. Pr\xF3xima pista de Anita: ${PISTAS[1]}`.replace("Voc\xEAs ganharam",r.length>1?"Voc\xEAs ganharam":"Voc\xEA ganhou"))}titulo(t,e){let i=e.find(s=>s!==t)||{lixo:-1,conchas:-1,estrelas:-1};return t.lixo>i.lixo?"Campe\xE3o da limpeza":t.conchas>i.conchas?"Ca\xE7ador de conchas":t.estrelas>i.estrelas?"Mestre dos telhados":"Cora\xE7\xE3o valente"}descanso(){this.tela('<h2>Hora de descansar</h2><p>Os guardi\xF5es tamb\xE9m param para beber \xE1gua, olhar longe e correr l\xE1 fora.</p><nav><button class="ir" data-v="descansou" data-foco>Est\xE1 bem</button></nav>',"pausa","Hora de descansar! Vamos beber \xE1gua e brincar l\xE1 fora?")}acao(t,e,i){let s=this.app,r=Save.d;({inicio:()=>{this.ver=null,s.vestir(),this.inicio()},preparar:()=>{this.ver=null,this.preparar()},album:()=>this.album(),opcoes:()=>this.opcoes(),oppausa:()=>this.opcoes(!0),pausa:()=>this.pausa(),fig:()=>this.fig(e),ouvir:()=>Voz.say(LUGARES[e].join(". ")),fechafig:()=>{this.el.querySelector(".ver").remove(),Voz.stop();let a=this.el.querySelector(`[data-a="${this.daFig}"]`);a&&a.focus()},modo:()=>{this.cfg.modo=e,this.guarda(),this.re(`[data-a="${e}"]`)},escolhe:()=>{this.cfg.modo==="solo"&&(this.cfg.um=+e,this.guarda(),this.re(`[data-v=escolhe][data-a="${e}"]`))},dif:()=>{r.diff[+e[0]]=+e[1],Save.put(),this.re(`[data-v=dif][data-a="${e}"]`)},hat:()=>{let a=+e[0];this.ver=this.ver||[0,1].map(l=>HATS.findIndex(c=>c[0]===r.hat[l])),this.ver[a]=(this.ver[a]+(e[1]==="+"?1:HATS.length-1))%HATS.length;let o=HATS[this.ver[a]][0];s.herois[a].chapeu(o),r.hats.includes(o)&&(r.hat[a]=o,Save.put()),this.re(`[data-v=hat][data-a="${e}"]`)},compra:()=>{let a=+e,[o,,l]=HATS[this.ver[a]];r.shells<l||(r.shells-=l,r.hats.push(o),r.hat[a]=o,Save.put(),Snd.fx("gold"),this.re(`[data-v=hat][data-a="${a}+"]`))},jogar:()=>{this.ver=null,s.comecar()},segue:()=>s.pausar(!1),refaz:()=>s.comecar(),sair:()=>s.menu(),sairalbum:()=>s.menu().then(()=>this.album()),prox:()=>s.proxCena(),pula:()=>s.proxCena(!0),descansou:()=>{s.jogado=0,s.menu()},cheia:()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>this.aviso("Este aparelho n\xE3o permite tela cheia aqui."))},apaga:()=>{this.conf?(Save.reset(),s.vestir(),this.inicio()):(this.conf=!0,i.textContent="Toque de novo para apagar tudo",i.classList.add("perigo"))}}[t]||(()=>{}))()}guarda(){Save.d.cfg=this.cfg,Save.put()}re(t){let e=this.el.querySelector(".tela").scrollTop;this.preparar(),this.el.querySelector(".tela").scrollTop=e;let i=this.el.querySelector(t);i&&i.focus({preventScroll:!0})}navega(){if(!this.open||this.el.querySelector(".mem"))return;let t=h=>[0,1].some(u=>Inp.hitMenu(u,h)),e=this.el.querySelector(".ver")||this.el,i=[...e.querySelectorAll('button:not(:disabled):not([tabindex="-1"]),input,select')].filter(h=>h.offsetParent);if(!i.length)return;let s=document.activeElement;if(!i.includes(s)){"lrud".split("").some(t)&&i[0].focus();return}if(t("a")&&Inp.porPad){s.click();return}let r=t("l")?[-1,0]:t("r")?[1,0]:t("u")?[0,-1]:t("d")?[0,1]:null;if(!r)return;if(s.type==="range"&&r[0]){Inp.porPad&&(s.value=+s.value+r[0]*.1,this.muda(s));return}if(s.tagName==="SELECT"&&r[0]&&Inp.porPad){s.selectedIndex=clamp(s.selectedIndex+r[0],0,s.options.length-1),this.muda(s);return}let a=s.getBoundingClientRect(),o=a.x+a.width/2,l=a.y+a.height/2,c=null,d=1e9;for(let h of i){if(h===s)continue;let u=h.getBoundingClientRect(),f=u.x+u.width/2-o,m=u.y+u.height/2-l,y=f*r[0]+m*r[1],g=Math.abs(f*r[1])+Math.abs(m*r[0]);if(y<6)continue;let x=y+g*2.2;x<d&&(d=x,c=h)}c&&(c.focus(),c.scrollIntoView({block:"nearest"}),Snd.fx("click"))}hud(t){this.hudEl.dataset.on||(this.hudEl.dataset.on=1,this.hudEl.innerHTML=t.js.map(e=>`<div class="jog j${e.i}"><canvas width="120" height="120" data-heroi="${e.i}" data-rosto="1"></canvas><div><div class="vida"></div><div class="cont">${an("concha")}<b></b>${an("estrela")}<b></b><strong></strong></div></div></div>`).join("")+`<div class="meta"><div class="barra" role="img" aria-label="Limpeza da fase"><i></i>${an("lixo")}</div><div class="our">${an("ouro")}<b></b></div></div><button id="bpausa" aria-label="Pausar"><svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg></button>`,this.pinta(this.hudEl),$("#bpausa").onclick=e=>{e.currentTarget.blur(),this.app.pausar(!0)}),t.js.forEach((e,i)=>{let s=this.hudEl.children[i],r=s.querySelectorAll(".cont>b"),a=e.filhote?`<span>${DIFS[0].nome}</span>`:[...Array(DIFS[e.dif].hp)].map((l,c)=>`<svg viewBox="-12 -12 24 24" class="${c<e.hp?"":"vazio"}"><path d="M0 9q-13-9-10-17q5-7 10 0q5-7 10 0q3 8-10 17z"/></svg>`).join(""),o=s.querySelector(".vida");o.dataset.h!==a&&(o.innerHTML=a,o.dataset.h=a),r[0].textContent=e.conchas,r[1].textContent=e.estrelas,s.querySelector("strong").textContent=t.cfg.modo==="comp"?e.pontos+" pts":""}),this.hudEl.querySelector(".barra i").style.width=(t.feitos||0)/t.total*100+"%",this.hudEl.querySelector(".our b").textContent=`${t.js.reduce((e,i)=>e+i.ouro,0)}/${t.dourados}`}semHud(){this.hudEl.innerHTML="",delete this.hudEl.dataset.on,$("#aviso").className="",$("#lugar").className=""}aviso(t,e){let i=$("#aviso");i.textContent=t,i.className="",i.offsetWidth,i.className="on",e&&!Voz.tocando&&Voz.say(t)}lugar(t){let e=$("#lugar");e.innerHTML=`<canvas width="200" height="150" data-lugar="${t}"></canvas><div><b>${LUGARES[t][0]}</b><p>${LUGARES[t][1]}</p></div>`,this.pinta(e),e.className="",e.offsetWidth,e.className="on",Voz.say(LUGARES[t].join(". "))}};var pv={l:"M15 5l-7 7 7 7",r:"M9 5l7 7-7 7",a:"M6 15l6-7 6 7"},$l=class{constructor(){this.el=document.createElement("div"),this.el.id="toque",this.el.hidden=!0,document.body.append(this.el),this.usa=matchMedia("(pointer:coarse)").matches,addEventListener("touchstart",()=>{this.usa=!0},{passive:!0}),addEventListener("keydown",t=>{!t.repeat&&/^(Arrow|Key[WASD]|Space)/.test(t.code)&&(this.usa=!1)});for(let t of["touchstart","touchmove","touchend","touchcancel"])this.el.addEventListener(t,e=>{e.preventDefault(),Snd.wake(),this.le(e.touches)},{passive:!1})}monta(t,e){let i=(s,r,a="")=>`<i class="bt ${a}" data-j="${s}" data-k="${r}"><svg viewBox="0 0 24 24"><path d="${pv[r]}"/></svg></i>`;this.el.className=t.length>1?"dupla":"um",this.el.innerHTML=t.length>1?t.map(s=>`<div class="lado j${s}">${s?i(s,"a","pulo"):""}${i(s,"l",e[s]?"":"menor")}${i(s,"r",e[s]?"":"maior")}${s?"":i(s,"a","pulo")}</div>`).join(""):`<div class="lado j${t[0]}">${i(t[0],"l")}${i(t[0],"r",e[t[0]]?"":"maior")}</div><div class="lado j${t[0]}">${i(t[0],"a","pulo")}</div>`,this.bs=[...this.el.querySelectorAll(".bt")]}le(t){Inp.touch=[{},{}];let e=new Set;for(let i of t){let s=null,r=62;for(let a of this.bs){let o=a.getBoundingClientRect(),l=Math.hypot(i.clientX-o.x-o.width/2,i.clientY-o.y-o.height/2)-o.width/2;l<r&&l<30&&(r=l,s=a)}s&&(Inp.touch[s.dataset.j][s.dataset.k]=!0,e.add(s))}this.bs.forEach(i=>i.classList.toggle("on",e.has(i)))}mostra(t){let e=!(t&&this.usa&&!Inp.pads);this.el.hidden!==e&&(this.el.hidden=e,Inp.touch=[{},{}])}};var Vh=1/60,Gn=(n=30)=>new Promise(t=>setTimeout(t,n)),oa=n=>{$("#carga i").style.width=n*100+"%"},Ff=[{},{}],kh=[{},{}];Inp.hitMenu=(n,t)=>!!kh[n][t]&&!Ff[n][t];function mv(){Ff=kh,kh=[0,1].map(n=>{let t={};for(let e of"lruda")t[e]=!!Inp.pad[n][e]||Inp.map[n][e].some(i=>Inp.keys[i]);return t}),Inp.porPad=[0,1].some(n=>Object.values(Inp.pad[n]).some(Boolean))}var Wh=class{async inicia(){try{await Promise.race([document.fonts.load("800 20px Grandstander"),Gn(2500)])}catch{}let t=this.motor=new Rl($("#tela"));oa(.1),await Gn(),gf(t.q.tex),oa(.25),await Gn();let e=this.mats=vf(t.q);oa(.6),await Gn(),this.ceu=Lh(),t.cena.add(this.ceu),t.cena.environment=pf(t.r),t.cena.environmentIntensity=.62,this.lagoa=t.lagoa=new Nl(t.cena,-1.35,t.q),this.part=new Fl(t.cena),this.camera=new Ol(t.cam),this.herois=[0,1].map(i=>new Gl(i,e)),this.herois.forEach(i=>t.cena.add(i.g)),oa(.75),await Gn(),this.ui=window.UI=new Yl(this),this.toque=new $l,this.t=0,this.jogado=0,this.cena=null,await this.menu(),oa(1),t.r.compile(t.cena,t.cam),await Gn(60),this.ult=performance.now(),t.r.setAnimationLoop(i=>this.quadro(i)),$("#carga").classList.add("fim"),setTimeout(()=>$("#carga").remove(),700)}quem(){let t=this.ui?this.ui.cfg:{modo:"coop"};return t.modo==="solo"?[t.um]:[0,1]}pausado(){return this.estado==="pausa"}vestir(){this.herois.forEach((t,e)=>t.chapeu(Save.d.hat[e]))}async nova(t){this.fase&&(this.fase.desmonta(),this.fase=null),this.camera.solta(),this.fase=new ql(LEVELS[0],this,t),this.motor.sol.shadow.needsUpdate=!0}async menu(){if(this.recarrega){location.reload();return}Voz.stop(),this.ui.semHud(),this.saiMem&&(this.saiMem(),this.saiMem=null),this.ui.el.innerHTML='<section class="tela espera"></section>',await Gn(),await this.nova({modo:"coop",quem:[0,1],dif:[1,1]}),this.estado="menu",this.fase.estado="menu";let[t,e]=this.fase.js;t.x=9.3,e.x=10.7,t.z=e.z=1.1,Inp.solo=-1,Snd.play("menu"),this.cansou()?this.ui.descanso():this.ui.inicio()}cansou(){let t=+Save.d.opt.limit;return t>0&&this.jogado>t*60}async comecar(){if(this.cansou()){this.ui.descanso();return}Voz.stop(),this.saiMem&&(this.saiMem(),this.saiMem=null),this.ui.semHud(),this.ui.el.innerHTML='<section class="tela espera"><p>Preparando a fase...</p></section>',await Gn(40);let t=this.quem(),e=this.ui.cfg.modo;await this.nova({modo:e,quem:t,dif:[...Save.d.diff]}),Inp.solo=t.length>1?-1:t[0],this.toque.monta(t,Save.d.diff),this.pausaPor=null,Save.d.intro?this.vai():(this.estado="historia",this.cena=0,this.camera.solta(),this.ui.historia(0))}proxCena(t){t||++this.cena>2?(Save.d.intro=!0,Save.put(),Voz.stop(),this.vai()):this.ui.historia(this.cena)}vai(){this.estado="jogo",this.ui.fecha(),this.camera.solta(),this.camera.segue(this.fase.js,1,!0),this.ui.hud(this.fase),this.ui.aviso(LEVELS[0].nome),Voz.say(LEVELS[0].nome+". "+LEVELS[0].frase),Snd.play(LEVELS[0].som),Snd.ambiente()}pausar(t){t&&this.estado==="jogo"?(this.antes=this.estado,this.estado="pausa",this.mem=$(".mem"),this.mem&&this.mem.remove(),this.ui.pausa()):!t&&this.estado==="pausa"&&(this.estado="jogo",this.ui.fecha(),this.mem&&(this.ui.el.append(this.mem),this.ui.open=!0,this.mem=null))}async chegou(t){Snd.play("menu");let e=await Uf(this,t.cfg);this.saiMem=null,t===this.fase&&(t.js.forEach(i=>{let s=t.cfg.quem.indexOf(i.i);i.pontos+=e.pares[s]*5}),this.camera.solta(),t.premio(),this.ui.semHud(),this.premiar(t))}premiar(t){let e=Save.d,i=[];Save.sticker("centro")&&i.push("centro"),Save.sticker("casario")&&i.push("casario"),i.push(...t.figs);let s=1+((t.feitos||0)>=t.total*.7?1:0)+(t.js.reduce((r,a)=>r+a.ouro,0)>=t.dourados?1:0);if(e.stars.centro=Math.max(e.stars.centro||0,s),e.shells+=t.js.reduce((r,a)=>r+a.conchas,0),t.cfg.modo==="coop"&&e.coop++,t.cfg.modo==="comp"){let[r,a]=t.js;r.pontos!==a.pontos&&e.wins[r.pontos>a.pontos?0:1]++}Save.put(),Voz.say(t.js.length>1?"Voc\xEAs conseguiram o primeiro cristal de luz!":"Voc\xEA conseguiu o primeiro cristal de luz!"),setTimeout(()=>{t===this.fase&&t.estado==="premio"&&this.ui.resultado({fase:t,est:s,figs:i})},4200)}quadro(t){let e=(t-this.ult)/1e3,i=Math.min(.1,Math.max(0,e));if(this.ult=t,!this.fase)return;this.t+=i;let s=this.estado==="jogo",r=this.fase;this.acum=(this.acum||0)+i;let a=0;for(Inp.pause&&(Inp.pause=!1,this.pausar(this.estado==="jogo"));this.acum>=Vh;)if(this.acum-=Vh,Inp.read(),mv(),Inp.start&&this.pausar(this.estado==="jogo"),this.ui.navega(),this.estado!=="pausa"&&this.estado!=="historia"&&r.passo(Vh),++a>6){this.acum=0;break}s&&(this.jogado+=i),this.desenha(this.estado==="pausa"?0:i),this.motor.ritmo(e),this.toque.mostra(this.estado==="jogo"&&r.estado==="jogo")}desenha(t){let e=this.fase,i=this.camera,s=this.motor.cam.aspect;if(e.atualiza3D(t),this.estado==="menu"){let r=s<1?1.5:1,a=s<1?0:this.ui.qual==="inicio"?-1.9:0;i.x=10,i.plano(10+a+Math.sin(this.t*.2)*.5,2.1,7.6*r,10+a,s<1?.6:1.25,0,t||.016,2.5)}else if(this.estado==="historia"){let r=e.L.pontos,a=[r[3],r[7],r[1]][this.cena||0]||r[0];i.x=a.x,i.plano(a.x+Math.sin(this.t*.25)*3,a.y+4,15,a.x,a.y+3.4,-5,t||.016,1.3)}else t&&e.camera3D(t);this.part.update(t),this.ceu.material.uniforms.uT.value=this.t,this.ceu.position.copy(this.motor.cam.position),this.lagoa.update(this.t,i.x),this.part.m.material.uniforms.uE.value=this.motor.r.domElement.height/2/Math.tan(this.motor.cam.fov*Math.PI/360),this.motor.foco(i.x,this.estado==="jogo"?i.y-2:0),this.motor.desenha(t||.016)}},Of=window.JOGO=new Wh;window.THREE_REV="188";Of.inicia().catch(n=>{console.error(n);let t=$("#carga p");t&&(t.textContent="N\xE3o foi poss\xEDvel iniciar o 3D neste aparelho. Atualize o navegador e confira se a acelera\xE7\xE3o de v\xEDdeo est\xE1 ligada.")});document.addEventListener("visibilitychange",()=>{document.hidden?(Of.pausar(!0),Voz.stop(),Snd.ac&&Snd.ac.suspend()):Snd.ac&&Snd.ac.resume()});"serviceWorker"in navigator&&/^https?:$/.test(location.protocol)&&window.PWA&&navigator.serviceWorker.register("sw.js").catch(()=>{});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
