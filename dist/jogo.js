(()=>{var uf=0,ah=1,ff=2;var vs=1,df=2,tr=3,on=0,li=1,ri=2,An=0,er=1,ln=2,oh=3,lh=4,pf=5;var _s=100,mf=101,gf=102,xf=103,vf=104,_f=200,yf=201,Mf=202,bf=203,ch=204,hh=205,Sf=206,Ef=207,Tf=208,wf=209,Af=210,Rf=211,Cf=212,Pf=213,If=214,lo=0,co=1,ho=2,Ws=3,uo=4,fo=5,po=6,mo=7,uh=0,Lf=1,Df=2,Ti=0,fh=1,dh=2,ph=3,ia=4,mh=5,gh=6,xh=7;var vh=300,Rn=301,Yn=302,na=303,sa=304,Vn=1e3,en=1001,go=1002,Be=1003,Yo=1004;var _h=1005;var oi=1006,Nf=1007;var Cn=1008;var wi=1009,yh=1010,Mh=1011,ir=1012,Zo=1013,$i=1014,Fi=1015,ke=1016,Jo=1017,Ko=1018,ys=1020,bh=35902,Sh=35899,Eh=1021,Th=1022,Yi=1023,nn=1026,cn=1027,Qo=1028,jo=1029,Zn=1030,tl=1031;var el=1033,ra=33776,aa=33777,oa=33778,la=33779,il=35840,nl=35841,sl=35842,rl=35843,al=36196,ol=37492,ll=37496,cl=37488,hl=37489,ca=37490,ul=37491,fl=37808,dl=37809,pl=37810,ml=37811,gl=37812,xl=37813,vl=37814,_l=37815,yl=37816,Ml=37817,bl=37818,Sl=37819,El=37820,Tl=37821,wl=36492,Al=36494,Rl=36495,Cl=36283,Pl=36284,ha=36285,Il=36286;var wr=2300,xo=2301,ao=2302,Yc=2303,Zc=2400,Jc=2401,Kc=2402;var Uf=3200;var Ll=0,Ff=1,Pn="",pi="srgb",Ar="srgb-linear",Rr="linear",Ee="srgb";var oo=7680;var Of=519,Bf=512,zf=513,Hf=514,wh=515,Gf=516,Vf=517,Ah=518,Rh=519,Ch=35044,Ph=35048;var Ih="300 es",zi=2e3,qs=2001;function xp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var vp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(vp.Float16Array=Float16Array);function _p(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Cr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function kf(){let n=Cr("canvas");return n.style.display="block",n}var Tu={},Xs=null;function Pr(...n){let t="THREE."+n.shift();Xs?Xs("log",t,...n):console.log(t,...n)}function Wf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Yt(...n){n=Wf(n);let t="THREE."+n.shift();if(Xs)Xs("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function qt(...n){n=Wf(n);let t="THREE."+n.shift();if(Xs)Xs("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Hi(...n){let t=n.join(" ");t in Tu||(Tu[t]=!0,Yt(...n))}function qf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Xf={[lo]:lo,[ho]:po,[uo]:uo,[Ws]:fo,[co]:co,[po]:ho,[mo]:mo,[fo]:Ws},sn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},fi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yc=Math.PI/180,vo=180/Math.PI;function Jn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fi[n&255]+fi[n>>8&255]+fi[n>>16&255]+fi[n>>24&255]+"-"+fi[t&255]+fi[t>>8&255]+"-"+fi[t>>16&15|64]+fi[t>>24&255]+"-"+fi[e&63|128]+fi[e>>8&255]+"-"+fi[e>>16&255]+fi[e>>24&255]+fi[i&255]+fi[i>>8&255]+fi[i>>16&255]+fi[i>>24&255]).toLowerCase()}function oe(n,t,e){return Math.max(t,Math.min(e,n))}function yp(n,t){return(n%t+t)%t}function Mc(n,t,e){return(1-e)*n+e*t}function Dl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Nl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $f(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Nl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Yf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Nl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Oh=class Oh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Oh.prototype.isVector2=!0;var st=Oh,mi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],m=r[a+1],v=r[a+2],d=r[a+3];if(u!==d||l!==f||c!==m||h!==v){let p=l*f+c*m+h*v+u*d;p<0&&(f=-f,m=-m,v=-v,d=-d,p=-p);let x=1-o;if(p<.9995){let M=Math.acos(p),w=Math.sin(M);x=Math.sin(x*M)/w,o=Math.sin(o*M)/w,l=l*x+f*o,c=c*x+m*o,h=h*x+v*o,u=u*x+d*o}else{l=l*x+f*o,c=c*x+m*o,h=h*x+v*o,u=u*x+d*o;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],m=r[a+2],v=r[a+3];return t[e]=o*v+h*u+l*m-c*f,t[e+1]=l*v+h*f+c*u-o*m,t[e+2]=c*v+h*m+o*f-l*u,t[e+3]=h*v-o*u-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),m=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*m*v,this._y=c*m*u-f*h*v,this._z=c*h*v+f*m*u,this._w=c*h*u-f*m*v;break;case"YXZ":this._x=f*h*u+c*m*v,this._y=c*m*u-f*h*v,this._z=c*h*v-f*m*u,this._w=c*h*u+f*m*v;break;case"ZXY":this._x=f*h*u-c*m*v,this._y=c*m*u+f*h*v,this._z=c*h*v+f*m*u,this._w=c*h*u-f*m*v;break;case"ZYX":this._x=f*h*u-c*m*v,this._y=c*m*u+f*h*v,this._z=c*h*v-f*m*u,this._w=c*h*u+f*m*v;break;case"YZX":this._x=f*h*u+c*m*v,this._y=c*m*u+f*h*v,this._z=c*h*v-f*m*u,this._w=c*h*u-f*m*v;break;case"XZY":this._x=f*h*u-c*m*v,this._y=c*m*u-f*h*v,this._z=c*h*v+f*m*u,this._w=c*h*u+f*m*v;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>u){let m=2*Math.sqrt(1+i-o-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>u){let m=2*Math.sqrt(1+o-i-u);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Bh=class Bh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return bc.copy(this).projectOnVector(t),this.sub(bc)}reflect(t){return this.sub(bc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bh.prototype.isVector3=!0;var B=Bh,bc=new B,wu=new mi,zh=class zh{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],m=i[5],v=i[8],d=s[0],p=s[3],x=s[6],M=s[1],w=s[4],S=s[7],y=s[2],_=s[5],g=s[8];return r[0]=a*d+o*M+l*y,r[3]=a*p+o*w+l*_,r[6]=a*x+o*S+l*g,r[1]=c*d+h*M+u*y,r[4]=c*p+h*w+u*_,r[7]=c*x+h*S+u*g,r[2]=f*d+m*M+v*y,r[5]=f*p+m*w+v*_,r[8]=f*x+m*S+v*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,m=c*r-a*l,v=e*u+i*f+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let d=1/v;return t[0]=u*d,t[1]=(s*c-h*i)*d,t[2]=(o*i-s*a)*d,t[3]=f*d,t[4]=(h*e-s*l)*d,t[5]=(s*r-o*e)*d,t[6]=m*d,t[7]=(i*l-c*e)*d,t[8]=(a*e-i*r)*d,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sc.makeScale(t,e)),this}rotate(t){return Hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sc.makeRotation(-t)),this}translate(t,e){return Hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};zh.prototype.isMatrix3=!0;var Qt=zh,Sc=new Qt,Au=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ru=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mp(){let n={enabled:!0,workingColorSpace:Ar,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ee&&(s.r=Mn(s.r),s.g=Mn(s.g),s.b=Mn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pn?Rr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ar]:{primaries:t,whitePoint:i,transfer:Rr,toXYZ:Au,fromXYZ:Ru,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pi},outputColorSpaceConfig:{drawingBufferColorSpace:pi}},[pi]:{primaries:t,whitePoint:i,transfer:Ee,toXYZ:Au,fromXYZ:Ru,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pi}}}),n}var me=Mp();function Mn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ks(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ts,_o=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ts===void 0&&(Ts=Cr("canvas")),Ts.width=t.width,Ts.height=t.height;let s=Ts.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ts}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Cr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Mn(e[i]/255)*255):e[i]=Mn(e[i]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bp=0,$s=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Jn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ec(s[a].image)):r.push(Ec(s[a]))}else r=Ec(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ec(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_o.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var Sp=0,Tc=new B,yi=class n extends sn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=en,s=en,r=oi,a=Cn,o=Yi,l=wi,c=n.DEFAULT_ANISOTROPY,h=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Jn(),this.name="",this.source=new $s(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tc).x}get height(){return this.source.getSize(Tc).y}get depth(){return this.source.getSize(Tc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vn:t.x=t.x-Math.floor(t.x);break;case en:t.x=t.x<0?0:1;break;case go:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vn:t.y=t.y-Math.floor(t.y);break;case en:t.y=t.y<0?0:1;break;case go:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yi.DEFAULT_IMAGE=null;yi.DEFAULT_MAPPING=vh;yi.DEFAULT_ANISOTROPY=1;var Hh=class Hh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=oe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],m=l[5],v=l[9],d=l[2],p=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-d)<.01&&Math.abs(v-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+d)<.1&&Math.abs(v+p)<.1&&Math.abs(c+m+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,S=(m+1)/2,y=(x+1)/2,_=(h+f)/4,g=(u+d)/4,b=(v+p)/4;return w>S&&w>y?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=_/i,r=g/i):S>y?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=_/s,r=b/s):y<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),i=g/r,s=b/r),this.set(i,s,r,e),this}let M=Math.sqrt((p-v)*(p-v)+(u-d)*(u-d)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(p-v)/M,this.y=(u-d)/M,this.z=(f-h)/M,this.w=Math.acos((c+m+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hh.prototype.isVector4=!0;var Te=Hh,yo=class extends sn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new yi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:oi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new $s(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ce=class extends yo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ir=class extends yi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mo=class extends yi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var $o=class $o{constructor(t,e,i,s,r,a,o,l,c,h,u,f,m,v,d,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,f,m,v,d,p)}set(t,e,i,s,r,a,o,l,c,h,u,f,m,v,d,p){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=f,x[3]=m,x[7]=v,x[11]=d,x[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $o().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ws.setFromMatrixColumn(t,0).length(),r=1/ws.setFromMatrixColumn(t,1).length(),a=1/ws.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,m=a*u,v=o*h,d=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+v*c,e[5]=f-d*c,e[9]=-o*l,e[2]=d-f*c,e[6]=v+m*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,m=l*u,v=c*h,d=c*u;e[0]=f+d*o,e[4]=v*o-m,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=m*o-v,e[6]=d+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,m=l*u,v=c*h,d=c*u;e[0]=f-d*o,e[4]=-a*u,e[8]=v+m*o,e[1]=m+v*o,e[5]=a*h,e[9]=d-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,m=a*u,v=o*h,d=o*u;e[0]=l*h,e[4]=v*c-m,e[8]=f*c+d,e[1]=l*u,e[5]=d*c+f,e[9]=m*c-v,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,m=a*c,v=o*l,d=o*c;e[0]=l*h,e[4]=d-f*u,e[8]=v*u+m,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*u+v,e[10]=f-d*u}else if(t.order==="XZY"){let f=a*l,m=a*c,v=o*l,d=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+d,e[5]=a*h,e[9]=m*u-v,e[2]=v*u-m,e[6]=o*h,e[10]=d*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ep,t,Tp)}lookAt(t,e,i){let s=this.elements;return Ci.subVectors(t,e),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),Bn.crossVectors(i,Ci),Bn.lengthSq()===0&&(Math.abs(i.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),Bn.crossVectors(i,Ci)),Bn.normalize(),Aa.crossVectors(Ci,Bn),s[0]=Bn.x,s[4]=Aa.x,s[8]=Ci.x,s[1]=Bn.y,s[5]=Aa.y,s[9]=Ci.y,s[2]=Bn.z,s[6]=Aa.z,s[10]=Ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],m=i[13],v=i[2],d=i[6],p=i[10],x=i[14],M=i[3],w=i[7],S=i[11],y=i[15],_=s[0],g=s[4],b=s[8],A=s[12],C=s[1],O=s[5],D=s[9],U=s[13],F=s[2],z=s[6],k=s[10],W=s[14],K=s[3],q=s[7],j=s[11],pt=s[15];return r[0]=a*_+o*C+l*F+c*K,r[4]=a*g+o*O+l*z+c*q,r[8]=a*b+o*D+l*k+c*j,r[12]=a*A+o*U+l*W+c*pt,r[1]=h*_+u*C+f*F+m*K,r[5]=h*g+u*O+f*z+m*q,r[9]=h*b+u*D+f*k+m*j,r[13]=h*A+u*U+f*W+m*pt,r[2]=v*_+d*C+p*F+x*K,r[6]=v*g+d*O+p*z+x*q,r[10]=v*b+d*D+p*k+x*j,r[14]=v*A+d*U+p*W+x*pt,r[3]=M*_+w*C+S*F+y*K,r[7]=M*g+w*O+S*z+y*q,r[11]=M*b+w*D+S*k+y*j,r[15]=M*A+w*U+S*W+y*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],m=t[14],v=t[3],d=t[7],p=t[11],x=t[15],M=l*m-c*f,w=o*m-c*u,S=o*f-l*u,y=a*m-c*h,_=a*f-l*h,g=a*u-o*h;return e*(d*M-p*w+x*S)-i*(v*M-p*y+x*_)+s*(v*w-d*y+x*g)-r*(v*S-d*_+p*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],m=t[11],v=t[12],d=t[13],p=t[14],x=t[15],M=e*o-i*a,w=e*l-s*a,S=e*c-r*a,y=i*l-s*o,_=i*c-r*o,g=s*c-r*l,b=h*d-u*v,A=h*p-f*v,C=h*x-m*v,O=u*p-f*d,D=u*x-m*d,U=f*x-m*p,F=M*U-w*D+S*O+y*C-_*A+g*b;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/F;return t[0]=(o*U-l*D+c*O)*z,t[1]=(s*D-i*U-r*O)*z,t[2]=(d*g-p*_+x*y)*z,t[3]=(f*_-u*g-m*y)*z,t[4]=(l*C-a*U-c*A)*z,t[5]=(e*U-s*C+r*A)*z,t[6]=(p*S-v*g-x*w)*z,t[7]=(h*g-f*S+m*w)*z,t[8]=(a*D-o*C+c*b)*z,t[9]=(i*C-e*D-r*b)*z,t[10]=(v*_-d*S+x*M)*z,t[11]=(u*S-h*_-m*M)*z,t[12]=(o*A-a*O-l*b)*z,t[13]=(e*O-i*A+s*b)*z,t[14]=(d*w-v*y-p*M)*z,t[15]=(h*y-u*w+f*M)*z,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,m=r*h,v=r*u,d=a*h,p=a*u,x=o*u,M=l*c,w=l*h,S=l*u,y=i.x,_=i.y,g=i.z;return s[0]=(1-(d+x))*y,s[1]=(m+S)*y,s[2]=(v-w)*y,s[3]=0,s[4]=(m-S)*_,s[5]=(1-(f+x))*_,s[6]=(p+M)*_,s[7]=0,s[8]=(v+w)*g,s[9]=(p-M)*g,s[10]=(1-(f+d))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ws.set(s[0],s[1],s[2]).length(),o=ws.set(s[4],s[5],s[6]).length(),l=ws.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ki.copy(this);let c=1/a,h=1/o,u=1/l;return ki.elements[0]*=c,ki.elements[1]*=c,ki.elements[2]*=c,ki.elements[4]*=h,ki.elements[5]*=h,ki.elements[6]*=h,ki.elements[8]*=u,ki.elements[9]*=u,ki.elements[10]*=u,e.setFromRotationMatrix(ki),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=zi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),m=(i+s)/(i-s),v,d;if(l)v=r/(a-r),d=a*r/(a-r);else if(o===zi)v=-(a+r)/(a-r),d=-2*a*r/(a-r);else if(o===qs)v=-a/(a-r),d=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=d,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=zi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),m=-(i+s)/(i-s),v,d;if(l)v=1/(a-r),d=a/(a-r);else if(o===zi)v=-2/(a-r),d=-(a+r)/(a-r);else if(o===qs)v=-1/(a-r),d=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=v,c[14]=d,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};$o.prototype.isMatrix4=!0;var le=$o,ws=new B,ki=new le,Ep=new B(0,0,0),Tp=new B(1,1,1),Bn=new B,Aa=new B,Ci=new B,Cu=new le,Pu=new mi,Mi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Cu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pu.setFromEuler(this),this.setFromQuaternion(Pu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var Lr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wp=0,Iu=new B,As=new mi,gn=new le,Ra=new B,pr=new B,Ap=new B,Rp=new mi,Lu=new B(1,0,0),Du=new B(0,1,0),Nu=new B(0,0,1),Uu={type:"added"},Cp={type:"removed"},Rs={type:"childadded",child:null},wc={type:"childremoved",child:null},Ac=!0,Rc=!0,gi=class n extends sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new Mi,i=new mi,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Qt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=Ac,this.matrixWorldAutoUpdate=Rc,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(Lu,t)}rotateY(t){return this.rotateOnAxis(Du,t)}rotateZ(t){return this.rotateOnAxis(Nu,t)}translateOnAxis(t,e){return Iu.copy(t).applyQuaternion(this.quaternion),this.position.add(Iu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lu,t)}translateY(t){return this.translateOnAxis(Du,t)}translateZ(t){return this.translateOnAxis(Nu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ra.copy(t):Ra.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(pr,Ra,this.up):gn.lookAt(Ra,pr,this.up),this.quaternion.setFromRotationMatrix(gn),s&&(gn.extractRotation(s.matrixWorld),As.setFromRotationMatrix(gn),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uu),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cp),wc.child=t,this.dispatchEvent(wc),wc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uu),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,t,Ap),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,Rp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),m=a(t.animations),v=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ac}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ac=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rc=t}};gi.DEFAULT_UP=new B(0,1,0);var Zt=class extends gi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pp={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let d of t.hand.values()){let p=e.getJointPose(d,i),x=this._getHandJoint(c,d);p!==null&&(x.matrix.fromArray(p.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=p.radius),x.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,v=.005;c.inputState.pinching&&f>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Zt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},rs={h:0,s:0,l:0};function Cc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=i,me.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=me.workingColorSpace){if(t=yp(t,1),e=oe(e,0,1),i=oe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Cc(a,r,t+1/3),this.g=Cc(a,r,t),this.b=Cc(a,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=pi){function i(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pi){let i=Zf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mn(t.r),this.g=Mn(t.g),this.b=Mn(t.b),this}copyLinearToSRGB(t){return this.r=ks(t.r),this.g=ks(t.g),this.b=ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pi){return me.workingToColorSpace(di.copy(this),t),Math.round(oe(di.r*255,0,255))*65536+Math.round(oe(di.g*255,0,255))*256+Math.round(oe(di.b*255,0,255))}getHexString(t=pi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(di.copy(this),e);let i=di.r,s=di.g,r=di.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(di.copy(this),e),t.r=di.r,t.g=di.g,t.b=di.b,t}getStyle(t=pi){me.workingToColorSpace(di.copy(this),t);let e=di.r,i=di.g,s=di.b;return t!==pi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Wi),this.setHSL(Wi.h+t,Wi.s+e,Wi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Wi),t.getHSL(rs),Wi.s===0&&(Wi.h=rs.h),rs.s===0&&(rs.h=Wi.h);let i=Mc(Wi.h,rs.h,e),s=Mc(Wi.s,rs.s,e),r=Mc(Wi.l,rs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},di=new bt;bt.NAMES=Zf;var Dr=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new bt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var bn=class extends gi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},qi=new B,xn=new B,Pc=new B,vn=new B,Cs=new B,Ps=new B,Fu=new B,Ic=new B,Lc=new B,Dc=new B,Nc=new Te,Uc=new Te,Fc=new Te,Zs=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),qi.subVectors(t,e),s.cross(qi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){qi.subVectors(s,e),xn.subVectors(i,e),Pc.subVectors(t,e);let a=qi.dot(qi),o=qi.dot(xn),l=qi.dot(Pc),c=xn.dot(xn),h=xn.dot(Pc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,m=(c*l-o*h)*f,v=(a*h-o*l)*f;return r.set(1-m-v,v,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vn.x),l.addScaledVector(a,vn.y),l.addScaledVector(o,vn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Nc.setScalar(0),Uc.setScalar(0),Fc.setScalar(0),Nc.fromBufferAttribute(t,e),Uc.fromBufferAttribute(t,i),Fc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Nc,r.x),a.addScaledVector(Uc,r.y),a.addScaledVector(Fc,r.z),a}static isFrontFacing(t,e,i,s){return qi.subVectors(i,e),xn.subVectors(t,e),qi.cross(xn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qi.subVectors(this.c,this.b),xn.subVectors(this.a,this.b),qi.cross(xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Cs.subVectors(s,i),Ps.subVectors(r,i),Ic.subVectors(t,i);let l=Cs.dot(Ic),c=Ps.dot(Ic);if(l<=0&&c<=0)return e.copy(i);Lc.subVectors(t,s);let h=Cs.dot(Lc),u=Ps.dot(Lc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Cs,a);Dc.subVectors(t,r);let m=Cs.dot(Dc),v=Ps.dot(Dc);if(v>=0&&m<=v)return e.copy(r);let d=m*c-l*v;if(d<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(i).addScaledVector(Ps,o);let p=h*v-m*u;if(p<=0&&u-h>=0&&m-v>=0)return Fu.subVectors(r,s),o=(u-h)/(u-h+(m-v)),e.copy(s).addScaledVector(Fu,o);let x=1/(p+d+f);return a=d*x,o=f*x,e.copy(i).addScaledVector(Cs,a).addScaledVector(Ps,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},rn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Xi):Xi.fromBufferAttribute(r,a),Xi.applyMatrix4(t.matrixWorld),this.expandByPoint(Xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ca.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ca.copy(i.boundingBox)),Ca.applyMatrix4(t.matrixWorld),this.union(Ca)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Xi),Xi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(mr),Pa.subVectors(this.max,mr),Is.subVectors(t.a,mr),Ls.subVectors(t.b,mr),Ds.subVectors(t.c,mr),!Oc(Ip,Is,Ls,Ds,Pa)))return!1;zn.subVectors(Ls,Is),Hn.subVectors(Ds,Ls),as.subVectors(Is,Ds);let e=[0,-zn.z,zn.y,0,-Hn.z,Hn.y,0,-as.z,as.y,zn.z,0,-zn.x,Hn.z,0,-Hn.x,as.z,0,-as.x,-zn.y,zn.x,0,-Hn.y,Hn.x,0,-as.y,as.x,0];return Oc(e,Is,Ls,Ds,Pa)?(Ia.crossVectors(zn,Hn),e=[Ia.x,Ia.y,Ia.z],Oc(e,Is,Ls,Ds,Pa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_n=[new B,new B,new B,new B,new B,new B,new B,new B],Xi=new B,Ca=new rn,Is=new B,Ls=new B,Ds=new B,zn=new B,Hn=new B,as=new B,mr=new B,Pa=new B,Ia=new B,os=new B,Ip=[1,0,0,0,1,0,0,0,1];function Oc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){os.fromArray(n,r);let o=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),l=t.dot(os),c=e.dot(os),h=i.dot(os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ze=new B,La=new st,Lp=0,Xe=class extends sn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ch,this.updateRanges=[],this.gpuType=Fi,this.version=0,this._normalizationScale=t!==void 0?Nl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)La.fromBufferAttribute(this,e),La.applyMatrix3(t),this.setXY(e,La.x,La.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$f(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yf(t,this.array)}};var Nr=class extends Xe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ur=class extends Xe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ee=class extends Xe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Dp=new rn,gr=new B,Bc=new B,Sn=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Dp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gr.subVectors(t,this.center);let e=gr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(gr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gr.copy(t.center).add(Bc)),this.expandByPoint(gr.copy(t.center).sub(Bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Np=0,Bi=new le,zc=new gi,Ns=new B,Pi=new rn,xr=new rn,ji=new B,Da=new B,Na=new B,Se=class n extends sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xp(t)?Ur:Nr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Bi.makeRotationFromQuaternion(t),this.applyMatrix4(Bi),this}rotateX(t){return Bi.makeRotationX(t),this.applyMatrix4(Bi),this}rotateY(t){return Bi.makeRotationY(t),this.applyMatrix4(Bi),this}rotateZ(t){return Bi.makeRotationZ(t),this.applyMatrix4(Bi),this}translate(t,e,i){return Bi.makeTranslation(t,e,i),this.applyMatrix4(Bi),this}scale(t,e,i){return Bi.makeScale(t,e,i),this.applyMatrix4(Bi),this}lookAt(t){return zc.lookAt(t),zc.updateMatrix(),this.applyMatrix4(zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ee(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Pi.setFromBufferAttribute(r),this.morphTargetsRelative?(Da.addVectors(this.boundingBox.min,Pi.min),Na.addVectors(this.boundingBox.max,Pi.max),this.boundingBox.expandByPoint(Da),this.boundingBox.expandByPoint(Na)):(this.boundingBox.expandByPoint(Pi.min),this.boundingBox.expandByPoint(Pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(Pi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];xr.setFromBufferAttribute(o),this.morphTargetsRelative?(Da.addVectors(Pi.min,xr.min),Na.addVectors(Pi.max,xr.max),Pi.expandByPoint(Da),Pi.expandByPoint(Na)):(Pi.expandByPoint(xr.min),Pi.expandByPoint(xr.max))}Pi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ji.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ji));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ji.fromBufferAttribute(o,c),l&&(Ns.fromBufferAttribute(t,c),ji.add(Ns)),s=Math.max(s,i.distanceToSquared(ji))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Xe(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)o[A]=new B,l[A]=new B;let h=new B,u=new B,f=new B,m=new st,v=new st,d=new st,p=new B,x=new B;function M(A,C,O){c[A]=c[C]=c[O]=1,h.fromBufferAttribute(i,A),u.fromBufferAttribute(i,C),f.fromBufferAttribute(i,O),m.fromBufferAttribute(r,A),v.fromBufferAttribute(r,C),d.fromBufferAttribute(r,O),u.sub(h),f.sub(h),v.sub(m),d.sub(m);let D=1/(v.x*d.y-d.x*v.y);isFinite(D)&&(p.copy(u).multiplyScalar(d.y).addScaledVector(f,-v.y).multiplyScalar(D),x.copy(f).multiplyScalar(v.x).addScaledVector(u,-d.x).multiplyScalar(D),o[A].add(p),o[C].add(p),o[O].add(p),l[A].add(x),l[C].add(x),l[O].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let A=0,C=w.length;A<C;++A){let O=w[A],D=O.start,U=O.count;for(let F=D,z=Math.min(t.count,D+U);F<z;F+=3)M(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let S=new B,y=new B,_=new B,g=new B;function b(A){_.fromBufferAttribute(s,A),g.copy(_);let C=o[A];S.copy(C),S.sub(_.multiplyScalar(_.dot(C))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),y.crossVectors(g,C);let D=y.dot(l[A])<0?-1:1;a.setXYZW(A,S.x,S.y,S.z,D)}for(let A=0,C=i.count;A<C;++A)c[A]&&b(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let f=0,m=t.count;f<m;f+=3){let v=t.getX(f+0),d=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,d),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,d),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(d,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ji.fromBufferAttribute(t,e),ji.normalize(),t.setXYZ(e,ji.x,ji.y,ji.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),m=0,v=0;for(let d=0,p=l.length;d<p;d++){o.isInterleavedBufferAttribute?m=l[d]*o.data.stride+o.offset:m=l[d]*h;for(let x=0;x<h;x++)f[v++]=c[m++]}return new Xe(f,h,u)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],m=t(f,i);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},bo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ch,this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ou(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ou(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Ou(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Jn()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var _i=new B,Fr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Nl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)_i.fromBufferAttribute(this,e),_i.applyMatrix4(t),this.setXYZ(e,_i.x,_i.y,_i.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)_i.fromBufferAttribute(this,e),_i.applyNormalMatrix(t),this.setXYZ(e,_i.x,_i.y,_i.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)_i.fromBufferAttribute(this,e),_i.transformDirection(t),this.setXYZ(e,_i.x,_i.y,_i.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Pr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Pr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$f(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yf(t,this.data.array)}},Hc=new B,Up=new B,Fp=new Qt,Ii=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Hc.subVectors(i,e).cross(Up.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Hc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Fp.getNormalMatrix(t),s=this.coplanarPoint(Hc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Op=0,an=class extends sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Jn(),this.name="",this.type="Material",this.blending=er,this.side=on,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ch,this.blendDst=hh,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oo,this.stencilZFail=oo,this.stencilZPass=oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ii().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new st().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Js=class extends an{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Us,vr=new B,Fs=new B,Os=new B,Bs=new st,_r=new st,Jf=new le,Ua=new B,yr=new B,Fa=new B,Bu=new st,Gc=new st,zu=new st,Or=class extends gi{constructor(t=new Js){if(super(),this.isSprite=!0,this.type="Sprite",Us===void 0){Us=new Se;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new bo(e,5);Us.setIndex([0,1,2,0,2,3]),Us.setAttribute("position",new Fr(i,3,0,!1)),Us.setAttribute("uv",new Fr(i,2,3,!1))}this.geometry=Us,this.material=t,this.center=new st(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fs.setFromMatrixScale(this.matrixWorld),Jf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Os.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fs.multiplyScalar(-Os.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Oa(Ua.set(-.5,-.5,0),Os,a,Fs,s,r),Oa(yr.set(.5,-.5,0),Os,a,Fs,s,r),Oa(Fa.set(.5,.5,0),Os,a,Fs,s,r),Bu.set(0,0),Gc.set(1,0),zu.set(1,1);let o=t.ray.intersectTriangle(Ua,yr,Fa,!1,vr);if(o===null&&(Oa(yr.set(-.5,.5,0),Os,a,Fs,s,r),Gc.set(0,1),o=t.ray.intersectTriangle(Ua,Fa,yr,!1,vr),o===null))return;let l=t.ray.origin.distanceTo(vr);l<t.near||l>t.far||e.push({distance:l,point:vr.clone(),uv:Zs.getInterpolation(vr,Ua,yr,Fa,Bu,Gc,zu,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Oa(n,t,e,i,s,r){Bs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(_r.x=r*Bs.x-s*Bs.y,_r.y=s*Bs.x+r*Bs.y):_r.copy(Bs),n.copy(t),n.x+=_r.x,n.y+=_r.y,n.applyMatrix4(Jf)}var yn=new B,Vc=new B,Ba=new B,za=new B,Br=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yn.copy(this.origin).addScaledVector(this.direction,e),yn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Vc.copy(t).add(e).multiplyScalar(.5),Ba.copy(e).sub(t).normalize(),za.copy(this.origin).sub(Vc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ba),o=za.dot(this.direction),l=-za.dot(Ba),c=za.lengthSq(),h=Math.abs(1-a*a),u,f,m,v;if(h>0)if(u=a*l-o,f=a*o-l,v=r*h,u>=0)if(f>=-v)if(f<=v){let d=1/h;u*=d,f*=d,m=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*l)+c;else f<=-v?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c):f<=v?(u=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Vc).addScaledVector(Ba,f),m}intersectSphere(t,e){if(t.radius<0)return null;yn.subVectors(t.center,this.origin);let i=yn.dot(this.direction),s=yn.dot(yn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,yn)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,m=t.z-a.z,v=e.x-a.x,d=e.y-a.y,p=e.z-a.z,x=i.x-a.x,M=i.y-a.y,w=i.z-a.z,S=Math.abs(l),y=Math.abs(c),_=Math.abs(h),g,b,A,C,O,D,U,F,z,k,W,K;if(S>=y&&S>=_?(A=l,D=u,z=v,K=x,l>=0?(g=c,b=h,C=f,O=m,U=d,F=p,k=M,W=w):(g=h,b=c,C=m,O=f,U=p,F=d,k=w,W=M)):y>=_?(A=c,D=f,z=d,K=M,c>=0?(g=h,b=l,C=m,O=u,U=p,F=v,k=w,W=x):(g=l,b=h,C=u,O=m,U=v,F=p,k=x,W=w)):(A=h,D=m,z=p,K=w,h>=0?(g=l,b=c,C=u,O=f,U=v,F=d,k=x,W=M):(g=c,b=l,C=f,O=u,U=d,F=v,k=M,W=x)),A===0)return null;let q=g/A,j=b/A,pt=1/A,Ct=C-q*D,Jt=O-j*D,et=U-q*z,Et=F-j*z,It=k-q*K,zt=W-j*K,Tt=It*Et-zt*et,Ht=Ct*zt-Jt*It,Le=et*Jt-Et*Ct;if(s){if(Tt<0||Ht<0||Le<0)return null}else if((Tt<0||Ht<0||Le<0)&&(Tt>0||Ht>0||Le>0))return null;let kt=Tt+Ht+Le;if(kt===0)return null;let ce=pt*(Tt*D+Ht*z+Le*K);return(kt>0?ce<0:ce>0)?null:this.at(ce/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Li=class extends an{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Hu=new le,ls=new Br,Ha=new Sn,Gu=new B,Ga=new B,Va=new B,ka=new B,Vu=new B,ku=new B,Wu=new B,Wa=new st,qa=new st,Xa=new st,kc=new Te,$a=new Te,qu=new B,Ya=new B,Vt=class extends gi{constructor(t=new Se,e=new Li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){$a.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(kc.fromBufferAttribute(a[c],e),o?$a.addScaledVector(kc,u):$a.addScaledVector(kc.sub(i),u))}i.add($a)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ha.copy(i.boundingSphere),Ha.applyMatrix4(r),ls.copy(t.ray).recast(t.near),!(Ha.containsPoint(ls.origin)===!1&&(ls.intersectSphere(Ha,Gu)===null||ls.origin.distanceToSquared(Gu)>(t.far-t.near)**2))&&(Hu.copy(r).invert(),ls.copy(t.ray).applyMatrix4(Hu),!(i.boundingBox!==null&&ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ls)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,d=f.length;v<d;v++){let p=f[v],x=a[p.materialIndex],M=Math.max(p.start,m.start),w=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let S=M,y=w;S<y;S+=3){let _=o.getX(S),g=o.getX(S+1),b=o.getX(S+2);s=Za(this,x,t,i,c,h,u,_,g,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let v=Math.max(0,m.start),d=Math.min(o.count,m.start+m.count);for(let p=v,x=d;p<x;p+=3){let M=o.getX(p),w=o.getX(p+1),S=o.getX(p+2);s=Za(this,a,t,i,c,h,u,M,w,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,d=f.length;v<d;v++){let p=f[v],x=a[p.materialIndex],M=Math.max(p.start,m.start),w=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let S=M,y=w;S<y;S+=3){let _=S,g=S+1,b=S+2;s=Za(this,x,t,i,c,h,u,_,g,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let v=Math.max(0,m.start),d=Math.min(l.count,m.start+m.count);for(let p=v,x=d;p<x;p+=3){let M=p,w=p+1,S=p+2;s=Za(this,a,t,i,c,h,u,M,w,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Bp(n,t,e,i,s,r,a,o){let l;if(t.side===li?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===on,o),l===null)return null;Ya.copy(o),Ya.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ya);return c<e.near||c>e.far?null:{distance:c,point:Ya.clone(),object:n}}function Za(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Ga),n.getVertexAttribute("position",l,Va),n.getVertexAttribute("position",c,ka);let h=Bp(n,t,e,i,Ga,Va,ka,qu);if(h){let u=new B;Zs.getBarycoord(qu,Ga,Va,ka,u),s&&(n.getVertexAttribute("uv",o,Wa),n.getVertexAttribute("uv",l,qa),n.getVertexAttribute("uv",c,Xa),h.uv=new st().addScaledVector(Wa,u.x).addScaledVector(qa,u.y).addScaledVector(Xa,u.z)),r&&(n.getVertexAttribute("uv1",o,Wa),n.getVertexAttribute("uv1",l,qa),n.getVertexAttribute("uv1",c,Xa),h.uv1=new st().addScaledVector(Wa,u.x).addScaledVector(qa,u.y).addScaledVector(Xa,u.z)),a&&(n.getVertexAttribute("normal",o,Vu),n.getVertexAttribute("normal",l,ku),n.getVertexAttribute("normal",c,Wu),h.normal=new B().addScaledVector(Vu,u.x).addScaledVector(ku,u.y).addScaledVector(Wu,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new B,materialIndex:0};Zs.getNormal(Ga,Va,ka,f.normal),h.face=f,h.barycoord=u}return h}var us=class extends yi{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Be,h=Be,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zr=class extends Xe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},zs=new le,Xu=new le,Ja=[],$u=new rn,zp=new le,Mr=new Vt,br=new Sn,fs=class extends Vt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,zp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new rn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,zs),$u.copy(t.boundingBox).applyMatrix4(zs),this.boundingBox.union($u)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,zs),br.copy(t.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Mr.geometry=this.geometry,Mr.material=this.material,Mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),br.copy(this.boundingSphere),br.applyMatrix4(i),t.ray.intersectsSphere(br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zs),Xu.multiplyMatrices(i,zs),Mr.matrixWorld=Xu,Mr.raycast(t,Ja);for(let a=0,o=Ja.length;a<o;a++){let l=Ja[a];l.instanceId=r,l.object=this,e.push(l)}Ja.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new zr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new us(new Float32Array(s*this.count),s,this.count,Qo,Fi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},cs=new Sn,Hp=new st(.5,.5),Ka=new B,kn=class{constructor(t=new Ii,e=new Ii,i=new Ii,s=new Ii,r=new Ii,a=new Ii){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=zi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],m=r[7],v=r[8],d=r[9],p=r[10],x=r[11],M=r[12],w=r[13],S=r[14],y=r[15];if(s[0].setComponents(c-a,m-h,x-v,y-M).normalize(),s[1].setComponents(c+a,m+h,x+v,y+M).normalize(),s[2].setComponents(c+o,m+u,x+d,y+w).normalize(),s[3].setComponents(c-o,m-u,x-d,y-w).normalize(),i)s[4].setComponents(l,f,p,S).normalize(),s[5].setComponents(c-l,m-f,x-p,y-S).normalize();else if(s[4].setComponents(c-l,m-f,x-p,y-S).normalize(),e===zi)s[5].setComponents(c+l,m+f,x+p,y+S).normalize();else if(e===qs)s[5].setComponents(l,f,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(t){cs.center.set(0,0,0);let e=Hp.distanceTo(t.center);return cs.radius=.7071067811865476+e,cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ka.x=s.normal.x>0?t.max.x:t.min.x,Ka.y=s.normal.y>0?t.max.y:t.min.y,Ka.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yu=new le,So=class n{constructor(){this.coordinateSystem=zi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Yu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new kn),i[s].setFromProjectionMatrix(Yu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new kn),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Eo=class extends an{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zu=new le,Qc=new Br,Qa=new Sn,ja=new B,ds=class extends gi{constructor(t=new Se,e=new Eo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qa.copy(i.boundingSphere),Qa.applyMatrix4(s),Qa.radius+=r,t.ray.intersectsSphere(Qa)===!1)return;Zu.copy(s).invert(),Qc.copy(t.ray).applyMatrix4(Zu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let v=f,d=m;v<d;v++){let p=c.getX(v);ja.fromBufferAttribute(u,p),Ju(ja,p,l,s,t,e,this)}}else{let f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let v=f,d=m;v<d;v++)ja.fromBufferAttribute(u,v),Ju(ja,v,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ju(n,t,e,i,s,r,a){let o=Qc.distanceSqToPoint(n);if(o<e){let l=new B;Qc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Hr=class extends yi{constructor(t=[],e=Rn,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Gr=class extends yi{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var En=class extends yi{constructor(t,e,i=$i,s,r,a,o=Be,l=Be,c,h=nn,u=1){if(h!==nn&&h!==cn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $s(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Vr=class extends En{constructor(t,e=$i,i=Rn,s,r,a=Be,o=Be,l,c=nn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},kr=class extends yi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ze=class n extends Se{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,m=0;v("z","y","x",-1,-1,i,e,t,a,r,0),v("z","y","x",1,-1,i,e,-t,a,r,1),v("x","z","y",1,1,t,i,e,s,a,2),v("x","z","y",1,-1,t,i,-e,s,a,3),v("x","y","z",1,-1,t,e,i,s,r,4),v("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2));function v(d,p,x,M,w,S,y,_,g,b,A){let C=S/g,O=y/b,D=S/2,U=y/2,F=_/2,z=g+1,k=b+1,W=0,K=0,q=new B;for(let j=0;j<k;j++){let pt=j*O-U;for(let Ct=0;Ct<z;Ct++){let Jt=Ct*C-D;q[d]=Jt*M,q[p]=pt*w,q[x]=F,c.push(q.x,q.y,q.z),q[d]=0,q[p]=0,q[x]=_>0?1:-1,h.push(q.x,q.y,q.z),u.push(Ct/g),u.push(1-j/b),W+=1}}for(let j=0;j<b;j++)for(let pt=0;pt<g;pt++){let Ct=f+pt+z*j,Jt=f+pt+z*(j+1),et=f+(pt+1)+z*(j+1),Et=f+(pt+1)+z*j;l.push(Ct,Jt,Et),l.push(Jt,et,Et),K+=6}o.addGroup(m,K,A),m+=K,f+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Si=class n extends Se{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,m=2*u+f,v=i*2+r,d=s+1,p=new B,x=new B;for(let M=0;M<=v;M++){let w=0,S=0,y=0,_=0;if(M<=i){let A=M/i,C=A*Math.PI/2;S=-h-t*Math.cos(C),y=t*Math.sin(C),_=-t*Math.cos(C),w=A*u}else if(M<=i+r){let A=(M-i)/r;S=-h+A*e,y=t,_=0,w=u+A*f}else{let A=(M-i-r)/i,C=A*Math.PI/2;S=h+t*Math.sin(C),y=t*Math.cos(C),_=t*Math.sin(C),w=u+f+A*u}let g=Math.max(0,Math.min(1,w/m)),b=0;M===0?b=-.5/s:M===v&&(b=.5/s);for(let A=0;A<=s;A++){let C=A/s,O=C*Math.PI*2,D=Math.sin(O),U=Math.cos(O);x.x=-y*U,x.y=S,x.z=y*D,o.push(x.x,x.y,x.z),p.set(-y*U,_,y*D),p.normalize(),l.push(p.x,p.y,p.z),c.push(C+b,g)}if(M>0){let A=(M-1)*d;for(let C=0;C<s;C++){let O=A+C,D=A+C+1,U=M*d+C,F=M*d+C+1;a.push(O,D,U),a.push(D,F,U)}}}this.setIndex(a),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var _e=class n extends Se{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],m=[],v=0,d=[],p=i/2,x=0;M(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(m,2));function M(){let S=new B,y=new B,_=0,g=(e-t)/i;for(let b=0;b<=r;b++){let A=[],C=b/r,O=C*(e-t)+t;for(let D=0;D<=s;D++){let U=D/s,F=U*l+o,z=Math.sin(F),k=Math.cos(F);y.x=O*z,y.y=-C*i+p,y.z=O*k,u.push(y.x,y.y,y.z),S.set(z,g,k).normalize(),f.push(S.x,S.y,S.z),m.push(U,1-C),A.push(v++)}d.push(A)}for(let b=0;b<s;b++)for(let A=0;A<r;A++){let C=d[A][b],O=d[A+1][b],D=d[A+1][b+1],U=d[A][b+1];(t>0||A!==0)&&(h.push(C,O,U),_+=3),(e>0||A!==r-1)&&(h.push(O,D,U),_+=3)}c.addGroup(x,_,0),x+=_}function w(S){let y=v,_=new st,g=new B,b=0,A=S===!0?t:e,C=S===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,p*C,0),f.push(0,C,0),m.push(.5,.5),v++;let O=v;for(let D=0;D<=s;D++){let F=D/s*l+o,z=Math.cos(F),k=Math.sin(F);g.x=A*k,g.y=p*C,g.z=A*z,u.push(g.x,g.y,g.z),f.push(0,C,0),_.x=z*.5+.5,_.y=k*.5*C+.5,m.push(_.x,_.y),v++}for(let D=0;D<s;D++){let U=y+D,F=O+D;S===!0?h.push(F,F+1,U):h.push(F+1,F,U),b+=3}c.addGroup(x,b,S===!0?1:2),x+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},se=class n extends _e{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},To=class n extends Se{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let w=new B,S=new B,y=new B;for(let _=0;_<e.length;_+=3)m(e[_+0],w),m(e[_+1],S),m(e[_+2],y),l(w,S,y,M)}function l(M,w,S,y){let _=y+1,g=[];for(let b=0;b<=_;b++){g[b]=[];let A=M.clone().lerp(S,b/_),C=w.clone().lerp(S,b/_),O=_-b;for(let D=0;D<=O;D++)D===0&&b===_?g[b][D]=A:g[b][D]=A.clone().lerp(C,D/O)}for(let b=0;b<_;b++)for(let A=0;A<2*(_-b)-1;A++){let C=Math.floor(A/2);A%2===0?(f(g[b][C+1]),f(g[b+1][C]),f(g[b][C])):(f(g[b][C+1]),f(g[b+1][C+1]),f(g[b+1][C]))}}function c(M){let w=new B;for(let S=0;S<r.length;S+=3)w.x=r[S+0],w.y=r[S+1],w.z=r[S+2],w.normalize().multiplyScalar(M),r[S+0]=w.x,r[S+1]=w.y,r[S+2]=w.z}function h(){let M=new B;for(let w=0;w<r.length;w+=3){M.x=r[w+0],M.y=r[w+1],M.z=r[w+2];let S=p(M)/2/Math.PI+.5,y=x(M)/Math.PI+.5;a.push(S,1-y)}v(),u()}function u(){for(let M=0;M<a.length;M+=6){let w=a[M+0],S=a[M+2],y=a[M+4],_=Math.max(w,S,y),g=Math.min(w,S,y);_>.9&&g<.1&&(w<.2&&(a[M+0]+=1),S<.2&&(a[M+2]+=1),y<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function m(M,w){let S=M*3;w.x=t[S+0],w.y=t[S+1],w.z=t[S+2]}function v(){let M=new B,w=new B,S=new B,y=new B,_=new st,g=new st,b=new st;for(let A=0,C=0;A<r.length;A+=9,C+=6){M.set(r[A+0],r[A+1],r[A+2]),w.set(r[A+3],r[A+4],r[A+5]),S.set(r[A+6],r[A+7],r[A+8]),_.set(a[C+0],a[C+1]),g.set(a[C+2],a[C+3]),b.set(a[C+4],a[C+5]),y.copy(M).add(w).add(S).divideScalar(3);let O=p(y);d(_,C+0,M,O),d(g,C+2,w,O),d(b,C+4,S,O)}}function d(M,w,S,y){y<0&&M.x===1&&(a[w]=M.x-1),S.x===0&&S.z===0&&(a[w]=y/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function x(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,m=(a-h)/f;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new st:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new B,s=[],r=[],a=[],o=new B,l=new le;for(let m=0;m<=t;m++){let v=m/t;s[m]=this.getTangentAt(v,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(oe(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,v))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(oe(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],m*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ks=class extends Di{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new st){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*h-m*u+this.aX,c=f*u+m*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},wo=class extends Ks{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Lh(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,m*=h,s(a,o,f,m)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Ku=new B,Qu=new B,Wc=new Lh,qc=new Lh,Xc=new Lh,Ao=class extends Di{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Qu.subVectors(s[0],s[1]).add(s[0]),c=Qu);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ku.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ku),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(u),m),d=Math.pow(u.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(h),m);d<1e-4&&(d=1),v<1e-4&&(v=d),p<1e-4&&(p=d),Wc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,v,d,p),qc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,v,d,p),Xc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,v,d,p)}else this.curveType==="catmullrom"&&(Wc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),qc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Xc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Wc.calc(l),qc.calc(l),Xc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ju(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Gp(n,t){let e=1-n;return e*e*t}function Vp(n,t){return 2*(1-n)*n*t}function kp(n,t){return n*n*t}function Er(n,t,e,i){return Gp(n,t)+Vp(n,e)+kp(n,i)}function Wp(n,t){let e=1-n;return e*e*e*t}function qp(n,t){let e=1-n;return 3*e*e*n*t}function Xp(n,t){return 3*(1-n)*n*n*t}function $p(n,t){return n*n*n*t}function Tr(n,t,e,i,s){return Wp(n,t)+qp(n,e)+Xp(n,i)+$p(n,s)}var Wr=class extends Di{constructor(t=new st,e=new st,i=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new st){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Tr(t,s.x,r.x,a.x,o.x),Tr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ro=class extends Di{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Tr(t,s.x,r.x,a.x,o.x),Tr(t,s.y,r.y,a.y,o.y),Tr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qr=class extends Di{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Co=class extends Di{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xr=class extends Di{constructor(t=new st,e=new st,i=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new st){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Er(t,s.x,r.x,a.x),Er(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Po=class extends Di{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Er(t,s.x,r.x,a.x),Er(t,s.y,r.y,a.y),Er(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$r=class extends Di{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(ju(o,l.x,c.x,h.x,u.x),ju(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new st().fromArray(s))}return this}},jc=Object.freeze({__proto__:null,ArcCurve:wo,CatmullRomCurve3:Ao,CubicBezierCurve:Wr,CubicBezierCurve3:Ro,EllipseCurve:Ks,LineCurve:qr,LineCurve3:Co,QuadraticBezierCurve:Xr,QuadraticBezierCurve3:Po,SplineCurve:$r}),Io=class extends Di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new jc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Yr=class extends Io{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new qr(this.currentPoint.clone(),new st(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Xr(this.currentPoint.clone(),new st(t,e),new st(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Wr(this.currentPoint.clone(),new st(t,e),new st(i,s),new st(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new $r(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Ks(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ei=class extends Yr{constructor(t){super(t),this.uuid=Jn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Yr().fromJSON(s))}return this}};function Yp(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Kf(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=jp(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,u=l;for(let f=e;f<s;f+=e){let m=n[f],v=n[f+1];m<o&&(o=m),v<l&&(l=v),m>h&&(h=m),v>u&&(u=v)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Zr(r,a,e,o,l,c,0),a}function Kf(n,t,e,i,s){let r;if(s===hm(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=tf(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=tf(a/i|0,n[a],n[a+1],r);return r&&Qs(r,r.next)&&(Kr(r),r=r.next),r}function ps(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Qs(e,e.next)||Oe(e.prev,e,e.next)===0)){if(Kr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Zr(n,t,e,i,s,r,a){if(!n)return;!a&&r&&sm(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Jp(n,i,s,r):Zp(n)){t.push(l.i,n.i,c.i),Kr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Kp(ps(n),t),Zr(n,t,e,i,s,r,2)):a===2&&Qp(n,t,e,i,s,r):Zr(ps(n),t,e,i,s,r,1);break}}}function Zp(n){let t=n.prev,e=n,i=n.next;if(Oe(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),m=Math.max(o,l,c),v=i.next;for(;v!==t;){if(v.x>=h&&v.x<=f&&v.y>=u&&v.y<=m&&Sr(s,o,r,l,a,c,v.x,v.y)&&Oe(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Jp(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Oe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,m=Math.min(o,l,c),v=Math.min(h,u,f),d=Math.max(o,l,c),p=Math.max(h,u,f),x=th(m,v,t,e,i),M=th(d,p,t,e,i),w=n.prevZ,S=n.nextZ;for(;w&&w.z>=x&&S&&S.z<=M;){if(w.x>=m&&w.x<=d&&w.y>=v&&w.y<=p&&w!==s&&w!==a&&Sr(o,h,l,u,c,f,w.x,w.y)&&Oe(w.prev,w,w.next)>=0||(w=w.prevZ,S.x>=m&&S.x<=d&&S.y>=v&&S.y<=p&&S!==s&&S!==a&&Sr(o,h,l,u,c,f,S.x,S.y)&&Oe(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;w&&w.z>=x;){if(w.x>=m&&w.x<=d&&w.y>=v&&w.y<=p&&w!==s&&w!==a&&Sr(o,h,l,u,c,f,w.x,w.y)&&Oe(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;S&&S.z<=M;){if(S.x>=m&&S.x<=d&&S.y>=v&&S.y<=p&&S!==s&&S!==a&&Sr(o,h,l,u,c,f,S.x,S.y)&&Oe(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Kp(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Qs(i,s)&&jf(i,e,e.next,s)&&Jr(i,s)&&Jr(s,i)&&(t.push(i.i,e.i,s.i),Kr(e),Kr(e.next),e=n=s),e=e.next}while(e!==n);return ps(e)}function Qp(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&om(a,o)){let l=td(a,o);a=ps(a,a.next),l=ps(l,l.next),Zr(a,t,e,i,s,r,0),Zr(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function jp(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Kf(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(am(c))}s.sort(tm);for(let r=0;r<s.length;r++)e=em(s[r],e);return e}function tm(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function em(n,t){let e=im(n,t);if(!e)return t;let i=td(e,n);return ps(i,i.next),ps(e,e.next)}function im(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Qs(n,e))return e;do{if(Qs(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Qf(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Jr(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&nm(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function nm(n,t){return Oe(n.prev,n,t.prev)<0&&Oe(t.next,n,n.next)<0}function sm(n,t,e,i){let s=n;do s.z===0&&(s.z=th(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,rm(s)}function rm(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function th(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function am(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Qf(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Sr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Qf(n,t,e,i,s,r,a,o)}function om(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!lm(n,t)&&(Jr(n,t)&&Jr(t,n)&&cm(n,t)&&(Oe(n.prev,n,t.prev)||Oe(n,t.prev,t))||Qs(n,t)&&Oe(n.prev,n,n.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Qs(n,t){return n.x===t.x&&n.y===t.y}function jf(n,t,e,i){let s=eo(Oe(n,t,e)),r=eo(Oe(n,t,i)),a=eo(Oe(e,i,n)),o=eo(Oe(e,i,t));return!!(s!==r&&a!==o||s===0&&to(n,e,t)||r===0&&to(n,i,t)||a===0&&to(e,n,i)||o===0&&to(e,t,i))}function to(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function eo(n){return n>0?1:n<0?-1:0}function lm(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&jf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Jr(n,t){return Oe(n.prev,n,n.next)<0?Oe(n,t,n.next)>=0&&Oe(n,n.prev,t)>=0:Oe(n,t,n.prev)<0||Oe(n,n.next,t)<0}function cm(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function td(n,t){let e=eh(n.i,n.x,n.y),i=eh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function tf(n,t,e,i){let s=eh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Kr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function eh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hm(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var ih=class{static triangulate(t,e,i=2){return Yp(t,e,i)}},hs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];ef(t),nf(i,t);let a=t.length;e.forEach(ef);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,nf(i,e[l]);let o=ih.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ef(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function nf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ni=class n extends Se{constructor(t=new Ei([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:m-.1,d=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:um,w,S=!1,y,_,g,b;if(x){w=x.getSpacedPoints(h),S=!0,f=!1;let at=x.isCatmullRomCurve3?x.closed:!1;y=x.computeFrenetFrames(h,at),_=new B,g=new B,b=new B}f||(p=0,m=0,v=0,d=0);let A=o.extractPoints(c),C=A.shape,O=A.holes;!hs.isClockWise(C)&&(C=C.reverse());for(let at=0,mt=O.length;at<mt;at++){let ut=O[at];hs.isClockWise(ut)&&(O[at]=ut.reverse())}function U(at){let ut=10000000000000001e-36,Pt=at[0];for(let yt=1;yt<=at.length;yt++){let ne=yt%at.length,Ot=at[ne],he=Ot.x-Pt.x,de=Ot.y-Pt.y,ve=he*he+de*de,V=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(Pt.x),Math.abs(Pt.y)),$e=ut*V*V;if(ve<=$e){at.splice(ne,1),yt--;continue}Pt=Ot}}U(C),O.forEach(U);let F=O.length,z=C;for(let at=0;at<F;at++){let mt=O[at];C=C.concat(mt)}function k(at,mt,ut){return mt||qt("ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(mt,ut)}let W=C.length;function K(at,mt,ut){let Pt,yt,ne,Ot=at.x-mt.x,he=at.y-mt.y,de=ut.x-at.x,ve=ut.y-at.y,V=Ot*Ot+he*he,$e=Ot*ve-he*de;if(Math.abs($e)>Number.EPSILON){let ue=Math.sqrt(V),we=Math.sqrt(de*de+ve*ve),ft=mt.x-he/ue,Ge=mt.y+Ot/ue,Wt=ut.x-ve/we,te=ut.y+de/we,N=((Wt-ft)*ve-(te-Ge)*de)/(Ot*ve-he*de);Pt=ft+Ot*N-at.x,yt=Ge+he*N-at.y;let P=Pt*Pt+yt*yt;if(P<=2)return new st(Pt,yt);ne=Math.sqrt(P/2)}else{let ue=!1;Ot>Number.EPSILON?de>Number.EPSILON&&(ue=!0):Ot<-Number.EPSILON?de<-Number.EPSILON&&(ue=!0):Math.sign(he)===Math.sign(ve)&&(ue=!0),ue?(Pt=-he,yt=Ot,ne=Math.sqrt(V)):(Pt=Ot,yt=he,ne=Math.sqrt(V/2))}return new st(Pt/ne,yt/ne)}let q=[];for(let at=0,mt=z.length,ut=mt-1,Pt=at+1;at<mt;at++,ut++,Pt++)ut===mt&&(ut=0),Pt===mt&&(Pt=0),q[at]=K(z[at],z[ut],z[Pt]);let j=[],pt,Ct=q.concat();for(let at=0,mt=F;at<mt;at++){let ut=O[at];pt=[];for(let Pt=0,yt=ut.length,ne=yt-1,Ot=Pt+1;Pt<yt;Pt++,ne++,Ot++)ne===yt&&(ne=0),Ot===yt&&(Ot=0),pt[Pt]=K(ut[Pt],ut[ne],ut[Ot]);j.push(pt),Ct=Ct.concat(pt)}let Jt;if(p===0)Jt=hs.triangulateShape(z,O);else{let at=[],mt=[];for(let ut=0;ut<p;ut++){let Pt=ut/p,yt=m*Math.cos(Pt*Math.PI/2),ne=v*Math.sin(Pt*Math.PI/2)+d;for(let Ot=0,he=z.length;Ot<he;Ot++){let de=k(z[Ot],q[Ot],ne);Ht(de.x,de.y,-yt),Pt===0&&at.push(de)}for(let Ot=0,he=F;Ot<he;Ot++){let de=O[Ot];pt=j[Ot];let ve=[];for(let V=0,$e=de.length;V<$e;V++){let ue=k(de[V],pt[V],ne);Ht(ue.x,ue.y,-yt),Pt===0&&ve.push(ue)}Pt===0&&mt.push(ve)}}Jt=hs.triangulateShape(at,mt)}let et=Jt.length,Et=v+d;for(let at=0;at<W;at++){let mt=f?k(C[at],Ct[at],Et):C[at];S?(g.copy(y.normals[0]).multiplyScalar(mt.x),_.copy(y.binormals[0]).multiplyScalar(mt.y),b.copy(w[0]).add(g).add(_),Ht(b.x,b.y,b.z)):Ht(mt.x,mt.y,0)}for(let at=1;at<=h;at++)for(let mt=0;mt<W;mt++){let ut=f?k(C[mt],Ct[mt],Et):C[mt];S?(g.copy(y.normals[at]).multiplyScalar(ut.x),_.copy(y.binormals[at]).multiplyScalar(ut.y),b.copy(w[at]).add(g).add(_),Ht(b.x,b.y,b.z)):Ht(ut.x,ut.y,u/h*at)}for(let at=p-1;at>=0;at--){let mt=at/p,ut=m*Math.cos(mt*Math.PI/2),Pt=v*Math.sin(mt*Math.PI/2)+d;for(let yt=0,ne=z.length;yt<ne;yt++){let Ot=k(z[yt],q[yt],Pt);Ht(Ot.x,Ot.y,u+ut)}for(let yt=0,ne=O.length;yt<ne;yt++){let Ot=O[yt];pt=j[yt];for(let he=0,de=Ot.length;he<de;he++){let ve=k(Ot[he],pt[he],Pt);S?Ht(ve.x,ve.y+w[h-1].y,w[h-1].x+ut):Ht(ve.x,ve.y,u+ut)}}}It(),zt();function It(){let at=s.length/3;if(f){let mt=0,ut=W*mt;for(let Pt=0;Pt<et;Pt++){let yt=Jt[Pt];Le(yt[2]+ut,yt[1]+ut,yt[0]+ut)}mt=h+p*2,ut=W*mt;for(let Pt=0;Pt<et;Pt++){let yt=Jt[Pt];Le(yt[0]+ut,yt[1]+ut,yt[2]+ut)}}else{for(let mt=0;mt<et;mt++){let ut=Jt[mt];Le(ut[2],ut[1],ut[0])}for(let mt=0;mt<et;mt++){let ut=Jt[mt];Le(ut[0]+W*h,ut[1]+W*h,ut[2]+W*h)}}i.addGroup(at,s.length/3-at,0)}function zt(){let at=s.length/3,mt=0;Tt(z,mt),mt+=z.length;for(let ut=0,Pt=O.length;ut<Pt;ut++){let yt=O[ut];Tt(yt,mt),mt+=yt.length}i.addGroup(at,s.length/3-at,1)}function Tt(at,mt){let ut=at.length;for(;--ut>=0;){let Pt=ut,yt=ut-1;yt<0&&(yt=at.length-1);for(let ne=0,Ot=h+p*2;ne<Ot;ne++){let he=W*ne,de=W*(ne+1),ve=mt+Pt+he,V=mt+yt+he,$e=mt+yt+de,ue=mt+Pt+de;kt(ve,V,$e,ue)}}}function Ht(at,mt,ut){l.push(at),l.push(mt),l.push(ut)}function Le(at,mt,ut){ce(at),ce(mt),ce(ut);let Pt=s.length/3,yt=M.generateTopUV(i,s,Pt-3,Pt-2,Pt-1);ge(yt[0]),ge(yt[1]),ge(yt[2])}function kt(at,mt,ut,Pt){ce(at),ce(mt),ce(Pt),ce(mt),ce(ut),ce(Pt);let yt=s.length/3,ne=M.generateSideWallUV(i,s,yt-6,yt-3,yt-2,yt-1);ge(ne[0]),ge(ne[1]),ge(ne[3]),ge(ne[1]),ge(ne[2]),ge(ne[3])}function ce(at){s.push(l[at*3+0]),s.push(l[at*3+1]),s.push(l[at*3+2])}function ge(at){r.push(at.x),r.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return fm(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new jc[s.type]().fromJSON(s)),new n(i,t.options)}},um={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new st(r,a),new st(o,l),new st(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],m=t[s*3+1],v=t[s*3+2],d=t[r*3],p=t[r*3+1],x=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new st(a,1-l),new st(c,1-u),new st(f,1-v),new st(d,1-x)]:[new st(o,1-l),new st(h,1-u),new st(m,1-v),new st(p,1-x)]}};function fm(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Tn=class n extends To{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Wn=class n extends Se{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=oe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new B,f=new st,m=new B,v=new B,d=new B,p=0,x=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:p=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,m.x=x*1,m.y=-p,m.z=x*0,d.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:d.normalize(),l.push(d.x,d.y,d.z);break;default:p=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,m.x=x*1,m.y=-p,m.z=x*0,v.copy(m),m.x+=d.x,m.y+=d.y,m.z+=d.z,m.normalize(),l.push(m.x,m.y,m.z),d.copy(v)}for(let M=0;M<=e;M++){let w=i+M*h*s,S=Math.sin(w),y=Math.cos(w);for(let _=0;_<=t.length-1;_++){u.x=t[_].x*S,u.y=t[_].y,u.z=t[_].x*y,a.push(u.x,u.y,u.z),f.x=M/e,f.y=_/(t.length-1),o.push(f.x,f.y);let g=l[3*_+0]*S,b=l[3*_+1],A=l[3*_+0]*y;c.push(g,b,A)}}for(let M=0;M<e;M++)for(let w=0;w<t.length-1;w++){let S=w+M*t.length,y=S,_=S+t.length,g=S+t.length+1,b=S+1;r.push(y,_,b),r.push(g,b,_)}this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("uv",new ee(o,2)),this.setAttribute("normal",new ee(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var si=class n extends Se{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,m=[],v=[],d=[],p=[];for(let x=0;x<h;x++){let M=x*f-a;for(let w=0;w<c;w++){let S=w*u-r;v.push(S,-M,0),d.push(0,0,1),p.push(w/o),p.push(1-x/l)}}for(let x=0;x<l;x++)for(let M=0;M<o;M++){let w=M+c*x,S=M+c*(x+1),y=M+1+c*(x+1),_=M+1+c*x;m.push(w,S,_),m.push(S,y,_)}this.setIndex(m),this.setAttribute("position",new ee(v,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Pe=class n extends Se{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new B,f=new B,m=[],v=[],d=[],p=[];for(let x=0;x<=i;x++){let M=[],w=x/i,S=a+w*o,y=t*Math.cos(S),_=Math.sqrt(t*t-y*y),g=0;x===0&&a===0?g=.5/e:x===i&&l===Math.PI&&(g=-.5/e);for(let b=0;b<=e;b++){let A=b/e,C=s+A*r;u.x=-_*Math.cos(C),u.y=y,u.z=_*Math.sin(C),v.push(u.x,u.y,u.z),f.copy(u).normalize(),d.push(f.x,f.y,f.z),p.push(A+g,1-w),M.push(c++)}h.push(M)}for(let x=0;x<i;x++)for(let M=0;M<e;M++){let w=h[x][M+1],S=h[x][M],y=h[x+1][M],_=h[x+1][M+1];(x!==0||a>0)&&m.push(w,S,_),(x!==i-1||l<Math.PI)&&m.push(S,y,_)}this.setIndex(m),this.setAttribute("position",new ee(v,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var je=class n extends Se{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new B,m=new B,v=new B;for(let d=0;d<=i;d++){let p=a+d/i*o;for(let x=0;x<=s;x++){let M=x/s*r;m.x=(t+e*Math.cos(p))*Math.cos(M),m.y=(t+e*Math.cos(p))*Math.sin(M),m.z=e*Math.sin(p),c.push(m.x,m.y,m.z),f.x=t*Math.cos(M),f.y=t*Math.sin(M),v.subVectors(m,f).normalize(),h.push(v.x,v.y,v.z),u.push(x/s),u.push(d/i)}}for(let d=1;d<=i;d++)for(let p=1;p<=s;p++){let x=(s+1)*d+p-1,M=(s+1)*(d-1)+p-1,w=(s+1)*(d-1)+p,S=(s+1)*d+p;l.push(x,M,S),l.push(M,w,S)}this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ms(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(sf(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(sf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function xi(n){let t={};for(let e=0;e<n.length;e++){let i=Ms(n[e]);for(let s in i)t[s]=i[s]}return t}function sf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function dm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Dh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var hn={clone:Ms,merge:xi},pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ye=class extends an{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pm,this.fragmentShader=mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=dm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new bt().setHex(s.value);break;case"v2":this.uniforms[i].value=new st().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Te().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new le().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Lo=class extends ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Me=class extends an{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ll,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},wn=class extends Me{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return oe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Hi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Hi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Do=class extends an{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},No=class extends an{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Hs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function io(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var qn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Uo=class extends qn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zc,endingEnd:Zc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jc:r=t,o=2*e-i;break;case Kc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Jc:a=t,l=2*i-e;break;case Kc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,v=(i-e)/(s-e),d=v*v,p=d*v,x=-f*p+2*f*d-f*v,M=(1+f)*p+(-1.5-2*f)*d+(-.5+f)*v+1,w=(-1-m)*p+(1.5+m)*d+.5*v,S=m*p-m*d;for(let y=0;y!==o;++y)r[y]=x*a[h+y]+M*a[c+y]+w*a[l+y]+S*a[u+y];return r}},Fo=class extends qn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Oo=class extends qn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Bo=class extends qn{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let v=(i-e)/(s-e),d=1-v;for(let p=0;p!==o;++p)r[p]=a[c+p]*d+a[l+p]*v;return r}let f=o*2,m=t-1;for(let v=0;v!==o;++v){let d=a[c+v],p=a[l+v],x=m*f+v*2,M=u[x],w=u[x+1],S=t*f+v*2,y=h[S],_=h[S+1],g=xm(i,e,M,y,s);r[v]=ed(g,d,w,_,p)}return r}};function ed(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function gm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function xm(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=ed(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=gm(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ui=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Hs(e,this.TimeBufferType),this.values=Hs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Hs(t.times,Array),values:Hs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),io(t.settings)&&(i.settings={inTangents:Hs(t.settings.inTangents,Array),outTangents:Hs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Bo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case wr:e=this.InterpolantFactoryMethodDiscrete;break;case xo:e=this.InterpolantFactoryMethodLinear;break;case ao:e=this.InterpolantFactoryMethodSmooth;break;case Yc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Yt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return xo;case this.InterpolantFactoryMethodSmooth:return ao;case this.InterpolantFactoryMethodBezier:return Yc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;io(this.settings)&&(rf(this.settings.inTangents,t),rf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;io(this.settings)&&(af(this.settings.inTangents,t),af(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&_p(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ao,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,f=u-i,m=u+i;for(let v=0;v!==i;++v){let d=e[u+v];if(d!==e[f+v]||d!==e[m+v]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let m=0;m!==i;++m)e[f+m]=e[u+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,io(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function rf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function af(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ui.prototype.ValueTypeName="";Ui.prototype.TimeBufferType=Float32Array;Ui.prototype.ValueBufferType=Float32Array;Ui.prototype.DefaultInterpolation=xo;var Xn=class extends Ui{constructor(t,e,i){super(t,e,i)}};Xn.prototype.ValueTypeName="bool";Xn.prototype.ValueBufferType=Array;Xn.prototype.DefaultInterpolation=wr;Xn.prototype.InterpolantFactoryMethodLinear=void 0;Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends Ui{constructor(t,e,i,s){super(t,e,i,s)}};zo.prototype.ValueTypeName="color";var Ho=class extends Ui{constructor(t,e,i,s){super(t,e,i,s)}};Ho.prototype.ValueTypeName="number";var Go=class extends qn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)mi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Qr=class extends Ui{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Go(this.times,this.values,this.getValueSize(),t)}};Qr.prototype.ValueTypeName="quaternion";Qr.prototype.InterpolantFactoryMethodSmooth=void 0;var $n=class extends Ui{constructor(t,e,i){super(t,e,i)}};$n.prototype.ValueTypeName="string";$n.prototype.ValueBufferType=Array;$n.prototype.DefaultInterpolation=wr;$n.prototype.InterpolantFactoryMethodLinear=void 0;$n.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends Ui{constructor(t,e,i,s){super(t,e,i,s)}};Vo.prototype.ValueTypeName="vector";var ko=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let m=c[u],v=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},id=new ko,Wo=class{constructor(t){this.manager=t!==void 0?t:id,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Wo.DEFAULT_MATERIAL_NAME="__DEFAULT";var jr=class extends gi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ms=class extends jr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},$c=new le,of=new B,lf=new B,qo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=wi,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kn,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;of.setFromMatrixPosition(t.matrixWorld),e.position.copy(of),lf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){$c.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix($c,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===qs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply($c)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},no=new B,so=new mi,tn=new B,ta=class extends gi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(no,so,tn),tn.x===1&&tn.y===1&&tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,so,tn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(no,so,tn),tn.x===1&&tn.y===1&&tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,so,tn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Gn=new B,cf=new st,hf=new st,Qe=class extends ta{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vo*2*Math.atan(Math.tan(yc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z)}getViewSize(t,e){return this.getViewBounds(t,cf,hf),e.subVectors(hf,cf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(yc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var gs=class extends ta{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},nh=class extends qo{constructor(){super(new gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xs=class extends jr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.target=new gi,this.shadow=new nh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Gs=-90,Vs=1,js=class extends gi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qe(Gs,Vs,t,e);s.layers=this.layers,this.add(s);let r=new Qe(Gs,Vs,t,e);r.layers=this.layers,this.add(r);let a=new Qe(Gs,Vs,t,e);a.layers=this.layers,this.add(a);let o=new Qe(Gs,Vs,t,e);o.layers=this.layers,this.add(o);let l=new Qe(Gs,Vs,t,e);l.layers=this.layers,this.add(l);let c=new Qe(Gs,Vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===zi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let d=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=d,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,m),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},Xo=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ea=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=vm.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function vm(){this._document.hidden===!1&&this.reset()}var Nh="\\[\\]\\.:\\/",_m=new RegExp("["+Nh+"]","g"),Uh="[^"+Nh+"]",ym="[^"+Nh.replace("\\.","")+"]",Mm=/((?:WC+[\/:])*)/.source.replace("WC",Uh),bm=/(WCOD+)?/.source.replace("WCOD",ym),Sm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uh),Em=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uh),Tm=new RegExp("^"+Mm+bm+Sm+Em+"$"),wm=["material","materials","bones","map"],ro=["__proto__","constructor","prototype"],sh=class{constructor(t,e,i){let s=i||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ne=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_m,"")}static parseTrackName(t){let e=Tm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);wm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ro.includes(i)||ro.includes(e.objectIndex)||ro.includes(s)||ro.includes(r)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=sh;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s_=new Float32Array(1);var Gh=class Gh{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Gh.prototype.isMatrix2=!0;var rh=Gh;function Fh(n,t,e,i){let s=Am(i);switch(e){case Eh:return n*t;case Qo:return n*t/s.components*s.byteLength;case jo:return n*t/s.components*s.byteLength;case Zn:return n*t*2/s.components*s.byteLength;case tl:return n*t*2/s.components*s.byteLength;case Th:return n*t*3/s.components*s.byteLength;case Yi:return n*t*4/s.components*s.byteLength;case el:return n*t*4/s.components*s.byteLength;case ra:case aa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case oa:case la:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nl:case rl:return Math.max(n,16)*Math.max(t,8)/4;case il:case sl:return Math.max(n,8)*Math.max(t,8)/2;case al:case ol:case cl:case hl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ll:case ca:case ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case pl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ml:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case gl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case xl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case vl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case _l:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case yl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case bl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case El:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Tl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case wl:case Al:case Rl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Cl:case Pl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ha:case Il:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Am(n){switch(n){case wi:case yh:return{byteLength:1,components:1};case ir:case Mh:case ke:return{byteLength:2,components:1};case Jo:case Ko:return{byteLength:2,components:4};case $i:case Zo:case Fi:return{byteLength:4,components:1};case bh:case Sh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ed(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Rm(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,h,u),l.onUploadCallback();let v;if(h instanceof Float32Array)v=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)v=n.HALF_FLOAT;else if(h instanceof Uint16Array)v=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=n.SHORT;else if(h instanceof Uint32Array)v=n.UNSIGNED_INT;else if(h instanceof Int32Array)v=n.INT;else if(h instanceof Int8Array)v=n.BYTE;else if(h instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,u);else{f.sort(s);let m=0;for(let v=1;v<f.length;v++){let d=f[m],p=f[v];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++m,f[m]=p)}f.length=m+1;for(let v=0,d=f.length;v<d;v++){let p=f[v];n.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Cm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pm=`#ifdef USE_ALPHAHASH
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
#endif`,Im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Um=`#ifdef USE_AOMAP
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
#endif`,Fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Om=`#ifdef USE_BATCHING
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
#endif`,Bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vm=`#ifdef USE_IRIDESCENCE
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
#endif`,km=`#ifdef USE_BUMPMAP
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
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qm=`#define PI 3.141592653589793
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
} // validated`,jm=`vec3 transformedNormal = objectNormal;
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
#endif`,t0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,n0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s0="gl_FragColor = linearToOutputTexel( gl_FragColor );",r0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,a0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m0=`#ifdef USE_GRADIENTMAP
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
}`,g0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,y0=`#ifdef USE_ANISOTROPY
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
#endif`,M0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,S0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T0=`PhysicalMaterial material;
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
#endif`,w0=`uniform sampler2D dfgLUT;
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
}`,A0=`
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
#endif`,R0=`#if defined( RE_IndirectDiffuse )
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
#endif`,C0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,P0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,I0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,U0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,F0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,O0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B0=`#if defined( USE_POINTS_UV )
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
#endif`,z0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,G0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,V0=`#if defined( USE_MORPHCOLORS )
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
#endif`,k0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W0=`#ifdef USE_MORPHTARGETS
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
#endif`,q0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,K0=`#ifdef USE_NORMALMAP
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
#endif`,Q0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,j0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,eg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ig=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ng=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ag=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,og=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dg=`float getShadowMask() {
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
}`,pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mg=`#ifdef USE_SKINNING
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
#endif`,gg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xg=`#ifdef USE_SKINNING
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
#endif`,vg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_g=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bg=`#ifdef USE_TRANSMISSION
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
#endif`,Sg=`#ifdef USE_TRANSMISSION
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cg=`uniform sampler2D t2D;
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
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lg=`uniform float backgroundBlurriness;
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`#include <common>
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
}`,Fg=`#if DEPTH_PACKING == 3200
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
}`,Og=`#define DISTANCE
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
}`,Bg=`#define DISTANCE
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`uniform float scale;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,Wg=`uniform vec3 diffuse;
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
}`,qg=`#define LAMBERT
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
}`,Xg=`#define LAMBERT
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
}`,$g=`#define MATCAP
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
}`,Yg=`#define MATCAP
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
}`,Zg=`#define NORMAL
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
}`,Jg=`#define NORMAL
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
}`,Kg=`#define PHONG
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
}`,Qg=`#define PHONG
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
}`,jg=`#define STANDARD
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
}`,tx=`#define STANDARD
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
}`,ex=`#define TOON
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
}`,ix=`#define TOON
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
}`,nx=`uniform float size;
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#include <common>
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
}`,ax=`uniform vec3 color;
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
}`,ox=`uniform float rotation;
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
}`,lx=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:Cm,alphahash_pars_fragment:Pm,alphamap_fragment:Im,alphamap_pars_fragment:Lm,alphatest_fragment:Dm,alphatest_pars_fragment:Nm,aomap_fragment:Um,aomap_pars_fragment:Fm,batching_pars_vertex:Om,batching_vertex:Bm,begin_vertex:zm,beginnormal_vertex:Hm,bsdfs:Gm,iridescence_fragment:Vm,bumpmap_pars_fragment:km,clipping_planes_fragment:Wm,clipping_planes_pars_fragment:qm,clipping_planes_pars_vertex:Xm,clipping_planes_vertex:$m,color_fragment:Ym,color_pars_fragment:Zm,color_pars_vertex:Jm,color_vertex:Km,common:Qm,defaultnormal_vertex:jm,displacementmap_pars_vertex:t0,displacementmap_vertex:e0,emissivemap_fragment:i0,emissivemap_pars_fragment:n0,colorspace_fragment:s0,colorspace_pars_fragment:r0,envmap_fragment:a0,envmap_common_pars_fragment:o0,envmap_pars_fragment:l0,envmap_pars_vertex:c0,envmap_physical_pars_fragment:y0,envmap_vertex:h0,fog_vertex:u0,fog_pars_vertex:f0,fog_fragment:d0,fog_pars_fragment:p0,gradientmap_pars_fragment:m0,lightmap_pars_fragment:g0,lights_lambert_fragment:x0,lights_lambert_pars_fragment:v0,lights_pars_begin:_0,lights_toon_fragment:M0,lights_toon_pars_fragment:b0,lights_phong_fragment:S0,lights_phong_pars_fragment:E0,lights_physical_fragment:T0,lights_physical_pars_fragment:w0,lights_fragment_begin:A0,lights_fragment_maps:R0,lights_fragment_end:C0,lightprobes_pars_fragment:P0,logdepthbuf_fragment:I0,logdepthbuf_pars_fragment:L0,logdepthbuf_pars_vertex:D0,logdepthbuf_vertex:N0,map_fragment:U0,map_pars_fragment:F0,map_particle_fragment:O0,map_particle_pars_fragment:B0,metalnessmap_fragment:z0,metalnessmap_pars_fragment:H0,morphinstance_vertex:G0,morphcolor_vertex:V0,morphnormal_vertex:k0,morphtarget_pars_vertex:W0,morphtarget_vertex:q0,normal_fragment_begin:X0,normal_fragment_maps:$0,normal_pars_fragment:Y0,normal_pars_vertex:Z0,normal_vertex:J0,normalmap_pars_fragment:K0,clearcoat_normal_fragment_begin:Q0,clearcoat_normal_fragment_maps:j0,clearcoat_pars_fragment:tg,iridescence_pars_fragment:eg,opaque_fragment:ig,packing:ng,premultiplied_alpha_fragment:sg,project_vertex:rg,dithering_fragment:ag,dithering_pars_fragment:og,roughnessmap_fragment:lg,roughnessmap_pars_fragment:cg,shadowmap_pars_fragment:hg,shadowmap_pars_vertex:ug,shadowmap_vertex:fg,shadowmask_pars_fragment:dg,skinbase_vertex:pg,skinning_pars_vertex:mg,skinning_vertex:gg,skinnormal_vertex:xg,specularmap_fragment:vg,specularmap_pars_fragment:_g,tonemapping_fragment:yg,tonemapping_pars_fragment:Mg,transmission_fragment:bg,transmission_pars_fragment:Sg,uv_pars_fragment:Eg,uv_pars_vertex:Tg,uv_vertex:wg,worldpos_vertex:Ag,background_vert:Rg,background_frag:Cg,backgroundCube_vert:Ig,backgroundCube_frag:Lg,cube_vert:Dg,cube_frag:Ng,depth_vert:Ug,depth_frag:Fg,distance_vert:Og,distance_frag:Bg,equirect_vert:zg,equirect_frag:Hg,linedashed_vert:Gg,linedashed_frag:Vg,meshbasic_vert:kg,meshbasic_frag:Wg,meshlambert_vert:qg,meshlambert_frag:Xg,meshmatcap_vert:$g,meshmatcap_frag:Yg,meshnormal_vert:Zg,meshnormal_frag:Jg,meshphong_vert:Kg,meshphong_frag:Qg,meshphysical_vert:jg,meshphysical_frag:tx,meshtoon_vert:ex,meshtoon_frag:ix,points_vert:nx,points_frag:sx,shadow_vert:rx,shadow_frag:ax,sprite_vert:ox,sprite_frag:lx},da=class extends Ce{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Hr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ze(5,5,5),r=new ye({name:"CubemapFromEquirect",uniforms:Ms(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:li,blending:An});r.uniforms.tEquirect.value=e;let a=new Vt(s,r),o=e.minFilter;return e.minFilter===Cn&&(e.minFilter=oi),new js(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Ol=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new js(1,10,null),this._boxMesh=new Vt(new ze(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Rn||t.mapping===Yn?(this._cubemapMaterial===null&&(this._cubemapMaterial=sd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Bl(n,t,e){return new da(n,{minFilter:Cn,generateMipmaps:t,type:ke,colorSpace:Ar,depthBuffer:e})}function rr(n,t,e){return new ye({name:n,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:li,blending:An,depthTest:!1,depthWrite:!1})}function nd(n){return rr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sd(n){return rr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var cx=256,rd=256,hx=512,Wh=class{constructor(t){this._cubeMapGenerator=new Ol(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Dl(6/r),16),cx),o=Math.min(2*a,rd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Bl(a,!1,!1),i.texture.minFilter=oi);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ux());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Rn||t.mapping===Yn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Dl(s),rd),hx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function ux(){return rr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var St={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},fn={basic:{uniforms:xi([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:xi([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new bt(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:xi([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:xi([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:xi([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new bt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:xi([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:xi([St.points,St.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:xi([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:xi([St.common,St.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:xi([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:xi([St.sprite,St.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:xi([St.common,St.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:xi([St.lights,St.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};fn.physical={uniforms:xi([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var Ul={r:0,b:0,g:0},fx=new le,Td=new Qt;Td.set(-1,0,0,0,1,0,0,0,1);function dx(n,t,e,i,s,r){let a=new bt(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,m=new WeakMap,v=null;function d(y){let _=y.isScene===!0?y.background:null;if(_&&_.isTexture){let g=_.mapping;(g===Rn||g===Yn||g===na||g===sa)&&y.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=p(y):_=t.get(_)}return _}function p(y){let _=y.background,g=m.get(y);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(y,g));let b=y.backgroundBlurriness;if(g.texture!==_||g.version!==_.pmremVersion||g.blurriness!==b){let A=_.image;if(!(A&&(_.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;v===null&&(v=new Wh(n)),g.renderTarget=v.fromTexture(_,b,g.renderTarget),g.texture!==_&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),_.addEventListener("dispose",g.onTextureDispose),g.texture=_),g.version=_.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function x(y){let _=!1,g=d(y);g===null?w(a,o):g&&g.isColor&&(w(g,1),_=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(y,_){let g=d(_);g&&g.isCubeTexture?(c===void 0&&(c=new Vt(new ze(1,1,1),new ye({name:"BackgroundCubeMaterial",uniforms:Ms(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(fx.makeRotationFromEuler(_.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Td),c.material.toneMapped=me.getTransfer(g.colorSpace)!==Ee,(h!==g||u!==g.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Vt(new si(2,2),new ye({name:"BackgroundMaterial",uniforms:Ms(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=me.getTransfer(g.colorSpace)!==Ee,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,f=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function w(y,_){y.getRGB(Ul,Dh(n)),e.buffers.color.setClear(Ul.r,Ul.g,Ul.b,_,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),o=_,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,w(a,o)},render:x,addToRenderList:M,dispose:S}}function px(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(O,D,U,F,z){let k=!1,W=u(O,F,U,D);r!==W&&(r=W,c(r.object)),k=m(O,F,U,z),k&&v(O,F,U,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,S(O,D,U,F),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function c(O){return n.bindVertexArray(O)}function h(O){return n.deleteVertexArray(O)}function u(O,D,U,F){let z=F.wireframe===!0,k=i[D.id];k===void 0&&(k={},i[D.id]=k);let W=O.isInstancedMesh===!0?O.id:0,K=k[W];K===void 0&&(K={},k[W]=K);let q=K[U.id];q===void 0&&(q={},K[U.id]=q);let j=q[z];return j===void 0&&(j=f(l()),q[z]=j),j}function f(O){let D=[],U=[],F=[];for(let z=0;z<e;z++)D[z]=0,U[z]=0,F[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:F,object:O,attributes:{},index:null}}function m(O,D,U,F){let z=r.attributes,k=D.attributes,W=0,K=U.getAttributes();for(let q in K)if(K[q].location>=0){let pt=z[q],Ct=k[q];if(Ct===void 0&&(q==="instanceMatrix"&&O.instanceMatrix&&(Ct=O.instanceMatrix),q==="instanceColor"&&O.instanceColor&&(Ct=O.instanceColor)),pt===void 0||pt.attribute!==Ct||Ct&&pt.data!==Ct.data)return!0;W++}return r.attributesNum!==W||r.index!==F}function v(O,D,U,F){let z={},k=D.attributes,W=0,K=U.getAttributes();for(let q in K)if(K[q].location>=0){let pt=k[q];pt===void 0&&(q==="instanceMatrix"&&O.instanceMatrix&&(pt=O.instanceMatrix),q==="instanceColor"&&O.instanceColor&&(pt=O.instanceColor));let Ct={};Ct.attribute=pt,pt&&pt.data&&(Ct.data=pt.data),z[q]=Ct,W++}r.attributes=z,r.attributesNum=W,r.index=F}function d(){let O=r.newAttributes;for(let D=0,U=O.length;D<U;D++)O[D]=0}function p(O){x(O,0)}function x(O,D){let U=r.newAttributes,F=r.enabledAttributes,z=r.attributeDivisors;U[O]=1,F[O]===0&&(n.enableVertexAttribArray(O),F[O]=1),z[O]!==D&&(n.vertexAttribDivisor(O,D),z[O]=D)}function M(){let O=r.newAttributes,D=r.enabledAttributes;for(let U=0,F=D.length;U<F;U++)D[U]!==O[U]&&(n.disableVertexAttribArray(U),D[U]=0)}function w(O,D,U,F,z,k,W){W===!0?n.vertexAttribIPointer(O,D,U,z,k):n.vertexAttribPointer(O,D,U,F,z,k)}function S(O,D,U,F){d();let z=F.attributes,k=U.getAttributes(),W=D.defaultAttributeValues;for(let K in k){let q=k[K];if(q.location>=0){let j=z[K];if(j===void 0&&(K==="instanceMatrix"&&O.instanceMatrix&&(j=O.instanceMatrix),K==="instanceColor"&&O.instanceColor&&(j=O.instanceColor)),j!==void 0){let pt=j.normalized,Ct=j.itemSize,Jt=t.get(j);if(Jt===void 0)continue;let et=Jt.buffer,Et=Jt.type,It=Jt.bytesPerElement,zt=Et===n.INT||Et===n.UNSIGNED_INT||j.gpuType===Zo;if(j.isInterleavedBufferAttribute){let Tt=j.data,Ht=Tt.isInterleavedBuffer===!0?Tt.stride:Tt.itemSize,Le=j.offset;if(Tt.isInstancedInterleavedBuffer||Tt.isInstancedBufferAttribute){for(let kt=0;kt<q.locationSize;kt++)x(q.location+kt,Tt.meshPerAttribute);O.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let kt=0;kt<q.locationSize;kt++)p(q.location+kt);n.bindBuffer(n.ARRAY_BUFFER,et);for(let kt=0;kt<q.locationSize;kt++)w(q.location+kt,Ct/q.locationSize,Et,pt,Ht*It,(Le+Ct/q.locationSize*kt)*It,zt)}else{if(j.isInstancedBufferAttribute){for(let Tt=0;Tt<q.locationSize;Tt++)x(q.location+Tt,j.meshPerAttribute);O.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Tt=0;Tt<q.locationSize;Tt++)p(q.location+Tt);n.bindBuffer(n.ARRAY_BUFFER,et);for(let Tt=0;Tt<q.locationSize;Tt++)w(q.location+Tt,Ct/q.locationSize,Et,pt,Ct*It,Ct/q.locationSize*Tt*It,zt)}}else if(W!==void 0){let pt=W[K];if(pt!==void 0)switch(pt.length){case 2:n.vertexAttrib2fv(q.location,pt);break;case 3:n.vertexAttrib3fv(q.location,pt);break;case 4:n.vertexAttrib4fv(q.location,pt);break;default:n.vertexAttrib1fv(q.location,pt)}}}}M()}function y(){A();for(let O in i){let D=i[O];for(let U in D){let F=D[U];for(let z in F){let k=F[z];for(let W in k)h(k[W].object),delete k[W];delete F[z]}}delete i[O]}}function _(O){if(i[O.id]===void 0)return;let D=i[O.id];for(let U in D){let F=D[U];for(let z in F){let k=F[z];for(let W in k)h(k[W].object),delete k[W];delete F[z]}}delete i[O.id]}function g(O){for(let D in i){let U=i[D];for(let F in U){let z=U[F];if(z[O.id]===void 0)continue;let k=z[O.id];for(let W in k)h(k[W].object),delete k[W];delete z[O.id]}}}function b(O){for(let D in i){let U=i[D],F=O.isInstancedMesh===!0?O.id:0,z=U[F];if(z!==void 0){for(let k in z){let W=z[k];for(let K in W)h(W[K].object),delete W[K];delete z[k]}delete U[F],Object.keys(U).length===0&&delete i[D]}}}function A(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:C,dispose:y,releaseStatesOfGeometry:_,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:d,enableAttribute:p,disableUnusedAttributes:M}}function mx(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let m=0;m<h;m++)f+=c[m];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function gx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Yi&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let b=g===ke&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==wi&&g!==Fi&&!b&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Yt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=n.getParameter(n.MAX_SAMPLES),_=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:v,maxTextureSize:d,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:S,maxSamples:y,samples:_}}function xx(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Ii,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||i!==0||s;return s=f,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,m){let v=u.clippingPlanes,d=u.clipIntersection,p=u.clipShadows,x=n.get(u);if(!s||v===null||v.length===0||r&&!p)r?h(null):c();else{let M=r?0:i,w=M*4,S=x.clippingState||null;l.value=S,S=h(v,f,w,m);for(let y=0;y!==w;++y)S[y]=e[y];x.clippingState=S,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,m,v){let d=u!==null?u.length:0,p=null;if(d!==0){if(p=l.value,v!==!0||p===null){let x=m+d*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<x)&&(p=new Float32Array(x));for(let w=0,S=m;w!==d;++w,S+=4)a.copy(u[w]).applyMatrix4(M,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=d,t.numIntersection=0,p}}var ad=256,vx=3,_x=20,wd=256,Ad=16,yx=3,Mx=new B,bx=new bt,sr=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ol(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Mx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,m=l.autoClearDepth,v=l.autoClearStencil,d=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,d===null&&(t.background=l.getClearColor(bx));let p=new js(i,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=m,l.autoClearStencil=v,t.background=d,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ad,Dl(t))}_fromTexture(t,e){t.mapping===Rn||t.mapping===Yn?this._setSize(t.image.length===0?ad:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Bl(t,!1,!1),i=Math.log2(t)-vx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Bl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Sx(),this._integrationMaterial=Ex());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ad);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-yx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(wd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Tx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Sx(){return rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wd}u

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
	`)}function Ex(){return rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ad}},`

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
	`)}function Tx(){return rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_x}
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
	`)}function wx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,m=!1){return f==null?null:m?a(f):r(f)}function r(f){if(f&&f.isTexture){let m=f.mapping;if(m===na||m===sa)if(t.has(f)){let v=t.get(f).texture;return o(v,f.mapping)}else{let v=f.image;if(v&&v.height>0){let d=new da(v.height);return d.fromEquirectangularTexture(n,f),t.set(f,d),f.addEventListener("dispose",c),o(d.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let m=f.mapping,v=m===na||m===sa,d=m===Rn||m===Yn;if(v||d){let p=e.get(f),x=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return i===null&&(i=new sr(n)),p=v?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let M=f.image;return v&&M&&M.height>0||d&&M&&l(M)?(i===null&&(i=new sr(n)),p=v?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,m){return m===na?f.mapping=Rn:m===sa&&(f.mapping=Yn),f}function l(f){let m=0,v=6;for(let d=0;d<v;d++)f[d]!==void 0&&m++;return m===v}function c(f){let m=f.target;m.removeEventListener("dispose",c);let v=t.get(m);v!==void 0&&(t.delete(m),v.dispose())}function h(f){let m=f.target;m.removeEventListener("dispose",h);let v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Ax(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Hi("WebGLRenderer: "+i+" extension not supported."),s}}}function Rx(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(let p in v.attributes)t.remove(v.attributes[p]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let d=r.get(v);d&&(t.remove(d),r.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function c(v,d){return s[d.id]!==void 0||(d.addEventListener("dispose",o),s[d.id]=new WeakRef(d),a.register(d,d.id,d),e.memory.geometries++),d}function h(v){let d=v.attributes;for(let p in d)t.update(d[p],n.ARRAY_BUFFER)}function u(v){let d=v.index,p=v.attributes.position,x=0;if(p===void 0)return;let M=d!==null?d.count:p.count-1,w=p.count>=65535?Ur:Nr,S=new w(Math.ceil(M/3)*6,1),y=S.array;if(d!==null){let g=d.array;x=d.version;for(let b=0,A=0;b<M;b+=3){let C=g[b+0],O=g[b+1],D=g[b+2];y[A++]=C,y[A++]=O,y[A++]=O,y[A++]=D,y[A++]=D,y[A++]=C}}else{x=p.version;for(let g=0,b=0;g<M;g+=3){let A=g+0,C=g+1,O=g+2;y[b++]=A,y[b++]=C,y[b++]=C,y[b++]=O,y[b++]=O,y[b++]=A}}S.version=x;let _=r.get(v);_&&t.remove(_),r.set(v,S)}function f(v){let d=r.get(v);if(d){let p=v.index;p!==null&&d.version<p.version&&u(v)}else u(v);return r.get(v)}function m(){for(let v in s){let d=s[v].deref();d!==void 0&&l(d)}}return{get:c,update:h,getWireframeAttribute:f,dispose:m}}function Cx(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*a),e.update(f,i,1)}function c(u,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,u*a,m),e.update(f,i,m))}function h(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,m);let d=0;for(let p=0;p<m;p++)d+=f[p];e.update(d,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Px(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Ix(n,t,e){let i=new WeakMap,s=new Te;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let A=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,d=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],w=0;m===!0&&(w=1),v===!0&&(w=2),d===!0&&(w=3);let S=o.attributes.position.count*w,y=1;S>t.maxTextureSize&&(y=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let _=new Float32Array(S*y*4*u),g=new Ir(_,S,y,u);g.type=Fi,g.needsUpdate=!0;let b=w*4;for(let C=0;C<u;C++){let O=p[C],D=x[C],U=M[C],F=S*y*4*C;for(let z=0;z<O.count;z++){let k=z*b;m===!0&&(s.fromBufferAttribute(O,z),_[F+k+0]=s.x,_[F+k+1]=s.y,_[F+k+2]=s.z,_[F+k+3]=0),v===!0&&(s.fromBufferAttribute(D,z),_[F+k+4]=s.x,_[F+k+5]=s.y,_[F+k+6]=s.z,_[F+k+7]=0),d===!0&&(s.fromBufferAttribute(U,z),_[F+k+8]=s.x,_[F+k+9]=s.y,_[F+k+10]=s.z,_[F+k+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:g,size:new st(S,y)},i.set(o,f),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let m=0;for(let d=0;d<c.length;d++)m+=c[d];let v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Lx(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Dx={[fh]:"LINEAR_TONE_MAPPING",[dh]:"REINHARD_TONE_MAPPING",[ph]:"CINEON_TONE_MAPPING",[ia]:"ACES_FILMIC_TONE_MAPPING",[gh]:"AGX_TONE_MAPPING",[xh]:"NEUTRAL_TONE_MAPPING",[mh]:"CUSTOM_TONE_MAPPING"};function Nx(n,t,e,i,s,r){let a=new Ce(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Se;h.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ee([0,2,0,0,2,0],2));let u=new Lo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Vt(h,u),m=new gs(-1,1,1,-1,0,1),v=null,d=null,p=!1,x,M=null,w=[],S=!1,y=performance.now();this.setSize=function(_,g){a.setSize(_,g),o!==null&&o.setSize(_,g),l!==null&&l.setSize(_,g);for(let b=0;b<w.length;b++){let A=w[b];A.setSize&&A.setSize(_,g)}},this.setEffects=function(_){w=_,S=w.length>0&&w[0].isRenderPass===!0;let g=a.width,b=a.height;w.length>0&&o===null&&(o=new Ce(g,b,{type:ke,depthBuffer:!1,stencilBuffer:!1}),l=new Ce(g,b,{type:ke,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&w.some(C=>C.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new En(g,b),r===!0&&(c.format=cn,c.type=ys)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let C=0;C<w.length;C++){let O=w[C];O.setSize&&O.setSize(g,b),A&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(_,g){if(p||_.toneMapping===Ti&&w.length===0)return!1;if(M=g,g!==null){let b=g.width,A=g.height;(a.width!==b||a.height!==A)&&this.setSize(b,A)}return S===!1&&_.setRenderTarget(a),x=_.toneMapping,_.toneMapping=Ti,!0},this.hasRenderPass=function(){return S},this.end=function(_){_.toneMapping=x,p=!0;let g=performance.now(),b=(g-y)/1e3;y=g;let A=a,C=o;for(let O=0;O<w.length;O++){let D=w[O];D.enabled!==!1&&(D.render(_,C,A,b),D.needsSwap!==!1&&(A=C,C=C===o?l:o))}if(v!==_.outputColorSpace||d!==_.toneMapping){v=_.outputColorSpace,d=_.toneMapping,u.defines={},me.getTransfer(v)===Ee&&(u.defines.SRGB_TRANSFER="");let O=Dx[d];O&&(u.defines[O]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,_.setRenderTarget(M),_.render(f,m),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Rd=new yi,Cd=new En(1,1),Pd=new Vr(1),Id=new Ir,Ld=new Mo,Dd=new Hr,od=[],ld=[],cd=new Float32Array(16),hd=new Float32Array(9),ud=new Float32Array(4);function ar(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=od[s];if(r===void 0&&(r=new Float32Array(s),od[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function ti(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ei(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Hl(n,t){let e=ld[t];e===void 0&&(e=new Int32Array(t),ld[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ux(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Fx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;n.uniform2fv(this.addr,t),ei(e,t)}}function Ox(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ti(e,t))return;n.uniform3fv(this.addr,t),ei(e,t)}}function Bx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;n.uniform4fv(this.addr,t),ei(e,t)}}function zx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;ud.set(i),n.uniformMatrix2fv(this.addr,!1,ud),ei(e,i)}}function Hx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;hd.set(i),n.uniformMatrix3fv(this.addr,!1,hd),ei(e,i)}}function Gx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;cd.set(i),n.uniformMatrix4fv(this.addr,!1,cd),ei(e,i)}}function Vx(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function kx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;n.uniform2iv(this.addr,t),ei(e,t)}}function Wx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ti(e,t))return;n.uniform3iv(this.addr,t),ei(e,t)}}function qx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;n.uniform4iv(this.addr,t),ei(e,t)}}function Xx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function $x(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;n.uniform2uiv(this.addr,t),ei(e,t)}}function Yx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ti(e,t))return;n.uniform3uiv(this.addr,t),ei(e,t)}}function Zx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;n.uniform4uiv(this.addr,t),ei(e,t)}}function Gl(n){return n.version===0&&(n.compareFunction=Rh,n.needsUpdate=!0),n}function Jx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Gl(Cd):r=Rd,e.setTexture2D(t||r,s)}function Kx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Ld,s)}function Qx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Gl(Pd):r=Dd,e.setTextureCube(t||r,s)}function jx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Id,s)}function tv(n){switch(n){case 5126:return Ux;case 35664:return Fx;case 35665:return Ox;case 35666:return Bx;case 35674:return zx;case 35675:return Hx;case 35676:return Gx;case 5124:case 35670:return Vx;case 35667:case 35671:return kx;case 35668:case 35672:return Wx;case 35669:case 35673:return qx;case 5125:return Xx;case 36294:return $x;case 36295:return Yx;case 36296:return Zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Jx;case 35679:case 36299:case 36307:return Kx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return jx}}function ev(n,t){n.uniform1fv(this.addr,t)}function iv(n,t){let e=ar(t,this.size,2);n.uniform2fv(this.addr,e)}function nv(n,t){let e=ar(t,this.size,3);n.uniform3fv(this.addr,e)}function sv(n,t){let e=ar(t,this.size,4);n.uniform4fv(this.addr,e)}function rv(n,t){let e=ar(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function av(n,t){let e=ar(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function ov(n,t){let e=ar(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function lv(n,t){n.uniform1iv(this.addr,t)}function cv(n,t){n.uniform2iv(this.addr,t)}function hv(n,t){n.uniform3iv(this.addr,t)}function uv(n,t){n.uniform4iv(this.addr,t)}function fv(n,t){n.uniform1uiv(this.addr,t)}function dv(n,t){n.uniform2uiv(this.addr,t)}function pv(n,t){n.uniform3uiv(this.addr,t)}function mv(n,t){n.uniform4uiv(this.addr,t)}function gv(n,t,e){let i=this.cache,s=t.length,r=Hl(e,s);ti(i,r)||(n.uniform1iv(this.addr,r),ei(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Gl(Cd):a=Rd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function xv(n,t,e){let i=this.cache,s=t.length,r=Hl(e,s);ti(i,r)||(n.uniform1iv(this.addr,r),ei(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ld,r[a])}function vv(n,t,e){let i=this.cache,s=t.length,r=Hl(e,s);ti(i,r)||(n.uniform1iv(this.addr,r),ei(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Gl(Pd):a=Dd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function _v(n,t,e){let i=this.cache,s=t.length,r=Hl(e,s);ti(i,r)||(n.uniform1iv(this.addr,r),ei(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Id,r[a])}function yv(n){switch(n){case 5126:return ev;case 35664:return iv;case 35665:return nv;case 35666:return sv;case 35674:return rv;case 35675:return av;case 35676:return ov;case 5124:case 35670:return lv;case 35667:case 35671:return cv;case 35668:case 35672:return hv;case 35669:case 35673:return uv;case 5125:return fv;case 36294:return dv;case 36295:return pv;case 36296:return mv;case 35678:case 36198:case 36298:case 36306:case 35682:return gv;case 35679:case 36299:case 36307:return xv;case 35680:case 36300:case 36308:case 36293:return vv;case 36289:case 36303:case 36311:case 36292:return _v}}var qh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=tv(e.type)}},Xh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yv(e.type)}},$h=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Vh=/(\w+)(\])?(\[|\.)?/g;function fd(n,t){n.seq.push(t),n.map[t.id]=t}function Mv(n,t,e){let i=n.name,s=i.length;for(Vh.lastIndex=0;;){let r=Vh.exec(i),a=Vh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){fd(e,c===void 0?new qh(o,n,t):new Xh(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new $h(o),fd(e,u)),e=u}}}var nr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Mv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function dd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var bv=37297,Sv=0;function Ev(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var pd=new Qt;function Tv(n){me._getMatrix(pd,me.workingColorSpace,n);let t=`mat3( ${pd.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(n)){case Rr:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function md(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ev(n.getShaderSource(t),o)}else return r}function wv(n,t){let e=Tv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Av={[fh]:"Linear",[dh]:"Reinhard",[ph]:"Cineon",[ia]:"ACESFilmic",[gh]:"AgX",[xh]:"Neutral",[mh]:"Custom"};function Rv(n,t){let e=Av[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fl=new B;function Cv(){me.getLuminanceCoefficients(Fl);let n=Fl.x.toFixed(4),t=Fl.y.toFixed(4),e=Fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function Iv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Lv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function fa(n){return n!==""}function gd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yh(n){return n.replace(Dv,Nv)}function Nv(n,t){let e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Yh(e)}var Uv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vd(n){return n.replace(Uv,Fv)}function Fv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _d(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Ov={[vs]:"SHADOWMAP_TYPE_PCF",[tr]:"SHADOWMAP_TYPE_VSM"};function Bv(n){return Ov[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zv={[Yn]:"ENVMAP_MODE_REFRACTION"};function Hv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":zv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Gv={[uh]:"ENVMAP_BLENDING_MULTIPLY",[Lf]:"ENVMAP_BLENDING_MIX",[Df]:"ENVMAP_BLENDING_ADD"};function Vv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Gv[n.combine]||"ENVMAP_BLENDING_NONE"}function kv(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Bv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Hv(e),u=Vv(e),f=Pv(e),m=Iv(r),v=s.createProgram(),d,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(fa).join(`
`),d.length>0&&(d+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(fa).join(`
`),p.length>0&&(p+=`
`)):(d=[_d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),p=[_d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?ie.tonemapping_pars_fragment:"",e.toneMapping!==Ti?Rv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,wv("linearToOutputTexel",e.outputColorSpace),Cv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fa).join(`
`)),a=Yh(a),a=gd(a,e),a=xd(a,e),o=Yh(o),o=gd(o,e),o=xd(o,e),a=vd(a),o=vd(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,d=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,p=["#define varying in",e.glslVersion===Ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=x+d+a,w=x+p+o,S=dd(s,s.VERTEX_SHADER,M),y=dd(s,s.FRAGMENT_SHADER,w);s.attachShader(v,S),s.attachShader(v,y),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function _(C){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(v)||"",D=s.getShaderInfoLog(S)||"",U=s.getShaderInfoLog(y)||"",F=O.trim(),z=D.trim(),k=U.trim(),W=!0,K=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,S,y);else{let q=md(s,S,"vertex"),j=md(s,y,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+q+`
`+j)}else F!==""?Yt("WebGLProgram: Program Info Log:",F):(z===""||k==="")&&(K=!1);K&&(C.diagnostics={runnable:W,programLog:F,vertexShader:{log:z,prefix:d},fragmentShader:{log:k,prefix:p}})}s.deleteShader(S),s.deleteShader(y),g=new nr(s,v),b=Lv(s,v)}let g;this.getUniforms=function(){return g===void 0&&_(this),g};let b;this.getAttributes=function(){return b===void 0&&_(this),b};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(v,bv)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=y,this}var Wv=0,Zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Jh(t),e.set(t,i)),i}},Jh=class{constructor(t){this.id=Wv++,this.code=t,this.usedTimes=0}};function qv(n){return n===Zn||n===ca||n===ha}function Xv(n,t,e,i,s,r){let a=new Lr,o=new Zh,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function v(g,b,A,C,O,D){let U=C.fog,F=O.geometry,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,W=t.get(g.envMap||z,k),K=f[g.type],q=i.precision;g.precision!==null&&(q=i.getMaxPrecision(g.precision),q!==g.precision&&Yt("WebGLProgram.getParameters:",g.precision,"not supported, using",q,"instead."));let j=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,pt=j!==void 0?j.length:0,Ct=0;F.morphAttributes.position!==void 0&&(Ct=1),F.morphAttributes.normal!==void 0&&(Ct=2),F.morphAttributes.color!==void 0&&(Ct=3);let Jt,et,Et,It;if(K){let At=fn[K];Jt=At.vertexShader,et=At.fragmentShader}else{Jt=g.vertexShader,et=g.fragmentShader;let At=o.getVertexShaderStage(g),ae=o.getFragmentShaderStage(g);o.update(g,At,ae),Et=At.id,It=ae.id}let zt=n.getRenderTarget(),Tt=n.state.buffers.depth.getReversed(),Ht=O.isInstancedMesh===!0,Le=O.isBatchedMesh===!0,kt=!!g.map,ce=!!g.matcap,ge=!!W,at=ge&&W.isPMREMTexture===!0,mt=!!g.aoMap,ut=!!g.lightMap,Pt=!!g.bumpMap&&g.wireframe===!1,yt=!!g.normalMap,ne=!!g.displacementMap,Ot=!!g.emissiveMap,he=!!g.metalnessMap,de=!!g.roughnessMap,ve=g.anisotropy>0,V=g.clearcoat>0,$e=g.diffuseRoughness>0,ue=g.dispersion>0,we=g.retroreflectivity>0,ft=g.iridescence>0,Ge=g.sheen>0,Wt=g.transmission>0,te=ve&&!!g.anisotropyMap,N=V&&!!g.clearcoatMap,P=V&&!!g.clearcoatNormalMap,X=V&&!!g.clearcoatRoughnessMap,ot=$e&&!!g.diffuseRoughnessMap,rt=ft&&!!g.iridescenceMap,dt=ft&&!!g.iridescenceThicknessMap,xt=Ge&&!!g.sheenColorMap,it=Ge&&!!g.sheenRoughnessMap,nt=!!g.specularMap,gt=!!g.specularColorMap,Lt=!!g.specularIntensityMap,H=Wt&&!!g.transmissionMap,tt=Wt&&!!g.thicknessMap,lt=!!g.gradientMap,ht=!!g.alphaMap,Mt=g.alphaTest>0,wt=!!g.alphaHash,$t=!!g.extensions,ct=Ti;g.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(ct=n.toneMapping);let re=at?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Ft={shaderID:K,shaderType:g.type,shaderName:g.name,vertexShader:Jt,fragmentShader:et,defines:g.defines,customVertexShaderID:Et,customFragmentShaderID:It,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:q,batching:Le,batchingColor:Le&&O._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&O.instanceColor!==null,instancingMorph:Ht&&O.morphTexture!==null,outputColorSpace:zt===null?n.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:kt,matcap:ce,envMap:ge,envMapMode:ge&&W.mapping,envMapPMREM:at,envMapMaxLod:at?re.length-1:null,envMapSize:at?re[0].width:null,aoMap:mt,lightMap:ut,bumpMap:Pt,normalMap:yt,displacementMap:ne,emissiveMap:Ot,normalMapObjectSpace:yt&&g.normalMapType===Ff,normalMapTangentSpace:yt&&g.normalMapType===Ll,packedNormalMap:yt&&g.normalMapType===Ll&&qv(g.normalMap.format),metalnessMap:he,roughnessMap:de,anisotropy:ve,anisotropyMap:te,clearcoat:V,clearcoatMap:N,clearcoatNormalMap:P,clearcoatRoughnessMap:X,diffuseRoughness:$e,diffuseRoughnessMap:ot,dispersion:ue,retroreflection:we,iridescence:ft,iridescenceMap:rt,iridescenceThicknessMap:dt,sheen:Ge,sheenColorMap:xt,sheenRoughnessMap:it,specularMap:nt,specularColorMap:gt,specularIntensityMap:Lt,transmission:Wt,transmissionMap:H,thicknessMap:tt,gradientMap:lt,opaque:g.transparent===!1&&g.blending===er&&g.alphaToCoverage===!1,alphaMap:ht,alphaTest:Mt,alphaHash:wt,combine:g.combine,mapUv:kt&&m(g.map.channel),aoMapUv:mt&&m(g.aoMap.channel),lightMapUv:ut&&m(g.lightMap.channel),bumpMapUv:Pt&&m(g.bumpMap.channel),normalMapUv:yt&&m(g.normalMap.channel),displacementMapUv:ne&&m(g.displacementMap.channel),emissiveMapUv:Ot&&m(g.emissiveMap.channel),metalnessMapUv:he&&m(g.metalnessMap.channel),roughnessMapUv:de&&m(g.roughnessMap.channel),anisotropyMapUv:te&&m(g.anisotropyMap.channel),clearcoatMapUv:N&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:P&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:it&&m(g.sheenRoughnessMap.channel),specularMapUv:nt&&m(g.specularMap.channel),specularColorMapUv:gt&&m(g.specularColorMap.channel),specularIntensityMapUv:Lt&&m(g.specularIntensityMap.channel),transmissionMapUv:H&&m(g.transmissionMap.channel),thicknessMapUv:tt&&m(g.thicknessMap.channel),alphaMapUv:ht&&m(g.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(yt||ve),vertexNormals:!!F.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!F.attributes.uv&&(kt||ht),fog:!!U,useFog:g.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||F.attributes.normal===void 0&&yt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Tt,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Ct,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:ct,decodeVideoTexture:kt&&g.map.isVideoTexture===!0&&me.getTransfer(g.map.colorSpace)===Ee,decodeVideoTextureEmissive:Ot&&g.emissiveMap.isVideoTexture===!0&&me.getTransfer(g.emissiveMap.colorSpace)===Ee,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===ri,flipSided:g.side===li,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:$t&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&g.extensions.multiDraw===!0||Le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function d(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let A in g.defines)b.push(A),b.push(g.defines[A]);return g.isRawShaderMaterial===!1&&(p(b,g),x(b,g)),b.push(g.customProgramCacheKey),b.join()}function p(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function x(g,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function M(g){let b=f[g.type],A;if(b){let C=fn[b];A=hn.clone(C.uniforms)}else A=g.uniforms;return A}function w(g,b){let A=h.get(b);return A!==void 0?++A.usedTimes:(A=new kv(n,b,g,s),c.push(A),h.set(b,A)),A}function S(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function y(g){o.remove(g)}function _(){o.dispose()}return{getParameters:v,getProgramCacheKey:d,getUniforms:M,acquireProgram:w,releaseProgram:S,releaseShaderCache:y,programs:c,dispose:_}}function $v(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Yv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function yd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Md(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function o(f,m,v,d,p,x){let M=n[t];return M===void 0?(M={id:f.id,object:f,geometry:m,material:v,materialVariant:a(f),groupOrder:d,renderOrder:f.renderOrder,z:p,group:x},n[t]=M):(M.id=f.id,M.object=f,M.geometry=m,M.material=v,M.materialVariant=a(f),M.groupOrder=d,M.renderOrder=f.renderOrder,M.z=p,M.group=x),t++,M}function l(f,m,v,d,p,x,M){M.reversedDepth===!0&&(p=-p);let w=o(f,m,v,d,p,x);v.transmission>0?i.push(w):v.transparent===!0?s.push(w):e.push(w)}function c(f,m,v,d,p,x){let M=o(f,m,v,d,p,x);v.transmission>0?i.unshift(M):v.transparent===!0?s.unshift(M):e.unshift(M)}function h(f,m){e.length>1&&e.sort(f||Yv),i.length>1&&i.sort(m||yd),s.length>1&&s.sort(m||yd)}function u(){for(let f=t,m=n.length;f<m;f++){let v=n[f];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Zv(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Md,n.set(i,[a])):s>=r.length?(a=new Md,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Jv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new bt};break;case"SpotLight":e={position:new B,direction:new B,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function Kv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Qv=0;function jv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function t1(n){let t=new Jv,e=Kv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new le,a=new le;function o(c){let h=0,u=0,f=0,m=0,v=0,d=0,p=0,x=0,M=0,w=0,S=0,y=0,_=0,g=0,b=0,A=0;c.sort(jv);for(let O=0,D=c.length;O<D;O++){let U=c[O],F=U.color,z=U.intensity,k=U.distance,W=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Zn?W=U.shadow.map.texture:W=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=F.r*z,u+=F.g*z,f+=F.b*z;else if(U.isSunLight){let K=t.get(U);if(K.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let q=U.shadow,j=e.get(U);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[v]=j,i.sunShadowMap[v]=W;let pt=q.getViewportCount();for(let Ct=0;Ct<pt;Ct++)i.sunShadowMatrix[d+Ct]=q.getMatrix(Ct),i.sunShadowCascade[d+Ct]=q._cascadeData[Ct];d+=pt,v++}i.sun[m]=K,m++}else if(U.isDirectionalLight){let K=t.get(U);if(K.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let q=U.shadow,j=e.get(U);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,i.directionalShadow[p]=j,i.directionalShadowMap[p]=W,i.directionalShadowMatrix[p]=U.shadow.matrix,y++}i.directional[p]=K,p++}else if(U.isSpotLight){let K=t.get(U);K.position.setFromMatrixPosition(U.matrixWorld),K.color.copy(F).multiplyScalar(z),K.distance=k,K.coneCos=Math.cos(U.angle),K.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),K.decay=U.decay,i.spot[M]=K;let q=U.shadow;if(U.map&&(i.spotLightMap[b]=U.map,b++,q.updateMatrices(U),U.castShadow&&A++),i.spotLightMatrix[M]=q.matrix,U.castShadow){let j=e.get(U);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,i.spotShadow[M]=j,i.spotShadowMap[M]=W,g++}M++}else if(U.isRectAreaLight){let K=t.get(U);K.color.copy(F).multiplyScalar(z),K.halfWidth.set(U.width*.5,0,0),K.halfHeight.set(0,U.height*.5,0),i.rectArea[w]=K,w++}else if(U.isPointLight){let K=t.get(U);if(K.color.copy(U.color).multiplyScalar(U.intensity),K.distance=U.distance,K.decay=U.decay,U.castShadow){let q=U.shadow,j=e.get(U);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,j.shadowCameraNear=q.camera.near,j.shadowCameraFar=q.camera.far,i.pointShadow[x]=j,i.pointShadowMap[x]=W,i.pointShadowMatrix[x]=U.shadow.matrix,_++}i.point[x]=K,x++}else if(U.isHemisphereLight){let K=t.get(U);K.skyColor.copy(U.color).multiplyScalar(z),K.groundColor.copy(U.groundColor).multiplyScalar(z),i.hemi[S]=K,S++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let C=i.hash;(C.sunLength!==m||C.directionalLength!==p||C.pointLength!==x||C.spotLength!==M||C.rectAreaLength!==w||C.hemiLength!==S||C.numSunShadows!==v||C.numDirectionalShadows!==y||C.numPointShadows!==_||C.numSpotShadows!==g||C.numSpotMaps!==b)&&(i.sun.length=m,i.directional.length=p,i.spot.length=M,i.rectArea.length=w,i.point.length=x,i.hemi.length=S,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=d,i.sunShadowCascade.length=d,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.directionalShadowMatrix.length=y,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+b-A,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=A,C.sunLength=m,C.directionalLength=p,C.pointLength=x,C.spotLength=M,C.rectAreaLength=w,C.hemiLength=S,C.numSunShadows=v,C.numDirectionalShadows=y,C.numPointShadows=_,C.numSpotShadows=g,C.numSpotMaps=b,i.version=Qv++)}function l(c,h){let u=0,f=0,m=0,v=0,d=0,p=0,x=h.matrixWorldInverse;for(let M=0,w=c.length;M<w;M++){let S=c[M];if(S.isSunLight){let y=i.sun[u];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(x),u++}else if(S.isDirectionalLight){let y=i.directional[f];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),f++}else if(S.isSpotLight){let y=i.spot[v];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),v++}else if(S.isRectAreaLight){let y=i.rectArea[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(x),a.identity(),r.copy(S.matrixWorld),r.premultiply(x),a.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),d++}else if(S.isPointLight){let y=i.point[m];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(x),m++}else if(S.isHemisphereLight){let y=i.hemi[p];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(x),p++}}}return{setup:o,setupView:l,state:i}}function bd(n){let t=new t1(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function e1(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new bd(n),t.set(s,[o])):r>=a.length?(o=new bd(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var i1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n1=`uniform sampler2D shadow_pass;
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
}`,s1=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],r1=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Sd=new le,ua=new B,kh=new B;function a1(n,t,e){let i=new kn,s=new st,r=new st,a=new Te,o=new Do,l=new No,c={},h=e.maxTextureSize,u={[on]:li,[li]:on,[ri]:ri},f=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:i1,fragmentShader:n1}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let v=new Se;v.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let d=new Vt(v,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vs;let x=this.type;this.render=function(_,g,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||_.length===0)return;this.type===df&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vs);let A=n.getRenderTarget(),C=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),D=n.state;D.setBlending(An),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=x!==this.type;U&&g.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(z=>z.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,z=_.length;F<z;F++){let k=_[F],W=k.shadow;if(W===void 0){Yt("WebGLShadowMap:",k,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let K=W.getFrameExtents();s.multiply(K),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,W.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=q,W.map===null||U===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===tr){if(k.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Ce(s.x,s.y,{format:Zn,type:ke,minFilter:oi,magFilter:oi,generateMipmaps:!1}),W.map.texture.name=k.name+".shadowMap",W.map.depthTexture=new En(s.x,s.y,Fi),W.map.depthTexture.name=k.name+".shadowMapDepth",W.map.depthTexture.format=nn,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Be,W.map.depthTexture.magFilter=Be}else k.isPointLight?(W.map=new da(s.x),W.map.depthTexture=new Vr(s.x,$i)):(W.map=new Ce(s.x,s.y),W.map.depthTexture=new En(s.x,s.y,$i)),W.map.depthTexture.name=k.name+".shadowMap",W.map.depthTexture.format=nn,this.type===vs?(W.map.depthTexture.compareFunction=q?Ah:wh,W.map.depthTexture.minFilter=oi,W.map.depthTexture.magFilter=oi):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Be,W.map.depthTexture.magFilter=Be);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let j=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();k.isPointLight!==!0&&W.updateMatrices(k,b);let pt=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:b.layers;for(let Ct=0;Ct<j;Ct++){let Jt=W.getCamera(Ct);if(k.isPointLight){let et=W.camera,Et=W.matrix,It=k.distance||et.far;It!==et.far&&(et.far=It,et.updateProjectionMatrix()),ua.setFromMatrixPosition(k.matrixWorld),et.position.copy(ua),kh.copy(et.position),kh.add(s1[Ct]),et.up.copy(r1[Ct]),et.lookAt(kh),et.updateMatrixWorld(),Et.makeTranslation(-ua.x,-ua.y,-ua.z),Sd.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Sd,et.coordinateSystem,et.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,Ct),n.clear();else{Ct===0&&(n.setRenderTarget(W.map),n.clear());let et=W.getViewport(Ct);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),D.viewport(a)}i=W.getFrustum(Ct),S(g,b,Jt,k,pt,this.type)}W.isPointLightShadow!==!0&&this.type===tr&&M(W,b),W.needsUpdate=!1}x=this.type,p.needsUpdate=!1,n.setRenderTarget(A,C,O)};function M(_,g){let b=t.update(d);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,m.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),_.mapPass===null?_.mapPass=new Ce(s.x,s.y,{format:Zn,type:ke}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),f.uniforms.shadow_pass.value=_.map.depthTexture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(g,null,b,f,d,null),m.uniforms.shadow_pass.value=_.mapPass.texture,m.uniforms.resolution.value.set(_.map.width,_.map.height),m.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(g,null,b,m,d,null)}function w(_,g,b,A){let C=null,O=b.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(O!==void 0)C=O;else if(C=b.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let D=C.uuid,U=g.uuid,F=c[D];F===void 0&&(F={},c[D]=F);let z=F[U];z===void 0&&(z=C.clone(),F[U]=z,g.addEventListener("dispose",y)),C=z}if(C.visible=g.visible,C.wireframe=g.wireframe,A===tr?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:u[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let D=n.properties.get(C);D.light=b}return C}function S(_,g,b,A,C,O){if(_.visible===!1)return;if(_.layers.test(C)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&O===tr)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,_.matrixWorld);let F=t.update(_),z=_.material;if(Array.isArray(z)){let k=F.groups;for(let W=0,K=k.length;W<K;W++){let q=k[W],j=z[q.materialIndex];if(j&&j.visible){let pt=w(_,j,A,O);_.onBeforeShadow(n,_,g,b,F,pt,q),n.renderBufferDirect(b,null,F,pt,_,q),_.onAfterShadow(n,_,g,b,F,pt,q)}}}else if(z.visible){let k=w(_,z,A,O);_.onBeforeShadow(n,_,g,b,F,k,null),n.renderBufferDirect(b,null,F,k,_,null),_.onAfterShadow(n,_,g,b,F,k,null)}}let U=_.children;for(let F=0,z=U.length;F<z;F++)S(U[F],g,b,A,C,O)}function y(_){_.target.removeEventListener("dispose",y);for(let b in c){let A=c[b],C=_.target.uuid;C in A&&(A[C].dispose(),delete A[C])}}}function o1(n,t){function e(){let H=!1,tt=new Te,lt=null,ht=new Te(0,0,0,0);return{setMask:function(Mt){lt!==Mt&&!H&&(n.colorMask(Mt,Mt,Mt,Mt),lt=Mt)},setLocked:function(Mt){H=Mt},setClear:function(Mt,wt,$t,ct,re){re===!0&&(Mt*=ct,wt*=ct,$t*=ct),tt.set(Mt,wt,$t,ct),ht.equals(tt)===!1&&(n.clearColor(Mt,wt,$t,ct),ht.copy(tt))},reset:function(){H=!1,lt=null,ht.set(-1,0,0,0)}}}function i(){let H=!1,tt=!1,lt=null,ht=null,Mt=null;return{setReversed:function(wt){if(tt!==wt){let $t=t.get("EXT_clip_control");wt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),tt=wt;let ct=Mt;Mt=null,this.setClear(ct)}},getReversed:function(){return tt},setTest:function(wt){wt?Tt(n.DEPTH_TEST):Ht(n.DEPTH_TEST)},setMask:function(wt){lt!==wt&&!H&&(n.depthMask(wt),lt=wt)},setFunc:function(wt){if(tt&&(wt=Xf[wt]),ht!==wt){switch(wt){case lo:n.depthFunc(n.NEVER);break;case co:n.depthFunc(n.ALWAYS);break;case ho:n.depthFunc(n.LESS);break;case Ws:n.depthFunc(n.LEQUAL);break;case uo:n.depthFunc(n.EQUAL);break;case fo:n.depthFunc(n.GEQUAL);break;case po:n.depthFunc(n.GREATER);break;case mo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=wt}},setLocked:function(wt){H=wt},setClear:function(wt){Mt!==wt&&(Mt=wt,tt&&(wt=1-wt),n.clearDepth(wt))},reset:function(){H=!1,lt=null,ht=null,Mt=null,tt=!1}}}function s(){let H=!1,tt=null,lt=null,ht=null,Mt=null,wt=null,$t=null,ct=null,re=null;return{setTest:function(Ft){H||(Ft?Tt(n.STENCIL_TEST):Ht(n.STENCIL_TEST))},setMask:function(Ft){tt!==Ft&&!H&&(n.stencilMask(Ft),tt=Ft)},setFunc:function(Ft,At,ae){(lt!==Ft||ht!==At||Mt!==ae)&&(n.stencilFunc(Ft,At,ae),lt=Ft,ht=At,Mt=ae)},setOp:function(Ft,At,ae){(wt!==Ft||$t!==At||ct!==ae)&&(n.stencilOp(Ft,At,ae),wt=Ft,$t=At,ct=ae)},setLocked:function(Ft){H=Ft},setClear:function(Ft){re!==Ft&&(n.clearStencil(Ft),re=Ft)},reset:function(){H=!1,tt=null,lt=null,ht=null,Mt=null,wt=null,$t=null,ct=null,re=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},f={},m=new WeakMap,v=[],d=null,p=!1,x=null,M=null,w=null,S=null,y=null,_=null,g=null,b=new bt(0,0,0),A=0,C=!1,O=null,D=null,U=null,F=null,z=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,K=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=K>=1):q.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=K>=2);let j=null,pt={},Ct=n.getParameter(n.SCISSOR_BOX),Jt=n.getParameter(n.VIEWPORT),et=new Te().fromArray(Ct),Et=new Te().fromArray(Jt);function It(H,tt,lt,ht){let Mt=new Uint8Array(4),wt=n.createTexture();n.bindTexture(H,wt),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $t=0;$t<lt;$t++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(tt,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,Mt):n.texImage2D(tt+$t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Mt);return wt}let zt={};zt[n.TEXTURE_2D]=It(n.TEXTURE_2D,n.TEXTURE_2D,1),zt[n.TEXTURE_CUBE_MAP]=It(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[n.TEXTURE_2D_ARRAY]=It(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),zt[n.TEXTURE_3D]=It(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Tt(n.DEPTH_TEST),a.setFunc(Ws),yt(!1),ne(ah),Tt(n.CULL_FACE),ut(An);function Tt(H){h[H]!==!0&&(n.enable(H),h[H]=!0)}function Ht(H){h[H]!==!1&&(n.disable(H),h[H]=!1)}function Le(H,tt){return H===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===tt&&f[n.READ_FRAMEBUFFER]===tt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,tt),f[n.DRAW_FRAMEBUFFER]=tt,f[n.READ_FRAMEBUFFER]=tt,!0):f[H]===tt?!1:(n.bindFramebuffer(H,tt),f[H]=tt,!0)}function kt(H){return H===n.FRAMEBUFFER&&(H=n.DRAW_FRAMEBUFFER),f[H]||null}function ce(H,tt){let lt=v,ht=!1;if(H){lt=m.get(tt),lt===void 0&&(lt=[],m.set(tt,lt));let Mt=H.textures;if(lt.length!==Mt.length||lt[0]!==n.COLOR_ATTACHMENT0){for(let wt=0,$t=Mt.length;wt<$t;wt++)lt[wt]=n.COLOR_ATTACHMENT0+wt;lt.length=Mt.length,ht=!0}}else lt[0]!==n.BACK&&(lt[0]=n.BACK,ht=!0);ht&&n.drawBuffers(lt)}function ge(H){return d!==H?(n.useProgram(H),d=H,!0):!1}let at={[_s]:n.FUNC_ADD,[mf]:n.FUNC_SUBTRACT,[gf]:n.FUNC_REVERSE_SUBTRACT};at[xf]=n.MIN,at[vf]=n.MAX;let mt={[_f]:n.ZERO,[yf]:n.ONE,[Mf]:n.SRC_COLOR,[ch]:n.SRC_ALPHA,[Af]:n.SRC_ALPHA_SATURATE,[Tf]:n.DST_COLOR,[Sf]:n.DST_ALPHA,[bf]:n.ONE_MINUS_SRC_COLOR,[hh]:n.ONE_MINUS_SRC_ALPHA,[wf]:n.ONE_MINUS_DST_COLOR,[Ef]:n.ONE_MINUS_DST_ALPHA,[Rf]:n.CONSTANT_COLOR,[Cf]:n.ONE_MINUS_CONSTANT_COLOR,[Pf]:n.CONSTANT_ALPHA,[If]:n.ONE_MINUS_CONSTANT_ALPHA};function ut(H,tt,lt,ht,Mt,wt,$t,ct,re,Ft){if(H===An){p===!0&&(Ht(n.BLEND),p=!1);return}if(p===!1&&(Tt(n.BLEND),p=!0),H!==pf){if(H!==x||Ft!==C){if((M!==_s||y!==_s)&&(n.blendEquation(n.FUNC_ADD),M=_s,y=_s),Ft)switch(H){case er:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ln:n.blendFunc(n.ONE,n.ONE);break;case oh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:qt("WebGLState: Invalid blending: ",H);break}else switch(H){case er:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ln:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case oh:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lh:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",H);break}w=null,S=null,_=null,g=null,b.set(0,0,0),A=0,x=H,C=Ft}return}Mt=Mt||tt,wt=wt||lt,$t=$t||ht,(tt!==M||Mt!==y)&&(n.blendEquationSeparate(at[tt],at[Mt]),M=tt,y=Mt),(lt!==w||ht!==S||wt!==_||$t!==g)&&(n.blendFuncSeparate(mt[lt],mt[ht],mt[wt],mt[$t]),w=lt,S=ht,_=wt,g=$t),(ct.equals(b)===!1||re!==A)&&(n.blendColor(ct.r,ct.g,ct.b,re),b.copy(ct),A=re),x=H,C=!1}function Pt(H,tt){H.side===ri?Ht(n.CULL_FACE):Tt(n.CULL_FACE);let lt=H.side===li;tt&&(lt=!lt),yt(lt),H.blending===er&&H.transparent===!1?ut(An):ut(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let ht=H.stencilWrite;o.setTest(ht),ht&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),he(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Tt(n.SAMPLE_ALPHA_TO_COVERAGE):Ht(n.SAMPLE_ALPHA_TO_COVERAGE)}function yt(H){O!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),O=H)}function ne(H){H!==uf?(Tt(n.CULL_FACE),H!==D&&(H===ah?n.cullFace(n.BACK):H===ff?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ht(n.CULL_FACE),D=H}function Ot(H){H!==U&&(W&&n.lineWidth(H),U=H)}function he(H,tt,lt){H?(Tt(n.POLYGON_OFFSET_FILL),(F!==tt||z!==lt)&&(F=tt,z=lt,a.getReversed()&&(tt=-tt,lt=-lt),n.polygonOffset(tt,lt))):Ht(n.POLYGON_OFFSET_FILL)}function de(H){H?Tt(n.SCISSOR_TEST):Ht(n.SCISSOR_TEST)}function ve(H){H===void 0&&(H=n.TEXTURE0+k-1),j!==H&&(n.activeTexture(H),j=H)}function V(H,tt,lt){lt===void 0&&(j===null?lt=n.TEXTURE0+k-1:lt=j);let ht=pt[lt];ht===void 0&&(ht={type:void 0,texture:void 0},pt[lt]=ht),(ht.type!==H||ht.texture!==tt)&&(j!==lt&&(n.activeTexture(lt),j=lt),n.bindTexture(H,tt||zt[H]),ht.type=H,ht.texture=tt)}function $e(){let H=pt[j];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function ue(){try{n.compressedTexImage2D(...arguments)}catch(H){qt("WebGLState:",H)}}function we(){try{n.compressedTexImage3D(...arguments)}catch(H){qt("WebGLState:",H)}}function ft(){try{n.texSubImage2D(...arguments)}catch(H){qt("WebGLState:",H)}}function Ge(){try{n.texSubImage3D(...arguments)}catch(H){qt("WebGLState:",H)}}function Wt(){try{n.compressedTexSubImage2D(...arguments)}catch(H){qt("WebGLState:",H)}}function te(){try{n.compressedTexSubImage3D(...arguments)}catch(H){qt("WebGLState:",H)}}function N(){try{n.texStorage2D(...arguments)}catch(H){qt("WebGLState:",H)}}function P(){try{n.texStorage3D(...arguments)}catch(H){qt("WebGLState:",H)}}function X(){try{n.texImage2D(...arguments)}catch(H){qt("WebGLState:",H)}}function ot(){try{n.texImage3D(...arguments)}catch(H){qt("WebGLState:",H)}}function rt(H){return u[H]!==void 0?u[H]:n.getParameter(H)}function dt(H,tt){u[H]!==tt&&(n.pixelStorei(H,tt),u[H]=tt)}function xt(H){et.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),et.copy(H))}function it(H){Et.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),Et.copy(H))}function nt(H,tt){let lt=c.get(tt);lt===void 0&&(lt=new WeakMap,c.set(tt,lt));let ht=lt.get(H);ht===void 0&&(ht=n.getUniformBlockIndex(tt,H.name),n.uniformBlockBinding(tt,ht,ht),lt.set(H,ht))}function gt(H,tt,lt){let Mt=c.get(tt).get(H);l[Mt]!==lt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Mt,lt),l[Mt]=lt)}function Lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,pt={},f={},l={},m=new WeakMap,v=[],d=null,p=!1,x=null,M=null,w=null,S=null,y=null,_=null,g=null,b=new bt(0,0,0),A=0,C=!1,O=null,D=null,U=null,F=null,z=null,et.set(0,0,n.canvas.width,n.canvas.height),Et.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Tt,disable:Ht,bindFramebuffer:Le,getBoundFramebuffer:kt,drawBuffers:ce,useProgram:ge,setBlending:ut,setMaterial:Pt,setFlipSided:yt,setCullFace:ne,setLineWidth:Ot,setPolygonOffset:he,setScissorTest:de,activeTexture:ve,bindTexture:V,unbindTexture:$e,compressedTexImage2D:ue,compressedTexImage3D:we,texImage2D:X,texImage3D:ot,pixelStorei:dt,getParameter:rt,updateUBOMapping:nt,uniformBlockBinding:gt,texStorage2D:N,texStorage3D:P,texSubImage2D:ft,texSubImage3D:Ge,compressedTexSubImage2D:Wt,compressedTexSubImage3D:te,scissor:xt,viewport:it,reset:Lt}}function l1(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap,u=new Set,f,m=new WeakMap,v=new Set,d=new FinalizationRegistry(N=>v.delete(N)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,P){return p?new OffscreenCanvas(N,P):Cr("canvas")}function M(N,P,X){let ot=1,rt=te(N);if((rt.width>X||rt.height>X)&&(ot=X/Math.max(rt.width,rt.height)),ot<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let dt=Math.floor(ot*rt.width),xt=Math.floor(ot*rt.height);f===void 0&&(f=x(dt,xt));let it=P?x(dt,xt):f;return it.width=dt,it.height=xt,it.getContext("2d").drawImage(N,0,0,dt,xt),Yt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+dt+"x"+xt+")."),it}else return"data"in N&&Yt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),N;return N}function w(N){return N.type===Fi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function S(N){n.generateMipmap(N)}function y(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(N,P,X,ot,rt,dt=!1){if(N!==null){if(n[N]!==void 0)return n[N];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let xt;ot&&(xt=t.get("EXT_texture_norm16"),xt||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=P;if(P===n.RED&&(X===n.FLOAT&&(it=n.R32F),X===n.HALF_FLOAT&&(it=n.R16F),X===n.UNSIGNED_BYTE&&(it=n.R8),X===n.UNSIGNED_SHORT&&xt&&(it=xt.R16_EXT),X===n.SHORT&&xt&&(it=xt.R16_SNORM_EXT)),P===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(it=n.R8UI),X===n.UNSIGNED_SHORT&&(it=n.R16UI),X===n.UNSIGNED_INT&&(it=n.R32UI),X===n.BYTE&&(it=n.R8I),X===n.SHORT&&(it=n.R16I),X===n.INT&&(it=n.R32I)),P===n.RG&&(X===n.FLOAT&&(it=n.RG32F),X===n.HALF_FLOAT&&(it=n.RG16F),X===n.UNSIGNED_BYTE&&(it=n.RG8),X===n.UNSIGNED_SHORT&&xt&&(it=xt.RG16_EXT),X===n.SHORT&&xt&&(it=xt.RG16_SNORM_EXT)),P===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(it=n.RG8UI),X===n.UNSIGNED_SHORT&&(it=n.RG16UI),X===n.UNSIGNED_INT&&(it=n.RG32UI),X===n.BYTE&&(it=n.RG8I),X===n.SHORT&&(it=n.RG16I),X===n.INT&&(it=n.RG32I)),P===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(it=n.RGB8UI),X===n.UNSIGNED_SHORT&&(it=n.RGB16UI),X===n.UNSIGNED_INT&&(it=n.RGB32UI),X===n.BYTE&&(it=n.RGB8I),X===n.SHORT&&(it=n.RGB16I),X===n.INT&&(it=n.RGB32I)),P===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(it=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(it=n.RGBA16UI),X===n.UNSIGNED_INT&&(it=n.RGBA32UI),X===n.BYTE&&(it=n.RGBA8I),X===n.SHORT&&(it=n.RGBA16I),X===n.INT&&(it=n.RGBA32I)),P===n.RGB&&(X===n.UNSIGNED_SHORT&&xt&&(it=xt.RGB16_EXT),X===n.SHORT&&xt&&(it=xt.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(it=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(it=n.R11F_G11F_B10F)),P===n.RGBA){let nt=dt?Rr:me.getTransfer(rt);X===n.FLOAT&&(it=n.RGBA32F),X===n.HALF_FLOAT&&(it=n.RGBA16F),X===n.UNSIGNED_BYTE&&(it=nt===Ee?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&xt&&(it=xt.RGBA16_EXT),X===n.SHORT&&xt&&(it=xt.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(it=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(it=n.RGB5_A1)}return(it===n.R16F||it===n.R32F||it===n.RG16F||it===n.RG32F||it===n.RGBA16F||it===n.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function g(N,P){let X;return N?P===null||P===$i||P===ys?X=n.DEPTH24_STENCIL8:P===Fi?X=n.DEPTH32F_STENCIL8:P===ir&&(X=n.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===$i||P===ys?X=n.DEPTH_COMPONENT24:P===Fi?X=n.DEPTH_COMPONENT32F:P===ir&&(X=n.DEPTH_COMPONENT16),X}function b(N,P){return w(N)===!0||N.isFramebufferTexture&&N.minFilter!==Be&&N.minFilter!==oi?Math.log2(Math.max(P.width,P.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?P.mipmaps.length:1}function A(N){let P=new WeakRef(N);i.get(N).__ref=P,v.add(P),d.register(N,P,P)}function C(N){let P=i.get(N).__ref;P!==void 0&&(v.delete(P),d.unregister(P))}function O(N){U(N.target)}function D(N){F(N.target)}function U(N){N.removeEventListener("dispose",O),C(N),k(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&u.delete(N)}function F(N){N.removeEventListener("dispose",D),C(N),K(N)}function z(){for(let N of v){let P=N.deref();P!==void 0&&(P.isRenderTarget===!0?F(P):U(P))}v.clear(),u.clear()}function k(N){let P=i.get(N);if(P.__webglInit===void 0)return;let X=N.source,ot=m.get(X);if(ot){let rt=ot[P.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&W(N),Object.keys(ot).length===0&&m.delete(X)}i.remove(N)}function W(N){let P=i.get(N);n.deleteTexture(P.__webglTexture);let X=N.source,ot=m.get(X);delete ot[P.__cacheKey],a.memory.textures--}function K(N){let P=i.get(N);P.__depthDisposeCallback&&P.__depthDisposeCallback();let X=N.depthTexture;if(X&&X.renderTarget===N&&U(X),N.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(P.__webglFramebuffer[rt]))for(let dt=0;dt<P.__webglFramebuffer[rt].length;dt++)n.deleteFramebuffer(P.__webglFramebuffer[rt][dt]);else n.deleteFramebuffer(P.__webglFramebuffer[rt]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[rt])}else{if(Array.isArray(P.__webglFramebuffer))for(let rt=0;rt<P.__webglFramebuffer.length;rt++)n.deleteFramebuffer(P.__webglFramebuffer[rt]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let rt=0;rt<P.__webglColorRenderbuffer.length;rt++)P.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[rt]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let ot=N.textures;for(let rt=0,dt=ot.length;rt<dt;rt++){let xt=i.get(ot[rt]);xt.__webglTexture&&(n.deleteTexture(xt.__webglTexture),a.memory.textures--),i.remove(ot[rt])}i.remove(N)}let q=0;function j(){q=0}function pt(){return q}function Ct(N){q=N}function Jt(){let N=q;return N>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,N}function et(N){let P=[];return P.push(N.wrapS),P.push(N.wrapT),P.push(N.wrapR||0),P.push(N.magFilter),P.push(N.minFilter),P.push(N.anisotropy),P.push(N.internalFormat),P.push(N.format),P.push(N.type),P.push(N.generateMipmaps),P.push(N.mipmapsAutoUpdate),P.push(N.premultiplyAlpha),P.push(N.flipY),P.push(N.unpackAlignment),P.push(N.colorSpace),P.join()}function Et(N,P){let X=i.get(N);if(N.isVideoTexture&&Ge(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&X.__version!==N.version){let ot=N.image;if(ot===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(X,N,P);return}}else N.isExternalTexture&&(X.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+P)}function It(N,P){let X=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){ut(X,N,P);return}else N.isExternalTexture&&(X.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+P)}function zt(N,P){let X=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){ut(X,N,P);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+P)}function Tt(N,P){let X=i.get(N);if(N.version>0&&X.__version!==N.version){Pt(X,N,P);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+P)}let Ht={[Vn]:n.REPEAT,[en]:n.CLAMP_TO_EDGE,[go]:n.MIRRORED_REPEAT},Le={[Be]:n.NEAREST,[Yo]:n.NEAREST_MIPMAP_NEAREST,[_h]:n.NEAREST_MIPMAP_LINEAR,[oi]:n.LINEAR,[Nf]:n.LINEAR_MIPMAP_NEAREST,[Cn]:n.LINEAR_MIPMAP_LINEAR},kt={[Bf]:n.NEVER,[Rh]:n.ALWAYS,[zf]:n.LESS,[wh]:n.LEQUAL,[Hf]:n.EQUAL,[Ah]:n.GEQUAL,[Gf]:n.GREATER,[Vf]:n.NOTEQUAL};function ce(N,P){let X=P.magFilter,ot=P.minFilter;if(P.type===Fi&&P.format!==nn&&P.format!==cn&&t.has("OES_texture_float_linear")===!1&&((X!==Be||ot!==Be&&ot!==Yo)&&Hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Be,ot=ot!==Be&&ot!==oi&&P.mipmaps.length>0?Yo:Be),n.texParameteri(N,n.TEXTURE_WRAP_S,Ht[P.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,Ht[P.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,Ht[P.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,Le[X]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,Le[ot]),P.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,kt[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Be||P.minFilter!==_h&&P.minFilter!==Cn||P.type===Fi&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function ge(N,P){let X=!1;N.__webglInit===void 0&&(N.__webglInit=!0,P.addEventListener("dispose",O),A(P));let ot=P.source,rt=m.get(ot);rt===void 0&&(rt={},m.set(ot,rt));let dt=et(P);if(dt!==N.__cacheKey){rt[dt]===void 0&&(rt[dt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),rt[dt].usedTimes++;let xt=rt[N.__cacheKey];xt!==void 0&&(rt[N.__cacheKey].usedTimes--,xt.usedTimes===0&&W(P)),N.__cacheKey=dt,N.__webglTexture=rt[dt].texture}return X}function at(N,P,X){return Math.floor(Math.floor(N/X)/P)}function mt(N,P,X,ot){let dt=N.updateRanges;if(dt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,P.width,P.height,X,ot,P.data);else{dt.sort((Lt,H)=>Lt.start-H.start);let xt=0;for(let Lt=1;Lt<dt.length;Lt++){let H=dt[xt],tt=dt[Lt],lt=H.start+H.count,ht=at(tt.start,P.width,4),Mt=at(H.start,P.width,4);tt.start<=lt+1&&ht===Mt&&at(tt.start+tt.count-1,P.width,4)===ht?H.count=Math.max(H.count,tt.start+tt.count-H.start):(++xt,dt[xt]=tt)}dt.length=xt+1;let it=e.getParameter(n.UNPACK_ROW_LENGTH),nt=e.getParameter(n.UNPACK_SKIP_PIXELS),gt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,P.width);for(let Lt=0,H=dt.length;Lt<H;Lt++){let tt=dt[Lt],lt=Math.floor(tt.start/4),ht=Math.ceil(tt.count/4),Mt=lt%P.width,wt=Math.floor(lt/P.width),$t=ht,ct=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(n.TEXTURE_2D,0,Mt,wt,$t,ct,X,ot,P.data)}N.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,it),e.pixelStorei(n.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(n.UNPACK_SKIP_ROWS,gt)}}function ut(N,P,X){let ot=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(ot=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(ot=n.TEXTURE_3D);let rt=ge(N,P),dt=P.source;e.bindTexture(ot,N.__webglTexture,n.TEXTURE0+X);let xt=i.get(dt);if(dt.version!==xt.__version||rt===!0){if(e.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let ct=me.getPrimaries(me.workingColorSpace),re=P.colorSpace===Pn?null:me.getPrimaries(P.colorSpace),Ft=P.colorSpace===Pn||ct===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment);let nt=M(P.image,!1,s.maxTextureSize);nt=Wt(P,nt);let gt=r.convert(P.format,P.colorSpace),Lt=r.convert(P.type),H=_(P.internalFormat,gt,Lt,P.normalized,P.colorSpace,P.isVideoTexture);ce(ot,P);let tt,lt=P.mipmaps,ht=P.isVideoTexture!==!0,Mt=xt.__version===void 0||rt===!0,wt=dt.dataReady,$t=b(P,nt);if(P.isDepthTexture)H=g(P.format===cn,P.type),Mt&&(ht?e.texStorage2D(n.TEXTURE_2D,1,H,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,H,nt.width,nt.height,0,gt,Lt,null));else if(P.isDataTexture)if(lt.length>0){ht&&Mt&&e.texStorage2D(n.TEXTURE_2D,$t,H,lt[0].width,lt[0].height);for(let ct=0,re=lt.length;ct<re;ct++)tt=lt[ct],ht?wt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,tt.width,tt.height,gt,Lt,tt.data):e.texImage2D(n.TEXTURE_2D,ct,H,tt.width,tt.height,0,gt,Lt,tt.data);P.generateMipmaps=!1}else ht?(Mt&&e.texStorage2D(n.TEXTURE_2D,$t,H,nt.width,nt.height),wt&&mt(P,nt,gt,Lt)):e.texImage2D(n.TEXTURE_2D,0,H,nt.width,nt.height,0,gt,Lt,nt.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){ht&&Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,$t,H,lt[0].width,lt[0].height,nt.depth);for(let ct=0,re=lt.length;ct<re;ct++)if(tt=lt[ct],P.format!==Yi)if(gt!==null)if(ht){if(wt)if(P.layerUpdates.size>0){let Ft=Fh(tt.width,tt.height,P.format,P.type);for(let At of P.layerUpdates){let ae=tt.data.subarray(At*Ft/tt.data.BYTES_PER_ELEMENT,(At+1)*Ft/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,At,tt.width,tt.height,1,gt,ae)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,tt.width,tt.height,nt.depth,gt,tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,H,tt.width,tt.height,nt.depth,0,tt.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?wt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,tt.width,tt.height,nt.depth,gt,Lt,tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,H,tt.width,tt.height,nt.depth,0,gt,Lt,tt.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{ht&&Mt&&e.texStorage2D(n.TEXTURE_2D,$t,H,lt[0].width,lt[0].height);for(let ct=0,re=lt.length;ct<re;ct++)tt=lt[ct],P.format!==Yi?gt!==null?ht?wt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,tt.width,tt.height,gt,tt.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,H,tt.width,tt.height,0,tt.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?wt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,tt.width,tt.height,gt,Lt,tt.data):e.texImage2D(n.TEXTURE_2D,ct,H,tt.width,tt.height,0,gt,Lt,tt.data)}else if(P.isDataArrayTexture)if(ht){if(Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,$t,H,nt.width,nt.height,nt.depth),wt)if(P.layerUpdates.size>0){let ct=Fh(nt.width,nt.height,P.format,P.type);for(let re of P.layerUpdates){let Ft=nt.data.subarray(re*ct/nt.data.BYTES_PER_ELEMENT,(re+1)*ct/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,re,nt.width,nt.height,1,gt,Lt,Ft)}P.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,gt,Lt,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,H,nt.width,nt.height,nt.depth,0,gt,Lt,nt.data);else if(P.isData3DTexture)ht?(Mt&&e.texStorage3D(n.TEXTURE_3D,$t,H,nt.width,nt.height,nt.depth),wt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,gt,Lt,nt.data)):e.texImage3D(n.TEXTURE_3D,0,H,nt.width,nt.height,nt.depth,0,gt,Lt,nt.data);else if(P.isFramebufferTexture){if(Mt)if(ht)e.texStorage2D(n.TEXTURE_2D,$t,H,nt.width,nt.height);else{let ct=nt.width,re=nt.height;for(let Ft=0;Ft<$t;Ft++)e.texImage2D(n.TEXTURE_2D,Ft,H,ct,re,0,gt,Lt,null),ct>>=1,re>>=1}}else if(P.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ct=n.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==ct){ct.appendChild(nt),u.add(P),ct.onpaint=ae=>{let Ye=ae.changedElements;for(let Gi of u)Ye.includes(Gi.image)&&(Gi.needsUpdate=!0)},ct.requestPaint();return}let re;try{re=ct.getElementImageDefaultSize(nt)}catch(ae){if(ae.name!=="InvalidStateError")throw ae;ct.requestPaint();return}let Ft=Math.ceil(re.width),At=Math.ceil(re.height);if(Ft===0||At===0)return;(Mt||N.__width!==Ft||N.__height!==At)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ft,At,0,n.RGBA,n.UNSIGNED_BYTE,null),N.__width=Ft,N.__height=At),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,nt,{width:Ft,height:At}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(lt.length>0){if(ht&&Mt){let ct=te(lt[0]);e.texStorage2D(n.TEXTURE_2D,$t,H,ct.width,ct.height)}for(let ct=0,re=lt.length;ct<re;ct++)tt=lt[ct],ht?wt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,gt,Lt,tt):e.texImage2D(n.TEXTURE_2D,ct,H,gt,Lt,tt);P.generateMipmaps=!1}else if(ht){if(Mt){let ct=te(nt);e.texStorage2D(n.TEXTURE_2D,$t,H,ct.width,ct.height)}wt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,gt,Lt,nt)}else e.texImage2D(n.TEXTURE_2D,0,H,gt,Lt,nt);w(P)&&P.mipmapsAutoUpdate===!0&&S(ot),xt.__version=dt.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function Pt(N,P,X){if(P.image.length!==6)return;let ot=ge(N,P),rt=P.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+X);let dt=i.get(rt);if(rt.version!==dt.__version||ot===!0){e.activeTexture(n.TEXTURE0+X);let xt=me.getPrimaries(me.workingColorSpace),it=P.colorSpace===Pn?null:me.getPrimaries(P.colorSpace),nt=P.colorSpace===Pn||xt===it?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let gt=P.isCompressedTexture||P.image[0].isCompressedTexture,Lt=P.image[0]&&P.image[0].isDataTexture,H=[];for(let At=0;At<6;At++)!gt&&!Lt?H[At]=M(P.image[At],!0,s.maxCubemapSize):H[At]=Lt?P.image[At].image:P.image[At],H[At]=Wt(P,H[At]);let tt=H[0],lt=r.convert(P.format,P.colorSpace),ht=r.convert(P.type),Mt=_(P.internalFormat,lt,ht,P.normalized,P.colorSpace),wt=P.isVideoTexture!==!0,$t=dt.__version===void 0||ot===!0,ct=rt.dataReady,re=b(P,tt);ce(n.TEXTURE_CUBE_MAP,P);let Ft;if(P.isDepthTexture){if(Mt=g(P.format===cn,P.type),$t)if(wt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Mt,tt.width,tt.height);else for(let At=0;At<6;At++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Mt,tt.width,tt.height,0,lt,ht,null)}else if(gt){wt&&$t&&e.texStorage2D(n.TEXTURE_CUBE_MAP,re,Mt,tt.width,tt.height);for(let At=0;At<6;At++){Ft=H[At].mipmaps;for(let ae=0;ae<Ft.length;ae++){let Ye=Ft[ae];P.format!==Yi?lt!==null?wt?ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,ae,0,0,Ye.width,Ye.height,lt,Ye.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,ae,Mt,Ye.width,Ye.height,0,Ye.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,ae,0,0,Ye.width,Ye.height,lt,ht,Ye.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,ae,Mt,Ye.width,Ye.height,0,lt,ht,Ye.data)}}}else{if(Ft=P.mipmaps,wt&&$t){Ft.length>0&&re++;let At=te(H[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,re,Mt,At.width,At.height)}for(let At=0;At<6;At++)if(Lt){wt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,H[At].width,H[At].height,lt,ht,H[At].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Mt,H[At].width,H[At].height,0,lt,ht,H[At].data);for(let ae=0;ae<Ft.length;ae++){let Gi=Ft[ae].image[At].image;wt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,ae+1,0,0,Gi.width,Gi.height,lt,ht,Gi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,ae+1,Mt,Gi.width,Gi.height,0,lt,ht,Gi.data)}}else{wt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,lt,ht,H[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Mt,lt,ht,H[At]);for(let ae=0;ae<Ft.length;ae++){let Ye=Ft[ae];wt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,ae+1,0,0,lt,ht,Ye.image[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,ae+1,Mt,lt,ht,Ye.image[At])}}}w(P)&&P.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),dt.__version=rt.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function yt(N,P,X,ot,rt,dt){let xt=r.convert(X.format,X.colorSpace),it=r.convert(X.type),nt=_(X.internalFormat,xt,it,X.normalized,X.colorSpace),gt=i.get(P),Lt=i.get(X);if(Lt.__renderTarget=P,!gt.__hasExternalTextures){let H=Math.max(1,P.width>>dt),tt=Math.max(1,P.height>>dt);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,dt,nt,H,tt,P.depth,0,xt,it,null):e.texImage2D(rt,dt,nt,H,tt,0,xt,it,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),ft(P)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,rt,Lt.__webglTexture,0,we(P)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ot,rt,Lt.__webglTexture,dt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ne(N,P,X){if(n.bindRenderbuffer(n.RENDERBUFFER,N),P.depthBuffer){let ot=P.depthTexture,rt=ot&&ot.isDepthTexture?ot.type:null,dt=g(P.stencilBuffer,rt),xt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ft(P)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we(P),dt,P.width,P.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,we(P),dt,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,dt,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,N)}else{let ot=P.textures;for(let rt=0;rt<ot.length;rt++){let dt=ot[rt],xt=r.convert(dt.format,dt.colorSpace),it=r.convert(dt.type),nt=_(dt.internalFormat,xt,it,dt.normalized,dt.colorSpace);ft(P)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we(P),nt,P.width,P.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,we(P),nt,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,nt,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ot(N,P,X){let ot=P.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=i.get(P.depthTexture);rt.__renderTarget=P;let dt=ot?P.depthTexture.image[0]:P.depthTexture.image;(!rt.__webglTexture||dt.width!==P.width||dt.height!==P.height)&&(dt.width=P.width,dt.height=P.height,P.depthTexture.needsUpdate=!0),ot?Tt(P.depthTexture,0):Et(P.depthTexture,0);let xt=rt.__webglTexture,it=we(P),nt=ot?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,gt=P.depthTexture.format===cn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(P.depthTexture.format===nn)ft(P)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,nt,xt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,gt,nt,xt,0);else if(P.depthTexture.format===cn)ft(P)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,nt,xt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,gt,nt,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function he(N){let P=i.get(N),X=N.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==N.depthTexture){let ot=N.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),ot){let rt=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,ot.removeEventListener("dispose",rt)};ot.addEventListener("dispose",rt),P.__depthDisposeCallback=rt}P.__boundDepthTexture=ot}if(N.depthTexture&&!P.__autoAllocateDepthBuffer)if(X)for(let ot=0;ot<6;ot++)Ot(P.__webglFramebuffer[ot],N,ot);else N.texture.mipmaps.length>0?Ot(P.__webglFramebuffer[0],N,0):Ot(P.__webglFramebuffer,N,0);else if(X){P.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[ot]),P.__webglDepthbuffer[ot]===void 0)P.__webglDepthbuffer[ot]=n.createRenderbuffer(),ne(P.__webglDepthbuffer[ot],N,!1);else{let rt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=P.__webglDepthbuffer[ot];n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,dt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),ne(P.__webglDepthbuffer,N,!1);else{let rt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,dt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function de(N,P,X){let ot=i.get(N);P!==void 0&&yt(ot.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&he(N)}function ve(N){let P=N.texture,X=i.get(N),ot=i.get(P);N.addEventListener("dispose",D),A(N);let rt=N.textures,dt=N.isWebGLCubeRenderTarget===!0,xt=rt.length>1;if(xt||(ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture()),ot.__version=P.version,a.memory.textures++),dt){X.__webglFramebuffer=[];for(let it=0;it<6;it++)if(P.mipmaps.length>0){X.__webglFramebuffer[it]=[];for(let nt=0;nt<P.mipmaps.length;nt++)X.__webglFramebuffer[it][nt]=n.createFramebuffer()}else X.__webglFramebuffer[it]=n.createFramebuffer()}else{if(P.mipmaps.length>0){X.__webglFramebuffer=[];for(let it=0;it<P.mipmaps.length;it++)X.__webglFramebuffer[it]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(xt)for(let it=0,nt=rt.length;it<nt;it++){let gt=i.get(rt[it]);gt.__webglTexture===void 0&&(gt.__webglTexture=n.createTexture(),a.memory.textures++)}if(N.samples>0&&ft(N)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let it=0;it<rt.length;it++){let nt=rt[it];X.__webglColorRenderbuffer[it]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[it]);let gt=r.convert(nt.format,nt.colorSpace),Lt=r.convert(nt.type),H=_(nt.internalFormat,gt,Lt,nt.normalized,nt.colorSpace,N.isXRRenderTarget===!0),tt=we(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,H,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.RENDERBUFFER,X.__webglColorRenderbuffer[it])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),ne(X.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(dt){e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture),ce(n.TEXTURE_CUBE_MAP,P);for(let it=0;it<6;it++)if(P.mipmaps.length>0)for(let nt=0;nt<P.mipmaps.length;nt++)yt(X.__webglFramebuffer[it][nt],N,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,nt);else yt(X.__webglFramebuffer[it],N,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);w(P)?S(n.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let it=0,nt=rt.length;it<nt;it++){let gt=rt[it],Lt=i.get(gt),H=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(H=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(H,Lt.__webglTexture),ce(H,gt),yt(X.__webglFramebuffer,N,gt,n.COLOR_ATTACHMENT0+it,H,0),w(gt)&&S(H)}e.unbindTexture()}else{let it=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(it=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(it,ot.__webglTexture),ce(it,P),P.mipmaps.length>0)for(let nt=0;nt<P.mipmaps.length;nt++)yt(X.__webglFramebuffer[nt],N,P,n.COLOR_ATTACHMENT0,it,nt);else yt(X.__webglFramebuffer,N,P,n.COLOR_ATTACHMENT0,it,0);w(P)?S(it):P.mipmaps.length>0&&n.texParameteri(it,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&he(N)}function V(N){let P=N.textures;for(let X=0,ot=P.length;X<ot;X++){let rt=P[X];if(w(rt)&&rt.mipmapsAutoUpdate===!0){let dt=y(N),xt=i.get(rt).__webglTexture;e.bindTexture(dt,xt),S(dt),e.unbindTexture()}}}let $e=[];function ue(N){if(N.samples>0){if(ft(N)===!1){let P=N.textures,X=N.width,ot=N.height,rt=n.COLOR_BUFFER_BIT,dt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=i.get(N),it=P.length>1;if(it)for(let gt=0;gt<P.length;gt++)e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let gt=0;gt<P.length;gt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),it){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xt.__webglColorRenderbuffer[gt]);let Lt=i.get(P[gt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Lt,0)}n.blitFramebuffer(0,0,X,ot,0,0,X,ot,rt,n.NEAREST),l===!0&&($e.length=0,$e.push(n.COLOR_ATTACHMENT0+gt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&$e.push(dt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$e))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),it)for(let gt=0;gt<P.length;gt++){e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,xt.__webglColorRenderbuffer[gt]);let Lt=i.get(P[gt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,Lt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let P=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function we(N){return Math.min(s.maxSamples,N.samples)}function ft(N){let P=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Ge(N){let P=a.render.frame;h.get(N)!==P&&(h.set(N,P),N.update())}function Wt(N,P){let X=N.colorSpace,ot=N.format,rt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||X!==Ar&&X!==Pn&&(me.getTransfer(X)===Ee?(ot!==Yi||rt!==wi)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",X)),P}function te(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Jt,this.resetTextureUnits=j,this.getTextureUnits=pt,this.setTextureUnits=Ct,this.setTexture2D=Et,this.setTexture2DArray=It,this.setTexture3D=zt,this.setTextureCube=Tt,this.rebindTextures=de,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=ft,this.dispose=z}function c1(n,t){function e(i,s=Pn){let r,a=me.getTransfer(s);if(i===wi)return n.UNSIGNED_BYTE;if(i===Jo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ko)return n.UNSIGNED_SHORT_5_5_5_1;if(i===bh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Sh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===yh)return n.BYTE;if(i===Mh)return n.SHORT;if(i===ir)return n.UNSIGNED_SHORT;if(i===Zo)return n.INT;if(i===$i)return n.UNSIGNED_INT;if(i===Fi)return n.FLOAT;if(i===ke)return n.HALF_FLOAT;if(i===Eh)return n.ALPHA;if(i===Th)return n.RGB;if(i===Yi)return n.RGBA;if(i===nn)return n.DEPTH_COMPONENT;if(i===cn)return n.DEPTH_STENCIL;if(i===Qo)return n.RED;if(i===jo)return n.RED_INTEGER;if(i===Zn)return n.RG;if(i===tl)return n.RG_INTEGER;if(i===el)return n.RGBA_INTEGER;if(i===ra||i===aa||i===oa||i===la)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===il||i===nl||i===sl||i===rl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===al||i===ol||i===ll||i===cl||i===hl||i===ca||i===ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===al||i===ol)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ll)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===cl)return r.COMPRESSED_R11_EAC;if(i===hl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ca)return r.COMPRESSED_RG11_EAC;if(i===ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===fl||i===dl||i===pl||i===ml||i===gl||i===xl||i===vl||i===_l||i===yl||i===Ml||i===bl||i===Sl||i===El||i===Tl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===fl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ml)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_l)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ml)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===El)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Tl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wl||i===Al||i===Rl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===wl)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Cl||i===Pl||i===ha||i===Il)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Cl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ys?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var h1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u1=`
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

}`,Kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new kr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ye({vertexShader:h1,fragmentShader:u1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Vt(new si(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qh=class extends sn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,m=null,v=null,d=typeof XRWebGLBinding<"u",p=new Kh,x={},M=e.getContextAttributes(),w=null,S=null,y=[],_=[],g=new st,b=null,A=null,C=new Qe;C.viewport=new Te;let O=new Qe;O.viewport=new Te;let D=[C,O],U=new Xo,F=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let Et=y[et];return Et===void 0&&(Et=new Ys,y[et]=Et),Et.getTargetRaySpace()},this.getControllerGrip=function(et){let Et=y[et];return Et===void 0&&(Et=new Ys,y[et]=Et),Et.getGripSpace()},this.getHand=function(et){let Et=y[et];return Et===void 0&&(Et=new Ys,y[et]=Et),Et.getHandSpace()};function k(et){let Et=_.indexOf(et.inputSource);if(Et===-1)return;let It=y[Et];It!==void 0&&(It.update(et.inputSource,et.frame,c||a),It.dispatchEvent({type:et.type,data:et.inputSource}))}function W(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",K);for(let et=0;et<y.length;et++){let Et=_[et];Et!==null&&(_[et]=null,y[et].disconnect(Et))}F=null,z=null,p.reset();for(let et in x)delete x[et];if(t.setRenderTarget(w),m=null,f=null,u=null,s=null,S=null,Jt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),A!==null){let et=A.camera;et.fov=A.fov,et.zoom=A.zoom,et.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,i.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,i.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u===null&&d&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",W),s.addEventListener("inputsourceschange",K),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),d&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,zt=null,Tt=null;M.depth&&(Tt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=M.stencil?cn:nn,zt=M.stencil?ys:$i);let Ht={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ht),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new Ce(f.textureWidth,f.textureHeight,{format:Yi,type:wi,depthTexture:new En(f.textureWidth,f.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let It={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,It),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new Ce(m.framebufferWidth,m.framebufferHeight,{format:Yi,type:wi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Jt.setContext(s),Jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K(et){for(let Et=0;Et<et.removed.length;Et++){let It=et.removed[Et],zt=_.indexOf(It);zt>=0&&(_[zt]=null,y[zt].disconnect(It))}for(let Et=0;Et<et.added.length;Et++){let It=et.added[Et],zt=_.indexOf(It);if(zt===-1){for(let Ht=0;Ht<y.length;Ht++)if(Ht>=_.length){_.push(It),zt=Ht;break}else if(_[Ht]===null){_[Ht]=It,zt=Ht;break}if(zt===-1)break}let Tt=y[zt];Tt&&Tt.connect(It)}}function q(et,Et){Et===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(Et.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let Et=et.near,It=et.far;p.texture!==null&&(p.depthNear>0&&(Et=p.depthNear),p.depthFar>0&&(It=p.depthFar)),U.near=O.near=C.near=Et,U.far=O.far=C.far=It,(F!==U.near||z!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),F=U.near,z=U.far),U.layers.mask=et.layers.mask|6,C.layers.mask=U.layers.mask&-5,O.layers.mask=U.layers.mask&-3;let zt=et.parent,Tt=U.cameras;q(U,zt);for(let Ht=0;Ht<Tt.length;Ht++)q(Tt[Ht],zt);U.projectionMatrix.copy(C.projectionMatrix),U.projectionMatrixInverse.copy(C.projectionMatrixInverse),A===null&&et.isPerspectiveCamera&&(A={camera:et,fov:et.fov,zoom:et.zoom}),j(et,U,zt)};function j(et,Et,It){It===null?et.matrix.copy(Et.matrixWorld):(et.matrix.copy(It.matrixWorld),et.matrix.invert(),et.matrix.multiply(Et.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(Et.projectionMatrix),et.projectionMatrixInverse.copy(Et.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=vo*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(et){l=et,f!==null&&(f.fixedFoveation=et),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=et)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(et){return x[et]};let pt=null;function Ct(et,Et){if(h=Et.getViewerPose(c||a),v=Et,h!==null){let It=h.views;m!==null&&(t.setRenderTargetFramebuffer(S,m.framebuffer),t.setRenderTarget(S));let zt=!1;It.length!==U.cameras.length&&(U.cameras.length=0,zt=!0);for(let kt=0;kt<It.length;kt++){let ce=It[kt],ge=null;if(m!==null)ge=m.getViewport(ce);else{let mt=u.getViewSubImage(f,ce);ge=mt.viewport,kt===0&&(t.setRenderTargetTextures(S,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(S))}let at=D[kt];at===void 0&&(at=new Qe,at.layers.enable(kt),at.viewport=new Te,D[kt]=at),at.matrix.fromArray(ce.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(ce.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(ge.x,ge.y,ge.width,ge.height),kt===0&&(U.matrix.copy(at.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),zt===!0&&U.cameras.push(at)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){u=i.getBinding();let kt=u.getDepthInformation(It[0]);kt&&kt.isValid&&kt.texture&&p.init(kt,s.renderState)}if(Tt&&Tt.includes("camera-access")&&d){t.state.unbindTexture(),u=i.getBinding();for(let kt=0;kt<It.length;kt++){let ce=It[kt].camera;if(ce){let ge=x[ce];ge||(ge=new kr,x[ce]=ge);let at=u.getCameraImage(ce);ge.sourceTexture=at}}}}for(let It=0;It<y.length;It++){let zt=_[It],Tt=y[It];zt!==null&&Tt!==void 0&&Tt.update(zt,Et,c||a)}pt&&pt(et,Et),Et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Et}),v=null}let Jt=new Ed;Jt.setAnimationLoop(Ct),this.setAnimationLoop=function(et){pt=et},this.dispose=function(){}}},f1=new le,Nd=new Qt;Nd.set(-1,0,0,0,1,0,0,0,1);function d1(n,t){function e(p,x){p.matrixAutoUpdate===!0&&p.updateMatrix(),x.value.copy(p.matrix)}function i(p,x){x.color.getRGB(p.fogColor.value,Dh(n)),x.isFog?(p.fogNear.value=x.near,p.fogFar.value=x.far):x.isFogExp2&&(p.fogDensity.value=x.density)}function s(p,x,M,w,S){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(p,x):x.isMeshLambertMaterial?(r(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(p,x),u(p,x)):x.isMeshPhongMaterial?(r(p,x),h(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(p,x),f(p,x),x.isMeshPhysicalMaterial&&m(p,x,S)):x.isMeshMatcapMaterial?(r(p,x),v(p,x)):x.isMeshDepthMaterial?r(p,x):x.isMeshDistanceMaterial?(r(p,x),d(p,x)):x.isMeshNormalMaterial?r(p,x):x.isLineBasicMaterial?(a(p,x),x.isLineDashedMaterial&&o(p,x)):x.isPointsMaterial?l(p,x,M,w):x.isSpriteMaterial?c(p,x):x.isShadowMaterial?(p.color.value.copy(x.color),p.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(p,x){p.opacity.value=x.opacity,x.color&&p.diffuse.value.copy(x.color),x.emissive&&p.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(p.map.value=x.map,e(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.bumpMap&&(p.bumpMap.value=x.bumpMap,e(x.bumpMap,p.bumpMapTransform),p.bumpScale.value=x.bumpScale,x.side===li&&(p.bumpScale.value*=-1)),x.normalMap&&(p.normalMap.value=x.normalMap,e(x.normalMap,p.normalMapTransform),p.normalScale.value.copy(x.normalScale),x.side===li&&p.normalScale.value.negate()),x.displacementMap&&(p.displacementMap.value=x.displacementMap,e(x.displacementMap,p.displacementMapTransform),p.displacementScale.value=x.displacementScale,p.displacementBias.value=x.displacementBias),x.emissiveMap&&(p.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,p.emissiveMapTransform)),x.specularMap&&(p.specularMap.value=x.specularMap,e(x.specularMap,p.specularMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest);let M=t.get(x),w=M.envMap,S=M.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(f1.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Nd),p.reflectivity.value=x.reflectivity,p.ior.value=x.ior,p.refractionRatio.value=x.refractionRatio),x.lightMap&&(p.lightMap.value=x.lightMap,p.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,p.lightMapTransform)),x.aoMap&&(p.aoMap.value=x.aoMap,p.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,p.aoMapTransform))}function a(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,x.map&&(p.map.value=x.map,e(x.map,p.mapTransform))}function o(p,x){p.dashSize.value=x.dashSize,p.totalSize.value=x.dashSize+x.gapSize,p.scale.value=x.scale}function l(p,x,M,w){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.size.value=x.size*M,p.scale.value=w*.5,x.map&&(p.map.value=x.map,e(x.map,p.uvTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function c(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.rotation.value=x.rotation,x.map&&(p.map.value=x.map,e(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function h(p,x){p.specular.value.copy(x.specular),p.shininess.value=Math.max(x.shininess,1e-4)}function u(p,x){x.gradientMap&&(p.gradientMap.value=x.gradientMap)}function f(p,x){p.metalness.value=x.metalness,x.metalnessMap&&(p.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,p.metalnessMapTransform)),p.roughness.value=x.roughness,x.roughnessMap&&(p.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,p.roughnessMapTransform)),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)}function m(p,x,M){p.ior.value=x.ior,x.diffuseRoughness>0&&(p.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),x.sheen>0&&(p.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),p.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(p.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,p.sheenColorMapTransform)),x.sheenRoughnessMap&&(p.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,p.sheenRoughnessMapTransform))),x.clearcoat>0&&(p.clearcoat.value=x.clearcoat,p.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(p.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,p.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(p.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===li&&p.clearcoatNormalScale.value.negate())),x.dispersion>0&&(p.dispersion.value=x.dispersion),x.retroreflectivity>0&&(p.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(p.iridescence.value=x.iridescence,p.iridescenceIOR.value=x.iridescenceIOR,p.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(p.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,p.iridescenceMapTransform)),x.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),x.transmission>0&&(p.transmission.value=x.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(p.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,p.transmissionMapTransform)),p.thickness.value=x.thickness,x.thicknessMap&&(p.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=x.attenuationDistance,p.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(p.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(p.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=x.specularIntensity,p.specularColor.value.copy(x.specularColor),x.specularColorMap&&(p.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,p.specularColorMapTransform)),x.specularIntensityMap&&(p.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,x){x.matcap&&(p.matcap.value=x.matcap)}function d(p,x){let M=t.get(x).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function p1(n,t,e,i){let s={},r={};function a(M,w){let S=w.program;i.uniformBlockBinding(M,S,s[M.id])}function o(M,w){let S=s[M.id];S===void 0&&(v(M),S=l(M),s[M.id]=S,M.addEventListener("dispose",p));let y=w.program;i.updateUBOMapping(M,y);let _=t.render.frame;r[M.id]!==_&&(c(M),r[M.id]=_)}function l(M){let w=n.createBuffer(),S=M.__size,y=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,S,y),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(M){let w=s[M.id],S=M.uniforms,y=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let _=0,g=S.length;_<g;_++){let b=S[_];if(Array.isArray(b))for(let A=0,C=b.length;A<C;A++)h(b[A],_,A,y);else h(b,_,0,y)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,w,S,y){if(f(M,w,S,y)===!0){let _=M.__offset,g=M.value;if(Array.isArray(g)){let b=0;for(let A=0;A<g.length;A++){let C=g[A],O=d(C,!0);u(C,M.__data,b),b+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,M.__data)}}function u(M,w,S){typeof M=="number"||typeof M=="boolean"?w[S]=M:M.isMatrix3?(w[S]=M.elements[0],w[S+1]=M.elements[1],w[S+2]=M.elements[2],w[S+3]=0,w[S+4]=M.elements[3],w[S+5]=M.elements[4],w[S+6]=M.elements[5],w[S+7]=0,w[S+8]=M.elements[6],w[S+9]=M.elements[7],w[S+10]=M.elements[8],w[S+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-S),S):M.toArray(w,S)}function f(M,w,S,y){let _=M.value,g=w+"_"+S;if(Array.isArray(_)){y[g]===void 0&&(y[g]=[]);let b=y[g],A=!1;for(let C=0;C<_.length;C++)m(_[C],b,C)===!0&&(A=!0);return A}return m(_,y,g)}function m(M,w,S){if(w[S]===void 0)return typeof M=="number"||typeof M=="boolean"?w[S]=M:ArrayBuffer.isView(M)?w[S]=M.slice():w[S]=M.clone(),!0;{let y=w[S];if(typeof M=="number"||typeof M=="boolean"){if(y!==M)return w[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(y.equals(M)===!1)return y.copy(M),!0}}return!1}function v(M){let w=M.uniforms,S=0,y=16;for(let g=0,b=w.length;g<b;g++){let A=Array.isArray(w[g])?w[g]:[w[g]];for(let C=0,O=A.length;C<O;C++){let D=A[C],U=Array.isArray(D.value)?D.value:[D.value],F=Array.isArray(w[g])||Array.isArray(D.value),z=S;for(let W=0,K=U.length;W<K;W++){let q=U[W],j=d(q,F),pt=S%y,Ct=pt%j.boundary,Jt=pt+Ct;S+=Ct,Jt!==0&&y-Jt<j.storage&&(S+=y-Jt),W===0&&(z=S),S+=j.storage}let k=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new k((S-z)/Float32Array.BYTES_PER_ELEMENT),D.__offset=z}}let _=S%y;return _>0&&(S+=y-_),M.__size=S,M.__cache={},this}function d(M,w){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(M){let w=M.target;w.removeEventListener("dispose",p),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function x(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:x}}var m1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),un=null;function g1(){return un===null&&(un=new us(m1,16,16,Zn,ke),un.name="DFG_LUT",un.minFilter=oi,un.magFilter=oi,un.wrapS=en,un.wrapT=en,un.generateMipmaps=!1,un.needsUpdate=!0),un}var zl=class{constructor(t={}){let{canvas:e=kf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:m=wi}=t;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=a;let d=m,p=new Set([el,tl,jo]),x=new Set([wi,$i,ir,ys,Jo,Ko]),M=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,_=null,g=[],b=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,O=!1,D=null,U=null,F=null,z=null;this._outputColorSpace=pi;let k=0,W=0,K=null,q=-1,j=null,pt=new Te,Ct=new Te,Jt=null,et=new bt(0),Et=0,It=e.width,zt=e.height,Tt=1,Ht=null,Le=null,kt=new Te(0,0,It,zt),ce=new Te(0,0,It,zt),ge=!1,at=new kn,mt=new So,ut=!1,Pt=!1,yt=new le,ne=new B,Ot=new Te,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function ve(){return K===null?Tt:1}let V=i;function $e(I,G){return e.getContext(I,G)}let ue,we,ft,Ge,Wt,te,N,P,X,ot,rt,dt,xt,it,nt,gt,Lt,H,tt,lt,ht,Mt,wt;try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",re,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",At,!1),V===null){let G="webgl2";if(V=$e(G,I),V===null)throw $e(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(I){throw e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",At,!1),qt("WebGLRenderer: "+I.message),I}function $t(){ue=new Ax(V),ue.init(),ht=new c1(V,ue),we=new gx(V,ue,t,ht),ft=new o1(V,ue),we.reversedDepthBuffer&&f&&ft.buffers.depth.setReversed(!0),U=V.createFramebuffer(),F=V.createFramebuffer(),z=V.createFramebuffer(),Ge=new Px(V),Wt=new $v,te=new l1(V,ue,ft,Wt,we,ht,Ge),N=new wx(C),P=new Rm(V),Mt=new px(V,P),X=new Rx(V,P,Ge,Mt),ot=new Lx(V,X,P,Mt,Ge),H=new Ix(V,we,te),nt=new xx(Wt),rt=new Xv(C,N,ue,we,Mt,nt),dt=new d1(C,Wt),xt=new Zv,it=new e1(ue),Lt=new dx(C,N,ft,ot,v,l),gt=new a1(C,ot,we),wt=new p1(V,Ge,we,ft),tt=new mx(V,ue,Ge),lt=new Cx(V,ue,Ge),Ge.programs=rt.programs,C.capabilities=we,C.extensions=ue,C.properties=Wt,C.renderLists=xt,C.shadowMap=gt,C.state=ft,C.info=Ge}d!==wi&&(A=new Nx(d,e.width,e.height,o,s,r));let ct=new Qh(C,V);this.xr=ct,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let I=ue.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ue.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Tt},this.setPixelRatio=function(I){I===void 0||I===Tt||(Tt=I,this.setSize(It,zt,!1))},this.getSize=function(I){return I.set(It,zt)},this.setSize=function(I,G,J=!0){if(ct.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}It=I,zt=G,e.width=Math.floor(I*Tt),e.height=Math.floor(G*Tt),J===!0&&(e.style.width=I+"px",e.style.height=G+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,I,G)},this.getDrawingBufferSize=function(I){return I.set(It*Tt,zt*Tt).floor()},this.setDrawingBufferSize=function(I,G,J){It=I,zt=G,Tt=J,e.width=Math.floor(I*J),e.height=Math.floor(G*J),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,I,G)},this.setEffects=function(I){if(d===wi){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let G=0;G<I.length;G++)if(I[G].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(pt)},this.getViewport=function(I){return I.copy(kt)},this.setViewport=function(I,G,J,Y){I.isVector4?kt.set(I.x,I.y,I.z,I.w):kt.set(I,G,J,Y),ft.viewport(pt.copy(kt).multiplyScalar(ve()).round())},this.getScissor=function(I){return I.copy(ce)},this.setScissor=function(I,G,J,Y){I.isVector4?ce.set(I.x,I.y,I.z,I.w):ce.set(I,G,J,Y),ft.scissor(Ct.copy(ce).multiplyScalar(ve()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(I){ft.setScissorTest(ge=I)},this.setOpaqueSort=function(I){Ht=I},this.setTransparentSort=function(I){Le=I},this.getClearColor=function(I){return I.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(I=!0,G=!0,J=!0){let Y=0;if(I){let Z=!1;if(K!==null){let vt=K.texture.format;Z=p.has(vt)}if(Z){let vt=K.texture.type,Dt=x.has(vt),_t=Lt.getClearColor(),Rt=Lt.getClearAlpha(),Bt=_t.r,Kt=_t.g,pe=_t.b;Dt?(M[0]=Bt,M[1]=Kt,M[2]=pe,M[3]=Rt,V.clearBufferuiv(V.COLOR,0,M)):(w[0]=Bt,w[1]=Kt,w[2]=pe,w[3]=Rt,V.clearBufferiv(V.COLOR,0,w))}else Y|=V.COLOR_BUFFER_BIT}G&&(Y|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Y|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&V.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),D=I},this.dispose=function(){e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",At,!1),A!==null&&A.dispose(),Lt.dispose(),xt.dispose(),it.dispose(),te.dispose(),Wt.dispose(),N.dispose(),ot.dispose(),X.dispose(),Mt.dispose(),wt.dispose(),rt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",mu),ct.removeEventListener("sessionend",gu),is.stop()};function re(I){I.preventDefault(),Pr("WebGLRenderer: Context Lost."),O=!0}function Ft(){Pr("WebGLRenderer: Context Restored."),O=!1;let I=Ge.autoReset,G=gt.enabled,J=gt.autoUpdate,Y=gt.needsUpdate,Z=gt.type;$t(),Ge.autoReset=I,gt.enabled=G,gt.autoUpdate=J,gt.needsUpdate=Y,gt.type=Z}function At(I){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ae(I){let G=I.target;G.removeEventListener("dispose",ae),Ye(G)}function Ye(I){Gi(I),Wt.remove(I)}function Gi(I){let G=Wt.get(I).programs;G!==void 0&&(G.forEach(function(J){rt.releaseProgram(J)}),(I.isShaderMaterial||I.isNodeMaterial)&&rt.releaseShaderCache(I))}this.renderBufferDirect=function(I,G,J,Y,Z,vt){G===null&&(G=he);let Dt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,_t=pp(I,G,J,Y,Z);ft.setMaterial(Y,Dt);let Rt=J.index,Bt=1;if(Y.wireframe===!0){if(Rt=X.getWireframeAttribute(J),Rt===void 0)return;Bt=2}let Kt=J.drawRange,pe=J.attributes.position,Ut=Kt.start*Bt,fe=(Kt.start+Kt.count)*Bt;vt!==null&&(Ut=Math.max(Ut,vt.start*Bt),fe=Math.min(fe,(vt.start+vt.count)*Bt)),Rt!==null?(Ut=Math.max(Ut,0),fe=Math.min(fe,Rt.count)):pe!=null&&(Ut=Math.max(Ut,0),fe=Math.min(fe,pe.count));let Ve=fe-Ut;if(Ve<0||Ve===1/0)return;Mt.setup(Z,Y,_t,J,Rt);let Re,Ae=tt;if(Rt!==null&&(Re=P.get(Rt),Ae=lt,Ae.setIndex(Re)),Z.isMesh)Y.wireframe===!0?(ft.setLineWidth(Y.wireframeLinewidth*ve()),Ae.setMode(V.LINES)):Ae.setMode(V.TRIANGLES);else if(Z.isLine){let hi=Y.linewidth;hi===void 0&&(hi=1),ft.setLineWidth(hi*ve()),Z.isLineSegments?Ae.setMode(V.LINES):Z.isLineLoop?Ae.setMode(V.LINE_LOOP):Ae.setMode(V.LINE_STRIP)}else Z.isPoints?Ae.setMode(V.POINTS):Z.isSprite&&Ae.setMode(V.TRIANGLES);if(Z.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))Ae.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let hi=Z._multiDrawStarts,Nt=Z._multiDrawCounts,vi=Z._multiDrawCount,be=Rt?P.get(Rt).bytesPerElement:1,ns=Wt.get(Y).currentProgram.getUniforms();for(let ui=0;ui<vi;ui++)ns.setValue(V,"_gl_DrawID",ui),Ae.render(hi[ui]/be,Nt[ui])}else if(Z.isInstancedMesh)Ae.renderInstances(Ut,Ve,Z.count);else if(J.isInstancedBufferGeometry){let hi=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Nt=Math.min(J.instanceCount,hi);Ae.renderInstances(Ut,Ve,Nt)}else Ae.render(Ut,Ve)};function pu(I,G,J,Y){D!==null&&I.isNodeMaterial&&D.setObject(Y,I),ut===!0&&nt.setState(I,J,!1),I.transparent===!0&&I.side===ri&&I.forceSinglePass===!1?(I.side=li,I.needsUpdate=!0,dr(I,G,Y),I.side=on,I.needsUpdate=!0,dr(I,G,Y),I.side=ri):dr(I,G,Y)}this.compile=function(I,G,J=null){J===null&&(J=I),D!==null&&D.renderStart(I,G,J),_=it.get(J),_.init(G),b.push(_),J.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(_.pushLight(Z),Z.castShadow&&_.pushShadow(Z))}),I!==J&&I.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(_.pushLight(Z),Z.castShadow&&_.pushShadow(Z))}),_.setupLights(),D!==null&&D.updateLights(_.state.lightsArray),Pt=this.localClippingEnabled,ut=nt.init(this.clippingPlanes,Pt),ut===!0&&nt.setGlobalState(this.clippingPlanes,G),D!==null&&gt.render(_.state.shadowsArray,J,G);let Y=new Set;return I.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let vt=Z.material;if(vt)if(Array.isArray(vt))for(let Dt=0;Dt<vt.length;Dt++){let _t=vt[Dt];pu(_t,J,G,Z),Y.add(_t)}else pu(vt,J,G,Z),Y.add(vt)}),_=b.pop(),D!==null&&D.renderEnd(),Y},this.compileAsync=function(I,G,J=null){let Y=this.compile(I,G,J);return new Promise(Z=>{function vt(){if(Y.forEach(function(Dt){let Rt=Wt.get(Dt).currentProgram;(Rt===void 0||Rt.isReady())&&Y.delete(Dt)}),Y.size===0){Z(I);return}setTimeout(vt,10)}ue.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let vc=null;function fp(I){vc&&vc(I)}function mu(){is.stop()}function gu(){is.start()}let is=new Ed;is.setAnimationLoop(fp),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(I){vc=I,ct.setAnimationLoop(I),I===null?is.stop():is.start()},ct.addEventListener("sessionstart",mu),ct.addEventListener("sessionend",gu),this.render=function(I,G){if(G!==void 0&&G.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;D!==null&&D.renderStart(I,G);let J=ct.enabled===!0&&ct.isPresenting===!0,Y=A!==null&&(K===null||J)&&A.begin(C,K);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(G),G=ct.getCamera()),I.isScene===!0&&I.onBeforeRender(C,I,G,K),_=it.get(I,b.length),_.init(G),_.state.textureUnits=te.getTextureUnits(),b.push(_),yt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?mt.setFromArrayCamera(G):at.setFromProjectionMatrix(yt,zi,G.reversedDepth),Pt=this.localClippingEnabled,ut=nt.init(this.clippingPlanes,Pt),y=xt.get(I,g.length),y.init(),g.push(y),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Dt=C.xr.getDepthSensingMesh();Dt!==null&&_c(Dt,G,-1/0,C.sortObjects)}_c(I,G,0,C.sortObjects),y.finish(),D!==null&&D.updateLights(_.state.lightsArray),C.sortObjects===!0&&y.sort(Ht,Le),de=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,de&&Lt.addToRenderList(y,I),this.info.autoReset===!0&&this.info.reset(),ut===!0&&nt.beginShadows();let Z=_.state.shadowsArray;if(gt.render(Z,I,G),ut===!0&&nt.endShadows(),(Y&&A.hasRenderPass())===!1){let Dt=y.opaque,_t=y.transmissive;if(_.setupLights(),G.isArrayCamera){let Rt=G.cameras;if(_t.length>0)for(let Bt=0,Kt=Rt.length;Bt<Kt;Bt++){let pe=Rt[Bt];vu(Dt,_t,I,pe)}de&&Lt.render(I);for(let Bt=0,Kt=Rt.length;Bt<Kt;Bt++){let pe=Rt[Bt];xu(y,I,pe,pe.viewport)}}else _t.length>0&&vu(Dt,_t,I,G),de&&Lt.render(I),xu(y,I,G)}K!==null&&W===0&&(te.updateMultisampleRenderTarget(K),te.updateRenderTargetMipmap(K)),Y&&A.end(C),I.isScene===!0&&I.onAfterRender(C,I,G),Mt.resetDefaultState(),q=-1,j=null,b.pop(),b.length>0?(_=b[b.length-1],te.setTextureUnits(_.state.textureUnits),ut===!0&&nt.setGlobalState(C.clippingPlanes,_.state.camera)):_=null,g.pop(),g.length>0?y=g[g.length-1]:y=null,D!==null&&D.renderEnd()};function _c(I,G,J,Y){if(I.visible===!1)return;if(I.layers.test(G.layers)){if(I.isGroup)J=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(G);else if(I.isLight)_.pushLight(I),I.castShadow&&_.pushShadow(I);else if(I.isSprite){let Dt=G.isArrayCamera?mt:at;if(!I.frustumCulled||I.intersectsFrustum(Dt)){Y&&Ot.setFromMatrixPosition(I.matrixWorld).applyMatrix4(yt);let _t=ot.update(I),Rt=I.material;Rt.visible&&y.push(I,_t,Rt,J,Ot.z,null,G)}}else if(I.isMesh||I.isLine||I.isPoints){let Dt=G.isArrayCamera?mt:at;if(!I.frustumCulled||I.intersectsFrustum(Dt)){let _t=ot.update(I),Rt=I.material;if(Y&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ot.copy(I.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Ot.copy(_t.boundingSphere.center)),Ot.applyMatrix4(I.matrixWorld).applyMatrix4(yt)),Array.isArray(Rt)){let Bt=_t.groups;for(let Kt=0,pe=Bt.length;Kt<pe;Kt++){let Ut=Bt[Kt],fe=Rt[Ut.materialIndex];fe&&fe.visible&&y.push(I,_t,fe,J,Ot.z,Ut,G)}}else Rt.visible&&y.push(I,_t,Rt,J,Ot.z,null,G)}}}let vt=I.children;for(let Dt=0,_t=vt.length;Dt<_t;Dt++)_c(vt[Dt],G,J,Y)}function xu(I,G,J,Y){let{opaque:Z,transmissive:vt,transparent:Dt}=I;_.setupLightsView(J),ut===!0&&nt.setGlobalState(C.clippingPlanes,J),Y&&ft.viewport(pt.copy(Y)),Z.length>0&&Ta(Z,G,J),vt.length>0&&Ta(vt,G,J),Dt.length>0&&Ta(Dt,G,J),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function vu(I,G,J,Y){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[Y.id]===void 0){let Ut=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[Y.id]=new Ce(1,1,{generateMipmaps:!0,type:Ut?ke:wi,minFilter:Cn,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let vt=_.state.transmissionRenderTarget[Y.id],Dt=Y.viewport||pt;vt.setSize(Dt.z*C.transmissionResolutionScale,Dt.w*C.transmissionResolutionScale);let _t=C.getRenderTarget(),Rt=C.getActiveCubeFace(),Bt=C.getActiveMipmapLevel();C.setRenderTarget(vt),C.getClearColor(et),Et=C.getClearAlpha(),Et<1&&C.setClearColor(16777215,.5),C.clear(),de&&Lt.render(J);let Kt=C.toneMapping;C.toneMapping=Ti;let pe=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),_.setupLightsView(Y),ut===!0&&nt.setGlobalState(C.clippingPlanes,Y),Ta(I,J,Y),te.updateMultisampleRenderTarget(vt),te.updateRenderTargetMipmap(vt),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let fe=0,Ve=G.length;fe<Ve;fe++){let Re=G[fe],{object:Ae,geometry:hi,material:Nt,group:vi}=Re;if(Nt.side===ri&&Ae.layers.test(Y.layers)){let be=Nt.side;Nt.side=li,Nt.needsUpdate=!0,_u(Ae,J,Y,hi,Nt,vi),Nt.side=be,Nt.needsUpdate=!0,Ut=!0}}Ut===!0&&(te.updateMultisampleRenderTarget(vt),te.updateRenderTargetMipmap(vt))}C.setRenderTarget(_t,Rt,Bt),C.setClearColor(et,Et),pe!==void 0&&(Y.viewport=pe),C.toneMapping=Kt}function Ta(I,G,J){let Y=G.isScene===!0?G.overrideMaterial:null;for(let Z=0,vt=I.length;Z<vt;Z++){let Dt=I[Z],{object:_t,geometry:Rt,group:Bt}=Dt,Kt=Dt.material;Kt.allowOverride===!0&&Y!==null&&(Kt=Y),_t.layers.test(J.layers)&&_u(_t,G,J,Rt,Kt,Bt)}}function _u(I,G,J,Y,Z,vt){D!==null&&Z.isNodeMaterial&&D.setObject(I,Z),I.onBeforeRender(C,G,J,Y,Z,vt),I.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Z.onBeforeRender(C,G,J,Y,I,vt),Z.transparent===!0&&Z.side===ri&&Z.forceSinglePass===!1?(Z.side=li,Z.needsUpdate=!0,C.renderBufferDirect(J,G,Y,Z,I,vt),Z.side=on,Z.needsUpdate=!0,C.renderBufferDirect(J,G,Y,Z,I,vt),Z.side=ri):C.renderBufferDirect(J,G,Y,Z,I,vt),I.onAfterRender(C,G,J,Y,Z,vt)}function yu(I){let G=0;for(let J of I)J.texture!==null&&G++;return G}function dr(I,G,J){G.isScene!==!0&&(G=he);let Y=Wt.get(I),Z=_.state.lights,vt=_.state.shadowsArray,Dt=Z.state.version,_t=rt.getParameters(I,Z.state,vt,G,J,_.state.lightProbeGridArray),Rt=rt.getProgramCacheKey(_t),Bt=Y.programs;Y.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?G.environment:null,Y.fog=G.fog;let Kt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;Y.envMap=N.get(I.envMap||Y.environment,Kt),Y.envMapRotation=Y.environment!==null&&I.envMap===null?G.environmentRotation:I.envMapRotation,Bt===void 0&&(I.addEventListener("dispose",ae),Bt=new Map,Y.programs=Bt,Y.programVariants=new Map);let pe=Bt.get(Rt);if(pe!==void 0){if(Y.currentProgram===pe&&Y.lightsStateVersion===Dt)return bu(I,_t),pe}else _t.uniforms=rt.getUniforms(I),D!==null&&I.isNodeMaterial&&D.build(I,J,_t),I.onBeforeCompile(_t,C),pe=rt.acquireProgram(_t,Rt),Bt.set(Rt,pe),Y.uniforms=_t.uniforms;let Ut=Y.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ut.clippingPlanes=nt.uniform),bu(I,_t),Y.needsLights=gp(I),Y.lightsStateVersion=Dt,Y.needsLights&&(Ut.ambientLightColor.value=Z.state.ambient,Ut.sunLights.value=Z.state.sun,Ut.sunLightShadows.value=Z.state.sunShadow,Ut.directionalLights.value=Z.state.directional,Ut.directionalLightShadows.value=Z.state.directionalShadow,Ut.spotLights.value=Z.state.spot,Ut.spotLightShadows.value=Z.state.spotShadow,Ut.rectAreaLights.value=Z.state.rectArea,Ut.ltc_1.value=Z.state.rectAreaLTC1,Ut.ltc_2.value=Z.state.rectAreaLTC2,Ut.pointLights.value=Z.state.point,Ut.pointLightShadows.value=Z.state.pointShadow,Ut.hemisphereLights.value=Z.state.hemi,Ut.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ut.sunShadowCascade.value=Z.state.sunShadowCascade,Ut.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ut.spotLightMatrix.value=Z.state.spotLightMatrix,Ut.spotLightMap.value=Z.state.spotLightMap,Ut.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=yu(_.state.lightProbeGridArray),Y.currentProgram=pe,Y.uniformsList=null,pe}function dp(I,G,J,Y,Z){let vt=Wt.get(I),Dt=vt.currentProgram.id+","+Y+","+Z,_t=vt.programVariants.get(Dt);return _t===void 0?(_t=dr(I,G,J),vt.programVariants.set(Dt,_t)):(vt.currentProgram=_t,vt.uniformsList=null,vt.outputColorSpace=Y,vt.toneMapping=Z),_t}function Mu(I){if(I.uniformsList===null){let G=I.currentProgram.getUniforms();I.uniformsList=nr.seqWithValue(G.seq,I.uniforms)}return I.uniformsList}function bu(I,G){let J=Wt.get(I);J.outputColorSpace=G.outputColorSpace,J.batching=G.batching,J.batchingColor=G.batchingColor,J.instancing=G.instancing,J.instancingColor=G.instancingColor,J.instancingMorph=G.instancingMorph,J.skinning=G.skinning,J.morphTargets=G.morphTargets,J.morphNormals=G.morphNormals,J.morphColors=G.morphColors,J.morphTargetsCount=G.morphTargetsCount,J.numClippingPlanes=G.numClippingPlanes,J.numIntersection=G.numClipIntersection,J.vertexAlphas=G.vertexAlphas,J.vertexTangents=G.vertexTangents,J.toneMapping=G.toneMapping}function pp(I,G,J,Y,Z){G.isScene!==!0&&(G=he),te.resetTextureUnits();let vt=G.fog,Dt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?G.environment:null,_t=K===null?C.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:me.workingColorSpace,Rt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Bt=N.get(Y.envMap||Dt,Rt),Kt=Y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pe=!!J.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ut=!!J.morphAttributes.position,fe=!!J.morphAttributes.normal,Ve=!!J.morphAttributes.color,Re=Ti;Y.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Re=C.toneMapping);let Ae=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,hi=Ae!==void 0?Ae.length:0,Nt=Wt.get(Y),vi=_.state.lights;if(ut===!0&&(Pt===!0||I!==j)){let De=I===j&&Y.id===q;nt.setState(Y,I,De)}let be=!1,ns=!1;Y.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==vi.state.version||Z.isBatchedMesh&&Nt.batching===!1||!Z.isBatchedMesh&&Nt.batching===!0||Z.isBatchedMesh&&Nt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Nt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Nt.instancing===!1||!Z.isInstancedMesh&&Nt.instancing===!0||Z.isSkinnedMesh&&Nt.skinning===!1||!Z.isSkinnedMesh&&Nt.skinning===!0||Z.isInstancedMesh&&Nt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Nt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Nt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Nt.instancingMorph===!1&&Z.morphTexture!==null||Nt.envMap!==Bt||Y.fog===!0&&Nt.fog!==vt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==nt.numPlanes||Nt.numIntersection!==nt.numIntersection)||Nt.vertexAlphas!==Kt||Nt.vertexTangents!==pe||Nt.morphTargets!==Ut||Nt.morphNormals!==fe||Nt.morphColors!==Ve||Nt.morphTargetsCount!==hi||Nt.numLightProbeGrids!==yu(_.state.lightProbeGridArray)?be=!0:(Nt.outputColorSpace!==_t||Nt.toneMapping!==Re)&&(ns=!0):(be=!0,Nt.__version=Y.version);let ui=Nt.currentProgram;(be===!0||ns===!0)&&(ui=ns===!0?dp(Y,G,Z,_t,Re):dr(Y,G,Z),D&&Y.isNodeMaterial&&D.onUpdateProgram(Y,ui,Nt));let wa=!1,On=!1,ss=!1,xe=ui.getUniforms(),ni=Nt.uniforms;if(ft.useProgram(ui.program)&&(wa=!0,On=!0,ss=!0),Y.id!==q&&(q=Y.id,On=!0),wa||j!==I){ft.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),xe.setValue(V,"projectionMatrix",I.projectionMatrix),xe.setValue(V,"viewMatrix",I.matrixWorldInverse);let Ke=xe.map.cameraPosition;Ke!==void 0&&Ke.setValue(V,ne.setFromMatrixPosition(I.matrixWorld)),we.logarithmicDepthBuffer&&xe.setValue(V,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&xe.setValue(V,"isOrthographic",I.isOrthographicCamera===!0),j!==I&&(j=I,On=!0,ss=!0)}if(Nt.needsLights&&(vi.state.sunShadowMap.length>0&&xe.setValue(V,"sunShadowMap",vi.state.sunShadowMap,te),vi.state.directionalShadowMap.length>0&&xe.setValue(V,"directionalShadowMap",vi.state.directionalShadowMap,te),vi.state.spotShadowMap.length>0&&xe.setValue(V,"spotShadowMap",vi.state.spotShadowMap,te),vi.state.pointShadowMap.length>0&&xe.setValue(V,"pointShadowMap",vi.state.pointShadowMap,te)),Z.isSkinnedMesh){xe.setOptional(V,Z,"bindMatrix"),xe.setOptional(V,Z,"bindMatrixInverse");let De=Z.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),xe.setValue(V,"boneTexture",De.boneTexture,te))}Z.isBatchedMesh&&(xe.setOptional(V,Z,"batchingTexture"),xe.setValue(V,"batchingTexture",Z._matricesTexture,te),xe.setOptional(V,Z,"batchingIdTexture"),xe.setValue(V,"batchingIdTexture",Z._indirectTexture,te),xe.setOptional(V,Z,"batchingColorTexture"),Z._colorsTexture!==null&&xe.setValue(V,"batchingColorTexture",Z._colorsTexture,te));let Vi=J.morphAttributes;if((Vi.position!==void 0||Vi.normal!==void 0||Vi.color!==void 0)&&H.update(Z,J,ui),(On||Nt.receiveShadow!==Z.receiveShadow)&&(Nt.receiveShadow=Z.receiveShadow,xe.setValue(V,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&G.environment!==null&&(ni.envMapIntensity.value=G.environmentIntensity),ni.dfgLUT!==void 0&&(ni.dfgLUT.value=g1()),On){if(xe.setValue(V,"toneMappingExposure",C.toneMappingExposure),Nt.needsLights&&mp(ni,ss),vt&&Y.fog===!0&&dt.refreshFogUniforms(ni,vt),dt.refreshMaterialUniforms(ni,Y,Tt,zt,_.state.transmissionRenderTarget[I.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let De=S,Ke=0;for(let Qi of _.state.lightProbeGridArray)Qi.texture!==null&&(De.textures[Ke]=Qi.texture,De.min[Ke]=Qi.boundingBox.min,De.max[Ke]=Qi.boundingBox.max,De.resolution[Ke]=Qi.resolution,De.intensity[Ke]=Qi.intensity,Ke++);for(let Qi in De)De[Qi].length=Ke;ni.probesSH.value=De.textures,ni.probesMin.value=De.min,ni.probesMax.value=De.max,ni.probesResolution.value=De.resolution,ni.probesIntensity.value=De.intensity}nr.upload(V,Mu(Nt),ni,te)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(nr.upload(V,Mu(Nt),ni,te),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&xe.setValue(V,"center",Z.center),xe.setValue(V,"modelViewMatrix",Z.modelViewMatrix),xe.setValue(V,"normalMatrix",Z.normalMatrix),xe.setValue(V,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let De=Y.uniformsGroups;for(let Ke=0,Qi=De.length;Ke<Qi;Ke++){let Eu=De[Ke];wt.update(Eu,ui),wt.bind(Eu,ui)}}return ui}function mp(I,G){I.ambientLightColor.needsUpdate=G,I.sunLights.needsUpdate=G,I.sunLightShadows.needsUpdate=G,I.directionalLights.needsUpdate=G,I.directionalLightShadows.needsUpdate=G,I.pointLights.needsUpdate=G,I.pointLightShadows.needsUpdate=G,I.spotLights.needsUpdate=G,I.spotLightShadows.needsUpdate=G,I.rectAreaLights.needsUpdate=G,I.hemisphereLights.needsUpdate=G}function gp(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(I,G,J){let Y=Wt.get(I);Y.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Wt.get(I.texture).__webglTexture=G,Wt.get(I.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:J,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,G){let J=Wt.get(I);J.__webglFramebuffer=G,J.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(I,G=0,J=0){K=I,k=G,W=J;let Y=null,Z=!1,vt=!1;if(I){let _t=Wt.get(I);if(_t.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(V.FRAMEBUFFER,_t.__webglFramebuffer),pt.copy(I.viewport),Ct.copy(I.scissor),Jt=I.scissorTest,ft.viewport(pt),ft.scissor(Ct),ft.setScissorTest(Jt),q=-1;return}else if(_t.__webglFramebuffer===void 0)te.setupRenderTarget(I);else if(_t.__hasExternalTextures)te.rebindTextures(I,Wt.get(I.texture).__webglTexture,Wt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Kt=I.depthTexture;if(_t.__boundDepthTexture!==Kt){if(Kt!==null&&Wt.has(Kt)&&(I.width!==Kt.image.width||I.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(I)}}let Rt=I.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(vt=!0);let Bt=Wt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Bt[G])?Y=Bt[G][J]:Y=Bt[G],Z=!0):I.samples>0&&te.useMultisampledRTT(I)===!1?Y=Wt.get(I).__webglMultisampledFramebuffer:Array.isArray(Bt)?Y=Bt[J]:Y=Bt,pt.copy(I.viewport),Ct.copy(I.scissor),Jt=I.scissorTest}else pt.copy(kt).multiplyScalar(Tt).round(),Ct.copy(ce).multiplyScalar(Tt).round(),Jt=ge;if(J!==0&&(Y=U),ft.bindFramebuffer(V.FRAMEBUFFER,Y)&&ft.drawBuffers(I,Y),ft.viewport(pt),ft.scissor(Ct),ft.setScissorTest(Jt),Z){let _t=Wt.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+G,_t.__webglTexture,J)}else if(vt){let _t=G;for(let Rt=0;Rt<I.textures.length;Rt++){let Bt=Wt.get(I.textures[Rt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Rt,Bt.__webglTexture,J,_t)}}else if(I!==null&&J!==0){let _t=Wt.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,_t.__webglTexture,J)}q=-1};function Su(I){let G=Wt.get(I);return(G.__readFormat!==I.format||G.__readType!==I.type)&&(G.__readFormat=I.format,G.__readType=I.type,G.__formatReadable=we.textureFormatReadable(I.format),G.__typeReadable=we.textureTypeReadable(I.type)),G}this.readRenderTargetPixels=function(I,G,J,Y,Z,vt,Dt,_t=0){if(!(I&&I.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Wt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Dt!==void 0&&(Rt=Rt[Dt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt){let Bt=ft.getBoundFramebuffer(V.READ_FRAMEBUFFER);ft.bindFramebuffer(V.READ_FRAMEBUFFER,Rt);try{let Kt=I.textures[_t],pe=Kt.format,Ut=Kt.type;I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+_t);let fe=Su(Kt);if(fe.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=I.width-Y&&J>=0&&J<=I.height-Z&&V.readPixels(G,J,Y,Z,ht.convert(pe),ht.convert(Ut),vt)}finally{ft.bindFramebuffer(V.READ_FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(I,G,J,Y,Z,vt,Dt,_t=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Wt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Dt!==void 0&&(Rt=Rt[Dt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt)if(G>=0&&G<=I.width-Y&&J>=0&&J<=I.height-Z){let Bt=ft.getBoundFramebuffer(V.READ_FRAMEBUFFER);ft.bindFramebuffer(V.READ_FRAMEBUFFER,Rt);let Kt=I.textures[_t],pe=Kt.format,Ut=Kt.type;I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+_t);let fe=Su(Kt);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ve),V.bufferData(V.PIXEL_PACK_BUFFER,vt.byteLength,V.STREAM_READ),V.readPixels(G,J,Y,Z,ht.convert(pe),ht.convert(Ut),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(V.READ_FRAMEBUFFER,Bt);let Re=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await qf(V,Re,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ve),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,vt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Ve),V.deleteSync(Re),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,G=null,J=0){let Y=Math.pow(2,-J),Z=Math.floor(I.image.width*Y),vt=Math.floor(I.image.height*Y),Dt=G!==null?G.x:0,_t=G!==null?G.y:0;te.setTexture2D(I,0),ft.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,J,0,0,Dt,_t,Z,vt),ft.unbindTexture()},this.copyTextureToTexture=function(I,G,J=null,Y=null,Z=0,vt=0){let Dt,_t,Rt,Bt,Kt,pe,Ut,fe,Ve,Re=I.isCompressedTexture?I.mipmaps[vt]:I.image;if(J!==null)Dt=J.max.x-J.min.x,_t=J.max.y-J.min.y,Rt=J.isBox3?J.max.z-J.min.z:1,Bt=J.min.x,Kt=J.min.y,pe=J.isBox3?J.min.z:0;else{let xe=Math.pow(2,-Z);Dt=Math.floor(I.width*xe),_t=Math.floor(I.height*xe),I.isDataArrayTexture?Rt=Re.depth:I.isData3DTexture?Rt=Math.floor(Re.depth*xe):Rt=1,Bt=0,Kt=0,pe=0}Y!==null?(Ut=Y.x,fe=Y.y,Ve=Y.z):(Ut=0,fe=0,Ve=0);let Ae=ht.convert(G.format),hi=ht.convert(G.type),Nt;G.isData3DTexture?(te.setTexture3D(G,0),Nt=V.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(te.setTexture2DArray(G,0),Nt=V.TEXTURE_2D_ARRAY):(te.setTexture2D(G,0),Nt=V.TEXTURE_2D),ft.activeTexture(V.TEXTURE0),ft.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,G.flipY),ft.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ft.pixelStorei(V.UNPACK_ALIGNMENT,G.unpackAlignment);let vi=ft.getParameter(V.UNPACK_ROW_LENGTH),be=ft.getParameter(V.UNPACK_IMAGE_HEIGHT),ns=ft.getParameter(V.UNPACK_SKIP_PIXELS),ui=ft.getParameter(V.UNPACK_SKIP_ROWS),wa=ft.getParameter(V.UNPACK_SKIP_IMAGES);ft.pixelStorei(V.UNPACK_ROW_LENGTH,Re.width),ft.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Re.height),ft.pixelStorei(V.UNPACK_SKIP_PIXELS,Bt),ft.pixelStorei(V.UNPACK_SKIP_ROWS,Kt),ft.pixelStorei(V.UNPACK_SKIP_IMAGES,pe);let On=I.isDataArrayTexture||I.isData3DTexture,ss=G.isDataArrayTexture||G.isData3DTexture;if(I.isDepthTexture){let xe=Wt.get(I),ni=Wt.get(G),Vi=Wt.get(xe.__renderTarget),De=Wt.get(ni.__renderTarget);ft.bindFramebuffer(V.READ_FRAMEBUFFER,Vi.__webglFramebuffer),ft.bindFramebuffer(V.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ke=0;Ke<Rt;Ke++)On&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Wt.get(I).__webglTexture,Z,pe+Ke),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Wt.get(G).__webglTexture,vt,Ve+Ke)),V.blitFramebuffer(Bt,Kt,Bt+Dt,Kt+_t,Ut,fe,Ut+Dt,fe+_t,V.DEPTH_BUFFER_BIT,V.NEAREST);ft.bindFramebuffer(V.READ_FRAMEBUFFER,null),ft.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Z!==0||I.isRenderTargetTexture||Wt.has(I)){let xe=Wt.get(I),ni=Wt.get(G);ft.bindFramebuffer(V.READ_FRAMEBUFFER,F),ft.bindFramebuffer(V.DRAW_FRAMEBUFFER,z);for(let Vi=0;Vi<Rt;Vi++)On?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,xe.__webglTexture,Z,pe+Vi):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,xe.__webglTexture,Z),ss?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ni.__webglTexture,vt,Ve+Vi):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ni.__webglTexture,vt),Z!==0?V.blitFramebuffer(Bt,Kt,Bt+Dt,Kt+_t,Ut,fe,Ut+Dt,fe+_t,V.COLOR_BUFFER_BIT,V.NEAREST):ss?V.copyTexSubImage3D(Nt,vt,Ut,fe,Ve+Vi,Bt,Kt,Dt,_t):V.copyTexSubImage2D(Nt,vt,Ut,fe,Bt,Kt,Dt,_t);ft.bindFramebuffer(V.READ_FRAMEBUFFER,null),ft.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ss?I.isDataTexture||I.isData3DTexture?V.texSubImage3D(Nt,vt,Ut,fe,Ve,Dt,_t,Rt,Ae,hi,Re.data):G.isCompressedArrayTexture?V.compressedTexSubImage3D(Nt,vt,Ut,fe,Ve,Re.width,Re.height,Rt,Ae,Re.data):V.texSubImage3D(Nt,vt,Ut,fe,Ve,Dt,_t,Rt,Ae,hi,Re):I.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,vt,Ut,fe,Dt,_t,Ae,hi,Re.data):I.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,vt,Ut,fe,Re.width,Re.height,Ae,Re.data):V.texSubImage2D(V.TEXTURE_2D,vt,Ut,fe,Dt,_t,Ae,hi,Re);ft.pixelStorei(V.UNPACK_ROW_LENGTH,vi),ft.pixelStorei(V.UNPACK_IMAGE_HEIGHT,be),ft.pixelStorei(V.UNPACK_SKIP_PIXELS,ns),ft.pixelStorei(V.UNPACK_SKIP_ROWS,ui),ft.pixelStorei(V.UNPACK_SKIP_IMAGES,wa),vt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&V.generateMipmap(Nt),ft.unbindTexture()},this.initRenderTarget=function(I){Wt.get(I).__webglFramebuffer===void 0&&te.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?te.setTextureCube(I,0):I.isData3DTexture?te.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?te.setTexture2DArray(I,0):te.setTexture2D(I,0),ft.unbindTexture()},this.resetState=function(){k=0,W=0,K=null,ft.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var or={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Oi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},x1=new gs(-1,1,1,-1,0,1),tu=class extends Se{constructor(){super(),this.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ee([0,2,0,0,2,0],2))}},v1=new tu,In=class{constructor(t){this._mesh=new Vt(v1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,x1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Vl=class extends Oi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ye?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=hn.clone(t.uniforms),this.material=new ye({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new In(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var pa=class extends Oi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},kl=class extends Oi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Wl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new st);this._width=i.width,this._height=i.height,e=new Ce(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ke}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Vl(or),this.copyPass.material.blending=An,this.timer=new ea}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}pa!==void 0&&(a instanceof pa?i=!0:a instanceof kl&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new st);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ql=class extends Oi{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new bt}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Ud={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new bt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var lr=class n extends Oi{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new st(t.x,t.y):new st(256,256),this.clearColor=new bt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ce(r,a,{type:ke,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Ce(r,a,{type:ke,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Ce(r,a,{type:ke,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=Ud;this.highPassUniforms=hn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ye({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new st(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=hn.clone(or.uniforms),this.blendMaterial=new ye({uniforms:this.copyUniforms,vertexShader:or.vertexShader,fragmentShader:or.fragmentShader,premultipliedAlpha:!0,blending:ln,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new bt,this._oldClearAlpha=1,this._basic=new Li,this._fsQuad=new In(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new st(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new ye({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new st(.5,.5)},direction:{value:new st(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new ye({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};lr.BlurDirectionX=new st(1,0);lr.BlurDirectionY=new st(0,1);var ma=new B(-.62,.5,.6).normalize();function eu(){let n=new ye({side:li,depthWrite:!1,fog:!1,uniforms:{uT:{value:0},uLimpo:{value:0},uAlto:{value:new bt},uMeio:{value:new bt},uHor:{value:new bt},uFaixa:{value:new bt},uAzul:{value:new bt},uEst:{value:0}},vertexShader:"varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:`varying vec3 d; uniform float uT,uLimpo,uEst; uniform vec3 uAlto,uMeio,uHor,uFaixa,uAzul;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+7.;a*=.5;}return s;}
      void main(){ vec3 v=normalize(d); float y=v.y;
        vec3 alto=uAlto, meio=uMeio, hor=uHor, chao=vec3(.34,.27,.22);
        vec3 c=mix(hor,meio,smoothstep(0.,.08,y)); c=mix(c,uFaixa,smoothstep(.06,.17,y)); c=mix(c,uAzul,smoothstep(.13,.34,y)); c=mix(c,alto,smoothstep(.3,.8,y));
        if(uEst>0.&&y>.1){ vec2 g=v.xy*46.; float e=h(floor(g)); vec2 f=fract(g)-.5; c+=uEst*step(.955,e)*smoothstep(.16,.0,length(f))*(.6+.4*sin(uT*2.+e*90.))*smoothstep(.12,.4,y); }
        if(y>0.){ vec2 p=v.xz/(y+.18)*1.1+vec2(uT*.008,0.); float q=smoothstep(.48,.78,fb(p)); float l=smoothstep(.45,.9,fb(p+vec2(.12,-.1))); c=mix(c,mix(vec3(1.3,.86,.62),vec3(.66,.5,.58),l),q*.75*smoothstep(0.,.12,y)); }
        else c=mix(hor,chao,smoothstep(0.,-.25,y));
        vec3 cin=mix(vec3(.55,.5,.66),vec3(.36,.36,.52),smoothstep(0.,.6,y)); c=mix(mix(c,cin,.62),c,uLimpo);
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),t=new Vt(new Pe(10,32,24),n);return t.frustumCulled=!1,t.renderOrder=-10,t}var _1={alto:[.16,.36,.68],meio:[.98,.62,.36],hor:[1.25,.82,.5],faixa:[.66,.58,.68],azul:[.3,.52,.82]};function iu(n,t={}){let e=n.material.uniforms;for(let[i,s]of[["alto","uAlto"],["meio","uMeio"],["hor","uHor"],["faixa","uFaixa"],["azul","uAzul"]])t[i]?(e[s].value.set(t[i]),i==="hor"&&e[s].value.multiplyScalar(1.2)):e[s].value.fromArray(_1[i]);e.uEst.value=t.estrelas||0}function Fd(n){let t=new bn,e=eu();e.material.uniforms.uLimpo.value=1,iu(e),t.add(e);let i=new Vt(new Pe(.7,16,12),new Li({color:new bt(14,9,5)}));i.position.copy(ma).multiplyScalar(8),t.add(i);let s=new sr(n),r=s.fromScene(t,.03,.1,30);return s.dispose(),r.texture}var ga={baixa:{dpr:1,tex:256,aniso:1,sombra:1024,reflexo:0,post:!1,pedras:0,mato:.4,clima:!1,ao:!1,aa:!1},media:{dpr:1.4,tex:512,aniso:2,sombra:1024,reflexo:0,post:!1,pedras:1,mato:.7,clima:!0,ao:!0,aa:!0},alta:{dpr:1.75,tex:512,aniso:8,sombra:2048,reflexo:512,post:!0,pedras:1,mato:1,clima:!0,ao:!0,aa:!0}};function Od(){if(window.LEVE)return"baixa";let n=Save.d.opt.qual;if(ga[n])return n;let t=matchMedia("(pointer:coarse)").matches,e=(navigator.deviceMemory||8)<=3||(navigator.hardwareConcurrency||8)<=4;return t?e?"baixa":"media":e?"media":"alta"}var nu=class extends Oi{constructor(){super();let t="varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",e=()=>new Ce(1,1,{type:ke,depthBuffer:!1});this.a=e(),this.b=e(),this.novo=!0,this.med=new In(new ye({uniforms:{t:{value:null},ant:{value:null},k:{value:1}},vertexShader:t,fragmentShader:"uniform sampler2D t,ant; uniform float k; void main(){ float s=0.; for(int i=0;i<8;i++)for(int j=0;j<8;j++){ vec3 c=texture2D(t,(vec2(i,j)+.5)/8.).rgb; s+=log(max(dot(min(c,vec3(4.)),vec3(.21,.72,.07)),.01)); } gl_FragColor=vec4(mix(texture2D(ant,vec2(.5)).r,exp(s/64.),k)); }"})),this.q=new In(new ye({uniforms:{t:{value:null},e:{value:null},h:{value:0},lim:{value:0}},vertexShader:t,fragmentShader:`uniform sampler2D t,e; uniform float h,lim; varying vec2 vUv;
        vec3 aces(vec3 x){ mat3 i=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),o=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); x=i*x; x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081); return clamp(o*x,0.,1.); }
        void main(){ vec3 c=texture2D(t,vUv).rgb; float ex=clamp(.36/max(texture2D(e,vec2(.5)).r,.05),.85,1.3);
          c=aces(c*ex*1.25); float l=dot(c,vec3(.21,.72,.07));
          c=mix(vec3(l),c,mix(.98,1.16,lim)); c*=mix(vec3(.94,.98,1.07),vec3(1.05,1.,.93),smoothstep(0.,.65,l)); 
          vec2 q=vUv-.5; c*=1.-dot(q,q)*.5; c=pow(max(c,0.),vec3(1./2.2));
          c+=(fract(sin(dot(gl_FragCoord.xy+h,vec2(12.9898,78.233)))*43758.5453)-.5)*.014; gl_FragColor=vec4(c,1.); }`}))}render(t,e,i,s){let r=this.med.material.uniforms;r.t.value=i.texture,r.ant.value=this.a.texture,r.k.value=this.novo?1:1-Math.exp(-(s||.016)*1.4),this.novo=!1,t.setRenderTarget(this.b),this.med.render(t),[this.a,this.b]=[this.b,this.a];let a=this.q.material.uniforms;a.t.value=i.texture,a.e.value=this.a.texture,a.h.value=Math.random()*100,t.setRenderTarget(this.renderToScreen?null:e),this.q.render(t)}};async function y1(n){let t;for(let e of[0,150,300,600,1e3,1500,2500]){e&&await new Promise(r=>setTimeout(r,e));let i=document.querySelector("#tela"),s=e?i.cloneNode():i;e&&i.replaceWith(s);try{return new zl(e<600?{canvas:s,antialias:n,powerPreference:"high-performance"}:{canvas:s,antialias:!1})}catch(r){t=r}}throw t}var Xl=class n{static async cria(){let t=ga[Od()];return new n(await y1(t.aa&&!t.post))}constructor(t){this.nome=Od(),this.q=ga[this.nome],this.esc=1,this.amostras=[],this.espera=3,this.r=t,t.shadowMap.enabled=!0,t.shadowMap.type=vs,t.toneMapping=this.q.post?Ti:ia,t.toneMappingExposure=1.25,t.info.autoReset=!1,this.cena=new bn,this.cena.fog=new Dr("#cdb0b0",.02),this.cam=new Qe(32,1,.5,400);let e=this.sol=new xs("#ffcf9a",3.6);e.castShadow=!0,e.shadow.mapSize.set(this.q.sombra,this.q.sombra),e.shadow.radius=2.5,e.shadow.bias=-4e-4,e.shadow.normalBias=.035,Object.assign(e.shadow.camera,{left:-19,right:19,top:14,bottom:-14,near:1,far:75}),this.cena.add(e,e.target),this.hemi=new ms("#a9c4ea","#a87d58",.5),this.cena.add(this.hemi),addEventListener("resize",()=>this.tamanho()),this.tamanho()}tamanho(){let t=this.w=innerWidth||document.documentElement.clientWidth||640,e=this.h=innerHeight||document.documentElement.clientHeight||360,i=Math.min(devicePixelRatio||1,this.q.dpr)*this.esc;this.r.setPixelRatio(i),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.q.post&&(this.comp||(this.comp=new Wl(this.r,new Ce(4,4,{type:ke,samples:4})),this.comp.addPass(new ql(this.cena,this.cam)),this.bloom=new lr(new st(t/2,e/2),.38,.55,1.7),this.comp.addPass(this.bloom),this.final=new nu,this.comp.addPass(this.final)),this.comp.setPixelRatio(i),this.comp.setSize(t,e),this.bloom.setSize(t*i/2,e*i/2))}foco(t,e){let i=this.sol,s=i.target.position,r=38/this.q.sombra;s.set(t,e+2,-2);let a=new B(1,0,0),o=new B(0,1,0),l=ma;a.crossVectors(o,l).normalize(),o.crossVectors(l,a);let c=s.dot(a),h=s.dot(o);s.addScaledVector(a,Math.round(c/r)*r-c).addScaledVector(o,Math.round(h/r)*r-h),i.position.copy(s).addScaledVector(l,38)}ritmo(t){if(Save.d.opt.qual||(this.espera-=t)>0||t>.25||(this.amostras.push(t),this.amostras.length<90))return;let e=this.amostras.sort((i,s)=>i-s)[45];this.amostras=[],this.espera=1,e>1/50?this.esc>.62?(this.esc-=.12,this.tamanho()):this.lagoa&&this.lagoa.planar&&this.lagoa.planar.visible?this.lagoa.modo(0):this.sol.shadow.autoUpdate&&(this.sol.shadow.autoUpdate=!1,this.meia=!0):e<1/58&&this.esc<.8&&!this.subiu&&(this.esc+=.1,this.subiu=!0,this.tamanho())}desenha(t){innerWidth&&innerHeight&&(innerWidth!==this.w||innerHeight!==this.h)&&this.tamanho(),this.meia&&(this.qd=!this.qd,this.qd&&(this.sol.shadow.needsUpdate=!0)),this.r.info.reset(),this.q.post?this.comp.render(t):this.r.render(this.cena,this.cam)}};var Gt=512,ru,xa={};function su(n,t,e){let i=new Float32Array(Gt*Gt),s=.5,r=0;for(let a=0;a<e;a++,t*=2,s*=.5){let o=rng(n+a*97),l=new Float32Array(t*t).map(()=>o());r+=s;for(let c=0;c<Gt;c++){let h=c/Gt*t,u=h|0,f=(u+1)%t,m=h-u;m=m*m*(3-2*m);for(let v=0;v<Gt;v++){let d=v/Gt*t,p=d|0,x=(p+1)%t,M=d-p;M=M*M*(3-2*M);let w=l[u*t+p],S=l[u*t+x],y=l[f*t+p],_=l[f*t+x];i[c*Gt+v]+=s*(w+(S-w)*M+(y-w)*m+(w-S-y+_)*M*m)}}}for(let a=0;a<i.length;a++)i[a]/=r;return i}function zd(n){Gt=n,ru=[su(3,4,5),su(11,16,4),su(29,64,2)];for(let t in xa)delete xa[t]}var Ai=(n,t,e)=>(e=Math.max(0,Math.min(1,(e-n)/(t-n))),e*e*(3-2*e)),va=(n,t,e)=>n+(t-n)*e,Zi=(n,t,e)=>[va(n[0],t[0],e),va(n[1],t[1],e),va(n[2],t[2],e)],$l=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.545;return e-Math.floor(e)};function Bd(n,t,e,i,s){let r=t*i,a=Math.floor(r),o=n*e+a%2*.5,l=Math.floor(o),c=o-l,h=r-a;return[Ai(0,s,Math.min(c,1-c)*i/e*1.4)*Ai(0,s,Math.min(h,1-h)),$l((l+e)%e,a)]}var M1={calcada(n,t,e,i,s){let[r,a]=Bd(n,t,6,8,.16),o=.44+a*.2+(s-.5)*.16,l=[o*1.05,o*.99,o*.92];return{h:r*.8+i*.2+s*.1,c:Zi([.25,.21,.16],l,r),r:va(.95,.62+s*.2-e*.12,r),m:0}},cantaria(n,t,e,i,s){let[r,a]=Bd(n,t,3,5,.07),o=.6+a*.16+(s-.5)*.18,l=Ai(.52,.72,e);return{h:r*.7+i*.35+s*.12,c:Zi(Zi([.36,.33,.28],[o,o*.95,o*.85],r),[.38,.43,.27],l*.4),r:.7+s*.25,m:0}},reboco(n,t,e,i,s){let r=Ai(.63,.72,e*.7+i*.3),a=Ai(.45,.75,i)*.1;return{h:.6+i*.25+s*.1-r*.35,c:Zi([1-a,.985-a,.96-a],[.72,.6,.48],r*.8),r:.78+s*.18,m:0}},telha(n,t,e,i,s){let r=n*8,a=r-Math.floor(r),o=Math.sin(a*Math.PI),l=t*4,c=l-Math.floor(l),h=$l(Math.floor(r),Math.floor(l)),u=.72+h*.35+(s-.5)*.2,f=Ai(.55,.75,e);return{h:o*.9+c*.35+s*.05,c:Zi([.74*u,.33*u,.2*u],[.3,.3,.22],f*.55+(1-o)*.35),r:.72+s*.2,m:0}},madeira(n,t,e,i,s){let r=t*5,a=Math.floor(r),o=r-a,l=Ai(0,.07,Math.min(o,1-o)),c=.5+.5*Math.sin((n*2+e*2.2+$l(a,3))*24+i*5),h=.72+$l(a,1)*.3+c*.16;return{h:l*.7+c*.18+s*.12,c:Zi([.14,.09,.05],[.6*h,.4*h,.24*h],l),r:.62+c*.16+s*.12,m:0}},ferro(n,t,e,i,s){let r=Ai(.5,.68,i*.6+e*.4);return{h:.5+r*i*.6+s*.1,c:Zi([.16,.18,.2],[.42,.2,.09],r),r:va(.38,.92,r),m:1-r*.9}},areia(n,t,e,i,s){let r=.5+.5*Math.sin((t+e*.35)*TAU*9),a=.86+(s-.5)*.22+r*.06;return{h:r*.4+s*.3+i*.3,c:[.9*a,.76*a,.54*a],r:.9+s*.1,m:0}},terra(n,t,e,i,s){let r=.7+i*.5+(s-.5)*.3;return{h:i*.8+s*.3,c:Zi([.3*r,.42*r,.17*r],[.44*r,.33*r,.2*r],Ai(.5,.66,e)),r:.92,m:0}},grama(n,t,e,i,s){let r=Ai(.3,.75,i*.6+s*.5),a=Ai(.62,.8,e);return{h:s*.7+i*.3,c:Zi(Zi([.4,.56,.2],[.66,.78,.34],r),[.8,.74,.42],a*.45),r:.9+s*.08,m:0}},asfalto(n,t,e,i,s){let r=.46+(s-.5)*.22+(i-.5)*.1;return{h:s*.6+i*.2,c:[r,r*1.01,r*1.04],r:.84+s*.14,m:0}},rocha(n,t,e,i,s){let r=Ai(.46,.5,Math.abs(e-.5)+i*.4)*0+Ai(.03,0,Math.abs(e-.52))*.5,a=.62+i*.5+(s-.5)*.24-r*.5,o=Ai(.6,.78,i);return{h:i*.8+s*.25-r*.5,c:Zi([a,a*.96,a*.9],[a*.72,a*.78,a*.5],o*.5),r:.86+s*.12,m:0}},tecido(n,t,e,i,s){let r=Math.sin(n*TAU*64),a=Math.sin(t*TAU*64),o=r*a;return{h:.5+o*.3+i*.25,c:[.93+o*.05+(i-.5)*.1,.93+o*.05+(i-.5)*.1,.93+o*.05+(i-.5)*.1],r:.86+s*.1,m:0}},palha(n,t,e,i,s){let r=Math.sin(n*TAU*32),a=Math.sin(t*TAU*32),o=Math.max(r*a,0);return{h:o,c:[.8+o*.2,.8+o*.2,.8+o*.2],r:.8,m:0}},folha(n,t,e,i,s){let r=.55+i*.7+(s-.5)*.5;return{h:i*.6+s*.9,c:[r,r,r*.9],r:.72+s*.2,m:0}},cabelo(n,t,e,i,s){let r=.5+.5*Math.sin((n+(e-.5)*.05)*TAU*46+i*4),a=.86+r*.14;return{h:r,c:[a,a,a],r:.5+s*.2,m:0}},liso(n,t,e,i,s){return{h:i*.15+s*.08,c:[.98,.98,.98],r:.5+s*.1+i*.1,m:0}}},b1={grama:1.6,asfalto:1.2,rocha:3,calcada:3,cantaria:3,reboco:1.2,telha:4,madeira:2,ferro:1.2,areia:1.5,terra:2,tecido:.9,palha:1.6,folha:3,cabelo:1.4,liso:.3};function Yl(n,t,e){let i=new us(n,Gt,Gt);return i.wrapS=i.wrapT=Vn,i.generateMipmaps=!0,i.minFilter=Cn,i.magFilter=oi,i.anisotropy=e,t&&(i.colorSpace=pi),i.needsUpdate=!0,i}function _a(n,t=4){if(xa[n])return xa[n];let e=M1[n],i=new Float32Array(Gt*Gt),s=new Uint8Array(Gt*Gt*4),r=new Uint8Array(Gt*Gt*4),a=new Uint8Array(Gt*Gt*4),[o,l,c]=ru;for(let u=0,f=0;u<Gt;u++)for(let m=0;m<Gt;m++,f++){let v=e(m/Gt,u/Gt,o[f],l[f],c[f]),d=f*4;i[f]=v.h;for(let p=0;p<3;p++)s[d+p]=clamp(v.c[p],0,1)*255;r[d]=255,r[d+1]=clamp(v.r,.04,1)*255,r[d+2]=clamp(v.m,0,1)*255,s[d+3]=r[d+3]=a[d+3]=255}let h=b1[n]*Gt/256;for(let u=0,f=0;u<Gt;u++)for(let m=0;m<Gt;m++,f++){let v=i[u*Gt+(m+Gt-1)%Gt],d=i[u*Gt+(m+1)%Gt],p=i[(u+Gt-1)%Gt*Gt+m],x=i[(u+1)%Gt*Gt+m],M=(v-d)*h,w=(p-x)*h,S=1/Math.hypot(M,w,1),y=f*4;a[y]=(M*S*.5+.5)*255,a[y+1]=(w*S*.5+.5)*255,a[y+2]=(S*.5+.5)*255,r[y]=clamp(1-Math.max(0,(v+d+p+x)/4-i[f])*3.5,.35,1)*255}return xa[n]={map:Yl(s,!0,t),normalMap:Yl(a,!1,t),orm:Yl(r,!1,t)}}function Hd(){let n=new Float32Array(Gt*Gt),t=new Uint8Array(Gt*Gt*4),[e,i]=ru;for(let s=0;s<n.length;s++)n[s]=e[s]*1.2+i[s]*.6;for(let s=0,r=0;s<Gt;s++)for(let a=0;a<Gt;a++,r++){let o=(n[s*Gt+(a+Gt-1)%Gt]-n[s*Gt+(a+1)%Gt])*5*Gt/256,l=(n[(s+Gt-1)%Gt*Gt+a]-n[(s+1)%Gt*Gt+a])*5*Gt/256,c=1/Math.hypot(o,l,1),h=r*4;t[h]=(o*c*.5+.5)*255,t[h+1]=(l*c*.5+.5)*255,t[h+2]=(c*.5+.5)*255,t[h+3]=255}return Yl(t,!1,4)}function Kn(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t;let s=i.getContext("2d");s.lineJoin=s.lineCap="round",Art.use(s),e(s,n,t);let r=new Gr(i);return r.colorSpace=pi,r.anisotropy=4,r}var cr={uAgua:{value:-1.5},uLimpo:{value:0},uVento:{value:0}};ie.fog_pars_vertex=`#ifdef USE_FOG
varying float vFogDepth; varying vec3 vFogW;
#endif`;ie.fog_vertex=`#ifdef USE_FOG
vFogDepth = -mvPosition.z; vFogW = (inverse(viewMatrix) * mvPosition).xyz;
#endif`;ie.fog_pars_fragment=ie.fog_pars_fragment.replace("varying float vFogDepth;","varying float vFogDepth; varying vec3 vFogW;");ie.fog_fragment=`#ifdef USE_FOG
float fAlt = mix(1.0, .35, smoothstep(-1.0, 14.0, vFogW.y));
float fD = vFogDepth * fAlt * fogDensity;
gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, 1.0 - exp(-fD * fD));
#endif`;var Vd=(n,t)=>{n.uniforms.uVento=cr.uVento,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uVento;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      { vec4 wq=vec4(0.,0.,0.,1.);
      #ifdef USE_INSTANCING
        wq=instanceMatrix*wq;
      #else
        wq=vec4(position,1.);
      #endif
      float am=${t.toFixed(3)}*min(length(position),2.5), fa=wq.x*.55+wq.z*.8; transformed.x+=am*(sin(uVento*1.7+fa)+.45*sin(uVento*4.1+fa*2.3)); transformed.z+=am*.5*sin(uVento*2.3+fa*1.4); }`)};function S1(n,{molha:t=0,poeira:e=0,poca:i=0,varia:s=0,base:r=0,vento:a=0}){n.onBeforeCompile=o=>{a&&Vd(o,a),Object.assign(o.uniforms,{uAgua:cr.uAgua,uT:{value:new B(t,e,i)}}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vWN;`).replace("#include <project_vertex>",`#include <project_vertex>
vWP=(inverse(viewMatrix)*mvPosition).xyz; vWN=inverseTransformDirection(transformedNormal,viewMatrix);`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vWP; varying vec3 vWN; uniform float uAgua; uniform vec3 uT; float tMolha; float tPoca;
      float h31(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      float ru(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace("#include <color_fragment>",`#include <color_fragment>
      float mac=ru(vWP*.55), cima=clamp(vWN.y,0.,1.);
      diffuseColor.rgb*=mix(.84,1.1,mac);${s?`
      { float tl=h31(floor(vWP*vec3(3.6,2.2,3.6))+2.); diffuseColor.rgb*=mix(vec3(.74,.7,.68),vec3(1.24,1.06,.92),tl); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.3,.34,.2),smoothstep(.62,.85,ru(vWP*.9+4.))*.4); }`:""}${r?`
      { float su=ru(vWP*vec3(1.1,.5,1.1)+9.), esc=ru(vWP*vec3(5.,.7,5.)); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.72,.66,.58),smoothstep(.55,.9,su)*.5+smoothstep(.7,.95,esc)*.22); }`:""}
      float po=uT.y*cima*smoothstep(.45,.8,ru(vWP*1.3+7.));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.44,.3),po*.5);
      tMolha=uT.x*(1.-smoothstep(uAgua+.1,uAgua+1.1+mac*.5,vWP.y));
      tPoca=uT.z*smoothstep(.93,.99,cima)*smoothstep(.62,.7,ru(vWP*vec3(.5,.0,.9)+3.));
      tMolha=max(tMolha,tPoca); diffuseColor.rgb*=mix(1.,.5,tMolha);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,mix(.28,.05,tPoca),tMolha);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=normalize(mix(normal,nonPerturbedNormal,tPoca*.94));`)},n.customProgramCacheKey=()=>`t${t}|${e}|${i}|${s}|${r}|${a}`}var Gd={calcada:["calcada",.36,{poca:1,poeira:.5}],pedra:["liso",1.2,{poca:.8,poeira:.6,molha:1},{roughness:1.3}],cantaria:["cantaria",.4,{molha:1}],reboco:["reboco",.22,{poeira:.5,base:1}],telha:["telha",.45,{poeira:.5,varia:1}],madeira:["madeira",.5,{molha:1,poeira:.5}],ferro:["ferro",.9,{}],bronze:["liso",.8,{},{roughness:.8}],areia:["areia",.3,{molha:1}],terra:["terra",.25,{molha:1}],grama:["grama",.3,{poeira:.2}],rocha:["rocha",.3,{molha:1,poeira:.4}],asfalto:["asfalto",.4,{poca:.7}],folha:["folha",.7,{vento:.035}],pano:["tecido",.9,{vento:.03}],tecido:["tecido",.9,{}],liso:["liso",.8,{}],palha:["palha",1,{}]};function kd(n){let t={};for(let e in Gd){let[i,s,r,a]=Gd[e],o=_a(i,n.aniso);t[e]=new Me({map:o.map,normalMap:o.normalMap,roughnessMap:o.orm,metalnessMap:o.orm,aoMap:n.ao?o.orm:null,roughness:1,metalness:e==="ferro"?1:0,vertexColors:!0,...a}),t[e].userData.esc=s,n.clima?S1(t[e],r):r.vento&&(t[e].onBeforeCompile=l=>Vd(l,r.vento),t[e].customProgramCacheKey=()=>"v"+r.vento)}return t.vidro=new Me({color:"#33475a",roughness:.08,metalness:.55,vertexColors:!0}),t.vidro.userData.esc=1,t.luz=new Me({color:"#ffcf87",emissive:"#ffb04a",emissiveIntensity:3.2,vertexColors:!0}),t.luz.userData.esc=1,t.ouro=new Me({color:"#ffc02e",roughness:.24,metalness:1,vertexColors:!0}),t.ouro.userData.esc=1,t}var Zl=(n,t=.6,e={})=>new Me({color:n,roughness:t,...e});var Jl=class extends Vt{constructor(t,e={}){super(t),this.isWater=!0;let i=this,s=e.textureWidth!==void 0?e.textureWidth:512,r=e.textureHeight!==void 0?e.textureHeight:512,a=e.clipBias!==void 0?e.clipBias:0,o=e.alpha!==void 0?e.alpha:1,l=e.time!==void 0?e.time:0,c=e.waterNormals!==void 0?e.waterNormals:null,h=e.sunDirection!==void 0?e.sunDirection:new B(.70707,.70707,0),u=new bt(e.sunColor!==void 0?e.sunColor:16777215),f=new bt(e.waterColor!==void 0?e.waterColor:8355711),m=e.eye!==void 0?e.eye:new B(0,0,0),v=e.distortionScale!==void 0?e.distortionScale:20,d=e.side!==void 0?e.side:on,p=e.fog!==void 0?e.fog:!1,x=new Ii,M=new B,w=new B,S=new B,y=new le,_=new B(0,0,-1),g=new Te,b=new B,A=new B,C=new Te,O=new le,D=new Qe,U=new Ce(s,r,{type:ke}),F={name:"MirrorShader",uniforms:hn.merge([St.fog,St.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new le},sunColor:{value:new bt(8355711)},sunDirection:{value:new B(.70707,.70707,0)},eye:{value:new B},waterColor:{value:new bt(5592405)}}]),vertexShader:`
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
				}`},z=new ye({name:F.name,uniforms:hn.clone(F.uniforms),vertexShader:F.vertexShader,fragmentShader:F.fragmentShader,transparent:o<1,lights:!0,side:d,fog:p});z.uniforms.mirrorSampler.value=U.texture,z.uniforms.textureMatrix.value=O,z.uniforms.alpha.value=o,z.uniforms.time.value=l,z.uniforms.normalSampler.value=c,z.uniforms.sunColor.value=u,z.uniforms.waterColor.value=f,z.uniforms.sunDirection.value=h,z.uniforms.distortionScale.value=v,z.uniforms.eye.value=m,i.material=z,i.onBeforeRender=function(k,W,K){if(w.setFromMatrixPosition(i.matrixWorld),S.setFromMatrixPosition(K.matrixWorld),y.extractRotation(i.matrixWorld),M.set(0,0,1),M.applyMatrix4(y),b.subVectors(w,S),b.dot(M)>0)return;b.reflect(M).negate(),b.add(w),y.extractRotation(K.matrixWorld),_.set(0,0,-1),_.applyMatrix4(y),_.add(S),A.subVectors(w,_),A.reflect(M).negate(),A.add(w),D.position.copy(b),D.up.set(0,1,0),D.up.applyMatrix4(y),D.up.reflect(M),D.lookAt(A),D.far=K.far,D.updateMatrixWorld(),D.projectionMatrix.copy(K.projectionMatrix),O.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),O.multiply(D.projectionMatrix),O.multiply(D.matrixWorldInverse),x.setFromNormalAndCoplanarPoint(M,w),x.applyMatrix4(D.matrixWorldInverse),g.set(x.normal.x,x.normal.y,x.normal.z,x.constant);let q=D.projectionMatrix;C.x=(Math.sign(g.x)+q.elements[8])/q.elements[0],C.y=(Math.sign(g.y)+q.elements[9])/q.elements[5],C.z=-1,C.w=(1+q.elements[10])/q.elements[14],g.multiplyScalar(2/g.dot(C)),q.elements[2]=g.x,q.elements[6]=g.y,q.elements[10]=g.z+1-a,q.elements[14]=g.w,m.setFromMatrixPosition(K.matrixWorld);let j=k.getRenderTarget(),pt=k.xr.enabled,Ct=k.shadowMap.autoUpdate;i.visible=!1,k.xr.enabled=!1,k.shadowMap.autoUpdate=!1,k.setRenderTarget(U),k.state.buffers.depth.setMask(!0),k.autoClear===!1&&k.clear(),k.render(W,D),i.visible=!0,k.xr.enabled=pt,k.shadowMap.autoUpdate=Ct,k.setRenderTarget(j);let Jt=K.viewport;Jt!==void 0&&k.state.viewport(Jt)},this.dispose=()=>{super.dispose(),U.dispose(),i.material.dispose()}}};var Kl=class{constructor(t,e,i){this.cena=t,this.y=e,this.tex=Hd(),this.planar=null,this.leve=null,this.modo(i.reflexo)}modo(t){if(this.planar&&(this.planar.visible=!1),this.leve&&(this.leve.visible=!1),t)this.planar||(this.planar=new Jl(new si(420,260),{textureWidth:t,textureHeight:t,waterNormals:this.tex,sunDirection:ma,sunColor:16761466,waterColor:1736588,distortionScale:1.6,fog:!0}),this.planar.rotation.x=-Math.PI/2,this.planar.material.uniforms.size.value=2.2,this.cena.add(this.planar)),this.planar.visible=!0;else{if(!this.leve){let e=this.tex;e.repeat.set(60,38),this.leve=new Vt(new si(420,260),new Me({color:"#2b8a94",roughness:.12,metalness:.35,normalMap:e,normalScale:new st(.32,.32),envMapIntensity:1.25})),this.leve.rotation.x=-Math.PI/2,this.cena.add(this.leve)}this.leve.visible=!0}}cor(t,e){this.planar&&this.planar.material.uniforms.waterColor.value.copy(t).multiplyScalar(.55),this.leve&&(this.leve.material.color.copy(t),this.leve.material.envMapIntensity=e)}update(t,e){for(let i of[this.planar,this.leve])i&&i.position.set(e,this.y,-40);this.planar&&(this.planar.material.uniforms.time.value=t*.55),this.leve&&this.leve.visible&&this.tex.offset.set(e/7+t*.02,t*.014)}};var Ql=420,jl=class{constructor(t){let e=this.g=new Se;this.p=[],this.i=0;for(let[s,r]of[["position",3],["cor",4],["tam",1]]){let a=new Xe(new Float32Array(Ql*r),r);a.setUsage(Ph),e.setAttribute(s,a)}for(let s=0;s<Ql;s++)this.p.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,r:0,g:0,b:0,tam:0,v:0,V:1,grav:0,alfa:0,cresce:0,on:!1});let i=new ye({transparent:!0,depthWrite:!1,uniforms:{uE:{value:600}},vertexShader:"attribute vec4 cor; attribute float tam; varying vec4 vC; uniform float uE; void main(){ vC=cor; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=tam*uE/-p.z; }",fragmentShader:`varying vec4 vC; void main(){ float d=length(gl_PointCoord-.5); float a=smoothstep(.5,.12,d)*vC.a; if(a<.01) discard; gl_FragColor=vec4(vC.rgb,a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});this.m=new ds(e,i),this.m.frustumCulled=!1,this.m.renderOrder=5,t.add(this.m)}um(t,e,i,s,r,a,o,l,c,h,u,f,m,v){let d=this.p[this.i=(this.i+1)%Ql];d.x=t,d.y=e,d.z=i,d.vx=s,d.vy=r,d.vz=a,d.r=o,d.g=l,d.b=c,d.tam=h,d.v=d.V=u,d.grav=f,d.alfa=m,d.cresce=v}solta(t,e,i,s=8,r=.2){let a=Math.random;this.calmo&&(s=Math.ceil(s*.6));for(let o=0;o<s;o++){let l=a()*2-1,c=a()*2-1,h=a()*2-1,u=a()*2-1,f=a();switch(t){case"poeira":this.um(e+l*.2,i+.06,r+c*.3,h*1.1,.3+f*.7,u*.5,.72,.6,.44,.14+f*.14,.45+f*.3,-.4,.5,.5);break;case"anel":{let m=o/s*TAU;this.um(e+Math.cos(m)*.3,i+.08,r+Math.sin(m)*.2,Math.cos(m)*5.5,.5+f,Math.sin(m)*2.4,.8,.68,.5,.2+f*.14,.5,-.2,.6,.5);break}case"agua":this.um(e+l*.3,i,r+c*.4,h*2,3+f*3.5,u*1.2,.8,.95,1,.08+f*.1,.8,11,.9,0);break;case"folha":this.um(e+l*.5,i+f*.5,r+c*.6,h*1.3,.8+f*1.4,u,f<.5?.45:.95,f<.5?.6:.7,f<.5?.18:.1,.09+f*.05,1.3,1.6,.95,0);break;case"vento":this.um(e+l*2.6,i-3+f,r+c*1.2,h*.4,5+f*3,0,.9,1,.96,.07+f*.07,.95,-1,.7,0);break;case"brilho":this.um(e+l*.2,i+c*.2,r+h*.2,l*2.2,u*2.2+.6,h,3,2.1,.7,.07+f*.07,.5+f*.25,1,1,0);break;case"giro":{let m=o/s*TAU;this.um(e+Math.cos(m)*.7,i+f*1.3,r+Math.sin(m)*.5,-Math.sin(m)*4,1,Math.cos(m)*3,.8,1.5,1.6,.08+f*.07,.36,0,.9,0);break}case"coracao":this.um(e+l*.3,i+c*.3,r,l*2.4,1.6+f*2,h*.6,3,.7,.8,.13+f*.07,.8,2,1,0);break;case"limpa":this.um(e+l*.3,i+c*.3,r+h*.3,l*1.8,f*2.2,h,.5,1.3,1,.1+f*.1,.6,-.5,.9,0);break;case"nevoa":this.um(e+l*.5,i+c*.3,r+h*.4,u*1.6,.5+f,h*.8,.6,.52,.78,.45+f*.4,.9,-.6,.4,1);break;case"lasca":this.um(e+l*.3,i+c*.3,r+h*.2,l*4,2+f*3.5,h*2,.62,.4,.22,.1+f*.09,.8,13,1,0);break}}}update(t){let{position:e,cor:i,tam:s}=this.g.attributes,r=e.array,a=i.array,o=s.array,l=!1;for(let c=0;c<Ql;c++){let h=this.p[c];if(!(h.v>0)){h.on&&(o[c]=0,h.on=!1,l=!0);continue}l=h.on=!0,h.v-=t,h.vy-=h.grav*t,h.x+=h.vx*t,h.y+=h.vy*t,h.z+=h.vz*t,h.vx*=1-t*1.5;let u=Math.max(0,h.v/h.V),f=c*3,m=c*4;r[f]=h.x,r[f+1]=h.y,r[f+2]=h.z,a[m]=h.r,a[m+1]=h.g,a[m+2]=h.b,a[m+3]=h.alfa*Math.min(1,u*2),o[c]=Math.max(0,h.tam+h.cresce*(1-u))}l&&(e.needsUpdate=i.needsUpdate=s.needsUpdate=!0)}};var tc=class{constructor(t){this.c=t,this.x=0,this.y=2,this.d=15,this.olha=0,this.tr=0,this.t=0}tremer(t){Save.d.opt.calmo||(this.tr=Math.min(1,this.tr+t))}meia(t=this.d){return Math.tan(this.c.fov*Math.PI/360)*t*this.c.aspect}segue(t,e,i){let s=t.map(p=>p.x),r=t.map(p=>p.yc),a=Math.min(...s),o=Math.max(...s),l=Math.min(...r),c=Math.max(...r),h=this.c.aspect,u=Math.tan(this.c.fov*Math.PI/360),f=t.reduce((p,x)=>p+x.vx,0)/t.length;this.olha+=(clamp(f*.42,-2,2.4)-this.olha)*(1-Math.exp(-e*2));let m=clamp(Math.max(13.5,(o-a+7)/2/u/h,(c-l+6)/2/u,5.6/u/h),13.5,27),v=i?1:1-Math.exp(-e*4),d=i?1:1-Math.exp(-e*(m>this.d?3:1.1));this.d+=(m-this.d)*d,this.x+=((a+o)/2+this.olha-this.x)*v,this.y+=((l+c)/2+2.35+(this.d-13.5)*.1-this.y)*(i?1:1-Math.exp(-e*3)),this.aplica(e)}aplica(t){this.t+=t,this.tr=Math.max(0,this.tr-t*2.2);let e=this.tr*this.tr*.22,i=this.t*38;this.c.position.set(this.x+Math.sin(i)*e,this.y+1.5+Math.sin(i*1.3+1)*e,this.d),this.c.lookAt(this.x+Math.sin(i)*e*.6,this.y-.1,0)}plano(t,e,i,s,r,a,o,l=1.5){let c=1-Math.exp(-o*l),h=this.c;this.p=this.p||h.position.clone(),this.a=this.a||new B(s,r,a),this.p.lerp(new B(t,e,i),c),this.a.lerp(new B(s,r,a),c),h.position.copy(this.p),h.lookAt(this.a)}solta(){this.p=this.a=null}};var Wd=24,jt=new B,Ji=new B,qd=new Qt,Ln=new bt,bi=new ze(1,1,1),Xd={},ec=(n,t)=>Xd[n]||(Xd[n]=t());function ic(n,t,e,i=.22){let s=new Ei;return s.moveTo(-n/2,0),s.lineTo(n/2,0),s.lineTo(n/2,t-n*i),s.quadraticCurveTo(0,t+n*i*.55,-n/2,t-n*i),s.closePath(),new Ni(s,{depth:e,bevelEnabled:!1,curveSegments:5})}function Xt(n){let t=[],e=[],i=[],s=[];for(let[a,o,l=0,c=0,h=0,u=1,f=1,m=1]of n){let v=a.index?a.toNonIndexed():a,d=v.attributes.position,p=v.attributes.normal;Ln.set(o);for(let x=0;x<d.count;x++){let M=d.getX(x)*u+l,w=d.getY(x)*f+c,S=d.getZ(x)*m+h;t.push(M,w,S),Ji.set(p.getX(x)/u,p.getY(x)/f,p.getZ(x)/m).normalize(),e.push(Ji.x,Ji.y,Ji.z),i.push((M+S)*.6,w*.6),s.push(Ln.r,Ln.g,Ln.b)}}let r=new Se;for(let[a,o,l]of[["position",t,3],["normal",e,3],["uv",i,2],["color",s,3]])r.setAttribute(a,new ee(o,l));return r}var E1={mold:["liso",()=>Xt([[ic(1.2,1.74,.09),"#fff"]])],folhas:["liso",()=>Xt([[ic(.94,1.5,.05),"#fff",0,0,.07],[bi,"#b9b9b9",0,.72,.13,.07,1.36,.04],[bi,"#d8d8d8",0,.08,.13,.94,.09,.05],[bi,"#d8d8d8",0,.72,.13,.94,.07,.05],...[-.24,.24].flatMap(n=>[[bi,"#8d8d8d",n,.4,.125,.3,.46,.02],[bi,"#3c4a55",n,1.04,.125,.3,.42,.02]])])],moldP:["liso",()=>Xt([[ic(1.46,2.8,.1),"#fff"]])],porta:["liso",()=>Xt([[ic(1.16,2.58,.05),"#fff",0,0,.08],[bi,"#a9a9a9",0,1.1,.14,.06,2.2,.04],...[-.29,.29].flatMap(n=>[[bi,"#cfcfcf",n,.5,.14,.36,.62,.04],[bi,"#cfcfcf",n,1.45,.14,.36,.86,.04]])])],peitoril:["cantaria",()=>Xt([[bi,"#fff",0,0,.12,1.34,.12,.26]])],baluste:["ferro",()=>Xt([[new _e(.018,.018,.82,5),"#fff",0,.41,0],[new je(.055,.012,4,8),"#fff",0,.55,0]])],paralelo:["pedra",()=>{let n=new ze(.385,.12,.275).toNonIndexed(),t=n.attributes.position;for(let e=0;e<t.count;e++)t.getY(e)>0&&(t.setX(e,t.getX(e)*.93),t.setZ(e,t.getZ(e)*.9));return n.computeVertexNormals(),Xt([[n,"#fff"]])}],mato:["folha",()=>Xt([0,1,2,3,4].map(n=>[new se(.035,.3+n%3*.08,3).rotateZ((n-2)*.22).rotateY(n*1.3),n%2?"#fff":"#b8c890",(n-2)*.05,.13,Math.sin(n*2)*.05]))],copa:["folha",()=>{let n=new Tn(1,2),t=n.attributes.position;for(let e=0;e<t.count;e++){jt.fromBufferAttribute(t,e);let i=1+.13*Math.sin(jt.x*7+jt.y*5)*Math.cos(jt.z*6+jt.y*3);t.setXYZ(e,jt.x*i,jt.y*i*.8,jt.z*i);let s=n.attributes.normal,r=Math.sin(jt.x*9)*.25;jt.set(jt.x+r,jt.y+.25,jt.z-r).normalize(),s.setXYZ(e,jt.x,jt.y,jt.z)}return Xt([[n,"#fff"]])}],fronde:["folha",()=>{let n=new si(2.2,.5,7,2),t=n.attributes.position;for(let s=0;s<t.count;s++){let r=t.getX(s)+1.1,a=t.getY(s),o=Math.sin(Math.min(1,r/2.2+.12)*Math.PI)+.08;t.setXYZ(s,r,.5*Math.sin(r*1.5)-r*r*.28-Math.abs(a)*.35,a*o)}n.computeVertexNormals();let e=Xt([[n,"#fff"]]),i=n.clone();return i.scale(1,1,-1),i.translate(0,-.01,0),i.computeVertexNormals(),Xt([[e,"#fff"],[i,"#c8d8a8"]])}],flor:["folha",()=>Xt([[new Tn(.09,0),"#fff"]])],rocha:["rocha",()=>{let n=new Tn(1,3),t=n.attributes.position;for(let e=0;e<t.count;e++){jt.fromBufferAttribute(t,e);let i=1+.1*Math.sin(jt.x*4+jt.y*3)+.07*Math.sin(jt.y*9+jt.z*7)+.05*Math.sin(jt.z*13-jt.x*11);t.setXYZ(e,jt.x*i,jt.y*i,jt.z*i)}return n.computeVertexNormals(),Xt([[n,"#fff"]])}],bloco:["rocha",()=>{let n=new ze(1,.8,.9,3,3,3).toNonIndexed(),t=n.attributes.position;for(let e=0;e<t.count;e++){jt.fromBufferAttribute(t,e);let i=.9+.16*Math.sin(jt.x*9+jt.y*7)*Math.cos(jt.z*8-jt.y*5),s=1-.22*Math.max(0,Math.abs(jt.x)+Math.abs(jt.y)+Math.abs(jt.z)-1);t.setXYZ(e,jt.x*i*s,jt.y*i*s,jt.z*i*s)}return n.computeVertexNormals(),Xt([[n,"#fff"]])}],capim:["folha",()=>Xt([...Array(9)].map((n,t)=>[new se(.03,.7+t%3*.2,3).translate(0,.38,0).rotateZ((t-4)*.13).rotateY(t*1.1),t%2?"#fff":"#c0c890",Math.sin(t*2)*.12,0,Math.cos(t*3)*.12]))],gsol:["pano",()=>Xt([...[...Array(8)].map((n,t)=>[new se(1.25,.5,2,1,!0,t*TAU/8,TAU/8),t%2?"#fff":"#c9c0b4",0,2.25]),[new _e(.035,.035,2.4,6),"#f0e6d4",0,1.15]])],cadeira:["tecido",()=>Xt([[bi,"#fff",0,.32,0,.6,.06,.62],[new ze(.6,.72,.06).rotateX(-.4),"#fff",0,.66,-.4],...[-.27,.27].map(n=>[bi,"#e9e2d4",n,.17,0,.05,.34,.6])])],cone:["liso",()=>Xt([[new se(.17,.62,12),"#ff6a2d",0,.33],[new _e(.095,.125,.14,12),"#fff",0,.32],[bi,"#e0551c",0,.03,0,.42,.06,.42]])],mourao:["madeira",()=>Xt([[bi,"#fff",0,.55,0,.13,1.1,.13],...[.5,.88].map(n=>[bi,"#e8dcc8",.6,n,.03,1.2,.1,.05])])],bandeira:["pano",()=>Xt([[new se(.2,.42,3,1).scale(1,-1,.12).rotateY(.5),"#fff"]])],vaso:["telha",()=>Xt([[new _e(.24,.16,.36,10),"#fff",0,.18,0],[new _e(.27,.27,.07,10),"#fff",0,.36,0]])]},nc=class{constructor(t){this.mats=t,this.b={},this.ins={},this.m=new le,this.pilha=[],this.extra=[]}em(t,e,i,s,r,a){this.pilha.push(this.m.clone()),this.m.multiply(new le().compose(jt.set(t,e,i),new mi().setFromEuler(new Mi(0,s,0)),new B(r,r,r))),a(),this.m=this.pilha.pop()}mat(t,e,i,s,r,a,o,l,c){return this.m.clone().multiply(new le().compose(new B(t,e,i),new mi().setFromEuler(new Mi(o,l,c)),new B(s,r,a)))}geo(t,e,i,s=0,r=0,a=0,o={}){let{sx:l=1,sy:c=1,sz:h=1,rx:u=0,ry:f=0,rz:m=0}=o,v=this.mat(s,r,a,l,c,h,u,f,m),d=e+"|"+Math.floor(v.elements[12]/Wd),p=this.b[d]||(this.b[d]={p:[],n:[],u:[],c:[],mat:e}),x=t.attributes.position,M=t.attributes.normal,w=t.attributes.color,S=t.index,y=this.mats[e].userData.esc||1,_=v.determinant()<0;qd.getNormalMatrix(v),Ln.set(i);let g=S?S.count:x.count;for(let b=0;b<g;b++){let A=_?b-b%3+(2-b%3):b,C=S?S.getX(A):A;jt.fromBufferAttribute(x,C).applyMatrix4(v),Ji.fromBufferAttribute(M,C).applyMatrix3(qd).normalize(),p.p.push(jt.x,jt.y,jt.z),p.n.push(Ji.x,Ji.y,Ji.z);let O=Math.abs(Ji.x),D=Math.abs(Ji.y),U=Math.abs(Ji.z);D>.55&&D>=Math.max(O,U)*.8?p.u.push(jt.x*y,jt.z*y):O>U?p.u.push(jt.z*y,jt.y*y):p.u.push(jt.x*y,jt.y*y),p.c.push(Ln.r*(w?w.getX(C):1),Ln.g*(w?w.getY(C):1),Ln.b*(w?w.getZ(C):1))}return this}cx(t,e,i,s,r,a,o,l="#fff",c){return this.geo(bi,o,l,t,e+r/2,i,{...c,sx:s,sy:r,sz:a})}cil(t,e,i,s,r,a,o,l="#fff",c=12,h){return this.geo(ec(`c${(s/r).toFixed(2)},${c}`,()=>new _e(s/r,1,1,c)),o,l,t,e+a/2,i,{...h,sx:r,sy:a,sz:r})}esf(t,e,i,s,r,a="#fff",o={}){return this.geo(ec("e",()=>new Pe(1,16,12)),r,a,t,e,i,{...o,sx:s*(o.sx||1),sy:s*(o.sy||1),sz:s*(o.sz||1)})}barra(t,e,i,s,r,a,o,l,c="#fff"){let h=new B(t,e,i),u=new B(s,r,a),f=u.clone().sub(h),m=new Mi().setFromQuaternion(new mi().setFromUnitVectors(new B(0,1,0),f.clone().normalize())),v=h.add(u).multiplyScalar(.5);return this.geo(ec("b",()=>new _e(1,1,1,7)),l,c,v.x,v.y,v.z,{sx:o,sy:f.length(),sz:o,rx:m.x,ry:m.y,rz:m.z})}prisma(t,e,i,s,r,a,o,l){let c=new Ei(t.map(h=>new st(...h)));return this.geo(new Ni(c,{depth:e,bevelEnabled:!1,curveSegments:6}),i,s,r,a,o,l)}telhado(t,e,i,s,r,a,o="#fff",l="telha"){this.prisma([[-.35,0],[i/2,e],[i+.35,0],[i+.35,-.12],[i/2,e-.14],[-.35,-.12]],t+.5,l,o,s+t/2+.25,r,a,{ry:-Math.PI/2,sx:-1}),this.barra(s-t/2-.25,r+e,a-i/2,s+t/2+.25,r+e,a-i/2,.13,l,l==="telha"?"#e8b49a":o)}inst(t,e,i,s,r,a={}){let{sx:o=a.s||1,sy:l=a.s||1,sz:c=a.s||1,rx:h=0,ry:u=0,rz:f=0}=a,m=this.mat(i,s,r,o,l,c,h,u,f),v=t+"|"+Math.floor(m.elements[12]/Wd);return(this.ins[v]||(this.ins[v]={t,l:[]})).l.push([m,e]),this}janela(t,e,i,s,r="#fff",a=1){this.inst("mold",r,t,e,i,{s:a}),this.inst("folhas",s,t,e+.06*a,i,{s:a}),this.inst("peitoril","#fff",t,e,i,{s:a})}porta(t,e,i,s,r="#fff",a=1){this.inst("moldP",r,t,e,i,{s:a}),this.inst("porta",s,t,e,i,{s:a})}placa(t,e,i,s,r,a,o="#1463a5",l="#fff",c=0){this.extra.push({txt:t,w:e,h:i,fundo:o,letra:l,M:this.mat(s,r,a,1,1,1,0,c,0)})}fecha(t){let e=new Zt,i=0,s=r=>(r.userData.solto=!0,r);for(let r of Object.values(this.b)){let a=new Se;for(let[l,c,h]of[["position",r.p,3],["normal",r.n,3],["uv",r.u,2],["color",r.c,3]])a.setAttribute(l,new Xe(new Float32Array(c),h));a.computeBoundingSphere();let o=new Vt(s(a),this.mats[r.mat]);o.castShadow=r.mat!=="luz",o.receiveShadow=!0,o.matrixAutoUpdate=!1,e.add(o),i+=r.p.length/9}for(let{t:r,l:a}of Object.values(this.ins)){let[o,l]=E1[r],c=new fs(ec("p"+r,l),this.mats[o],a.length);a.forEach(([h,u],f)=>{c.setMatrixAt(f,h),c.setColorAt(f,Ln.set(u))}),c.castShadow=!["paralelo","mato","peitoril","mold","moldP","flor","bandeira","capim"].includes(r),c.receiveShadow=!0,c.matrixAutoUpdate=!1,c.computeBoundingSphere(),e.add(c)}for(let r of this.extra){let a=t(512,Math.round(512*r.h/r.w),(l,c,h)=>{l.fillStyle=r.fundo,l.fillRect(0,0,c,h),l.strokeStyle=r.letra,l.lineWidth=h*.05,l.strokeRect(h*.07,h*.07,c-h*.14,h-h*.14);let u=h*.6;l.textAlign="center",l.textBaseline="middle";do l.font=`800 ${u}px Grandstander, sans-serif`,u*=.94;while(l.measureText(r.txt).width>c*.88);l.fillStyle=r.letra,l.fillText(r.txt,c/2,h*.54)}),o=new Vt(s(new si(r.w,r.h)),new Me({map:a,roughness:.55}));o.applyMatrix4(r.M),o.receiveShadow=!0,e.add(o)}return this.tri=i,e}};var Qn=.36,Fe=(n,t=20,e=16)=>new Pe(n,t,e),He=(n,t,e,i=18)=>new _e(n,t,e,i),hr=(n,t,e)=>new ze(n,t,e),Dn=(n,t,e=8,i=22)=>new je(n,t,e,i),T1=(n,t,e)=>new B(n,t,e),au=(n,t)=>"#"+new bt(n).multiplyScalar(t).getHexString();function w1(n,t){let e=n.cabelo==="careca"?"#5a4030":CABCOR[n.corCab][0],i=OLHOS[n.olho],s=n.g==="menina",r=n.pele>5?"#6e2428":"#a4544a";return Kn(512,390,(a,o,l)=>{a.translate(o/2,l/2-8),a.scale(12.2,12.2);let c=t==="uau",h=t==="susto";for(let u of[-1,1]){let f=u*8.3,m=a.createRadialGradient(u*13,9,0,u*13,9,4.5),v=n.pele>4?"190,60,50":"238,100,85";if(m.addColorStop(0,`rgba(${v},${c?.55:.4})`),m.addColorStop(1,`rgba(${v},0)`),a.fillStyle=m,a.fillRect(u*13-5,4,10,10),t==="feliz")a.beginPath(),a.arc(f,4,4,Math.PI*1.05,TAU*.975),line("#1d1512",1.7);else if(t==="pisca")L([f-4,3.2,f,4,f+4,3.2],"#1d1512",1.5);else if(t==="tonto")L([f-3,-1,f+3,5],"#1d1512",1.6),L([f+3,-1,f-3,5],"#1d1512",1.6);else{let d=c?1.16:h?1.1:1,p=h?.66:1;E(f,2,5*d,5.9*d,"#fff"),E(f,2.5,3.9*d*p,4.7*d*p,i),E(f,3.4,3*p,3*p,"rgba(255,255,255,.22)"),E(f,2.6,2.1*p,2.8*p,"#120c0a"),c?estrela(f+1,.8,1.9,"#fff"):(E(f+1.4,.6,1.3,1.4,"#fff"),E(f-1.3,4.3,.6,.6,"#fff")),a.beginPath(),a.ellipse(f,1.6,5.2*d,5.9*d,0,Math.PI*1.1,TAU*.95),line("#2a1c16",1.1)}if(s&&t!=="tonto")for(let d of[0,1])L([f+u*(4+d*.5),-1+d*2.4,f+u*(6.4+d*.5),-2.6+d*2.2],"#1d1512",1);a.beginPath(),a.ellipse(f,c?-7.6:t==="feliz"?-6.5:-5.5,4.8,2,h?u*.28:0,Math.PI*1.1,TAU*.95),line(au(e,.95),1.5)}t==="tonto"||h?E(0,13.4,h?2:2.6,h?1.7:2.4,"#8d2f33"):c?(E(0,13.6,3.6,4.2,"#8d2f33"),E(0,16,2.4,1.5,"#e2747a")):t==="feliz"?(Q("M-7 10.500q7 2.800 14 0q-1 7.800-7 7.800t-7-7.800z","#8d2f33"),Q("M-6.200 11q6.200 2.300 12.400 0l-.7 2.400q-5.500 1.500-11 0z","#fff"),E(0,16.6,3,1.3,"#e2747a")):Q("M-5 12q5 4.400 10 0",null,r,1.4)})}var A1="M-120 92l34-54 44-22 30-44 22-58 20-22h72l14 30-12 16-44 8-4 20 36 4 0 16-38 8-20 52 12 40 30 18-40 10-34-30-44-2-16 34-46 2 10-36-22 4z";function R1(n){let t=PANOS[n.camisa],e=new bt(t).getHSL({}).l>.62,i=e?"#1463a5":"#fff",s=1024,r=420;return Kn(s,r,a=>{R(0,0,s,r,t);let o=rng(4);for(let l=0;l<900;l++)R(o()*s,o()*r,7,1.5,l%2?"rgba(255,255,255,.07)":"rgba(20,25,40,.06)");if(n.estampa==="listras")for(let l=40;l<r;l+=78)R(0,l,s,34,i);a.save(),a.translate(s/2,r*.5),({boto(){E(0,84,128,17,e?"#8fd6e8":"rgba(255,255,255,.5)"),boto(0,-4,2.9,-.3)},farol(){for(let l of[-1,1])Pg([0,-96,l*190,-140,l*190,-50],e?"rgba(255,190,40,.55)":"rgba(255,230,120,.55)");Pg([-34,112,-22,-70,22,-70,34,112],"#fffdf6");for(let l of[-36,22,80])Pg([-28-(l+36)*.05,l+26,-25-(l+36)*.05,l,25+(l+36)*.05,l,28+(l+36)*.05,l+26],"#e24d30");R(-19,-110,38,40,"#ffe27a",3),Q("M-28-108q4-30 28-32q24 2 28 32z","#c33f2e")},dino(){let l=new Path2D(A1);a.save(),a.clip(l),["#e8434f","#f58a35","#ffcf3f","#45c2b0","#2f6fc4","#8257c2"].forEach((c,h)=>R(-140,-112+h*37,300,38,c)),a.restore(),a.strokeStyle="#fff",a.lineWidth=5,a.stroke(l)},estrela(){estrela(0,6,104,e?"#f08a1c":"#ffd23e",0),estrela(-176,-60,30,i),estrela(176,60,30,i)},coracao(){coracao(0,20,8.6,e?"#e24d30":"#fff"),coracao(-170,-40,2.4,i),coracao(170,60,2.4,i)},flor(){for(let l=0;l<6;l++){let c=l*TAU/6;E(Math.cos(c)*58,Math.sin(c)*58,44,44,l%2?"#ff8fb8":"#ffb3cf")}E(0,0,38,38,"#ffc533"),E(-10,-8,8,8,"#fff3c4")},bola(){E(0,0,104,104,"#fff"),a.strokeStyle="#22303c",a.lineWidth=7,a.beginPath(),a.arc(0,0,104,0,TAU),a.stroke();let l=[...Array(5)].map((c,h)=>[Math.sin(h*TAU/5)*40,-Math.cos(h*TAU/5)*40]);Pg(l.flat(),"#22303c"),l.forEach(([c,h])=>L([c,h,c*2.5,h*2.5],"#22303c",7))}}[n.estampa]||(()=>{}))(),a.restore(),R(0,0,s,16,au(t,.8))})}function C1(n){let t=new Pe(1,48,30),e=t.attributes.position,i=T1(),s=n==="topete",r=n==="crespo"?1:n==="cachos"?.32:0,a=!["curto","topete","crespo"].includes(n);for(let o=0;o<e.count;o++){i.fromBufferAttribute(e,o).normalize();let l=Math.atan2(i.x,i.z),c=Math.abs(l),h=(d,p,x)=>(x=clamp((x-d)/(p-d),0,1),x*x*(3-2*x)),u=lerp(s?.6:a?.5+.1*Math.cos(l*2+.6):.56,0,h(.78,1.15,c));u=lerp(u,a?-.72:-.5,h(1.5,2.1,c)),!a&&c>1.18&&c<1.42&&(u-=.14),u+=c<1?.035*Math.sin(l*(s?9:a?7:17)+1):.02*Math.sin(l*13);let f=h(u-.02,u+.1,i.y),m=h(.3,1,i.y),v=lerp(.93,1.035+m*(s?.1:.05),f);if(v+=f*(.005*Math.sin(l*21+i.y*9)+.009*Math.sin(i.x*11+i.z*8+i.y*5)),r&&(v+=f*r*(.3*h(-.5,.25,i.y)+.035*Math.sin(i.x*17)*Math.sin(i.y*15+1)*Math.sin(i.z*16))),s){let d=Math.exp(-((i.x-.22)**2)*5-(i.y-.72)**2*9)*h(.1,.6,i.z)*f;v+=d*.2+f*.018*Math.sin(i.x*13-i.z*9)}e.setXYZ(o,i.x*v,i.y*v,i.z*v*.97)}return t.computeVertexNormals(),t}function P1(n){let t=[];if(n==="longo"){t.push([Fe(1,26,20).scale(.345,.46,.2).translate(0,-.2,-.2)]);for(let e of[-1,1])t.push([Fe(1,14,12).scale(.1,.33,.13).translate(e*.32,-.16,-.03)])}if(n==="cachos")for(let e=0;e<26;e++){let i=Math.PI+(e%13-6)*.34,s=e<13?0:1;t.push([Fe(.105,10,8).translate(Math.sin(i)*(.36+s*.03),-.02-s*.17+Math.sin(e*5)*.025,Math.cos(i)*(.34+s*.02))])}if(n==="rabo"){for(let e=0;e<6;e++)t.push([Fe([.11,.15,.16,.145,.11,.065][e],14,10).translate(0,.2-e*.095-e*e*.006,-.4-Math.sin(e*.6)*.12)]);t.push([Dn(.095,.035).rotateX(.5).translate(0,.22,-.37),1])}if(n==="trancas")for(let e of[-1,1]){for(let i=0;i<6;i++)t.push([Fe(.083-i*.005,12,9).scale(1,.9,.9).translate(e*(.355+Math.sin(i*.5)*.03+i%2*.018),-.1-i*.098,.03-i*.004)]);t.push([Dn(.05,.026).rotateX(1.57).translate(e*.385,-.63,.01),1]),t.push([Fe(.05,10,8).scale(1,1.3,1).translate(e*.385,-.71,.01)])}if(n==="coques")for(let e of[-1,1])t.push([Fe(.165,18,14).translate(e*.25,.36,-.04),0,1]),t.push([Dn(.12,.03).rotateX(1.57).rotateZ(-e*.6).translate(e*.19,.27,-.04),1,1]);return t}function I1(n,t,e,i){let s=ai;e(i,He(.064,.064,.1,16),s("#fff"),0,.085,0),e(i,He(.082,.092,.075,18).scale(1,1,1.12),s(n),0,.035,-.005),e(i,Fe(.1,20,14).scale(.9,.66,1.55),s(n),0,.002,.055),e(i,Fe(.088,18,12).scale(.98,.55,.8),s(t),0,-.012,.15),e(i,new Si(.088,.13,6,18).rotateX(Math.PI/2).scale(1.06,.36,1),s("#fff"),0,-.038,.06),e(i,new Si(.09,.13,4,18).rotateX(Math.PI/2).scale(1.05,.1,1),s(t),0,-.034,.06);for(let r=0;r<3;r++)e(i,new Si(.009,.07,3,6).rotateZ(Math.PI/2+(r%2?.25:-.25)),s(t),0,.068-r*.012,.065+r*.033);for(let r of[-1,1])for(let a of[.02,.055])e(i,new ze(.012,.06,.016).rotateX(.45),s(t),r*.09,.01,a)}var L1={pescador:n=>[[new Wn([[0,.36],[.16,.35],[.3,.27],[.36,.1],[.38,.03],[.66,-.05],[.67,-.03],[.4,.07]].map(t=>new st(...t)),30),"#efc76f","palha"],[He(.385,.395,.08,30).translate(0,.08,0),"#ef5b3f","tecido"]],bone:()=>[[new Pe(.43,28,12,0,TAU,0,Math.PI/2).scale(1,.86,1),"#1463a5","tecido"],[He(.3,.3,.035,26).scale(1,1,1.15).translate(0,.03,.36),"#ef5b3f","tecido"],[Fe(.035).translate(0,.37,0),"#ef5b3f","tecido"],[He(.1,.1,.03,20).rotateX(1.25).translate(0,.2,.405),"#ffc533","liso"]],pirata:()=>{let n=new Ei;n.moveTo(-.58,.1),n.quadraticCurveTo(-.36,.5,0,.5),n.quadraticCurveTo(.36,.5,.58,.1),n.quadraticCurveTo(0,.2,-.58,.1);let t=new Ni(n,{depth:.05,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,curveSegments:14});return[[new Pe(.43,24,10,0,TAU,0,Math.PI/2).scale(1,.8,1),"#24262e","tecido"],[t.clone().rotateX(-.12).translate(0,-.02,.36),"#2a2d36","tecido"],[t.clone().rotateX(.12).translate(0,-.02,-.42),"#24262e","tecido"],[Fe(.085).scale(1,1,.5).translate(0,.27,.42),"#fff","liso"],[hr(.09,.05,.05).translate(0,.18,.435),"#fff","liso"],...[-1,1].map(e=>[Fe(.022).translate(e*.032,.27,.465),"#111","liso"])]},faroleiro:()=>[[He(.5,.42,.2,30).translate(0,.27,0),"#fff","tecido"],[He(.425,.425,.17,30).translate(0,.1,0),"#0d2b4e","tecido"],[He(.33,.33,.03,26).scale(1,1,.8).rotateX(.25).translate(0,.01,.3),"#15171d","liso"],[Fe(.07).scale(1,1,.5).translate(0,.2,.44),"#ffc533","ouro"]],boto:()=>[[new Pe(.45,28,14,0,TAU,0,Math.PI*.56),"#6f8ba3","tecido"],[new se(.15,.34,10).scale(.35,1,1).rotateX(-.5).translate(0,.52,-.08),"#587489","tecido"],[Fe(.15).scale(1,.6,1.3).translate(0,.1,.46),"#dbe7ee","tecido"],...[-1,1].map(n=>[Fe(.04).translate(n*.19,.2,.38),"#16222e","liso"])],carnaval:()=>[[He(.36,.33,.52,30).translate(0,.32,0),"#7d3cae","tecido"],[He(.58,.58,.035,34).translate(0,.06,0),"#7d3cae","tecido"],[He(.345,.345,.1,30).translate(0,.13,0),"#ffc533","ouro"],...[0,1,2,3,4].map(n=>[Fe(.05).translate(Math.sin(n*1.2)*.35,.3+n%2*.14,Math.cos(n*1.2)*.35),["#3ad0c0","#ef5b3f","#ffc533"][n%3],"liso"]),...[0,1,2].map(n=>[new se(.09,.6,8).scale(1,1,.3).rotateZ(-.5+n*.22).translate(.38,.5+n*.05,-.06),["#3ad0c0","#ffc533","#ef5b3f"][n],"tecido"])],coroa:()=>[[He(.42,.4,.13,30,1).translate(0,.12,0),"#ffc533","ouro"],...[...Array(9)].flatMap((n,t)=>{let e=t*TAU/9,i=Math.sin(e)*.41,s=Math.cos(e)*.41;return[[new se(.09,.26,8).translate(i,.29,s),"#ffc533","ouro"],[Fe(.05,10,8).translate(i,.43,s),t%2?"#ff9fb0":"#fff","liso"]]})]},sc=class{constructor(t,e){this.i=t,this.mats=e,this.g=new Zt,this.fase=0,this.yaw=.5,this.esq=0,this.vEsq=0,this.t=t*1.7,this.ar=0,this.fel=0,this.incl=0,this.pitch=0,this.ult=0,this.curva=0,this.pla=0,this.veste(perfil(t))}veste(t){if(this.corpo){this.g.remove(this.corpo);for(let F of this.texs)F.dispose();this.corpo.traverse(F=>{F.geometry&&F.geometry.dispose()})}this.pf=t,this.hat=null;let{i:e,g:i}=this,s=_a("tecido"),r=_a("cabelo"),a=this.corpo=new Zt;i.add(a),this.texs=[];let o=F=>(this.texs.push(F),F),l=PELES[t.pele][0],c=new wn({color:l,roughness:.58,sheen:t.pele>4?.25:.5,sheenColor:"#ff9a78",sheenRoughness:.5}),h=(F,z="#fff")=>new Me({map:F,color:z,normalMap:s.normalMap,normalScale:new st(.7,.7),roughness:.88}),u=(F,z,k,W=0,K=0,q=0)=>{let j=new Vt(z,k);return j.position.set(W,K,q),j.castShadow=j.receiveShadow=!0,F.add(j),j},f=PANOS[t.camisa],m=PANOS[t.corB],v=t.cadeira,d=t.baixo==="calca",p=this.tronco=new Zt;p.position.y=.5,a.add(p);let x=new Wn([[.245,-.03],[.25,.06],[.235,.22],[.215,.34],[.15,.415],[.1,.43]].map(F=>new st(...F)),30,Math.PI);x.scale(1,1,.8);{let F=x.attributes.uv,z=x.attributes.position;for(let k=0;k<F.count;k++)F.setY(k,(z.getY(k)+.03)/.46)}u(p,x,h(o(R1(t)))),t.baixo==="saia"?(u(p,He(.245,.36,.25,26).scale(1,1,.86),ai(m),0,-.1,0),u(p,He(.362,.368,.03,26).scale(1,1,.86),ai("#fff"),0,-.215,0)):u(p,He(.235,.24,.14,26).scale(1,1,.8),ai(m),0,-.05,0),u(p,He(.085,.1,.14,14),c,0,.45,0);let M=ai(au(f,.9));this.br=[-1,1].map(F=>{let z=new Zt;z.position.set(F*.215,.35,0),p.add(z),u(z,new Si(.082,.1,6,14),M,0,-.05,0);let k=new Zt;return k.position.y=-.14,z.add(k),u(k,new Si(.05,.17,6,12),c,0,-.07,0),u(k,Fe(.07,14,10),c,0,-.2,0),z.q=F,z.ante=k,z});let w=d?ai(m):c,S=t.baixo==="saia"?c:ai(m),y=PANOS[t.tenis],_=["#ffffff","#ffc533","#2fae6b"][t.tenis%3];this.pe=[-1,1].map(F=>{let z=new Zt;z.position.set(F*.115,.5,0),a.add(z),u(z,He(.115,.125,.2,16).scale(t.baixo==="saia"?.62:1,1,t.baixo==="saia"?.62:1),S,0,-.07,0),u(z,new Si(d?.078:.06,.16,6,12),w,0,-.14,0);let k=new Zt;k.position.y=-.235,z.add(k),u(k,new Si(d?.074:.056,.15,6,12),w,0,-.1,0);let W=new Zt;return W.position.y=-.225,k.add(W),I1(y,y===_?"#1463a5":_,u,W),{a:z,j:k,p:W,q:F}});let g=this.cab=new Zt;g.position.y=.78,p.add(g),u(g,Fe(Qn,30,22).scale(1,1,.95),c);for(let F of[-1,1])u(g,Fe(.085,14,10).scale(.5,1,.8),c,F*Qn,-.03,-.01),u(g,Fe(.045,10,8).scale(.4,1,.8),ai(PELES[t.pele][1]),F*Qn*1.085,-.03,.01);u(g,Fe(.045,14,10).scale(1.05,.8,.8),c,0,-.075,Qn*.97),this.face={};for(let F of["normal","pisca","feliz","tonto","uau","susto"])this.face[F]=o(w1(t,F));this.fm=new Me({map:this.face.normal,transparent:!0,roughness:.35,polygonOffset:!0,polygonOffsetFactor:-2});let b=u(g,new Pe(Qn*1.006,32,24,Math.PI/2-1.05,2.1,.75,1.6).scale(1,1,.955),this.fm);b.castShadow=!1;let[A,C]=CABCOR[t.corCab],O=new Me({map:r.map,normalMap:r.normalMap,normalScale:new st(.3,.3),roughness:.6,color:new bt(A).lerp(new bt(C),.35)});if(this.cabelo=null,this.volume=null,t.cabelo!=="careca"){this.cabelo=u(g,C1(t.cabelo).scale(Qn,Qn,Qn),O);for(let F of[0,1]){let z=P1(t.cabelo).filter(q=>!!q[2]==!!F);if(!z.length)continue;let k=new Zt;g.add(k);let W=z.filter(q=>!q[1]),K=z.filter(q=>q[1]);W.length&&u(k,Xt(W.map(j=>[j[0],"#fff"])),O).geometry.deleteAttribute("color");for(let q of K)u(k,q[0],ai(m==="#ffffff"?"#ef5b3f":m));F&&(this.volume=k)}}if(t.oculos){let F=ai("#2b3140"),z=[];for(let W of[-1,1])z.push([Dn(.088,.012,8,24).translate(W*.112,0,.375),"#fff"]),z.push([hr(.012,.012,.36).translate(W*.215,.012,.2),"#fff"]);z.push([hr(.05,.014,.014).translate(0,.012,.385),"#fff"]),u(g,Xt(z),F).geometry.deleteAttribute("color")}if(t.audio)for(let F of[-1,1])u(g,new Si(.032,.07,4,10).rotateX(.3).translate(F*.375,.045,-.055),ai("#33b5b0")),u(g,Dn(.05,.009,6,14).rotateY(1.57).translate(F*.4,-.01,-.01),ai("#fff"));if(t.girassol){u(p,Dn(.15,.016,6,24).scale(1,1.55,1).rotateX(-.16).translate(0,.24,.185),ai("#2f8f4a"));for(let F=0;F<7;F++){let z=F*TAU/7;u(p,Fe(.026,8,6).translate(Math.cos(z)*.046,Math.cos(0)*.02+Math.sin(z)*.046,.235),ai("#ffc533"))}u(p,Fe(.03,8,6).translate(0,.02,.25),ai("#5b3820"))}if(this.rodas=null,v){let F=this.cadeira=new Zt,z=ai(f==="#2b3140"?"#e24d30":"#2b3140"),k=ai("#c4ccd4");a.add(F),u(F,hr(.5,.06,.44).translate(0,.37,-.02),z),u(F,hr(.5,.42,.05).translate(0,.6,-.27),z);for(let W of[-1,1])u(F,He(.018,.018,.5,8).translate(W*.24,.66,-.28),k),u(F,He(.018,.018,.22,8).rotateX(1.2).translate(W*.24,.89,-.36),k),u(F,He(.018,.018,.34,8).rotateX(-.5).translate(W*.2,.26,.22),k),u(F,Dn(.065,.025,8,14).rotateY(1.57).translate(W*.2,.08,.2),z);u(F,hr(.36,.025,.16).translate(0,.13,.36),k),this.rodas=[-1,1].map(W=>{let K=new Zt;K.position.set(W*.32,.3,-.06),F.add(K);let q=[];for(let j=0;j<6;j++)q.push([He(.008,.008,.54,5).rotateX(j*Math.PI/6),"#dfe5ea"]);return u(K,Xt([[Dn(.285,.03,10,30).rotateY(1.57),"#23272e"],[Dn(.25,.012,6,26).rotateY(1.57).translate(W*.035,0,0),PANOS[t.corB]],[He(.05,.05,.07,14).rotateZ(1.57),PANOS[t.corB]],...q]),$d),K})}else this.cadeira=null;let D=this.pand=new Zt;{let F=[["#ef5b3f",1,1],["#ffc533",-1,1],["#1463a5",-1,-1],["#3fb58a",1,-1]].map(([k,W,K])=>{let q=new Se,j=[0,K*.5,0,W*.62,0,-.1,0,0,.07];return q.setAttribute("position",new ee(W*K>0?j.slice(3,6).concat(j.slice(0,3),j.slice(6)):j,3)),q.setAttribute("uv",new ee([0,0,1,0,0,1],2)),q.computeVertexNormals(),[q,k]}),z=u(D,Xt(F),D1);z.castShadow=!1;for(let k of[-1,1])u(D,He(.007,.007,.5,4).rotateZ(k*.5).translate(k*.13,-.28,.05),ai("#fff"))}D.position.y=1.78,D.rotation.x=-.9,D.visible=!1,a.add(D);let U=[];a.traverse(F=>{F.isGroup&&U.push(F)});for(let F of U){let z={};for(let k of[...F.children])k.isMesh&&!k.material.map&&k.material.color&&!k.material.vertexColors&&(z[k.material===c?"pele":"cor"]||=[]).push(k);for(let k in z){let W=z[k];if(W.length<2&&k==="pele")continue;let K=new Vt(Xt(W.map(q=>[q.geometry,k==="pele"?"#fff":q.material.color,q.position.x,q.position.y,q.position.z])),k==="pele"?c:$d);K.castShadow=K.receiveShadow=!0,W.forEach(q=>{F.remove(q),q.geometry.dispose()}),F.add(K)}}this.alt=alturaDe(t.idade),i.scale.setScalar(this.alt),this.ck=clamp(1.1-(t.idade-3)*.024,.84,1.1),g.scale.setScalar(this.ck),this.chapeu(Save.d.hat[e])}chapeu(t){this.hatId=t,this.hat&&(this.cab.remove(this.hat),this.hat=null);let e=L1[t],i=!!e;if(this.volume&&(this.volume.visible=!i),this.cabelo&&this.cabelo.scale.setScalar(i&&this.pf.cabelo==="crespo"?.86:1),!i)return;let s=this.hat=new Zt,r={};for(let[a,o,l]of e())(r[l]||(r[l]=[])).push([a,o]);for(let a in r){let o=new Vt(Xt(r[a]),this.mats[a]);o.castShadow=!0,s.add(o)}s.position.set(0,.15,-.015),s.rotation.x=-.1,this.cab.add(s)}anima(t,e){let s=b=>1-Math.exp(-e*b),r=Math.abs(t.vx),a=t.desl>0?1:0,o=a?0:clamp(r/5,0,1.15);this.t+=e;let l=this.fase;this.fase+=r*e*2.9/this.alt,this.passo=t.chao&&!a&&r>.6&&Math.floor(l/Math.PI)!==Math.floor(this.fase/Math.PI);let c=t.olhar!==void 0?t.olhar:t.dir*lerp(.55,1.12,clamp(r/2,0,1)),h=c-this.yaw;this.yaw+=h*s(12),this.curva+=(clamp(h*.22,-.3,.3)-this.curva)*s(10),this.ar+=((t.chao?0:1)-this.ar)*s(t.chao?18:12),this.fel+=((t.feliz||t.toca>0?1:0)-this.fel)*s(t.toca>0?18:9),this.pla+=((t.plana?1:0)-this.pla)*s(12);let u=(t.vx-this.ult)/Math.max(e,.001);this.ult=t.vx,this.incl+=(clamp(u*.014,-.36,.36)-this.incl)*s(8);let f=t.chao&&t.solo?Math.atan2(t.solo(t.x+.25)-t.solo(t.x-.25),.5):0;this.pitch+=(f-this.pitch)*s(10),this.vEsq+=(-this.esq*260-this.vEsq*15)*e,this.esq=clamp(this.esq+this.vEsq*e,-.34,.3);let m=this.esq+(t.chao?0:clamp(Math.abs(t.vy)*.008,0,.11))*(1-this.pla),v=t.giro>0?1-t.giro/.46:0,d=v*(2-v)*TAU*2;this.g.position.set(t.x,t.y,t.z||0),this.g.rotation.y=this.yaw+d*t.dir;let p=this.corpo;p.scale.set(1-m*.55,1+m,1-m*.55);let x=Math.sign(this.yaw)||1;if(p.rotation.z=-this.curva*.8,p.rotation.x=this.rodas?-this.pitch*x*.8*Math.abs(Math.sin(this.yaw)):a*-.55,this.rodas)for(let b of this.rodas)b.rotation.x+=t.vx*x*e/.3/this.alt;let M=!!this.rodas,w=M?0:Math.abs(Math.sin(this.fase))*.05*o*(1-this.ar),S=Math.sin(this.t*2.4)*.006*(1-o),y=this.fel*(t.chao?Math.abs(Math.sin(this.t*7))*(M?.05:.12):0);p.position.y=-.03*o*(M?0:1)+y-a*.1;let _=this.tronco;_.position.y=.5+w+S,_.rotation.x=o*.16*(M?.7:1)+this.incl*x-(M?0:this.pitch*x*.35)-this.ar*clamp(t.vy*.012,-.16,.16)+(t.pisao?.5:0),_.rotation.z=M?0:Math.sin(this.fase)*.05*o,_.rotation.y=M?0:Math.sin(this.fase)*.14*o,this.cab.rotation.x=-_.rotation.x*.7+Math.sin(this.t*1.3)*.025,this.cab.rotation.y=-this.yaw*.28+Math.sin(this.t*.7)*.07*(1-o),this.cab.rotation.z=-_.rotation.z+Math.sin(this.t*.9)*.025+(t.tonto?Math.sin(this.t*22)*.15:0);for(let b of this.br){let A=Math.sin(M?this.fase*.7:this.fase+(b.q>0?0:Math.PI))*o;b.rotation.x=lerp(A*(M?.6:.95)-(M?.2:0),-.5,this.ar)*(1-this.fel)*(1-this.pla),b.rotation.z=b.q*lerp(lerp(lerp(.13,M?.7:1.5,this.ar*.8),2.6+Math.sin(this.t*14)*.2,this.fel),2.85,this.pla),v&&(b.rotation.z=b.q*1.55),b.ante.rotation.x=-lerp(.25+o*.9,.2,Math.max(this.ar,this.fel,this.pla))}this.pand.visible=this.pla>.2,this.pand.visible&&(this.pand.scale.setScalar(this.pla),this.pand.rotation.z=Math.sin(this.t*3)*.12);for(let b of this.pe){if(M){b.a.position.y=.46,b.a.rotation.x=-1.32,b.j.rotation.x=1.2,b.p.rotation.x=.12;continue}let A=this.fase+(b.q>0?Math.PI:0),C=Math.cos(A)*.3*o,O=Math.max(0,-Math.sin(A))*.17*o;a&&(C=b.q>0?.42:.3,O=b.q>0?.16:.02),t.chao&&t.solo&&!a&&(O+=clamp((t.solo(t.x+x*C*.9)-t.y)/this.alt,-.16,.2)),C=lerp(C,b.q*.16,this.ar),O=lerp(O,t.pisao?.26:b.q>0?.2:.1,this.ar),O-=y;let D=.5+w-O-.05,U=clamp(Math.hypot(C,D),.1,.235*2-.004),F=Math.atan2(C,D),z=Math.acos(U/2/.235);b.a.position.y=.5+w,b.a.rotation.x=-(F+z),b.j.rotation.x=2*z,b.p.rotation.x=-(F+z)*-1-2*z-this.pitch*x*(1-this.ar)+Math.max(0,-Math.sin(A))*.5*o}let g=t.tonto?"tonto":t.uau>0?"uau":t.feliz||t.toca>0?"feliz":t.susto?"susto":this.t%3.6<.13?"pisca":"normal";this.fm.map!==this.face[g]&&(this.fm.map=this.face[g])}pancada(t){this.vEsq-=t}},$d=new Me({vertexColors:!0,roughness:.6}),D1=new Me({vertexColors:!0,roughness:.7,side:ri,emissive:"#fff",emissiveIntensity:.04}),Yd={},ai=n=>Yd[n]||(Yd[n]=new Me({color:n,roughness:.6}));var Ri={vel:5.3,acel:34,freio:30,ar:20,arD:30,g:34,pulo:12.1,coyote:.11,buffer:.13,queda:19},rc=class{constructor(t,e,i,s){Object.assign(this,{i:t,dif:e,x:i,y:s,vx:0,vy:0,dir:1,chao:!0,coy:0,buf:0,z:t?.55:-.25,hp:DIFS[e].hp,inv:0,conchas:0,lixo:0,estrelas:0,ouro:0,pontos:0,bolha:null,seguro:[i,s],poder:null,tp:0,duplo:!1,plat:null,auto:0,tonto:0,feliz:0,fora:0,chegou:!1,seg:!1,giro:0,giroE:0,ar1:!1,turbo:0,toca:0,uau:0,preso:0,desl:0,pisao:0,embalo:0,embD:1,quiques:0,plana:!1,alt:alturaDe(perfil(t).idade)})}get yc(){return this.y}get filhote(){return this.dif===0}passo(t,e,i){let s=i.ev;this.inv=Math.max(0,this.inv-t),this.tonto=Math.max(0,this.tonto-t),this.feliz=Math.max(0,this.feliz-t);for(let x of["giro","giroE","turbo","toca","uau","desl","embalo"])this[x]>0&&(this[x]=Math.max(0,this[x]-t));if(this.tp>0&&(this.tp-=t)<=0&&(this.poder=null),this.bolha)return this.naBolha(t,e,i);let r=(e.r?1:0)-(e.l?1:0);this.tonto>.9&&(r=0),r&&(this.dir=r);let a=e.ja,o=e.a||e.u;if(a?this.buf=Ri.buffer:this.buf-=t,e.jb&&this.giroE<=0&&this.tonto<=.9&&(this.giro=.46,this.giroE=.7,!this.chao&&!this.ar1&&(this.vy=Math.max(this.vy,4.2),this.ar1=!0),s("giro",this)),e.jd&&this.tonto<=.9&&!this.plat&&(this.chao&&Math.abs(this.vx)>1.5&&this.desl<=0?(this.desl=.5,this.vx=this.dir*8.4,s("desliza",this)):!this.chao&&!this.pisao&&this.y-(i.solo(this.x)??this.y)>.9&&(this.pisao=1,this.vx*=.2,this.vy=-17,s("mergulha",this))),this.filhote&&this.chao&&r){let x=this.x+r*.55;(this.beira(x,i)||i.perigo(this,r))&&(this.buf=.05,this.auto=r)}this.auto&&!this.chao?(r=r||(i.solo(this.x)===null?this.auto:0),i.solo(this.x)===null&&(this.vx=this.auto*Math.max(Math.abs(this.vx),Ri.vel*.96))):this.chao&&this.buf<=0&&(this.auto=0),(this.chao||this.pisao||r&&r!==this.embD)&&(this.embalo=0);let l=this.desl>0?this.dir*Ri.vel*1.25:this.pisao?0:this.embalo>0?this.embD*6.3:r*Ri.vel*(this.turbo>0?1.18:1),c=this.desl>0?9*t:(this.chao?r&&Math.sign(r)===Math.sign(this.vx||r)?Ri.acel:Ri.freio*1.25:r?Ri.arD:Ri.ar)*t;this.vx+=clamp(l-this.vx,-c,c),this.coy=this.chao?Ri.coyote:this.coy-t,this.buf>0&&(this.coy>0||this.poder==="asa"&&this.duplo)&&(this.coy<=0&&(this.duplo=!1),this.vy=Ri.pulo,this.buf=this.coy=0,this.chao=!1,this.plat=null,this.seg=!0,s("pulo",this),this.auto?this.vx=this.auto*Ri.vel:r&&(this.vx=r*Math.max(this.vx*r,Ri.vel*.88))),this.seg&&!o&&this.vy>5&&!this.auto&&!this.filhote&&(this.vy*=.5,this.seg=!1),this.vy=Math.max(-Ri.queda,this.vy-Ri.g*(this.vy<0?1.12:1)*t);let h=i.ventos&&i.ventos.find(x=>this.x>x.x0&&this.x<x.x1&&this.y>x.y-5&&this.y<x.y+3.4);h&&!this.pisao&&(!this.chao||i.solo(this.x)===null)?(this.vy+=(70+(h.y+1.7-this.y)*22)*t,this.vy=clamp(this.vy,-3,7),this.filhote&&r&&(this.vx=r*Math.max(Math.abs(this.vx),4.4)),this.sopro=!0):this.sopro=!1;let u=this.plana;this.plana=!this.chao&&!this.pisao&&(this.sopro||o&&!this.auto&&this.vy<-2.4),this.plana&&(this.vy=Math.max(this.vy,-3.1),u||s("plana",this)),this.plat&&this.chao&&(this.x+=this.plat.dx||0);let f=this.x+this.vx*t,m=i.solo(f,.12);m!==null&&this.y<m-.35?this.vy<=0&&(this.vx=0):this.x=clamp(f,i.ini,i.fim);for(let x of i.portoes)!x.aberto&&Math.abs(this.x-x.x)<.55&&(this.x=x.x+(this.x<x.x?-.55:.55),this.vx=0);for(let x of i.cortinas)!x.fora&&Math.abs(this.x-x.x)<.6&&this.y<x.y+4&&(this.giro>0||this.desl>0||this.pisao||this.filhote?i.abre(x,this):(this.x=x.x+(this.x<x.x?-.6:.6),this.vx=0,x.enc=(x.enc||0)+t,x.enc>.5&&i.dicaCortina(x),x.enc>7&&i.abre(x,this)));let v=this.y,d=this.chao;this.y+=this.vy*t,this.chao=!1,this.plat=null;let p=i.solo(this.x,.2);if(p!==null&&this.vy<=0&&(this.y<=p||d&&this.y-p<.3)&&v>=p-.5)this.pousa(p,d,i);else if(this.vy<=0){for(let x of i.plats)if(!x.off&&this.x>x.x0-.22&&this.x<x.x1+.22&&v>=x.y-.06-Math.abs(x.dy||0)&&this.y<=x.y+(d?.12:0)&&!(e.d&&e.a&&!x.boto)){this.pousa(x.y,d,i),this.plat=x;break}}this.chao&&(this.duplo=!0,this.ar1=!1,this.plana=!1,!this.plat&&i.solo(this.x-.7)!==null&&i.solo(this.x+.7)!==null&&!i.perto(this)&&(this.seguro=[this.x,this.y])),this.filhote&&r&&i.estado==="jogo"&&!i.portoes.some(x=>!x.aberto&&Math.abs(x.x-this.x)<1.2)&&!i.cortinas.some(x=>!x.fora&&Math.abs(x.x-this.x)<1.2)&&(this.preso=Math.abs(this.x-(this.px??this.x))<.004?this.preso+t:0,this.preso>.5&&this.chao&&(this.buf=.1,this.auto=r),this.preso>3&&(this.seguro=[this.x+r*2.5,i.solo(this.x+r*2.5)??this.y],this.preso=0,this.embolha())),this.px=this.x,this.y<i.queda(this.x)-.3&&(s("agua",this),this.cai(i))}beira(t,e){if(e.solo(t)!==null&&Math.abs(e.solo(t)-this.y)<.6||e.solo(t)!==null&&this.plat)return!1;let i=this.plat;return i?t>i.x1+.1||t<i.x0-.1:!(e.ventos||[]).some(s=>t>s.x0&&t<s.x1)&&!e.plats.some(s=>!s.off&&t>s.x0&&t<s.x1&&Math.abs(s.y-this.y)<.3)}pousa(t,e,i){let s=this.vy;this.y=t,this.vy=0,this.chao=!0,this.quiques=0,this.pisao?(this.pisao=0,i.ev("estrondo",this)):e||i.ev("pouso",this,-s)}quica(t,e,i){let s=this.pisao>0;if(this.pisao=this.desl=this.auto=0,this.plana=!1,this.y=e,this.vy=s?18.6:17.5,this.seg=this.chao=!1,this.duplo=!0,this.ar1=!1,this.quiques++,!t&&this.quiques>1){t=this.dir||1;let r=a=>[2,3,4,5].every(o=>i.solo(this.x+a*o)!==null&&i.solo(this.x+a*o)<e);!r(t)&&r(-t)&&(t=-t)}t&&(this.dir=this.embD=t,this.embalo=.5,this.vx=t*Math.max(this.vx*t,6.3))}cai(t){this.filhote||this.dano(t,!0),this.embolha()}embolha(){this.bolha||(this.bolha={t:0},this.vx=this.vy=0,this.auto=this.pisao=this.desl=this.giro=this.embalo=this.quiques=0,this.plana=!1,this.chao=!1)}dano(t,e){return this.filhote||this.inv>0||this.poder==="escudo"?!1:(this.hp--,this.inv=1.7,this.tonto=1.15,e||(this.vy=7,this.vx=-this.dir*4,this.chao=!1),t.ev("dano",this),this.hp<=0&&(this.hp=DIFS[this.dif].hp,this.seguro=[...t.check],this.embolha(),t.ev("volta",this)),!0)}naBolha(t,e,i){let s=this.bolha,r=i.js.find(v=>v!==this&&!v.bolha);s.t+=t;let a=r?r.x-(r.chegou?0:.9):this.seguro[0],o=(r?r.y:this.seguro[1])+2,l=a-this.x,c=o-this.y,h=Math.hypot(l,c),u=Math.min(h/t,clamp(h*3,4,26));h>.01&&(this.x+=l/h*u*t,this.y+=c/h*u*t);let f=i.solo(this.x,.3),m=r&&Math.hypot(r.x-this.x,r.y+.9-this.y)<1.3;h<1.2&&f!==null&&s.t>.6&&(e.ja||s.t>(this.filhote?1.2:2)||m)&&(this.bolha=null,this.vy=0,this.inv=1.5,i.ev("estoura",this))}};var Nn=[["#f6c95c","#2c6e9e"],["#e88468","#2f7a53"],["#86c2dd","#8c3b2b"],["#f3ecdc","#1463a5"],["#e9a6a0","#35506e"],["#a9cf9f","#7b4b2c"],["#f0b27a","#2f6f4f"],["#c5b4dc","#5b3f78"]];function jn(n,t,e,i,[s,r],a={}){n.cx(0,0,-i/2,t,e,i,"reboco",s),n.cx(0,0,-i/2+.04,t+.06,.55,i,"cantaria","#cfc6b8");for(let c of[-1,1])n.cx(c*(t/2-.14),0,-i/2+.06,.32,e,i,"liso","#fffaf0");n.cx(0,e-.28,-i/2+.1,t+.14,.3,i+.1,"liso","#fffaf0"),n.telhado(t,1.35,i,0,e,0);let o=Math.max(2,Math.round(t/1.95)),l=e>5;l&&n.cx(0,3.15,.03,t,.16,.1,"liso","#fffaf0");for(let c=0;c<o;c++){let h=-t/2+t*(c+.5)/o;c===o>>1&&!a.semPorta?n.porta(h,0,0,r):n.janela(h,1.05,0,r),l&&!a.semAlto&&n.janela(h,3.75,0,r)}}function ou(n,t,e,i){n.cil(t,e,i,.12,.2,.4,"ferro","#9aa",8),n.cil(t,e+.4,i,.05,.07,2.7,"ferro","#9aa",8),n.cil(t,e+3.1,i,.17,.1,.42,"luz","#fff",6),n.cil(t,e+3.52,i,.03,.24,.22,"ferro","#9aa",6),n.barra(t-.3,e+2.95,i,t+.3,e+2.95,i,.025,"ferro","#9aa")}function bs(n,t,e,i,s,r){let a=t,o=e;for(let l=0;l<7;l++){let c=t+Math.sin(l*.25+r())*.1*l*s,h=e+(l+1)*.68*s;n.barra(a,o,i,c,h+.04,i,(.17-l*.012)*s,"madeira",l%2?"#c9b090":"#b59c7c"),a=c,o=h}for(let l=0;l<11;l++)n.inst("fronde",l%2?"#6fa04a":"#86b455",a,o,i,{s:s*(.9+r()*.25),ry:l*TAU/11+r()*.3,rz:l%3*.2-.05})}function ts(n,t,e,i,s,r,a){n.barra(t,e,i,t+.1,e+2.2*s,i,.17*s,"madeira","#a08668"),n.barra(t,e+1.6*s,i,t+.8*s,e+2.7*s,i,.08*s,"madeira","#a08668");for(let[o,l,c,h]of[[0,3.1,0,1.15],[-.95,2.75,.2,.85],[.95,2.8,-.1,.9],[.25,2.6,.7,.8],[0,3.8,-.2,.75]])n.inst("copa",a[Math.floor(r()*a.length)],t+o*s,e+l*s,i+c*s,{s:h*s,ry:r()*6})}var ya="#7fa58a";function dn(n,t,e,i,s){n.barra(t-s/2,e+.86,i,t+s/2,e+.86,i,.035,"ferro","#889");for(let r=0;r<=s/.2;r++)n.inst("baluste","#889",t-s/2+r*.2,e,i)}var Ss={casario:[0,()=>{}],museu:[14,n=>{let t="#e2ad3e",e="#2f6f4f";n.cx(0,0,-4,12,6.9,8,"reboco","#fdf8ea"),n.cx(0,0,-3.95,12.1,.6,8,"cantaria","#cfc6b8"),n.cx(0,3.35,-3.94,12.05,.2,8,"liso",t);for(let i of[-5.85,-1.95,1.95,5.85])n.cx(i,0,.03,.32,6.9,.14,"liso",t);n.cx(0,6.6,-3.9,12.3,.34,8.1,"liso",t),n.telhado(12,1.9,8,0,6.9,0);for(let i=0;i<5;i++){let s=-4.7+i*2.35;n.porta(s,3.55,.02,e,t,.95),n.cx(s,3.45,.35,1.5,.1,.7,"cantaria","#ddd"),dn(n,s,3.52,.66,1.4),i%2?n.porta(s,0,.02,e,t):n.janela(s,1.1,.02,e,t)}for(let i=0;i<9;i++)n.cx(7.5-i*.22,0,-1-i*0,.24,.38*(i+1),1.5,"cantaria","#d8cfbd");n.cil(0,8.2,-.6,.04,.05,2.2,"madeira","#fff",6),n.cx(.62,9.9,-.6,1.2,.25,.03,"tecido","#2d9a4b"),n.cx(.62,9.65,-.6,1.2,.25,.03,"tecido","#fff"),n.cx(.62,9.4,-.6,1.2,.25,.03,"tecido","#ffd23e"),n.placa("MUSEU ANITA GARIBALDI",4.6,.52,0,3.03,.16,"#fff6dd","#6b4b1e")}],anita:[6,n=>{n.cx(0,0,0,3.4,.3,3,"cantaria","#ddd"),n.cx(0,.3,0,2.6,.28,2.2,"cantaria","#eee"),n.cx(0,.58,0,1.6,2,1.3,"cantaria","#f2ebdf"),n.cx(0,2.5,0,1.9,.2,1.6,"cantaria","#ddd"),n.placa("ANITA GARIBALDI",1.35,.34,0,1.7,.67,"#5c4a2c","#ffe7ae"),n.cil(0,2.7,0,.24,.62,1.15,"bronze",ya,14),n.cil(0,3.75,0,.3,.24,.62,"bronze",ya,12),n.esf(0,4.68,0,.22,"bronze",ya),n.esf(0,4.75,-.11,.25,"bronze","#4f6b58"),n.esf(0,4.5,-.25,.17,"bronze","#4f6b58",{sy:1.6}),n.barra(.28,4.25,0,.85,4.75,.1,.085,"bronze",ya),n.barra(-.28,4.25,0,-.55,3.7,.2,.085,"bronze",ya),n.barra(.85,3.1,.1,.85,6.3,.1,.035,"ferro","#997");for(let[t,e]of["#2d9a4b","#fff","#ffd23e"].entries())n.cx(1.45,6-t*.24,.1,1.15,.24,.04,"tecido",e)}],igreja:[14,n=>{let t="#e2b04a",e="#1463a5";n.cx(0,0,-5,7,7.2,10,"reboco","#fffdf3"),n.prisma([[-3.7,0],[3.7,0],[0,2.4]],10,"reboco","#fffdf3",0,7.2,-10);for(let i of[-1,1])n.barra(i*3.75,7.2,.08,0,9.65,.08,.13,"liso",t);n.cx(0,9.6,0,.13,1.3,.13,"liso","#fff"),n.cx(0,10.25,0,.7,.13,.13,"liso","#fff");for(let i of[-1,1]){let s=i*4.9;n.cx(s,0,-1.4,2.8,9,2.9,"reboco","#fff8e3");for(let r of[3.4,6,8.9])n.cx(s,r,-1.4,3.05,.24,3.1,"liso",t);for(let r of[-1,1])n.cx(s+r*1.3,0,.04,.24,9,.14,"liso",t);n.cx(s,6.5,.03,1.1,1.9,.08,"liso","#4a3a2a"),n.cil(s,7,.12,.18,.38,.6,"ouro","#fff",12),n.janela(s,3.9,0,e,t),n.janela(s,1.1,0,e,t),n.geo(new Pe(1.35,14,8,0,TAU,0,Math.PI/2),"liso","#e6ecec",s,9.15,-1.4,{sy:1.25}),n.cil(s,10.8,-1.4,.06,.22,.6,"liso",t,8),n.cx(s,11.3,-1.4,.09,.9,.09,"liso","#fff"),n.cx(s,11.8,-1.4,.5,.09,.09,"liso","#fff")}n.porta(0,0,.02,"#3d6f9c",t,1.5);for(let i of[-2,0,2])n.janela(i,4.75,.02,e,t);n.geo(new je(.5,.12,8,20),"liso",t,0,8.1,.05),n.barra(0,8.1,-.02,0,8.1,.06,.46,"vidro");for(let i=0;i<3;i++)n.cx(0,0,.9-i*.3,5-i*.7,.16*(i+1),.4,"cantaria","#ddd")}],casaanita:[9,n=>{jn(n,8,3.9,6,["#fbf5e4","#2c6e9e"]),n.placa("CASA DE ANITA",2.6,.42,0,3.22,.12,"#2c6e9e","#fff")}],carioca:[11,n=>{n.prisma([[-4.6,0],[4.6,0],[4.6,3.3],[3,3.6],[1.9,4.6],[0,5.1],[-1.9,4.6],[-3,3.6],[-4.6,3.3]],.7,"reboco","#f7f2e4",0,0,-.7);for(let[t,e,i,s]of[[-4.6,3.3,-3,3.6],[-3,3.6,-1.9,4.6],[-1.9,4.6,0,5.1],[0,5.1,1.9,4.6],[1.9,4.6,3,3.6],[3,3.6,4.6,3.3]])n.barra(t,e,-.3,i,s,-.3,.2,"cantaria","#d8cfbd");for(let t=0;t<11;t++)for(let e=0;e<4;e++){let i=-3+t*.6,s=1.35+e*.55;n.cx(i,s,.03,.56,.51,.05,"liso","#eaf2fb"),n.cx(i,s+.13,.05,.24,.24,.04,"liso",(t+e)%2?"#1463a5":"#5f9fd4",{rz:Math.PI/4})}n.placa("1863",1.5,.6,0,4.1,.05,"#fffaf0","#1463a5"),n.cx(0,0,.8,5,.85,1.5,"cantaria","#cfc6b8"),n.cx(0,.8,.8,4.6,.06,1.1,"vidro","#8fe3ff");for(let t of[-1.1,1.1])n.esf(t,1.9,.12,.24,"ouro"),n.barra(t,1.82,.2,t,1.75,.6,.05,"ouro"),n.barra(t,1.75,.6,t,.85,.75,.045,"vidro","#d8f6ff")}],mussi:[11,n=>{n.cx(0,0,-4,10,5.6,8,"reboco","#f6dfb4"),n.cx(0,0,-3.8,3.4,7.6,8,"reboco","#fbeccb");for(let t of[-1,0,1])n.cx(t,4,.24,.36,3.4,.1,"liso","#d9795a");for(let t of[-1,1])n.cx(t*3.4,5.5,-3.95,3.5,.3,8.1,"liso","#d9795a"),n.cx(t*3.4,3.9,.04,2.2,1.1,.08,"vidro"),n.cx(t*3.4,4.4,.09,2.2,.06,.06,"liso","#fff"),n.cx(t*3.4,.9,.05,1.5,1.7,.12,"madeira","#a06040"),n.placa(t<0?"HOJE":"AMIGOS",1.2,1.4,t*3.4,1.75,.13,"#fff3cf","#ef5b3f");n.cx(0,2.85,.7,7.4,.5,1.5,"liso","#1f5f86"),n.placa("CINE TEATRO MUSSI",5,.46,0,3.1,1.47,"#1f5f86","#fff3cf");for(let t=0;t<12;t++)n.esf(-3.5+t*.636,2.82,1.4,.075,"luz");n.porta(-.7,0,.22,"#8a4632","#fbeccb",.95),n.porta(.7,0,.22,"#8a4632","#fbeccb",.95)}],docas:[15,n=>{n.cx(0,0,-3.5,13.4,4.2,7,"reboco","#f2c04d"),n.cx(0,0,-3.45,13.5,.6,7,"cantaria","#cfc6b8"),n.telhado(13.4,1.7,7,0,4.2,0),n.cx(0,3.9,-3.4,13.7,.3,7.1,"liso","#fffaf0");for(let t=0;t<5;t++){let e=-5.2+t*2.6;n.porta(e,0,.02,"#7b4b2c","#fff8e3",1.06)}n.placa("MERCADO P\xDABLICO",5.4,.62,0,3.42,.14);for(let t of[-4,-2.9,3.1]){n.cx(t,0,1.5,.9,.5,.7,"madeira","#d8b080");for(let e=0;e<7;e++)n.esf(t-.3+e%4*.2,.55,1.35+(e>>2)*.25,.13,"liso",t>0?"#ff9a3a":t<-3.5?"#e8503a":"#8fb54a")}}],marco:[7,n=>{n.cx(0,0,0,4,.35,3.4,"cantaria","#ddd"),n.cx(0,.35,0,2.6,.4,2.2,"cantaria","#eee"),n.geo(new _e(.5,.75,5,4,1).rotateY(Math.PI/4),"cantaria","#f2ece0",0,3.2,0),n.esf(0,6.1,0,.55,"liso","#1463a5"),n.geo(new je(.56,.035,6,28),"ouro","#fff",0,6.1,0),n.geo(new je(.56,.035,6,28),"ouro","#fff",0,6.1,0,{rx:1.5708}),n.placa("TORDESILHAS 1494",2,.42,0,.56,1.12,"#7a5a2c","#fff3cf")}]};function Zd(n,t,e=[[-88,17,"#86a36a",.03],[-66,9,"#8fae62",.05,18]],i="terra"){let s=new Zt,r=rng(8),a=(o,l,c,h,u,f)=>{let m=t+260,v=90,d=new si(m,30,v,5),p=d.attributes.position,x=new Float32Array(p.count*3),M=new bt;d.rotateX(-Math.PI/2);for(let y=0;y<p.count;y++){let _=p.getX(y),g=(p.getZ(y)+15)/30,b=Math.sin(g*Math.PI),A=b*l*(.45+.3*Math.sin(_*u)+.2*Math.sin(_*u*2.7+2)+.07*r());p.setY(y,c+A+(f?b*15*Math.exp(-((_-f)**2)/700):0)),M.set(h).multiplyScalar(.85+r()*.3),x.set([M.r,M.g,M.b],y*3)}d.setAttribute("color",new Xe(x,3)),d.computeVertexNormals();let w=d.attributes.uv;for(let y=0;y<w.count;y++)w.setXY(y,w.getX(y)*m*.1,w.getY(y)*3);d.userData.solto=!0;let S=new Vt(d,n[i]);return S.position.set(t/2,0,o),s.add(S),S};for(let[o,l,c,h,u]of e)a(o,l,-2.2,c,h,u);return s}function Ma(n,t,e,i,s,{c:r,b:a,p:o,h:l,ch:c,ry:h=0,ar:u=0,mt:f="liso"}){n.em(t,e,i,h,s,()=>{for(let m of[-1,1])n.cil(m*.12,.32,0,.09,.1,.36,f,a),n.cil(m*.12,.05,0,.065,.07,.3,f,o),n.esf(m*.12,.05,.05,.09,f,"#55402f",{sy:.6,sz:1.5});n.cil(0,.62,0,.17,.22,.58,f,r),n.cil(0,1.18,0,.07,.08,.12,f,o),n.esf(0,1.42,0,.2,f,o),n.esf(0,1.5,-.04,.205,f,l,{sy:.8}),n.barra(-.2,1.12,0,-.34,.72,.06,.055,f,o),u?n.barra(.2,1.12,0,.5,1.12+u,.15,.055,f,o):n.barra(.2,1.12,0,.34,.72,.06,.055,f,o),c&&(n.cil(0,1.52,0,.34,.36,.04,"palha",c,16),n.cil(0,1.54,0,.15,.2,.18,"palha",c,14))})}function Es(n,t,e,i,s,r,a,o,l=["#b9a998","#a39384","#8d7f74"]){for(let c=0;c<r;c++)n.inst("rocha",l[Math.floor(t()*l.length)],e+(t()-.5)*a,i+o*.15,s+(t()-.5)*1.6,{sx:o*(.6+t()*.8),sy:o*(.5+t()*.6),sz:o*(.6+t()*.6),ry:t()*6})}var Jd=(n,t,e,i)=>{n.cx(0,.42,0,2.3,.95,1.1,"liso",t),n.cx(0,1.36,0,2.45,.1,1.25,"liso","#fff"),n.placa(e,1.9,.5,0,.92,.57,"#fff","#c33f5c");for(let s of[-.75,.75])for(let r of[-.45,.48])n.geo(new _e(.34,.34,.12,18).rotateX(Math.PI/2),"liso","#33383f",s,.34,r);n.cil(0,1.4,-.2,.04,.04,1.9,"ferro","#ccc",8);for(let s=0;s<10;s++)n.geo(new se(1.6,.7,2,1,!1,s*TAU/10,TAU/10),"pano",s%2?"#fff":i,0,3.5,-.2)},Kd=n=>{n.geo(new _e(.42,.85,19,4,1).rotateY(Math.PI/4),"liso","#ffffff",0,9.5,0),n.cx(0,18.8,0,.9,.5,.9,"liso","#ef5b3f"),n.cx(0,0,0,2.4,.9,2,"cantaria","#dfe5e8"),n.esf(0,19.6,0,.18,"luz","#ff8a70");for(let t=1;t<12;t++)for(let e of[-1,1]){let i=18-t*.72;n.barra(0,i,0,e*t*1.45,.2,0,.045,"liso","#ffffff")}};function N1(n,t=1){n.em(0,0,0,0,t,()=>{n.geo(new _e(1.35,1.95,11.6,4,1).rotateY(Math.PI/4),"reboco","#fffdf6",0,5.8,0),n.cx(0,11.5,0,2.7,.35,2.7,"cantaria","#d8d2c6");for(let e=0;e<4;e++)n.cx(0,2.2+e*2.2,1.28-e*.1,.46,.9,.16,"liso","#cfc9bb"),n.cx(0,2.3+e*2.2,1.32-e*.1,.3,.7,.16,"vidro","#47667e");for(let e of[-1.25,1.25])dn(n,0,11.85,e,2.6);n.cil(0,11.85,0,.74,.74,1.55,"vidro","#a9cfdd",12);for(let e=0;e<6;e++){let i=e*TAU/6;n.cil(Math.cos(i)*.75,11.85,Math.sin(i)*.75,.035,.035,1.55,"ferro","#778",6)}n.geo(new Pe(.98,20,9,0,TAU,0,Math.PI/2),"liso","#c33f2e",0,13.4,0),n.cil(0,14.3,0,.03,.05,.8,"ferro","#889",6),n.esf(0,14.4,0,.14,"liso","#c33f2e")})}Object.assign(Ss,{ipe:[9,n=>{let t=rng(3),e=["#ffc21f","#ffd24a","#f0aa10"];ts(n,0,0,0,1.75,t,e),ts(n,-2.9,0,-1.6,1.15,t,e),ts(n,3,0,-1.9,1.25,t,["#6f9a3f","#84ab4c"]);for(let i=0;i<46;i++)n.inst("flor",e[i%3],(t()-.5)*7,.03,(t()-.3)*3.4,{s:.9,ry:t()*6});n.cx(-1.9,.42,1.5,1.8,.1,.5,"madeira","#c9a070");for(let i of[-2.6,-1.2])n.cx(i,0,1.5,.14,.42,.42,"cantaria","#ccc")},-5.2,6.5],mirante:[10,n=>{n.cx(0,0,0,8.4,.28,4,"madeira","#d0a070");for(let t of[-4,-2,0,2,4])n.cil(t,.28,1.85,.07,.07,1,"madeira","#b98a58",8),n.cil(t,.28,-1.85,.09,.09,3.1,"madeira","#b98a58",8);for(let t of[.75,1.2])n.barra(-4.1,t,1.85,4.1,t,1.85,.045,"madeira","#c99c66");n.telhado(8.2,1.1,2.6,0,3.3,-.3,"#fff","palha");for(let t of[-4,4])n.cil(t,.28,.2,.09,.09,3.1,"madeira","#b98a58",8);n.cil(1.6,.28,1,.07,.1,1.1,"ferro","#aab",10),n.geo(new _e(.16,.2,.9,14).rotateZ(1.25),"liso","#1463a5",1.6,1.55,1),n.geo(new _e(.24,.24,.16,14).rotateZ(1.25),"ouro","#ffc533",2.03,1.7,1),n.placa("MIRANTE",2.2,.5,-1.6,2.65,1.1,"#2f7a53")},-4.6,4.6],gloria:[11,n=>{n.cx(0,0,0,7.4,.4,5,"cantaria","#ddd"),n.cx(0,.4,0,6,.4,4,"cantaria","#eee"),n.cx(0,.8,0,4.2,3.1,3.2,"reboco","#f4eee2"),n.cx(0,3.9,0,4.7,.35,3.7,"cantaria","#e6dfd0"),n.porta(0,.8,1.6,"#1463a5","#fff",.9);for(let i of[-1.5,1.5])n.janela(i,1.7,1.6,"#1463a5","#fff",.7);let t="#fbfaf6",e="#a9cdea";n.cil(0,4.25,0,.62,1.25,4,"liso",t,20),n.geo(new _e(.72,1.42,4.1,20,1,!0,Math.PI*.62,Math.PI*1.76),"liso",e,0,6.35,-.06),n.cil(0,8.1,0,.34,.64,.8,"liso",t,16),n.esf(0,9.3,.04,.46,"liso","#f4d9c2"),n.esf(0,9.38,-.14,.56,"liso",e,{sy:1.08});for(let i of[-1,1])n.barra(i*.5,8.5,.1,i*1.35,7.35,.5,.24,"liso",t),n.esf(i*1.42,7.22,.55,.2,"liso","#f4d9c2");n.geo(new je(.78,.07,8,30).rotateX(1.35),"ouro","#fff",0,10.15,-.05);for(let i=0;i<9;i++){let s=i*TAU/9;n.esf(Math.cos(s)*.78,10.2+Math.sin(s)*.16,Math.sin(s)*.78,.1,"luz","#fff")}for(let i=0;i<24;i++)n.inst("flor",["#ff5f8a","#ffd23e","#fff"][i%3],-2.8+i*.245,.86,2.05,{s:1.3})},-4.6,10.4],salvavidas:[8,n=>{let t="#c99560";for(let e of[-1,1])for(let i of[-1,1])n.barra(e*1.9,0,i*1.1,e*1.3,2.6,i*.9,.11,"madeira",t);for(let e of[-1,1])n.barra(-1.8,.5,e,1.5,2.3,e,.07,"madeira",t),n.barra(1.8,.5,e,-1.5,2.3,e,.07,"madeira",t);n.cx(0,2.6,0,4,.18,2.7,"madeira","#d6a874"),n.cx(0,2.78,-.3,3,1.9,1.9,"madeira","#ffd23e"),n.cx(0,3.4,.68,1.9,.9,.05,"vidro","#9fe0f0"),n.telhado(3.4,.9,2.4,0,4.68,.9,"#ef5b3f","madeira"),dn(n,0,2.78,1.25,3.9);for(let e=0;e<7;e++)n.cx(2.2+e*0,.3+e*.36,1.3,.9,.07,.14,"madeira",t);n.cil(1.9,2.78,-.9,.04,.05,3,"madeira","#fff",6),n.cx(2.35,5.2,-.9,.85,.5,.03,"pano","#2d9a4b"),n.geo(new je(.34,.11,10,22),"liso","#ff6a3d",-1.15,3.9,.72),n.placa("GUARDA-VIDAS",1.9,.36,0,3,.7,"#ef5b3f"),Ma(n,-2.9,0,1,1.05,{c:"#ef5b3f",b:"#e23c2a",p:"#a9683f",h:"#2b1c14"})},-4.4,5.6],surfista:[7,n=>{n.cx(0,0,0,3,.35,2,"cantaria","#e6dfd0"),Ma(n,.55,.35,.1,1.35,{c:"#24425f",b:"#1d2a3a",p:"#b9784f",h:"#2b1c14",ar:.55});for(let[t,e,i,s]of[[-.75,"#fff","#0fa3a3",.08],[-2.1,"#ffc533","#ef5b3f",-.1],[2.1,"#ff8fb0","#fff",.14]])n.geo(new Pe(1,18,14),"liso",e,t,1.55,-.3,{sx:.34,sy:1.4,sz:.07,rz:s}),n.geo(new Pe(1,14,12),"liso",i,t,1.55,-.25,{sx:.1,sy:1.3,sz:.065,rz:s})},-3.8,3.6],orla:[19,n=>{let t=rng(9);for(let[e,i,s,r]of[[-7.6,3.4,9,"#f3e9d8"],[-3.9,3.2,13,"#e8c9a8"],[0,3.8,10.6,"#dfe8ee"],[4,3.2,14,"#f5d9c0"],[7.5,3,8.2,"#cfe3df"]]){n.cx(e,0,-3,i,s,5,"reboco",r),n.cx(e,0,-2.95,i+.05,.9,5,"liso","#6b7683"),n.cx(e,s,-3,i+.2,.25,5.2,"liso","#fff");for(let a=1.5;a<s-1;a+=1.5){let o=Math.floor(i/.95);for(let l=0;l<o;l++)n.cx(e-i/2+i*(l+.5)/o,a,-.47,.62,.85,.06,t()<.2?"luz":"vidro",t()<.2?"#fff":"#8fc4de");n.cx(e,a-.18,-.2,i*.9,.09,.55,"liso","#fff")}}n.cx(0,0,.9,18.5,.1,2.6,"calcada","#fff");for(let e of[-5.7,2,6])bs(n,e,0,.8,.95,t)},-7.4,14],sorvete:[7,n=>{Jd(n,"#ffe3ec","PICOL\xC9","#ff7fa3"),Ma(n,1.9,0,-.1,1.1,{c:"#fff",b:"#1463a5",p:"#a8683f",h:"#222",ar:.4}),n.cil(-1.9,0,.2,.3,.24,.9,"liso","#2d9a4b",14),n.cil(-1.9,.9,.2,.33,.33,.08,"liso","#1f7a3a",14)},-3.4,4],milho:[7,n=>{Jd(n,"#ffc533","MILHO VERDE","#5fb548"),n.cil(-.3,1.46,.1,.42,.42,.4,"ferro","#ccd",18);for(let t=0;t<5;t++){let e=t*1.25;n.geo(new Si(.09,.34,4,10),"liso","#ffd23e",-.3+Math.cos(e)*.22,2,.1+Math.sin(e)*.22,{rz:Math.cos(e)*-.3}),n.geo(new se(.13,.3,7),"folha","#8fc850",-.3+Math.cos(e)*.2,1.86,.1+Math.sin(e)*.2)}Ma(n,1.95,0,-.1,1.1,{c:"#ef5b3f",b:"#34506e",p:"#8a5636",h:"#1c1c1c",ch:"#f0cf80"})},-3.4,4],coruja:[7,n=>{let t=(e,i,s,r,a=0)=>n.em(e,i,s,a,r,()=>{n.esf(0,.75,0,.5,"liso","#a67c52",{sy:1.35}),n.esf(0,.62,.16,.38,"liso","#f0e2c8",{sy:1.2}),n.esf(0,1.42,.03,.4,"liso","#a67c52",{sy:.85});for(let o of[-1,1])n.esf(o*.17,1.46,.3,.18,"liso","#fff",{sz:.5}),n.esf(o*.17,1.46,.36,.13,"liso","#ffd23e",{sz:.5}),n.esf(o*.17,1.46,.41,.065,"liso","#161616",{sz:.5}),n.esf(o*.46,.72,-.02,.2,"liso","#8a6238",{sy:2.1,sx:.5}),n.cil(o*.15,0,.1,.04,.04,.2,"liso","#c69a3e",6),n.cx(o*.17,1.66,.3,.24,.05,.08,"liso","#f8efdc",{rz:o*.22});n.geo(new se(.06,.16,6).rotateX(2),"liso","#6b4c20",0,1.36,.43)});n.esf(0,-.25,-.3,2.4,"areia","#f2dcb0",{sy:.42,sz:.8}),n.esf(-.9,.28,1.05,.5,"liso","#4a3018",{sy:.7,sz:.6}),t(.5,.7,.5,1.25),t(1.75,.5,.7,.7,-.3),t(-1.9,.3,.9,.6,.4)},-2.9,3],pinguim:[7,n=>{let t=(e,i,s,r=0)=>n.em(e,0,i,r,s,()=>{n.esf(0,.78,0,.5,"liso","#24303f",{sy:1.5}),n.esf(0,.7,.14,.42,"liso","#fff",{sy:1.5}),n.esf(0,1.68,0,.34,"liso","#24303f");for(let a of[-1,1])n.esf(a*.13,1.7,.22,.15,"liso","#fff",{sz:.7}),n.esf(a*.13,1.72,.33,.05,"liso","#111"),n.esf(a*.52,.85,0,.16,"liso","#1a2431",{sy:2.5,sx:.5,rz:a*.25}),n.esf(a*.2,.06,.18,.18,"liso","#48505c",{sy:.35,sz:1.5});n.geo(new se(.08,.32,8).rotateX(Math.PI/2),"liso","#48505c",0,1.62,.46),n.geo(new je(.4,.05,6,20).rotateX(1.3),"liso","#24303f",0,1.2,.04)});t(-.5,0,1.3,.2),t(1.3,.3,.8,-.35),n.cx(2.9,0,-.1,.1,1.2,.1,"madeira","#b98a58"),n.placa("CHAME AJUDA",1.6,.6,2.9,1.35,0,"#2c6e9e")},-2.9,2.8],siri:[7,n=>{let t=rng(6),e="#f0703f";n.em(0,.1,0,0,2.1,()=>{n.esf(0,.42,0,.5,"liso",e,{sy:.6,sz:.7}),n.esf(0,.56,.03,.36,"liso","#ff9a68",{sy:.5,sz:.7});for(let i of[-1,1]){for(let s=0;s<3;s++)n.barra(i*.4,.4,.15-s*.18,i*.72,.5,.2-s*.22,.045,"liso","#c94a2a"),n.barra(i*.72,.5,.2-s*.22,i*.85,0,.25-s*.26,.035,"liso","#c94a2a");n.barra(i*.42,.5,.2,i*.72,.78,.3,.06,"liso","#e8603a"),n.esf(i*.78,.95,.3,.2,"liso","#e8603a",{sy:1.2,sz:.6}),n.geo(new se(.08,.3,7),"liso","#ffb38c",i*.7,1.2,.3),n.geo(new se(.08,.3,7),"liso","#ffb38c",i*.88,1.18,.3),n.cil(i*.15,.7,.15,.03,.035,.2,"liso","#c94a2a",6),n.esf(i*.15,.94,.16,.11,"liso","#fff"),n.esf(i*.15,.95,.24,.055,"liso","#111")}}),Es(n,t,0,0,-1.4,7,6,1.1)},-3,2.7],frade:[13,n=>{let t=rng(12),e=(i,s,r,a,o,l,c,h=0)=>n.inst("rocha",c,i,s,r,{sx:a,sy:o,sz:l,rz:h,ry:i});e(0,.6,-1,5.6,2.1,2.9,"#a99a8b"),e(-2.8,.6,.2,2.5,1.5,1.6,"#9b8d80"),e(3,.5,.2,2.6,1.3,1.6,"#b3a495"),e(.2,5.2,-.9,1.75,3.6,1.5,"#a39081",-.07),e(.5,7.6,-.8,1.25,1.5,1.15,"#b09e8e",.1),Es(n,t,0,0,1.4,9,11,.8);for(let i=0;i<20;i++)n.inst("capim","#a7b866",(t()-.5)*11,.2,.6+t()*1.6,{s:.8+t()*.5,ry:t()*6})},-5.2,8.6],ponte1:[24,Kd,-4.6,19],ponte2:[24,Kd,-4.6,19],garca:[7,n=>{n.cx(0,0,0,2.2,.5,1.4,"cantaria","#cfd8dc"),n.em(0,.5,0,.35,1.25,()=>{n.cil(-.1,0,0,.03,.03,1.15,"liso","#3a3f46",6),n.cil(.14,0,.05,.03,.03,1.15,"liso","#3a3f46",6),n.esf(0,1.42,0,.42,"liso","#fff",{sx:1.6,sy:.85,rz:.2}),n.esf(-.55,1.28,0,.26,"liso","#e3ecf0",{sx:1.8,sy:.5,rz:.35}),n.barra(.45,1.55,0,.78,1.95,0,.11,"liso","#fff"),n.barra(.78,1.95,0,.58,2.35,0,.09,"liso","#fff"),n.barra(.58,2.35,0,.78,2.7,0,.08,"liso","#fff"),n.esf(.84,2.76,0,.17,"liso","#fff",{sx:1.25}),n.geo(new se(.06,.6,7).rotateZ(-Math.PI/2),"liso","#f0b323",1.3,2.74,0);for(let t of[-1,1])n.esf(.92,2.8,t*.14,.035,"liso","#111")})},-3.1,4.2],bateira:[9,n=>{let t=new Ei;t.moveTo(-2.7,1.15),t.quadraticCurveTo(0,.55,2.7,1.15),t.quadraticCurveTo(2,0,1.5,0),t.lineTo(-1.5,0),t.quadraticCurveTo(-2,0,-2.7,1.15),n.geo(new Ni(t,{depth:1,bevelEnabled:!0,bevelSize:.1,bevelThickness:.3,bevelSegments:3,curveSegments:10}),"madeira","#ff7a55",0,.5,-.5),n.cx(0,1.28,0,3.9,.08,1.35,"liso","#fff"),n.cx(0,1.3,0,3.4,.1,1.1,"madeira","#b98a58");for(let e of[-1.3,1.3])for(let i of[-1,1])n.barra(e-.5,0,i*.7,e+.4,.9,i*-.5,.08,"madeira","#a07848");n.barra(-1.6,1.5,.7,2,2.3,.9,.05,"madeira","#d8b080"),n.placa("ANITA",1.2,.36,-1.5,.98,.82,"#fff","#1463a5")},-3.6,2.6],tarrafeiro:[9,n=>{Ma(n,-1.6,0,.2,1.5,{c:"#e8a13c",b:"#41566e",p:"#9a623d",h:"#333",ch:"#e6c06a",ar:.5,ry:.5});let t=1.5,e=2.5;for(let i=0;i<16;i++){let s=i*TAU/16,r=(i+1)*TAU/16,a=(o,l)=>[t+Math.cos(o)*1.75*l,e+Math.sin(o)*1.55*l,.6-l*l*.5];n.barra(...a(s,0),...a(s,1),.014,"liso","#fff");for(let o of[.35,.68,1])n.barra(...a(s,o),...a(r,o),o===1?.03:.014,"liso","#fff");n.esf(...a(s,1),.07,"ferro","#8a95a0")}n.barra(-.82,2.45,.5,t,e,.6,.02,"liso","#fff"),n.cil(-3,0,.2,.4,.32,.5,"palha","#d8b070",14);for(let i=0;i<4;i++)n.esf(-3.1+i*.09,.55,.15+i%2*.15,.2,"liso","#a9bac6",{sx:1.4,sy:.4})},-3.4,4.2],boto:[9,n=>{n.geo(new _e(2.1,2.3,.5,26),"cantaria","#e6eef0",0,.25,0),n.geo(new _e(1.95,1.95,.06,26),"vidro","#8fe3ff",0,.52,0);let t="#7d98af",e="#dbe7ee",i=[[-2.2,1.3,.1],[-1.7,1.9,.26],[-1,2.5,.44],[-.2,2.85,.54],[.6,2.8,.5],[1.2,2.5,.36],[1.55,2.2,.18]];for(let s=0;s<i.length-1;s++){let[r,a,o]=i[s],[l,c]=i[s+1];n.barra(r,a,0,l,c,0,o,"liso",t),n.esf(l,c,0,i[s+1][2]*1.03,"liso",t),n.esf((r+l)/2,(a+c)/2-o*.5,0,o*.8,"liso",e,{sz:.9})}n.barra(1.5,2.25,0,1.95,1.9,0,.1,"liso",t),n.geo(new se(.32,.85,8),"liso",t,-.35,3.55,0,{sz:.3,rz:.5});for(let s of[-1,1])n.geo(new se(.24,.9,8),"liso",t,.3,2.2,s*.5,{sx:.5,rz:2.6,rx:s*.6}),n.geo(new se(.24,.7,8),"liso",t,-2.35,1.15,s*.28,{sy:1,sx:.4,rx:s*1.3,rz:.7}),n.esf(1.28,2.62,s*.3,.055,"liso","#111");n.cil(-.2,.5,0,.12,.2,2,"liso","#bfeaf5",10),n.placa("BOTO-PESCADOR",2.2,.34,0,.25,2.24,"#1463a5")},-3.5,4.2],tainha:[7,n=>{n.cx(0,0,0,2.6,.4,1.3,"cantaria","#dde4e6");for(let[t,e,i,s]of[[-1,1.7,.6,1.1],[.5,2.5,.1,1.3],[1.3,1.3,-.5,1]])n.em(t,e,0,0,s,()=>{n.esf(0,0,0,.7,"liso","#a9bac6",{sy:.36,sz:.3,rz:i}),n.esf(0,-.08,.02,.58,"liso","#eef4f7",{sy:.24,sz:.34,rz:i}),n.geo(new se(.28,.45,4),"liso","#7d93a3",-.78*Math.cos(i),-.78*Math.sin(i),0,{sz:.25,rz:i-Math.PI/2}),n.geo(new se(.12,.28,6),"liso","#7d93a3",-.25*Math.sin(i),.3,0,{sz:.3,rz:i}),n.esf(.5*Math.cos(i),.5*Math.sin(i)+.04,.18,.05,"liso","#111"),n.cil(0,-e/s+.3,-.1,.04,.05,e/s-.4,"ferro","#ccd",6)})},-3,3.4],farolete:[8,n=>{let t=rng(4);n.cx(0,0,0,3.4,.6,3,"cantaria","#c9c3ba"),n.cil(0,.6,0,.72,1.05,6,"reboco","#e8402f",24),n.cil(0,2.4,0,.93,.98,.9,"reboco","#fff",24),n.cil(0,4.5,0,.81,.86,.9,"reboco","#fff",24),n.cil(0,6.6,0,1.1,1.1,.22,"cantaria","#fff",24),n.cil(0,6.8,0,.5,.5,.9,"luz","#ff8a7a",14),n.geo(new se(.75,.75,20),"liso","#a3221c",0,8.05,0),dn(n,0,6.8,.95,1.7),n.porta(0,.6,1,"#47667e","#fff",.62);for(let e=0;e<10;e++)n.inst("bloco",["#a59d94","#8f8880","#bab2a7"][e%3],-3.4+e%5*1.7,.25,-1.9+(e>4)*.9,{s:.9+t()*.5,ry:t()*3,rx:t()})},-4.2,8],sambaqui:[13,n=>{let t=rng(5);n.esf(0,-.6,-1.4,5.6,"areia","#f6ead2",{sy:.68,sz:.5}),n.esf(3,-.5,-1,3.4,"areia","#efe0c2",{sy:.6,sz:.6}),n.esf(-.6,2.6,-1.8,3,"folha","#93b55c",{sy:.25,sz:.5});for(let e=0;e<90;e++){let i=(t()-.5)*9,s=Math.max(.1,3.1*Math.sqrt(Math.max(0,1-(i/5.4)**2))*t());n.esf(i,s*.92,1.15-s*.62+t()*.1,.1+t()*.09,"liso",["#fff","#e0cba4","#ffd9cc"][e%3],{sy:.6})}n.placa("SAMBAQUI",1.9,.5,-4.4,1.1,1.5,"#7b5a3c","#fff3cf"),n.cx(-4.4,0,1.4,.1,.9,.1,"madeira","#a07848")},-5,4.2],baleia:[14,n=>{let t=(e,i,s)=>n.em(e,-1.2,i,0,s,()=>{n.esf(0,.5,0,3.4,"liso","#33475a",{sy:.62,sz:.5}),n.esf(-2.5,.4,0,1.6,"liso","#33475a",{sy:.8,sz:.85});for(let[r,a,o]of[[-3.3,1.3,.5],[-2.7,1.7,.2],[-3.6,.8,.7],[-2.1,1.75,-.3]])n.esf(r,a,o,.32,"liso","#eee9dd",{sy:.6});for(let r of[-1,1])n.esf(-2.7,.5,r*1.22,.11,"liso","#fff");n.barra(3,.5,0,4.4,2,0,.42,"liso","#33475a");for(let r of[-1,1])n.esf(4.7,2.6,r*.9,1,"liso","#33475a",{sx:.5,sy:.25,rx:r*.45});for(let r=0;r<7;r++)n.esf(-1.5+(r-3)*.24*(1+r%2),3.4+(3-Math.abs(r-3))*.35,0,.24,"liso","#fff");n.cil(-1.5,2.4,0,.22,.1,1.1,"liso","#fff",8)});t(-.8,0,1.15),t(5,1.8,.55)},-15.6,4.4],farol:[15,n=>{let t=rng(2),e=(i,s)=>{n.cx(i,0,-.4,s,2.5,3,"reboco","#fbf7ec"),n.telhado(s,1.1,3,i,2.5,1.1);let r=Math.round(s/1.6);for(let a=0;a<r;a++)a===r>>1?n.porta(i-s/2+s*(a+.5)/r,0,1.1,"#2c6e9e","#fff",.72):n.janela(i-s/2+s*(a+.5)/r,.75,1.1,"#2c6e9e","#fff",.68)};N1(n),e(-4.6,4.8),e(4.5,4.4),Es(n,t,0,0,2,8,14,.8,["#8d7b6c","#a08d7c"]),n.placa("1891",1,.44,0,1.55,1.65,"#fffaf0","#1463a5")},-5.6,14.4]});var U1=["#6f9a3f","#5f8a38","#84ab4c","#94b85a"],F1=["#f5b81e","#ffcc3d","#e0a012"];function ac(n,t,e,i,s,{m:r="madeira",cor:a,teto:o="palha",tcor:l="#e8c888",par:c="#d9b184",vao:h}){for(let u of[-.5,0,.5])for(let f of[-1.9,-4.6])n.cil(t+u*(i-.4),e,f,.1,.12,s,"madeira","#b08a5c",8);n.cx(t,e,-4.5,i,s,.16,r,a||c),h||(n.cx(t,e,-3.2,i*.96,1.1,2.4,r,c),n.cx(t,e+1.1,-3.2,i,.1,2.6,"madeira","#f0d0a0")),n.telhado(i+.4,1.25,3.6,t,e+s,-1.45,l,o)}var O1=(n,t,e,i,s)=>{let r="#ffb92e",a=Math.round(i/2.6);for(let o=0;o<=a;o++)for(let l of[-1.9,-3.6])n.cil(t-i/2+i*o/a,e,l,.06,.06,s+.8,"liso",r,8);for(let o=0;o*1.85<s;o++)for(let l=0;l<a;l++){let c=t-i/2+i*l/a,h=c+i/a,u=e+o*1.85;n.barra(c,u+.1,-1.9,h,u+1.8,-1.9,.035,"liso",r),n.barra(c,u+1.85,-1.9,h,u+1.85,-1.9,.045,"liso",r)}n.cx(t,e,-3.7,i,1.5,.06,"liso","#2f7fb8"),n.cx(t,e+.55,-3.66,i,.25,.06,"liso","#fff")},B1=["#b0a89e","#9c948b","#c2bab0","#8d867e"],Qd=(n,t,e,i,s,r,a,o)=>{for(let l=0;l<(i-e)*a;l++)n.inst("bloco",B1[Math.floor(t()*4)],e+t()*(i-e),s+t()*.25,r+(t()-.5)*1.6,{s:o*(.7+t()*.7),ry:t()*6,rx:t()*.8,rz:t()*.5})},lu={centro:{topo:"calcada",topoC:"#fff",lado:"cantaria",ladoC:"#fff",guia:["cantaria","#e6dfd2"],pedras:!0,prof:15.5,mato:["#a8cc60","#bdd468"],plat:["madeira","#d9b080",!0],som:"pedra",torre:null,fundo:null,poste:null,serras:void 0,barcos:21,luz:{fog:["#8f86a6","#f2ab72"],dens:[.026,.006],sol:["#b4bde6","#ffc587"],forca:[1.9,4],agua:["#3c6478","#2f8f94"]}},morro:{topo:"grama",topoC:"#fff",lado:"terra",ladoC:"#b08a68",guia:["madeira","#b98a5a"],prof:15.5,mato:["#8fb850","#a8cc60"],tufo:1,plat:["madeira","#d0a070",!0],som:"terra",torre:(n,t,e,i,s)=>ac(n,t,e,i,s,{par:"#c99a68",tcor:"#fff",teto:"telha"}),fundo(n,t,e,i,s){for(let r=e+1;r<i-.5;r+=2.1){let a=-6-t()*5.5,o=t();s<8&&o<.28?n.em(r,s,-6.8-t(),0,.82,()=>jn(n,3.4,3.3,3.6,Nn[Math.floor(t()*Nn.length)])):o<.8?ts(n,r,s,a,.85+t()*.55,t,t()<.14?F1:U1):bs(n,r,s,a,.9+t()*.4,t),t()<.4&&Es(n,t,r,s,-4.1-t()*1.4,2,1.6,.55)}},poste(n,t,e,i,s){n.cil(e,i,-2.9,.06,.08,2.3,"madeira","#a8804e",8),n.cx(e+.28,i+1.75,-2.85,1,.3,.07,"madeira","#e0b47c"),s%2&&(n.cil(e,i+2.3,-2.9,.13,.09,.32,"luz","#fff",8),n.cil(e,i+2.62,-2.9,.02,.2,.16,"ferro","#9aa",8))},serras:[[-92,15,"#7f9f78",.03],[-64,8,"#8fae72",.05]],barcos:30,cidade:!0,luz:{fog:["#8a93a8","#f4c48c"],dens:[.036,.009],sol:["#b6c6e2","#ffd59a"],forca:[2,4],agua:["#47707f","#3c9aa8"]},ceu:{alto:"#3f86c8",meio:"#f6c07a",hor:"#ffe2a6",faixa:"#c6b4b4",azul:"#73b2de"}},margrosso:{topo:"areia",topoC:"#fff0d0",lado:"areia",ladoC:"#e2c390",guia:null,prof:13,mato:null,plat:["madeira","#e6c090",!1],som:"areia",praia:"areia",torre:(n,t,e,i,s)=>ac(n,t,e,i,s,{par:"#4fb5c4",cor:"#f6e6c4",m:"madeira"}),fundo(n,t,e,i,s){let r=["#ef5b3f","#ffc533","#2a86d0","#3fb58a","#ff8fb0"];for(let a=e+1.4;a<i-.6;a+=2.7+t()){let o=t(),l=-4.3-t()*4.5;if(o<.66){let c=r[Math.floor(t()*5)];n.inst("gsol",c,a,s,l,{rz:(t()-.5)*.16,s:1.05}),n.inst("cadeira","#fff",a-.75,s,l+.3,{ry:.25}),n.inst("cadeira",c,a+.7,s,l+.4,{ry:-.25})}else o<.86?bs(n,a,s,l-2,1.05+t()*.35,t):(n.cil(a,s,l,.5,.62,.5,"areia","#f2d6a0",14),n.cil(a,s+.5,l,.2,.3,.5,"areia","#f2d6a0",12),n.esf(a+1,s+.25,l+.7,.25,"liso",r[Math.floor(t()*5)]))}},poste(n,t,e,i,s){n.cil(e,i,-2.95,.05,.06,3,"madeira","#fff",8),n.cx(e+.55,i+2.3,-2.95,1,.6,.03,"pano",["#ef5b3f","#ffc533","#1463a5","#3fb58a"][s%4])},serras:[[-95,9,"#7ea58a",.02]],barcos:34,luz:{fog:["#8fa0b2","#ffd9a2"],dens:[.026,.006],sol:["#bccbe6","#ffdca6"],forca:[2.2,4.1],agua:["#4a7c8c","#25a5b0"]},ceu:{alto:"#2f86cc",meio:"#ffd08a",hor:"#fff0c4",faixa:"#bcd0d6",azul:"#63b8e2"}},gi:{topo:"areia",topoC:"#ffe8bc",lado:"areia",ladoC:"#d9b278",guia:null,prof:14,mato:["#b9bc62","#a7b866"],tufo:1,plat:["madeira","#cdb394",!0],som:"areia",praia:"areia",torre:(n,t,e,i,s)=>ac(n,t,e,i,s,{par:"#c7b299",cor:"#b9a68e",tcor:"#d8b880",vao:!0}),fundo(n,t,e,i,s){for(let r=e+2;r<i-1;r+=4.2){let a=-7.5-t()*3;n.esf(r,s-.5,a,2.9+t()*1.7,"areia",t()<.5?"#ffe3b0":"#f8d9a0",{sy:.38+t()*.2,sz:.62});for(let o=0;o<9;o++)n.inst("capim",["#b9bc62","#a7b866","#cfc874"][o%3],r+(t()-.5)*3.6,s+.05,-4-t()*1.7,{s:.8+t()*.7,ry:t()*6});t()<.3&&Es(n,t,r+1.5,s,-4.6,3,2,.7)}},poste(n,t,e,i,s){for(let r=0;r<3;r++)n.inst("mourao","#d8c0a0",e+r*1.2,i-.15,-2.9,{rz:(t()-.5)*.1,s:.85})},serras:[[-90,12,"#c79a68",.03],[-60,6,"#e8c084",.045]],barcos:44,luz:{fog:["#9a8fa6","#ffbe82"],dens:[.028,.0065],sol:["#c2bfe0","#ffbd78"],forca:[2,4.2],agua:["#4a6b82","#3b93a4"]},ceu:{alto:"#3a6fb4",meio:"#ff9a56",hor:"#ffd28a",faixa:"#d99a8c",azul:"#7fa6cc"}},ponte:{topo:"asfalto",topoC:"#fff",lado:"cantaria",ladoC:"#e8eef0",guia:["liso","#fff"],prof:8.6,mato:null,plat:["ferro","#ffb92e",!0],som:"pedra",fino:!0,subida:4,torre:O1,fundo(n,t,e,i,s){for(let r=e+.5;r<i-.5;r+=2.4)n.cx(r+1.1,s+.004,-3.9,1.3,.02,.16,"liso","#ffe27a");if(t()<.5)for(let r=0;r<3;r++)n.inst("cone","#fff",e+1.5+r*.9,s,-3.1)},poste(n,t,e,i,s){n.cil(e,i,-5.3,.08,.13,6,"ferro","#dfe6ea",8),n.barra(e,i+6,-5.3,e,i+6.35,-4,.05,"ferro","#dfe6ea"),n.cx(e,i+6.3,-3.9,.28,.1,.6,"luz","#fff")},passo:11,serras:[[-90,18,"#7f92b4",.03],[-64,8,"#8aa88a",.045]],barcos:14,luz:{fog:["#8893ac","#ffc79c"],dens:[.026,.006],sol:["#b9c6e8","#ffcb9a"],forca:[2,4],agua:["#456a84","#3a8fae"]},ceu:{alto:"#3a78bc",meio:"#ffb080",hor:"#ffdcb0",faixa:"#dbb0b4",azul:"#7fb4dc"}},molhes:{topo:"cantaria",topoC:"#fff",lado:"rocha",ladoC:"#cfc6ba",guia:["rocha","#d8d0c6"],prof:12,mato:null,plat:["madeira","#c9a884",!1],som:"pedra",praia:"rocha",torre:(n,t,e,i,s)=>ac(n,t,e,i,s,{par:"#d9704f",cor:"#4f9fb4",teto:"telha",tcor:"#fff"}),fundo(n,t,e,i,s){if(Qd(n,t,e,i,s,-4.6,1.1,1.15),Qd(n,t,e,i,s-.2,-7.2,.9,1.5),i-e>6&&t()<.5){let r=e+2+t()*(i-e-4),a=["#e8b23e","#4f9fb4","#d9704f","#7fb58a"][Math.floor(t()*4)];n.cx(r,s,-6,3,2.3,2.4,"madeira",a),n.telhado(3,.8,2.4,r,s+2.3,-4.8),n.porta(r-.7,s,-4.78,"#fff",a,.68),n.janela(r+.75,s+.8,-4.78,"#fff",a,.6)}},poste(n,t,e,i,s){if(n.cil(e,i,-2.95,.16,.2,.8,"liso",s%2?"#e23c2a":"#2d9a4b",10),n.cil(e,i+.8,-2.95,.1,.1,.24,"luz","#fff",8),s%3===0){for(let r=0;r<6;r++)n.barra(e+1+r*.3,i+1.35,-3.2,e+1.1+r*.3,i+.25,-3,.012,"liso","#fff");n.barra(e+.9,i+1.35,-3.2,e+2.7,i+1.35,-3.2,.035,"madeira","#c9a070"),n.barra(e+.9,i,-3.2,e+.9,i+1.4,-3.2,.045,"madeira","#c9a070"),n.barra(e+2.7,i,-3.2,e+2.7,i+1.4,-3.2,.045,"madeira","#c9a070")}},serras:[[-88,13,"#7fa88a",.03],[-62,6,"#93b57c",.05]],barcos:12,luz:{fog:["#84989f","#ffd29a"],dens:[.027,.006],sol:["#b4cbe0","#ffd29a"],forca:[2,4],agua:["#3f6c78","#1f95a0"]},ceu:{alto:"#3884bc",meio:"#ffc488",hor:"#ffe6b4",faixa:"#c2c0b8",azul:"#70b6d2"}},farol:{topo:"grama",topoC:"#fff",lado:"rocha",ladoC:"#b8a08c",guia:["rocha","#cdb8a4"],prof:14,mato:["#9db465","#b2bc68"],tufo:1,plat:["madeira","#c9a070",!1],som:"terra",praia:"rocha",torre:(n,t,e,i,s)=>{n.em(t,e,-1.78,0,1,()=>jn(n,i,Math.min(s,5.4),3.4,["#fbf7ec","#2c6e9e"],{semAlto:!0}))},fundo(n,t,e,i,s){for(let r=e+1;r<i-.8;r+=2.4){let a=t();a<.55?Es(n,t,r,s,-5-t()*4,3,2.4,.7+t()*.9,["#a08d7c","#8d7b6c","#b5a390"]):a<.7&&i-e>5&&n.em(r,s,-7.4,0,.9,()=>jn(n,3.8,3.1,3.2,["#fbf7ec",Nn[Math.floor(t()*6)][1]]));for(let o=0;o<6;o++)n.inst("capim",["#9db465","#b2bc68","#c8b868"][o%3],r+(t()-.5)*2.4,s,-3.4-t()*2,{s:.7+t()*.6,ry:t()*6})}},poste(n,t,e,i,s){for(let r=0;r<3;r++)n.inst("mourao","#fff",e+r*1.2,i,-2.95);s%2&&n.cil(e,i+1.1,-2.95,.12,.09,.32,"luz","#fff",8)},serras:[[-98,11,"#5f5a78",.025],[-70,7,"#8a7a68",.05]],barcos:40,luz:{fog:["#4f4c70","#e88f6c"],dens:[.032,.0065],sol:["#8f98d8","#ffab74"],forca:[1.5,3.7],agua:["#2c4468","#33719a"]},ceu:{alto:"#1a2f66",meio:"#f0806a",hor:"#ffbe80",faixa:"#8d6a9c",azul:"#3f5f9c",estrelas:1}}};var We={},Un={},Ue=(n,t=14,e=10)=>new Pe(n,t,e),pn=(n,t,e)=>new ze(n,t,e),Ie=(n,t,e,i=12)=>new _e(n,t,e,i),tp=()=>We.v||(We.v=new Me({vertexColors:!0,roughness:.5})),Je=(n,t,e)=>{let i=new Vt(Un[n]||(Un[n]=t()),e||tp());return i.castShadow=!0,i},oc=(n,t,e=0,i=0)=>n.rotateX(t).rotateY(e).rotateZ(i);function lc(n,t,e=.06){let i=new Ei;for(let s=0;s<10;s++){let r=Math.PI/2+s*Math.PI/5,a=s%2?n*.52:n;i[s?"lineTo":"moveTo"](Math.cos(r)*a,Math.sin(r)*a)}return i.closePath(),new Ni(i,{depth:t,bevelEnabled:!0,bevelSize:e,bevelThickness:e,bevelSegments:2}).translate(0,0,-t/2)}var z1=()=>{let e=[],i=[],s=[];for(let o=0;o<2;o++)for(let l=0;l<=4;l++)for(let c=0;c<=24;c++){let h=(c/24-.5)*2.5,u=Math.cos(h*11.3),f=l/4,m=f*(.43+.025*u)*(1-Math.abs(h)*.1),v=.5+.5*u;e.push(Math.sin(h)*m,Math.cos(h)*m-.2,(o?-1:1)*(Math.sin(Math.min(1,f*1.08)*Math.PI)*.1*(1-(h/1.5)**2*.6)+.022*u*f*(1-f*.6)+.012));let d=.55+f*.45;i.push(1,(.34+v*.3)*d+.1,(.27+v*.25)*d+.12)}let r=125;for(let o=0;o<2;o++)for(let l=0;l<4;l++)for(let c=0;c<24;c++){let h=o*r+l*25+c,u=h+1,f=h+24+1,m=f+1;o?s.push(h,f,u,u,f,m):s.push(h,u,f,u,m,f)}let a=new Se;return a.setAttribute("position",new ee(e,3)),a.setAttribute("color",new ee(i,3)),a.setIndex(s),a.computeVertexNormals(),a},qe={concha(){return Je("concha",z1,We.co||(We.co=new wn({vertexColors:!0,roughness:.25,clearcoat:.6,iridescence:.5,side:ri})))},estrela(){return Je("estr",()=>lc(.27,.08),We.es||(We.es=new Me({color:"#ffc21f",emissive:"#ff9a10",emissiveIntensity:.55,roughness:.25,metalness:.45})))},dourado(){let n=new Zt,t=We.ou||(We.ou=new Me({color:"#ffb81e",roughness:.2,metalness:1,emissive:"#a85c00",emissiveIntensity:.35}));return n.add(jd(t,t)),n.children[0].scale.setScalar(.42),n},lixo(n){return Je("lixo"+n,[()=>Xt([[Ie(.13,.13,.42),"#6fd6b0"],[Ie(.05,.11,.14),"#6fd6b0",0,.28],[Ie(.065,.065,.08),"#e8434f",0,.38],[Ie(.135,.135,.15),"#fff",0,-.02]]),()=>Xt([[Ie(.16,.16,.38),"#d2d8de"],[Ie(.163,.163,.2),"#ef5b3f"],[Ie(.14,.14,.4),"#eef2f5"]]),()=>Xt([[Ue(.28,10,8),"#e6ebef",0,0,0,1,1.05,.8],[new se(.12,.24,7),"#dfe5ea",0,.36],[Ie(.05,.05,.05,8),"#ef5b3f",0,.27]]),()=>Xt([[new je(.24,.1,8,18),"#33383f"]])][n],We.lx||(We.lx=new Me({vertexColors:!0,roughness:.35})))},siri(){let n=new Zt,t="#f0703f",e="#c94a2a";return n.add(Je("siri",()=>Xt([[Ue(.34,16,10),t,0,.27,0,1,.62,.72],[Ue(.24),"#ff9a68",0,.36,.02,1,.5,.7],...[-1,1].flatMap(i=>[[Ie(.025,.03,.2,6),e,i*.11,.52,.12],[Ue(.085),"#fff",i*.11,.64,.13],[Ue(.045),"#151515",i*.11,.645,.195]]),[pn(.16,.025,.03),"#7c2812",0,.22,.25]]))),n.pin=[-1,1].map(i=>{let s=Je("pinca"+i,()=>Xt([[Ue(.14,10,8),"#e8603a",0,.1,0,1,1.25,.6],[new se(.055,.2,6),"#ffb38c",-.06,.29],[new se(.055,.2,6),"#ffb38c",.07,.28],[Ie(.045,.045,.22,6),e,0,-.05]]));return s.position.set(i*.42,.36,.08),n.add(s),s}),n.pern=[-1,1].flatMap(i=>[0,1,2].map(s=>{let r=Je("perna",()=>Xt([[Ie(.03,.018,.32,5).translate(0,-.16,0),e]]));return r.position.set(i*.28,.24,.12-s*.13),r.q=i,r.rotation.z=i*.9,n.add(r),r})),n.scale.setScalar(1.25),n},gaivota(){let n=new Zt;return n.add(Je("gaiv",()=>Xt([[Ue(.26,14,10),"#fff",0,0,0,1.55,.8,.85],[Ue(.16),"#fff",.42,.16,0],[oc(new se(.06,.26,7),0,0,-Math.PI/2),"#f5a623",.64,.13],...[-1,1].map(t=>[Ue(.03,8,6),"#111",.5,.2,t*.12]),[oc(new se(.16,.34,4),0,0,Math.PI/2),"#e4eaee",-.5,.02,0,1,.3,1]]))),n.asas=[-1,1].map(t=>{let e=new Zt;return e.add(Je("asa"+t,()=>Xt([[Ue(.2,10,6),"#b6c3cc",0,0,t*.4,1,.16,2.3],[Ue(.14,10,6),"#3d4853",-.04,0,t*.86,1,.14,1.3]]))),e.position.set(0,.1,t*.12),n.add(e),e}),n},nevoinha(){let n=new Zt,t=We.nv||(We.nv=new Me({roughness:.9,emissive:"#40306a",emissiveIntensity:.3,vertexColors:!0}));return n.add(Je("nev",()=>Xt([[Ue(.34),"#8b7cb2",0,.36],[Ue(.26),"#7c6da6",-.3,.24,.05],[Ue(.26),"#7c6da6",.3,.24,.05],[Ue(.22),"#9486bd",0,.2,.2],...[-1,1].flatMap(e=>[[new se(.08,.22,6),"#5c4c88",e*.2,.72,0],[Ue(.085,10,8),"#ffffff",e*.13,.44,.3,1,1.2,.6],[Ue(.045,8,6),"#1c1230",e*.12,.42,.36]])]),t)),n},bolha(){return new Vt(Un.bo||(Un.bo=Ue(1,24,18)),We.bo||(We.bo=new wn({color:"#bfeaff",transparent:!0,opacity:.32,roughness:.03,metalness:0,clearcoat:1,iridescence:1,depthWrite:!1})))},bandeira(){let n=new Zt;n.add(Je("mastro",()=>Xt([[Ie(.05,.06,2.6,8),"#e8dcc8",0,1.3],[Ue(.1),"#ffc533",0,2.65],[Ie(.28,.34,.16,12),"#9a938a",0,.08]])));let t=Je("pano",()=>new si(.95,.6,8,1).translate(.5,0,0),new Me({color:"#7d8794",side:ri,roughness:.8}));return t.material=t.material.clone(),t.geometry=t.geometry.clone(),t.position.y=2.2,n.add(t),n.pano=t,n},caixa(){return Je("caixa",()=>Xt([[pn(.9,.9,.9),"#1b74b8"],...[-1,1].flatMap(n=>[[pn(.98,.14,.98),"#ffc533",0,n*.4,0],[pn(.14,.98,.98),"#ffc533",n*.42,0,0]]),[lc(.24,.05,.02),"#fff3cf",0,0,.47]]))},sombrinha(n){let t=new Zt;t.add(Je("gsol",()=>{let i=["#ef5b3f","#fff6e0"],s=[];for(let r=0;r<10;r++)s.push([new se(1.15,.55,2,1,!1,r*TAU/10,TAU/10),i[r%2],0,0,0]);return Xt([...s,[Ue(.1),"#ffc533",0,.3]])},n.tecido)),t.children[0].position.y=1.5;let e=Je("hast",()=>Xt([[Ie(.05,.05,1.5,8),"#e9e2d4",0,.75],[Ie(.3,.36,.18,12),"#8f8a86",0,.09]]));return t.add(e),t.topo=t.children[0],t},cristal(){let n=new Zt,t=new Vt(Xt([[new _e(.34,.2,.8,6),"#ffe15a"],[new se(.34,.5,6),"#fff3a8",0,.65]]),new wn({vertexColors:!0,emissive:"#ffb01e",emissiveIntensity:2.2,roughness:.08,clearcoat:1,flatShading:!0}));n.add(t);let e=ur(3.4,.85);return e.material.color.set("#ffd070"),e.material.blending=ln,e.material.fog=!1,n.add(e),n},boto(){return jd(We.b1||(We.b1=Zl("#6f8ba3",.22)),We.b2||(We.b2=Zl("#dbe7ee",.3)))},bateira(n){let t=new Zt,e=new Ei;e.moveTo(-2,.7),e.quadraticCurveTo(0,.28,2,.7),e.quadraticCurveTo(1.5,0,1.1,0),e.lineTo(-1.1,0),e.quadraticCurveTo(-1.5,0,-2,.7);let i=new Ni(e,{depth:.9,bevelEnabled:!0,bevelSize:.1,bevelThickness:.25,bevelSegments:3});return i.translate(0,0,-.45),t.add(new Vt(Xt([[i,n],[pn(1.6,.08,1.1),"#a07848",0,.5],[Ie(.05,.06,2.6,7),"#a07848",.4,1.6]]),tp())),t.children[0].castShadow=!0,t},balanco(){let n=new Zt;return n.add(Je("balanco",()=>Xt([[pn(2.4,.2,2),"#d0a070",0,.32],[pn(2.5,.1,.1),"#fff3dc",0,.36,1],...[-1,1].flatMap(t=>[-.9,.9].map(e=>[Ie(.025,.025,9,5),"#f0e6d0",t*1.1,4.9,e]))]))),n},barril(){return Je("barril",()=>Xt([[Ie(.36,.36,.3),"#b0743f",0,.15],[Ie(.42,.36,.2),"#b87c46",0,.38],[Ie(.36,.42,.2),"#b87c46",0,.58],[Ie(.34,.36,.22),"#b0743f",0,.78],[Ie(.395,.395,.06),"#4b5560",0,.28],[Ie(.395,.395,.06),"#4b5560",0,.68],[Ie(.3,.3,.03),"#8c5a2e",0,.9],[lc(.16,.04,.01),"#ffd23e",0,.48,.4]]))},tatu(){let n=new Zt,t="#a98a6c",e="#7d6450";return n.add(Je("tatu",()=>Xt([[Ue(.36,18,12),t,0,.34,0,1.25,.85,.85],...[-.22,-.08,.06,.2].map(i=>[new je(.305-Math.abs(i)*.25,.03,6,18).rotateY(Math.PI/2),"#8a6e56",i,.34,0,1,.97,.95]),[Ue(.17),"#c4a585",.5,.28,0,1.3,.9,.9],[oc(new se(.07,.2,7),0,0,-Math.PI/2),"#e0b8a0",.72,.25],...[-1,1].flatMap(i=>[[new se(.06,.18,6),e,.42,.48,i*.09],[Ue(.035,8,6),"#151515",.6,.34,i*.11]]),[oc(new se(.06,.42,7),0,0,Math.PI/2),e,-.62,.2]]))),n.pin=[],n.pern=[-1,1].flatMap(i=>[-.2,.22].map(s=>{let r=Je("patatu",()=>Xt([[Ie(.05,.06,.2,6).translate(0,-.1,0),e]]));return r.position.set(s,.2,i*.17),r.q=0,n.add(r),r})),n.scale.setScalar(1.25),n},farolLonge(){let n=new Zt;n.add(Je("farlo",()=>Xt([[new Tn(6,2),"#6f6a5c",0,-1.5,0,1.9,.55,1],[new _e(.95,1.4,9,4).rotateY(Math.PI/4),"#fffdf6",0,5.6],[pn(2,.3,2),"#d8d2c6",0,10.1],[Ie(.6,.6,1.1,10),"#5c6f7c",0,10.8],[new Pe(.8,14,7,0,TAU,0,Math.PI/2),"#c33f2e",0,11.3],[pn(4.4,1.8,2.4),"#fbf7ec",-4.6,2],[new _e(.1,2.1,1.2,4).rotateY(Math.PI/4),"#c8643f",-4.6,3.4,0,1.6]])));let t=new Vt(Ue(.55),new Li({color:"#fff0b0",fog:!1}));return t.position.y=10.8,t.visible=!1,n.add(t),n.luz=t,n.feixe=qe.feixe(),n.feixe.position.y=10.8,n.add(n.feixe),n},feixe(n=60){let t=new Zt,e=We.fx||(We.fx=new ye({transparent:!0,depthWrite:!1,side:ri,blending:ln,uniforms:{uF:{value:1}},vertexShader:"varying float v; void main(){ v=uv.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying float v; uniform float uF; void main(){ gl_FragColor=vec4(vec3(1.,.86,.5)*pow(v,2.4)*.42*uF,1.); }"}));for(let i of[-1,1]){let s=new Vt(Un.fx||(Un.fx=new se(.13,1,20,1,!0).translate(0,-.5,0)),e);s.scale.setScalar(n),s.rotation.z=i*Math.PI/2,s.frustumCulled=!1,s.renderOrder=6,t.add(s)}return t.visible=!1,t},neblina(){let n=new Zt;n.nuv=[];for(let a=0;a<13;a++){let o=a*2.4,l=a<3?.3:1.5,c=ur(a<3?4.6:2.7+a%3*.5,.8);c.material.color.set(a%3?"#9a8bc4":"#7d6dae"),c.material.fog=!1,c.position.set(Math.cos(o)*l*1.35,Math.sin(o)*l*.75,-.4+a%4*.1),c.p0=c.position.clone(),n.add(c),n.nuv.push(c)}let t=(a,o)=>new Li({color:o,fog:!1,depthTest:!1,transparent:!0}),e=t(0,"#fff"),i=t(0,"#34285c"),s=t(0,"#55448a");n.olhos=[];for(let a of[-1,1]){let o=new Vt(Un.nolho||(Un.nolho=Ue(.34,18,14)),e);o.scale.set(1,1.25,.3),o.position.set(a*.62,.15,1),o.renderOrder=7;let l=new Vt(Un.nolho,i);l.scale.set(.5,.62,.2),l.position.set(a*.62,.1,1.1),l.renderOrder=8;let c=new Vt(pn(.72,.13,.05),s);c.position.set(a*.66,.68,1.15),c.rotation.z=a*.32,c.renderOrder=8,n.add(o,l,c),n.olhos.push({o,p:l,s:c,q:a})}let r=new Vt(new je(.3,.06,6,16,Math.PI),i);return r.position.set(0,-.72,1.1),r.renderOrder=8,n.add(r),n.boca=r,n.humor=a=>{n.olhos.forEach(o=>{o.s.rotation.z=o.q*(a?-.2:.32)}),r.rotation.z=a?Math.PI:0,r.position.y=a?-.4:-.72,n.nuv.forEach((o,l)=>o.material.color.set(a?l%3?"#fff6ea":"#ffd9c0":l%3?"#9a8bc4":"#7d6dae"))},n.vive=a=>n.nuv.forEach((o,l)=>o.position.set(o.p0.x+Math.sin(a*.9+l)*.16,o.p0.y+Math.cos(a*.8+l*2)*.13,o.p0.z)),n},tenda(){return Je("asa-sym",()=>lc(.2,.05))}};function jd(n,t){let e=new Zt,i=[[0,-1.5],[.1,-1.3],[.27,-.8],[.38,-.1],[.36,.4],[.26,.8],[.12,1.02],[.08,1.25],[0,1.32]].map(o=>new st(...o)),s=new Wn(i,18);s.rotateZ(-Math.PI/2),e.add(new Vt(s,n));let r=new Vt(new Pe(.34,14,10),t);r.scale.set(2.4,.7,.8),r.position.set(.05,-.13,0),e.add(r);let a=(o,l,c,h,u,f,m)=>{let v=new Vt(new se(.2,.55,8),n);v.scale.set(1,1,.25),v.position.set(o,l,c),v.rotation.set(h,0,u),v.scale.multiplyScalar(f),e.add(v)};a(-.1,.48,0,0,.55,1),a(.3,-.25,.36,2.1,.4,.8),a(.3,-.25,-.36,-2.1,.4,.8),a(-1.55,.02,.25,1.45,.8,.9),a(-1.55,.02,-.25,-1.45,.8,.9);for(let o of[-1,1]){let l=new Vt(new Pe(.035,8,6),We.ol||(We.ol=Zl("#101418",.1)));l.position.set(.86,.03,o*.215),e.add(l)}return e.traverse(o=>{o.castShadow=!0}),e}var cu;function ur(n,t){cu=cu||Kn(128,128,(i,s)=>{for(let r=0;r<26;r++){let a=r*2.4,o=Math.sqrt(r/26)*30,l=s/2+Math.cos(a)*o,c=s/2+Math.sin(a)*o*.7,h=30-o*.35,u=i.createRadialGradient(l,c,0,l,c,h);u.addColorStop(0,"rgba(255,255,255,.17)"),u.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=u,i.fillRect(0,0,s,s)}});let e=new Or(new Js({map:cu,color:"#a596c0",transparent:!0,opacity:t,depthWrite:!1}));return e.scale.set(n*1.7,n,1),e.renderOrder=4,e}var H1={F:7,G:2.4,u:4.5,d:4.5,P:10,C:8,B:8,S:6,M:7.5,H:6.5,K:4.5,D:7.5,X:5.5,O:11,A:8.6,V:6.4,Z:5},ii=-1.35;function ep(n,t,e,i){let s=rng(41),r=new nc(t),a={segs:[],plats:[],itens:[],bichos:[],perigos:[],molas:[],portoes:[],bandeiras:[],caixas:[],barris:[],pontos:[],vistas:[],ondas:[],barcos:[],grupo:new Zt,def:n},o=lu[n.tema];a.tema=o,Object.assign(a,{ventos:[],cortinas:[],botes:[]});let l=-14,c=0,h=[2.3,2.8,3.2][i],u=[],f=(y,_,g,b=0)=>a.itens.push({t:y,x:_,y:g,n:a.itens.length,e:b}),m=(y,_=c)=>{let g=a.segs[a.segs.length-1];g&&g.T===o&&g.x1===l&&g.y0===g.y1&&_===c&&g.y1===c?g.x1+=y:a.segs.push({x0:l,x1:l+y,y0:c,y1:_,T:o})},v=(y,_,g=.55,b=4)=>{for(let A=0;A<b;A++)f("concha",lerp(y,_,b>1?A/(b-1):.5),c+g)},d=y=>f("lixo",y,c+.32,Math.floor(s()*4)),p=(y,_,g,b)=>{a.plats.push({x0:y,x1:y+_,y:c+g});let A=y+_/2,[C,O,D]=o.plat;if(!o.pedras)r.cx(A,c+g-.18,-.45,_,.18,2.7,C,O),r.cx(A,c+g-.24,.9,_+.06,.24,.08,"madeira",b?"#ffd23e":"#fff3dc"),D&&dn(r,A,c+g,-1.55,_);else if(b)r.cx(A,c+g-.12,-.45,_,.12,2.7,"telha"),r.cx(A,c+g-.24,-.45,_+.06,.12,2.76,"madeira","#c9a070");else{r.cx(A,c+g-.16,-.45,_,.16,2.7,"madeira","#d9b080"),r.cx(A,c+g-.2,.88,_+.06,.2,.08,"liso","#fffaf0"),dn(r,A,c+g,.84,_);for(let U of[-1.5])dn(r,A,c+g,U,_)}for(let U of[y+.3,y+_-.3])r.barra(U,c+g-.2,.5,U,c+g-1.1,-1.72,.05,"ferro","#778")},x=(y,_,g)=>{if(o.torre){let C=l+y/2+1;return o.torre(r,C,c,y,_,s),[C,null]}let b=Nn[Math.floor(s()*Nn.length)],A=l+y/2+1;return r.em(A,c,-1.78,0,1,()=>{jn(r,y,_,4,b,{semAlto:!0})}),[A,b]};m(14),l+=14;for(let y of("F "+"u ".repeat(o.subida||0)+n.t+" F").split(/\s+/)){if(y[0]==="@"){o=lu[y.slice(1)];continue}let _=l,g=y[0]==="*"?Ss[y.slice(1)][0]||8:y==="G"?h:H1[y],b=_+g/2;if("GMAV".includes(y))a.vistas.push(b);else{let A=c+(y==="u"?1.15:y==="d"?-1.15:0);if(m(g,A),"FCBHXDudZ".includes(y)&&u.push([_,_+g,Math.min(c,A),o]),y==="u"||y==="d"){for(let C=0;C<3;C++)f("concha",_+1+C*1.2,lerp(c,A,(1+C*1.2)/g)+.55);c=A}}if(y[0]==="*"){let A=y.slice(1);a.pontos.push({id:A,x:b,y:c,alto:Ss[A][3]||(A==="marco"?6.6:7)}),r.em(b,c,Ss[A][2]||(A==="marco"||A==="anita"?-3.6:-5.6),0,1,()=>Ss[A][1](r)),A==="casario"&&u.push([_,_+g,c,o]),v(_+1.5,_+g-1.5,.55,4),g>9&&d(b+1.5)}({F(){v(_+1,_+4,.55,3),d(_+5.5),a.n=(a.n||0)+1,a.n>1&&a.n%2===0&&a.barris.push({x:_+2.9,y:c})},G(){for(let A=0;A<3;A++)f("concha",_+g*(A+.5)/3,c+1.5+(A===1?.45:0))},P(){let[,A]=x(8,5.4);p(_+1.6,3,1.9),p(_+5.4,3,3.7),A&&r.porta(_+3.1,c+1.9,-1.76,A[1],"#fff",.8),A&&r.porta(_+6.9,c+3.7,-1.76,A[1],"#fff",.6),f("estrela",_+3.1,c+2.7),f("estrela",_+6.3,c+4.5),f("estrela",_+7.5,c+4.5),d(_+5),v(_+1,_+3,.55,2)},O(){let[,A]=x(9,6);p(_+1,2.8,1.9),p(_+4.5,2.6,3.7),p(_+7.6,2.8,5.4,!0),A&&r.porta(_+2.4,c+1.9,-1.76,A[1],"#fff",.8),A&&r.porta(_+5.8,c+3.7,-1.76,A[1],"#fff",.7),f("estrela",_+2.4,c+2.7),f("estrela",_+5.8,c+4.5),f("dourado",_+9,c+6.4),d(_+6)},C(){a.bichos.push({t:"siri",x:b,y:c,a:_+1,b:_+g-1,d:1}),v(_+2,_+g-2,1.5,4),d(_+g-1.2)},B(){a.bichos.push({t:"gaivota",x:b,y:c+1.9,y0:c+1.9,a:_+.5,b:_+g-.5,d:-1}),v(_+1.5,_+g-1.5,.55,4),s()<.6&&d(b)},S(){let A=qe.sombrinha(t);A.position.set(b,c,0),a.grupo.add(A),a.molas.push({x:b,y:c+1.62,g:A,q:0});for(let C=0;C<3;C++)f("estrela",b-.9+C*.9,c+4.5+(C===1?.7:0));v(_+.6,_+1.2,.55,1)},M(){if(i){let A=c>1.5,C=A?qe.balanco():qe.bateira("#1463a5");A||C.scale.set(.72,.72,1.5),a.grupo.add(C),a.plats.push({x0:_+.6,x1:_+3,w:2.4,y:c-.1,mov:[_+.3,_+g-2.7],g:C,f:s()*3})}else{let A={x0:_+1.3,x1:_+g-1.3,y:c-.05};if(a.plats.push(A),r.cx((A.x0+A.x1)/2,A.y-.3,0,g-2.6,.3,2.2,"madeira","#d0a878"),c>1.5)for(let C of[-1,1]){r.barra(A.x0,A.y+.9,C,A.x1,A.y+.9,C,.035,"liso","#fff3dc");for(let O of[A.x0+.1,(A.x0+A.x1)/2,A.x1-.1])r.cil(O,A.y,C,.05,.05,.9,"madeira","#a07848",6)}else for(let C of[-.9,.9])for(let O of[A.x0+.2,A.x1-.2])r.cil(O,ii-1,C,.1,.1,c-ii+.8,"madeira","#8a6a48",8)}for(let A=0;A<4;A++)f("concha",_+1.2+A*1.7,c+1.3)},H(){a.perigos.push({x:b,y:c,f:s()*6});for(let A of[-1,0,1])f("concha",b+A*.7,c+1.9-Math.abs(A)*.5);d(_+g-1)},K(){a.bandeiras.push({x:b,y:c})},D(){a.portoes.push({x:_+5.6,y:c,placas:[_+2,_+4],aberto:!1,h:0}),v(_+6.2,_+7,.55,2)},X(){a.caixas.push({x:b,y:c+2.55,tipo:["ima","escudo","asa"][a.caixas.length%3]}),d(b+1.6)},A(){let A=new Zt,C=i?1:3,O=i?2.7:g-.5;for(let U=0;U<C;U++){let F=qe.boto();F.scale.setScalar(i?1.5:1.35),F.position.x=i?0:(U-1)*2.75,A.add(F)}a.grupo.add(A);let D={x0:_+.25,x1:_+.25+O,w:O,y:c-.12,g:A,boto:!0,off:!0,sobe:0,f:0,yb:c,fixo:!i};i&&(D.faixa=[_+.15,_+g-O-.15]),a.plats.push(D),a.botes.push({x:_-1.4,x1:_+g+1.4,y:c,p:D});for(let U=0;U<5;U++)f("concha",_+1.2+U*1.5,c+1.4);for(let U of[_-1.4,_+g+1.4])r.cil(U,c,-2.7,.07,.09,1.9,"madeira","#c9a070",8),r.cx(U,c+1.55,-2.68,1.25,.75,.08,"madeira","#1f86b8"),r.esf(U,c+1.95,-2.6,.22,"liso","#dbe7ee",{sx:1.7,sy:.7,sz:.35}),r.geo(new se(.09,.22,6),"liso","#dbe7ee",U-.05,c+2.15,-2.6,{sz:.4,rz:.4})},V(){a.ventos.push({x0:_-.3,x1:_+g+.3,y:c});for(let A=0;A<5;A++)f(A===2?"estrela":"concha",_+1+A*1.1,c+2.2+Math.sin(A/4*Math.PI)*1.1)},Z(){a.cortinas.push({x:b+.4,y:c}),d(_+.9),f("concha",_+g-.6,c+.55)},u(){},d(){}}[y]||(()=>{}))(),l+=g}m(14),u.push([l,l+13,c,o]),l+=14,a.ini=0,a.fim=l-15.5,a.larg=l,a.solo=(y,_=0)=>{let g=null;for(let b of a.segs){if(b.x0-_>y)break;if(y<=b.x1+_){let A=lerp(b.y0,b.y1,clamp((y-b.x0)/(b.x1-b.x0),0,1));g=g===null?A:Math.max(g,A)}}return g},a.queda=y=>{let _=a.solo(y)??a.solo(y-2.5)??a.solo(y+2.5)??a.solo(y-5)??a.solo(y+5)??0;return Math.max(ii,_-5)};let M=y=>(a.segs.find(_=>y<=_.x1)||a.segs[a.segs.length-1]).T;a.temaEm=M;for(let y of a.segs){let _=y.T,g=y.x1-y.x0,b=(y.x0+y.x1)/2,A=(D,U)=>{let F=D.attributes.position;for(let z=0;z<F.count;z++)F.getY(z)>0?F.setY(z,lerp(y.y0,y.y1,F.getX(z)/g+.5)-U):F.setY(z,U?_.fino&&y.y0>3?lerp(y.y0,y.y1,F.getX(z)/g+.5)-1.1:-4:lerp(y.y0,y.y1,F.getX(z)/g+.5)-.12);return D.computeVertexNormals(),D};r.geo(A(new ze(g,1,_.prof,1,1,1).toNonIndexed(),.12),_.lado,_.ladoC,b,0,2.4-_.prof/2),r.geo(A(new ze(g,1,_.prof-.1,Math.max(1,Math.round(g/8)),1,1).toNonIndexed(),0),_.topo,_.topoC,b,e.pedras&&_.pedras?-.045:0,2.4-_.prof/2+.05);let C=Math.atan2(y.y1-y.y0,g),O=Math.min(y.y0,y.y1);if(_.fino&&O>3)for(let D=y.x0+2;D<y.x1;D+=12)r.cx(D,ii-2,-2,1.3,O+1.1,3.4,"cantaria","#dfe6e8"),r.cx(D,O-1.7,-2,2.2,.8,6.6,"cantaria","#eef2f2");if(_.fino){for(let D of[2.32,-6.05])if(r.barra(y.x0,y.y0+(D>0?.1:.95),D,y.x1,y.y1+(D>0?.1:.95),D,.05,"liso","#fff"),D<0)for(let U=y.x0+.6;U<y.x1;U+=1.6)r.cil(U,lerp(y.y0,y.y1,(U-y.x0)/g),D,.045,.045,.95,"liso","#fff",6)}if(_.praia){let D=(y.y0+y.y1)/2,U=Math.atan((D+1.9)/8);r.geo(new si(g,Math.hypot(8,D+1.9)).rotateX(-Math.PI/2),_.praia,_.praia==="areia"?_.ladoC:"#b8aa9c",b,D-(D+1.9)/2-.02,2.4-_.prof-4,{rx:-U,rz:C})}if(_.guia&&r.geo(new ze(Math.hypot(g,y.y1-y.y0),.2,.36),..._.guia,b,(y.y0+y.y1)/2-.06,2.34,{rz:C}),_.pedras&&r.geo(new ze(Math.hypot(g,y.y1-y.y0),.22,.3),"cantaria","#d8d0c2",b,(y.y0+y.y1)/2-.04,-2.5,{rz:C}),e.pedras&&_.pedras){let D=0;for(let U=-2.2;U<2.1;U+=.285,D++)for(let F=y.x0+.2+D%2*.2;F<y.x1-.1;F+=.4){let z=.5+s()*.26;r.inst("paralelo",new bt(z*1.06,z,z*.92),F,lerp(y.y0,y.y1,(F-y.x0)/g)-.045-s()*.012,U,{rz:C,ry:(s()-.5)*.09})}}if(_.mato)for(let D=0;D<g*1.3*e.mato;D++){let U=y.x0+s()*g,F=s()<.5;_.tufo&&D%3===0?r.inst("capim",_.mato[D%2],U,lerp(y.y0,y.y1,(U-y.x0)/g)-.04,F?2.05:-2.7-s()*.5,{s:.45+s()*.5,ry:s()*6}):r.inst("mato",_.mato[+F],U,lerp(y.y0,y.y1,(U-y.x0)/g)-.02,F?2.1+s()*.1:-2.75-s()*.3,{s:.6+s()*.6,ry:s()*6})}}let w=0;for(let[y,_,g,b]of u){if(b.fundo){b.fundo(r,s,y,_,g);continue}let A=y+.2;for(;A<_-3;){let C=Math.min(_-A-.1,3.9+s()*2.6);if(C<3)break;let O=s()<.45?5.5+s()*.5:3.7+s()*.3;r.em(A+C/2,g,-6.4-s()*.5,0,1,()=>{r.cx(0,-.6,-2.5,C,.65,5,"cantaria","#bbb"),jn(r,C,O,5,Nn[(w*3+Math.floor(s()*2))%Nn.length])}),w++,A+=C+.12}}if(!a.tema.pedras){let y=0,_;for(let g=3;g<a.larg-14;g+=_.passo||8.5,y++){_=M(g);let b=a.solo(g),A=a.solo(g+2.6);b===null||A===null||Math.abs(A-b)>.05||a.portoes.some(C=>Math.abs(C.x-g)<3)||a.pontos.some(C=>Math.abs(C.x-g)<5)||_.poste(r,s,g,b,y)}}o=a.tema;let S=0;if(o.pedras)for(let y=3;y<a.larg-16;y+=8.5){let _=a.solo(y),g=(C,O)=>a.pontos.some(D=>D.id!=="casario"&&Math.abs(D.x-C)<O);if(_===null||a.portoes.some(C=>Math.abs(C.x-y)<2)||g(y,3.6))continue;if(ou(r,y,_,-2.95),s()<.6){let C=y+1.1;if(a.solo(C)!==null){let O=a.solo(C);r.inst("vaso","#e09a78",C,O,-2.95);for(let D=0;D<9;D++)r.inst(D<4?"mato":"flor",D<4?"#6f9c48":["#ff5f8a","#ffd23e","#fff"][S%3],C+(s()-.5)*.35,O+.38+s()*.28*(D>3),-2.95+(s()-.5)*.3,{s:1,ry:s()*6})}}let b=y+8.5,A=a.solo(b);if(A!==null&&!g(y+2,5)&&!g(y+6.5,5)){let C=O=>lerp(_,A,O)+3.5-Math.sin(O*Math.PI)*.6;for(let O=0;O<12;O++)r.barra(lerp(y,b,O/12),C(O/12),-2.95,lerp(y,b,(O+1)/12),C((O+1)/12),-2.95,.012,"liso","#fff"),O&&r.inst("bandeira",["#ef5b3f","#ffc533","#1463a5","#fff","#3f9b46"][O%5],lerp(y,b,O/12),C(O/12)-.2,-2.95)}S++}if(o.pedras)for(let y of a.segs)for(let _=y.x0+1.5;_<y.x1-1;_+=7+s()*5){let b=a.solo(_);u.some(([A,C])=>_>A-1&&_<C+1)||(s()<.55?bs(r,_,b,-11.6,1+s()*.35,s):ts(r,_,b,-11.6,1,s,s()<.5?["#f5b81e","#ffcc3d","#e0a012"]:["#6f9a3f","#5f8a38","#84ab4c"]))}if(o.cidade)for(let y=0;y<260;y++){let _=s()*(a.larg+90)-45,g=-24-s()*26,b=1.2+s()*2.4;r.cx(_,-2.2,g,1.8+s()*1.6,b+1.4,2.2,"liso",["#fff","#f2dfc0","#e9c8ae","#d6e3ea","#f6c95c"][y%5]),r.geo(new se(1.75,.9,4).rotateY(Math.PI/4),"liso","#c8643f",_,b-.35,g)}if(a.grupo.add(r.fecha(Kn),Zd(t,a.larg,o.serras,n.tema==="gi"?"areia":"terra")),o.praia&&o.praia==="areia"){let y=Kn(512,64,(_,g,b)=>{_.clearRect(0,0,g,b);for(let A=0;A<150;A++){let C=A*97%g,O=Math.sin(C/g*TAU*3)*9+30+A%7*3;for(let D of[-g,0,g])_.beginPath(),_.ellipse(C+D,O,12+A%9,3+A%4,0,0,TAU),_.fillStyle=`rgba(255,255,255,${.25+A%5*.1})`,_.fill()}});y.wrapS=Vn,y.repeat.set(9,1);for(let _=0;_<3;_++){let g=new si(108,2.6+_*.5).rotateX(-Math.PI/2);g.userData.solto=!0;let b=_?y.clone():y,A=new Vt(g,new Li({map:b,transparent:!0,depthWrite:!1,fog:!0}));A.renderOrder=2,A.z0=2.4-o.prof-7.4-_*3.6,A.f=_*1.9,a.grupo.add(A),a.ondas.push(A)}}for(let y=0,_=10;_<a.larg;_+=o.barcos,y++){let g=qe.bateira(["#ef5b3f","#1463a5","#ffc533","#2f8f5a"][y%4]);g.position.set(_,ii-.15,-(o.praia?25:18)-y*7%16),g.rotation.y=.4+y,g.scale.setScalar(1.3),g.flut=y,a.grupo.add(g),a.barcos.push(g)}return a.tri=r.tri,a}var ip=[0,2,4,7,9,12,14,16,19,21,24],cc=new bt,np=new bt,G1=new B,ba=(n,t,e)=>(e=clamp((e-n)/(t-n),0,1),e*e*(3-2*e)),V1={concha:1,lixo:2,estrela:5,dourado:10},sp=new le,rp=new mi,k1=new Mi,W1=new B,q1=new B,hc=class{constructor(t,e,i){Object.assign(this,{def:t,ctx:e,cfg:i,t:0,agua:ii,estado:"jogo",tempo:0,figs:[],limpo:0,ordem:[]});let{motor:s,mats:r,herois:a}=e;this.difMundo=Math.min(...i.quem.map(h=>i.dif[h]));let o=this.L=ep(t,r,s.q,this.difMundo);s.cena.add(o.grupo),Object.assign(this,{solo:o.solo,plats:o.plats,portoes:o.portoes,ini:o.ini,fim:o.fim}),this.js=i.quem.map((h,u)=>new rc(h,i.dif[h],2.4+(i.quem.length-u)*1.1,0)),this.amizade=5,this.toques=0,this.cortinas=o.cortinas,this.ventos=o.ventos,this.queda=o.queda,this.dicas={},this.check=[3,0],a.forEach((h,u)=>{h.g.visible=i.quem.includes(u),h.chapeu(Save.d.hat[u])}),this.marco=o.pontos[o.pontos.length-1];let l=o.segs.find(h=>h.T!==o.tema);this.troca=l&&t.minis.length>1?l.x0:0,this.total=o.itens.filter(h=>h.t==="lixo").length,this.dourados=o.itens.filter(h=>h.t==="dourado").length,this.lotes={};let c=this.g=new Zt;s.cena.add(c);for(let h of o.itens){let u=h.t==="lixo"?"lixo"+h.e:h.t;if(h.t==="dourado"){h.m=qe.dourado(),h.m.position.set(h.x,h.y,0),c.add(h.m);continue}let f=this.lotes[u]||(this.lotes[u]=[]);h.k=f.length,f.push(h),h.t==="lixo"&&(h.nev=ur(2.5,.5),h.nev.position.set(h.x,h.y+.3,.5),c.add(h.nev))}for(let h in this.lotes){let u=this.lotes[h],f=h.startsWith("lixo")?qe.lixo(+h[4]):qe[h](),m=new fs(f.geometry,f.material,u.length);m.castShadow=!0,m.frustumCulled=!1,m.instanceMatrix.array.fill(0),u.m=m,c.add(m)}for(let h of o.bichos)h.m=qe[h.t==="siri"&&t.tema==="morro"?"tatu":h.t](),h.m.position.set(h.x,h.y,0),c.add(h.m),h.t0=h.x,h.fuga=0;for(let h of o.perigos)h.m=qe.nevoinha(),h.m.position.set(h.x,h.y,0),c.add(h.m);for(let h of o.caixas)h.m=qe.caixa(),h.m.position.set(h.x,h.y,0),c.add(h.m);for(let h of o.bandeiras)h.m=qe.bandeira(),h.m.position.set(h.x,h.y,-1.5),c.add(h.m);for(let h of o.barris)h.m=qe.barril(),h.m.position.set(h.x,h.y,.1),c.add(h.m);for(let h of o.cortinas){h.m=new Zt,h.m.position.set(h.x,h.y,.3);for(let u=0;u<7;u++){let f=ur(2.5,.85);f.material.color.set(u%2?"#8b7cb2":"#a99bc9"),f.position.set(Math.sin(u*2.1)*.25,.3+u*.52,u%3*.2),h.m.add(f)}c.add(h.m)}for(let h of o.portoes)this.fazPortao(h);if(this.farl=qe.farolLonge(),this.farl.position.set(34,ii+1,-62),this.farl.rotation.y=.2,c.add(this.farl),this.dona=qe.neblina(),this.dona.visible=!1,c.add(this.dona),t.id==="farol"){let h=o.pontos[o.pontos.length-1];this.feixe=qe.feixe(46),this.feixe.position.set(h.x,h.y+12.6,-5.6),c.add(this.feixe)}iu(e.ceu,o.tema.ceu),cr.uVento.value=0;for(let h of o.plats)h.mov&&(h.x0i=h.mov[0]);this.bolhas=this.js.map(()=>{let h=qe.bolha();return h.visible=!1,c.add(h),h}),this.botos=[0,1,2].map(h=>{let u=qe.boto();return u.scale.setScalar(1.25),u.f=h*2.3,c.add(u),u}),this.nuv=[];for(let h=0;h<26;h++){let u=ur(9+h%4*3,.34);u.position.set(0,1+h%3,-4-h*5%22),u.off=h*5.3,c.add(u),this.nuv.push(u)}this.cam().segue(this.js,1,!0),this.atualiza3D(0)}cam(){return this.ctx.camera}fazPortao(t){let e=new Zt,i=this.ctx.mats,s=(l,c,h,u,f,m,v)=>{let d=new Vt(new ze(l,c,h),v);return d.position.set(u,f,m),d.castShadow=d.receiveShadow=!0,e.add(d),d},r=this.mad||(this.mad=new Me({map:i.liso.map,normalMap:i.madeira.normalMap,color:"#2f86cf",roughness:.6})),a=this.ped||(this.ped=new Me({map:i.cantaria.map,normalMap:i.cantaria.normalMap,color:"#eee4d2"}));for(let l of[-2.1,1.9])s(.7,3.4,.5,0,1.7,l,a);s(.8,.4,4.9,0,3.55,-.1,a),t.folha=s(.18,3.1,3.6,0,1.58,-.1,r);let o=this.js.length<2||this.cfg.modo==="comp";t.usa=o?[t.placas[1]]:t.placas,t.pl=t.usa.map((l,c)=>{let h=new Vt(new _e(.6,.68,.16,24),new Me({color:o?"#ffc533":c?"#3f5fa8":"#4fae74",emissive:"#000",roughness:.4}));return h.position.set(l-t.x,.07,0),h.receiveShadow=!0,e.add(h),h}),e.position.set(t.x,t.y,0),this.g.add(e)}perto(t){return this.L.perigos.some(e=>Math.abs(e.x-t.x)<1.4)||this.L.bichos.some(e=>!e.fuga&&Math.abs(e.x-t.x)<1.6)}perigo(t,e){let i=(s,r)=>{let a=(s-t.x)*e;return a>0&&a<1.55&&Math.abs(r-t.y)<.9};return this.L.perigos.some(s=>i(s.x,s.y))||this.L.bichos.some(s=>s.t==="siri"&&!s.fuga&&i(s.x,s.y))}ev=(t,e,i)=>{let{part:s,camera:r}=this.ctx,a=(o,l)=>Snd.fx(o,l);({giro:()=>{a("giro",{tom:1.25-e.alt*.2}),s.solta("giro",e.x,e.y,14,e.z),this.ctx.herois[e.i].pancada(-1.4)},desliza:()=>{a("freia"),s.solta("poeira",e.x,e.y,10,e.z)},mergulha:()=>a("giro",{tom:.7}),plana:()=>{a("papel"),this.ensina("plana")},estrondo:()=>{a("stomp",{tom:.7}),a("pouso",{v:1}),s.solta("anel",e.x,e.y,22,e.z),r.tremer(.55),this.ctx.congela(.05),Tato.bate(30,.7,e.i),this.ctx.herois[e.i].pancada(5),this.varre(e,2.1,!0)},pulo:()=>{a("jump",{tom:1.45-e.alt*.42}),s.solta("poeira",e.x,e.y,5,e.z),this.ctx.herois[e.i].pancada(-3.1)},pouso:()=>{i>3&&(s.solta("poeira",e.x,e.y,i>13?12:5,e.z),this.ctx.herois[e.i].pancada(Math.min(4.8,i*.36)),a("pouso",{v:i/18})),i>15&&r.tremer(.35)},agua:()=>{if(this.queda(e.x)>ii+.01){s.solta("folha",e.x,e.y,10,e.z),a("pop");return}s.solta("agua",e.x,ii,22,e.z),a("splash"),r.tremer(.25)},dano:()=>{a("hit"),r.tremer(.6),this.ctx.congela(.05),Tato.bate(40,.8,e.i),s.solta("nevoa",e.x,e.y+.8,6,e.z),this.ctx.ui.hud(this)},estoura:()=>{a("pop"),s.solta("agua",e.x,e.y+.8,8,e.z)},volta:()=>this.ctx.ui.aviso("Vamos de novo! Voc\xEA consegue.",!0)}[t]||(()=>{}))()};pega(t,e){t.ok=!0;let{part:i,ui:s}=this.ctx;if(s.voa(t.t,t.x,t.y,e.i),e.uau=t.t==="estrela"?.7:t.t==="dourado"?1.4:e.uau,t.nev&&(t.nev.some=1),t.m&&(t.m.visible=!1),e.pontos+=V1[t.t],t.t==="concha"&&(e.conchas++,e.seq=this.t-(e.ts||0)<.7?Math.min(e.seq+1,10):0,e.ts=this.t,Snd.fx("shell",{semi:ip[e.seq]}),e.seq===10&&(e.seq=3,i.solta("brilho",e.x,e.y+1,14,e.z),e.pontos+=3),i.solta("brilho",t.x,t.y,3,0)),t.t==="estrela"&&(e.estrelas++,Snd.fx("estrela"),this.cam().tremer(.1),i.solta("brilho",t.x,t.y,10,0)),t.t==="dourado"&&(e.ouro++,Snd.fx("gold"),Snd.fx("boto"),i.solta("brilho",t.x,t.y,18,0),e.feliz=1,this.ctx.congela(.06),Tato.bate(25,.5,e.i),s.aviso("Boto dourado!",!0)),t.t==="lixo"){e.lixo++,Snd.fx("trash"),i.solta("limpa",t.x,t.y,9,0),i.solta("nevoa",t.x,t.y,4,0);let r=this.feitos=(this.feitos||0)+1;(r%3===0||r===this.total)&&(this.festa=this.t),r===Math.ceil(this.total/2)&&s.aviso("Metade do lixo j\xE1 foi! A n\xE9voa est\xE1 sumindo.",!0),r===this.total&&(s.aviso("Tudo limpo! Os botos agradecem.",!0),Snd.fx("win"))}s.hud(this)}ensina(t){this.dicas[t]||this.estado!=="jogo"||(this.dicas[t]=1,this.ctx.ui.aviso({plana:"Segure o pulo para planar com a pandorga!",cortina:"Rodopie para espantar a n\xE9voa!",boto:"Chame o boto com o bot\xE3o de a\xE7\xE3o!",vento:"O vento leva voc\xEA para o alto!"}[t],!0))}dicaCortina(){this.ensina("cortina")}abre(t,e){if(t.fora)return;t.fora=!0,t.some=1;let{part:i}=this.ctx;for(let s=0;s<4;s++)i.solta("nevoa",t.x,t.y+.5+s*.8,5,.3);i.solta("brilho",t.x,t.y+1.4,12,.3),Snd.fx("luz"),Snd.fx("pop"),this.cam().tremer(.25),this.ctx.congela(.04),e.pontos+=2,e.feliz=.5}quebra(t,e){t.fora=!0,t.m.visible=!1;let{part:i}=this.ctx;i.solta("lasca",t.x,t.y+.5,14,.1),i.solta("poeira",t.x,t.y,6,.1),Snd.fx("stomp",{tom:.8}),this.ctx.congela(.035),this.cam().tremer(.2),Tato.bate(16,.4,e.i);for(let s=0;s<3;s++)e.conchas++,e.pontos++,Snd.fx("shell",{semi:ip[s*2]}),this.ctx.ui.voa("concha",t.x+(s-1)*.4,t.y+.8,e.i);this.ctx.ui.hud(this)}varre(t,e,i){let s=this.L,{part:r}=this.ctx;for(let a of s.bichos)!a.fuga&&!a.fora&&Math.abs(a.x-t.x)<e&&Math.abs(a.y-t.y-.3)<1.5&&this.espanta(a,t,!0);for(let a of s.perigos)!a.fora&&Math.abs(a.x-t.x)<e&&Math.abs(a.y-t.y)<1.6&&(a.fora=!0,r.solta("nevoa",a.x,a.y+.4,10,0),r.solta("brilho",a.x,a.y+.4,6,0),Snd.fx("pop"),t.pontos+=2);for(let a of s.barris)!a.fora&&Math.abs(a.x-t.x)<e*.85&&Math.abs(a.y-t.y)<1.4&&this.quebra(a,t);if(i)for(let a of s.itens)!a.ok&&a.t==="lixo"&&Math.abs(a.x-t.x)<e&&Math.abs(a.y-t.y)<1.2&&this.pega(a,t)}toca(t,e){this.amizade-=t;let i=this.js[0],s=this.js[1];if(!s||this.estado!=="jogo"||i.bolha||s.bolha||!i.chao||!s.chao||Math.abs(i.x-s.x)>1.25||Math.abs(i.y-s.y)>.5||i.toca>0||!(this.js.some(c=>c.filhote)&&this.amizade<-7||e&&this.amizade<0))return;this.amizade=5,this.toques++;let{part:a,ui:o}=this.ctx,l=(i.x+s.x)/2;for(let c of[i,s])c.toca=.75,c.turbo=4,c.giro=0,Math.abs(c.vx)<1&&(c.dir=c.x<l?1:-1),c.pontos+=2;Snd.fx("toca"),a.solta("coracao",l,i.y+1.5,10,.3),a.solta("brilho",l,i.y+1.4,14,.3),this.ctx.congela(.06),this.cam().tremer(.22),Tato.bate(25,.5),this.toques<3&&o.aviso("Toca aqui!",!0)}passo(t){this.t+=t,this.estado==="jogo"&&(this.tempo+=t);let e=this.L,i=this.js,{part:s,ui:r}=this.ctx,a=[.55,1,1.45][this.difMundo];for(let l of e.plats)if(l.mov){let c=.5-.5*Math.cos(l.boto?(this.t-l.t0)*.75+l.f:(this.t+l.f)*(.55+this.difMundo*.12)),h=lerp(l.mov[0],l.mov[1],c);l.dx=h-l.x0,l.x0=h,l.x1=h+l.w,l.boto?l.g.rotation.y=Math.sin((this.t-l.t0)*.75+l.f)<0?Math.PI:0:l.g.position.set(h+l.w/2,l.y-.42+Math.sin(this.t*2)*.03,0)}for(let l of e.botes){let c=l.p;if(c.off){let h=null;for(let u of i)!u.bolha&&u.chao&&(u.x>l.x-2.6&&u.x<l.x+1.6||u.x<l.x1+2.6&&u.x>l.x1-1.6)&&(h=u);h&&(l.esp=(l.esp||0)+t,h.filhote||this.ensina("boto"),(h.filhote||h.pedeB||l.esp>4)&&(c.off=!1,c.t0=this.t,c.f=h.x>l.x+2?Math.PI:0,c.faixa&&(c.mov=c.faixa,c.x0=c.faixa[c.f?1:0],c.x1=c.x0+c.w,c.dx=0),Snd.fx("boto"),Snd.fx("splash"),s.solta("agua",(c.x0+c.x1)/2,ii,20,.5),h.feliz=.5))}c.sobe+=((c.off?0:1)-c.sobe)*Math.min(1,t*5),c.g.position.set((c.x0+c.x1)/2,lerp(ii-2.2,c.y-.52,c.sobe)+Math.sin(this.t*2.2)*.05,0)}for(let l of e.bichos){if(l.fuga>0){l.fuga-=t,l.y+=l.vy*t,l.vy-=22*t,l.fuga<=0&&(l.fora=!0);continue}l.fora||(l.t==="siri"?(l.x+=l.d*1.5*a*t,l.x>l.b&&(l.d=-1),l.x<l.a&&(l.d=1),l.y=this.solo(l.x)??l.y):(l.x+=l.d*2.3*a*t,l.x>l.b&&(l.d=-1),l.x<l.a&&(l.d=1),l.y=l.y0+Math.sin(this.t*1.7+l.t0)*.85))}let o=!1;i.forEach(l=>{let c=this.estado==="jogo"&&!(l.chegou&&i.length>1),h=c?Inp.now[l.i]:{};l.pedeB=c&&Inp.hit(l.i,"b"),o=o||l.pedeB;let u=l.vx;if(l.passo(t,{...h,ja:c&&Inp.act(l.i),jb:l.pedeB,jd:c&&Inp.hit(l.i,"d")},this),l.chao&&!l.bolha&&Math.abs(l.vx-u)/t>20&&Math.abs(l.vx)>.8&&(l.po=(l.po||0)+1)%4===0&&s.solta("poeira",l.x-Math.sign(l.vx)*.25,l.y,2,l.z),l.sopro&&(this.ensina("vento"),Math.random()<t*20&&s.solta("vento",l.x,l.y,1,.2)),l.bolha||!c)return;if(l.giro>0)this.varre(l,1.45,l.giro>.4);else if(l.desl>0)this.varre(l,1);else if(l.filhote)for(let v of e.barris)!v.fora&&Math.abs(v.x-l.x)<.6&&Math.abs(v.y-l.y)<1&&this.quebra(v,l);let f=l.y+.8,m=l.poder==="ima"?4:l.filhote?1.25:.85;for(let v of e.itens){if(v.ok||Math.abs(v.x-l.x)>4.2)continue;let d=Math.hypot(v.x-l.x,(v.y-f)*.75);d<m&&(l.poder==="ima"&&d>.8&&v.t!=="dourado"?(v.x+=(l.x-v.x)*t*7,v.y+=(f-v.y)*t*7):this.pega(v,l))}for(let v of e.bichos){if(v.fuga||v.fora||Math.abs(v.x-l.x)>.72)continue;let d=l.y-v.y;d>(v.t==="siri"?.25:-.1)&&d<.95&&l.vy<-.5?(this.ctx.congela(.04),this.ctx.herois[l.i].pancada(-2.4),l.pisao||(l.vy=9.5),l.chao=!1,this.espanta(v,l,!0)):(v.t==="siri"?d>-.6&&d<.55:d<.3&&d>-1.45)&&(l.filhote||l.poder==="escudo"?this.espanta(v,l):l.dano(this))}for(let v of e.perigos)v.fora||Math.abs(v.x-l.x)>.6||l.y-v.y>.75||l.y-v.y<-1||(l.filhote||l.poder==="escudo"?(v.fora=!0,s.solta("nevoa",v.x,v.y+.4,10,0),Snd.fx("pop")):l.dano(this));for(let v of e.molas)Math.abs(v.x-l.x)<1.15&&l.vy<=0&&l.y<v.y+.25&&l.y>v.y-.55&&(l.quica((h.r?1:0)-(h.l?1:0),v.y,this),v.q=1,Snd.fx("spring"),s.solta("folha",v.x,v.y,6,0),this.cam().tremer(.15));for(let v of e.caixas)!v.ok&&Math.abs(v.x-l.x)<.85&&l.y+1.55*l.alt>v.y-.5&&l.y<v.y+.5&&(v.ok=!0,v.m.visible=!1,l.poder=v.tipo,l.tp=12,l.vy>0&&(l.vy=-1),Snd.fx("power"),s.solta("brilho",v.x,v.y,20,0),this.cam().tremer(.2),r.aviso({ima:"\xCDm\xE3 de conchas!",escudo:"Escudo de estrela!",asa:"Asas de gaivota: pule duas vezes!"}[v.tipo],!0),r.hud(this));for(let v of e.bandeiras)!v.ok&&l.x>v.x-.3&&(v.ok=!0,v.m.pano.material.color.set("#ef5b3f"),this.check=[v.x,v.y],Snd.fx("gold"),s.solta("brilho",v.x,v.y+2,12,-1));for(let v of e.pontos)!v.ok&&v.id!=="casario"&&Math.abs(v.x-l.x)<2&&(v.ok=!0,Save.sticker(v.id)&&this.figs.push(v.id),Snd.fx("boto"),r.lugar(v.id))});for(let l of e.portoes){if(!l.aberto){let c=l.usa.length<2,h=l.usa.map(u=>i.some(f=>Math.abs(f.x-u)<.8&&f.chao));l.pl.forEach((u,f)=>{u.position.y=h[f]?.01:.07,u.material.emissive.set(h[f]?"#a06000":"#000")}),h.every(Boolean)?(l.aberto=!0,Snd.fx("gold"),this.cam().tremer(.3),Tato.bate(25),c||(r.aviso("Trabalho em equipe!",!0),i.forEach(u=>{u.feliz=.8,u.pontos+=3}))):!c&&!l.dica&&h.some(Boolean)&&(l.dica=!0,r.aviso("Cada crian\xE7a numa placa para abrir o port\xE3o!",!0)),!c&&h.some(Boolean)&&(l.esp=(l.esp||0)+t,l.esp>15&&(l.aberto=!0))}l.h+=((l.aberto?1:0)-l.h)*Math.min(1,t*3)}if(i.length>1&&this.estado==="jogo"&&this.dupla(t),this.troca&&!this.meio&&this.estado==="jogo"&&i.every(l=>l.bolha||l.x>this.troca+1.5)){this.meio=!0,this.ctx.meio(this);return}this.toca(t,o),this.chegada(t)}espanta(t,e,i){t.fuga=.9,t.vy=7,Snd.fx("stomp"),this.ctx.part.solta("poeira",t.x,t.y+.3,8,0),i&&(e.pontos+=3,this.cam().tremer(.18))}dupla(t){let[e,i]=this.js,s=e.x<i.x?e:i,r=s===e?i:e,a=this.cam().meia()+.4;for(let o of[e,i]){let l=!o.bolha&&!o.chegou&&Math.abs(o.x-this.cam().x)>a;o.fora=l?o.fora+t:0}if(s.fora>.7&&!r.bolha?s.embolha():r.fora>2.5&&!s.bolha&&r.embolha(),e.bolha&&i.bolha){let o=e.bolha.t>i.bolha.t?e:i;o.bolha=null,[o.x,o.y]=o.seguro}}chegada(t){if(this.estado!=="jogo")return;let e=this.marco;for(let i of this.js)!i.chegou&&!i.bolha&&i.x>e.x-.6&&(i.chegou=!0,this.ordem.push(i.i),this.js.length>1&&this.ordem.length===1&&(i.pontos+=10,this.ctx.ui.aviso(NOMES[i.i]+" chegou primeiro!","Chegou!")),i.feliz=2);if(this.ordem.length){this.fimT=(this.fimT||0)+t;let i=this.js.find(s=>!s.chegou);i&&this.fimT>7&&!i.bolha&&i.embolha(),!i&&(this.fimD=(this.fimD||0)+t)>1.3&&(this.estado="mini",this.ctx.chegou(this))}}premio(){this.estado="premio",this.tp=0,this.feixe&&(this.feixe.visible=!0,this.farl.luz.visible=!0),this.limpo=1,this.feitosP=1;let t=this.cr=qe.cristal();t.position.set(this.marco.x,this.marco.y+6,-.6),t.alvo=this.marco.y+2.9,t.t=0,this.g.add(t),this.js.forEach((e,i)=>{e.bolha=null,e.vx=e.vy=0,e.chao=!0,e.x=this.marco.x+(this.js.length>1?i*2.2-1.1:0),e.y=this.solo(e.x),e.feliz=99}),Snd.fx("win"),this.cam().tremer(.3)}atualiza3D(t){let e=this.L,i=this.t,s=this.cam().x,{herois:r,part:a,motor:o}=this.ctx,l=this.cam().meia()+4;for(let d in this.lotes){let p=this.lotes[d],x=0;for(let M of p){if(M.ok||Math.abs(M.x-s)>l)continue;let w=M.t==="estrela"?1.15:1,S=M.t==="lixo";rp.setFromEuler(k1.set(0,S?M.n:M.t!=="lixo"?Math.sin(i*2+M.x)*.7:i*2.2+M.x*.5,S?.22:0)),sp.compose(W1.set(M.x,M.y+(S?0:Math.sin(i*3+M.x)*.06),0),rp,q1.setScalar(w)),p.m.setMatrixAt(x++,sp)}p.m.count=x,p.m.visible=x>0,p.m.instanceMatrix.needsUpdate=!0}for(let d of e.itens)d.m&&!d.ok&&(d.m.rotation.y=i*1.5,d.m.position.y=d.y+Math.sin(i*2.4)*.12),d.nev&&(d.nev.some?(d.nev.some-=t*1.6,d.nev.material.opacity=Math.max(0,d.nev.some*.5),d.nev.scale.multiplyScalar(1+t*1.4),d.nev.some<=0&&(this.g.remove(d.nev),d.nev.material.dispose(),d.nev=null)):d.nev.visible=Math.abs(d.x-s)<24);for(let d of e.bichos)d.m.visible=!d.fora&&Math.abs(d.x-s)<26,d.m.visible&&(d.m.position.set(d.x,d.y,0),d.t==="siri"?(d.m.rotation.z=d.fuga?i*9:0,d.m.pern.forEach((p,x)=>{p.rotation.z=p.q*(.9+Math.sin(i*16+x*2)*.3)}),d.m.pin.forEach((p,x)=>{p.rotation.z=Math.sin(i*5+x)*.25})):(d.m.rotation.y=d.d>0?0:Math.PI,d.m.rotation.z=d.fuga?i*8:0,d.m.asas.forEach((p,x)=>{p.rotation.x=(x?-1:1)*Math.sin(i*9)*.55})));for(let d of e.perigos){d.m.visible=!d.fora&&Math.abs(d.x-s)<26;let p=1+Math.sin(i*3+d.f)*.06;d.m.scale.set(p,2-p,p)}for(let d of e.caixas)d.m.rotation.y=Math.sin(i*1.5)*.35,d.m.position.y=d.y+Math.sin(i*2+d.x)*.07;for(let d of e.molas)d.q*=Math.exp(-t*7),d.g.topo.position.y=1.5+Math.sin(i*32)*.28*d.q,d.g.topo.scale.y=1-Math.sin(i*32)*.4*d.q;for(let d of e.bandeiras){let p=d.m.pano.geometry.attributes.position;for(let x=0;x<p.count;x++)p.setZ(x,Math.sin(p.getX(x)*5-i*6)*.12*p.getX(x));p.needsUpdate=!0}for(let d of e.portoes)d.folha.position.y=1.58+d.h*3.1;for(let d of e.cortinas)d.m.visible=(!d.fora||d.some>0)&&Math.abs(d.x-s)<24,d.fora&&d.some>0?(d.some-=t*2.4,d.m.scale.set(1+(1-d.some)*1.6,1,1),d.m.children.forEach(p=>{p.material.opacity=Math.max(0,d.some*.85)})):d.m.visible&&d.m.children.forEach((p,x)=>{p.position.x=Math.sin(i*1.3+x*2.1)*.28});for(let d of e.ventos)Math.abs(d.x0-s)<16&&Math.random()<t*26&&a.solta("vento",(d.x0+d.x1)/2,d.y+1,1,-.3);for(let d of e.ondas)d.position.set(s,ii+.05+Math.sin(i*.8+d.f)*.06,d.z0+Math.sin(i*.55+d.f)*1.5),d.material.map.offset.x=(s+d.f*5)/12,d.material.opacity=.55+.35*Math.sin(i*.55+d.f+1);for(let d of e.barcos)d.position.y=ii-.15+Math.sin(i*1.1+d.flut)*.07,d.rotation.z=Math.sin(i*.9+d.flut)*.035;let c=i-(this.festa??-99)<3;this.botos.forEach((d,p)=>{if(this.estado==="intro"&&p===0)return;let x=c?(i-this.festa)*.75-p*.25:(i*.42+d.f)%lerp(6.5,2.6,this.limpo),M=s-8+p*7+x*3.4,w=this.def.tema==="centro"||this.def.tema==="ponte"?-17-p*2:-24-p*2;d.visible=x>0&&x<1,d.position.set(M,ii+Math.sin(x*Math.PI)*(c?4:2.6)-.5,w),d.rotation.z=Math.cos(x*Math.PI)*.9,d.visible&&!d.on&&(d.on=!0,c&&p===0&&Snd.fx("boto")),!d.visible&&d.on&&(d.on=!1,a.solta("agua",M,ii,10,w))});let h=this.feitosP||(this.feitos||0)/this.total;this.limpo+=(h-this.limpo)*Math.min(1,t*.7);let u=this.estado==="menu"?1:this.limpo,f=e.tema.luz,m=ba(0,1,u);cr.uLimpo.value=u,cr.uVento.value=i;for(let d of this.nuv){let x=((d.off+i*.35-s)%138+207)%138-69;d.position.x=s+x*.4,d.position.y=Math.max(0,this.cam().y-3)+1+d.off%3,d.material.opacity=.36*(1-u)**1.3,d.material.color.set("#a596c0").lerp(np.set("#ffd9ae"),u),d.visible=d.material.opacity>.01}o.cena.fog.density=lerp(f.dens[0],f.dens[1],Math.sqrt(u))*(Save.d.opt.contraste?.6:1),o.cena.fog.color.set(f.fog[0]).lerp(cc.set(f.fog[1]),m),o.sol.color.set(f.sol[0]).lerp(cc.set(f.sol[1]),m),o.sol.intensity=lerp(f.forca[0],f.forca[1],m),o.cena.environmentIntensity=lerp(.5,.68,m),o.hemi.color.set("#9fb0e6").lerp(cc.set("#ffdcae"),m),this.ctx.lagoa.cor(np.set(f.agua[0]).lerp(cc.set(f.agua[1]),m),lerp(.8,1.5,m)),this.ctx.ceu.material.uniforms.uLimpo.value=u,o.final&&(o.final.q.material.uniforms.lim.value=u),this.estado==="jogo"&&Math.abs(u-(this.sm??-1))>.03&&(this.sm=u,Snd.clima(u)),this.farl.visible=this.def.id!=="farol"||this.estado==="intro",this.feixe&&(this.estado==="menu"&&(this.feixe.visible=!0),this.feixe.children[0].material.uniforms.uF.value=this.estado==="menu"?.4:1),this.farl.feixe.visible&&(this.farl.feixe.rotation.y=i*.8),this.feixe&&this.feixe.visible&&(this.feixe.rotation.y=i*.7),this.dona.visible&&this.dona.vive(i);let v=this.js;if(v.forEach((d,p)=>{let x=v[1-p],M=r[d.i],w=!!d.bolha,S=Math.abs(d.vx)<.3;M.anima({x:d.x,y:d.y,z:d.z,vx:w?0:d.vx,vy:d.vy,chao:d.chao,dir:d.dir,feliz:d.feliz>0,tonto:d.tonto>0,giro:d.giro,desl:d.desl,pisao:d.pisao,plana:d.plana&&!w,toca:d.toca,uau:d.uau,susto:!!x&&(!!x.bolha||x.tonto>0)&&this.estado==="jogo",solo:d.plat?null:_=>this.solo(_)??d.y,olhar:this.ctx.edita!==void 0&&this.estado==="menu"?Math.sin(i*.6)*.55:d.feliz>0||this.estado!=="jogo"?0:S&&d.chao&&i-(d.mov||0)>2.5?.1:void 0},t||.016),S||(d.mov=i),M.g.visible=!(d.inv>0&&d.tonto<=0&&i*12%1<.4&&!w),M.passo&&(Snd.fx("passo",{tom:1.5-d.alt*.45,mat:d.plat?"madeira":e.temaEm(d.x).som}),Math.abs(d.vx)>4&&a.solta("poeira",d.x-d.dir*.2,d.y,1,d.z));let y=this.bolhas[p];y.visible=w||d.poder==="escudo",y.visible&&(y.position.set(d.x,d.y+.82*M.alt,d.z),y.scale.setScalar((w?1.25:1.1)*(1+Math.sin(i*5)*.03))),d.poder&&d.poder!=="escudo"&&Math.random()<t*14&&a.solta("brilho",d.x,d.y+.8,1,d.z)}),this.cr){let d=this.cr;d.t+=t,d.position.y+=(d.alvo-d.position.y)*Math.min(1,t*1.6),d.rotation.y=d.t*1.6,Math.random()<t*20&&a.solta("brilho",d.position.x,d.position.y,1,-.5)}}comecaIntro(){this.estado="intro",this.it=0,this.dona.visible=!0,this.dona.humor(!1);let t=this.cam();t.solta(),t.segue(this.js,1,!0),this.camF=t.c.position.clone(),this.camA=new B(t.x,t.y-.1,0)}intro3D(t){let e=this.it+=t,i=this.cam().c,s=this.farl.position,r=ba(2.3,5.5,e),a=Math.sin(r*Math.PI)*9,o=i.aspect<1?44:32;i.position.set(lerp(s.x-9+e*.7,this.camF.x,r),lerp(9.5,this.camF.y,r)+a*.55,lerp(s.z+o,this.camF.z,ba(0,1,r))),i.lookAt(G1.set(lerp(s.x-1,this.camA.x,r),lerp(9.6,this.camA.y,r)+a*.45,lerp(s.z,this.camA.z,r))),this.dona.position.set(s.x-4.6-ba(1.9,3.6,e)*16,13+Math.sin(e*1.4)*.4+ba(1.9,3.6,e)*5,s.z+6),this.dona.scale.setScalar(1.15),e>3.8&&(this.dona.visible=!1);let l=this.botos[0],c=clamp((e-5)/1.5,0,1);return l.visible=c>0&&c<1,l.visible?(l.position.set(this.camA.x-2.4+c*4.2,ii+Math.sin(c*Math.PI)*3.1-.4,4.6),l.rotation.z=Math.cos(c*Math.PI)*.9,this.ib||(this.ib=!0,Snd.fx("boto"),this.ctx.part.solta("agua",l.position.x,ii,18,4.6),this.js.forEach(h=>{h.feliz=1.6}))):this.ib===!0&&c>=1&&(this.ib=2,this.ctx.part.solta("agua",this.camA.x+1.8,ii,18,4.6),Snd.fx("splash")),e>6.9}fimIntro(){this.estado="jogo",this.dona.visible=!1,this.botos[0].visible=!1,this.cam().solta()}camera3D(t){if(this.estado==="premio"){let e=this.marco,i=this.cam().c.aspect<1,s=e.alto||6,r=(this.tp+=t)<2.2&&s>7;this.cam().plano(e.x+(r?-s*.2:0),e.y+2.4+(r?s*.2:0),9.5+(i?6:0)+(r?s*.75:0),e.x,e.y+1.9+(r?s*.42:0),0,t,r?3.2:2)}else this.cam().segue(this.js.map(e=>e),t)}desmonta(){let t=this.ctx.motor.cena;for(let e of[this.L.grupo,this.g])t.remove(e),e.traverse(i=>{i.isInstancedMesh&&i.dispose(),i.geometry&&i.geometry.userData.solto&&i.geometry.dispose(),i.isSprite&&i.material.dispose(),i.material&&i.material.map&&i.geometry&&i.geometry.userData.solto&&!Object.values(this.ctx.mats).includes(i.material)&&(i.material.map.dispose(),i.material.dispose())})}};var X1=n=>(n*=1.15,clamp(n*(2.51*n+.03)/(n*(2.43*n+.59)+.14),0,1)),$1=new Uint8ClampedArray(256).map((n,t)=>Math.pow(X1(t/255*1.5),1/2.2)*255),uc=class{constructor(t){this.app=t,this.guarda={};let e=this.cena=new bn;e.environment=t.motor.cena.environment,e.environmentIntensity=.55;let i=new xs("#ffe6c4",1.5);i.position.set(-3,5,6),e.add(i,new ms("#dfeaff","#b89a80",.55)),this.cam=new Qe(20,1,.1,30)}chave(t,e){return JSON.stringify([this.app.herois[t].hatId,this.app.herois[t].pf,e])}foto(t,e="rosto",i="normal"){let s=this.chave(t,e+i);if(this.guarda[s])return this.guarda[s];let r=Object.keys(this.guarda);r.length>30&&delete this.guarda[r[0]];let{motor:a,herois:o}=this.app,l=a.r,c=o[t],h=c.g.parent,u=c.g.visible,f=e==="rosto"?168:230,m=e==="rosto"?168:330,v=new Ce(f,m,{samples:4});this.cena.add(c.g),c.g.visible=!0;let d=i==="voa";if(c.esq=c.vEsq=0,c.t=1,c.ult=0,c.pla=0,c.anima({x:0,y:0,z:0,vx:0,vy:0,chao:!d,dir:1,olhar:d?.9:.3,feliz:i==="feliz",uau:i==="uau"?1:0,susto:i==="susto",plana:!1},1),d)for(let C of c.br)C.rotation.z=C.q*2.75;c.g.scale.setScalar(1);let p=.5+.78+.36*c.ck,x=this.cam;x.aspect=f/m,e==="rosto"?(x.position.set(0,1.34,3.3),x.lookAt(0,1.3,0)):(x.position.set(0,.95,6.3),x.lookAt(0,.95,0)),x.updateProjectionMatrix();let M=l.getClearColor(new bt),w=l.getClearAlpha(),S=l.toneMapping,y=l.shadowMap.autoUpdate;l.toneMapping=Ti,l.setClearColor(0,0),l.setRenderTarget(v),l.clear(),l.render(this.cena,x);let _=new Uint8Array(f*m*4);l.readRenderTargetPixels(v,0,0,f,m,_),l.setRenderTarget(null),l.setClearColor(M,w),l.toneMapping=S,l.shadowMap.autoUpdate=y,v.dispose();let g=document.createElement("canvas");g.width=f,g.height=m;let b=g.getContext("2d"),A=b.createImageData(f,m);for(let C=0;C<m;C++)for(let O=0;O<f;O++){let D=((m-1-C)*f+O)*4,U=(C*f+O)*4,F=_[D+3],z=F?255/F:0;for(let k=0;k<3;k++)A.data[U+k]=$1[Math.min(255,_[D+k]*z)|0];A.data[U+3]=F}return b.putImageData(A,0,0),c.g.scale.setScalar(c.alt),c.yaw=.5,h?h.add(c.g):this.cena.remove(c.g),c.g.visible=u,g.topo=p,this.guarda[s]=g}};var Y1=["museu","anita","igreja","casaanita","carioca","mussi","docas","marco","boto","farol","frade","coruja"];function fr(n,t){let[e,i]=MARCO[t],s=n.getContext("2d");Art.use(s),s.setTransform(1,0,0,1,0,0);let r=n.width,a=n.height,o=s.createLinearGradient(0,0,0,a);o.addColorStop(0,"#7cc8ea"),o.addColorStop(.75,"#ffe6b0"),o.addColorStop(.76,"#c9b48c"),o.addColorStop(1,"#a8926c"),s.fillStyle=o,s.fillRect(0,0,r,a);let l=Math.min(r*.94/e,a*.86/i);s.translate(r/2,a*.9),s.scale(l,l),s.lineJoin=s.lineCap="round",MARCO[t][2]()}function ap(n,{modo:t,quem:e,dif:i}){return new Promise(s=>{let r=Math.min(...e.map(D=>i[D])),a=[4,6,8][r],o=[4,4,4][r],l=[...Y1].sort(()=>Math.random()-.5).slice(0,a),c=[...l,...l].sort(()=>Math.random()-.5),h=c.length/o,u=document.createElement("section");u.className="mem",u.innerHTML=`<header><div class="vez"></div><h2>${MINIS.memoria.nome}</h2><div class="placar"></div><button class="parar" data-v="pausamini" aria-label="Pausar"><svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg></button></header><div class="cartas" style="--c:${o};--l:${h}">${c.map((D,U)=>`<button class="carta" data-i="${U}" aria-label="Carta ${U+1}"><span class="dentro"><span class="verso"></span><span class="frente"><canvas width="360" height="270"></canvas><b>${LUGARES[D][0]}</b></span></span></button>`).join("")}</div><p class="como">${MINIS.memoria.como}</p>`,$("#ui").append(u),UI.open=!0;let f=[...u.querySelectorAll(".carta")];f.forEach((D,U)=>fr(D.querySelector("canvas"),c[U]));let m=0,v=0,d=[],p=!0,x=[0,0],M=0,w=0,S=0,y,_=!0,g=()=>e[m],b={},A=()=>{f.forEach((D,U)=>D.classList.toggle("cur",U===v)),u.dataset.j=g(),u.querySelector(".vez").innerHTML=e.length>1?`Vez de <b>${NOMES[g()]}</b>`:`<b>${NOMES[g()]}</b>`,u.querySelector(".placar").textContent=t==="comp"?e.map(D=>`${NOMES[D]} ${x[D]}`).join("  "):`${S} de ${a} pares`},C=D=>{if(p||d.includes(D)||f[D].classList.contains("par"))return;if(v=D,f[D].classList.add("ab"),f[D].classList.remove("dica"),d.push(D),Snd.fx("click"),A(),d.length<2){let z=c.findIndex((k,W)=>k===c[D]&&W!==D);i[g()]===0&&(w>=1||b[z])&&f[z].classList.add("dica"),b[D]=!0;return}p=!0;let[U,F]=d;f.forEach(z=>z.classList.remove("dica")),c[U]===c[F]?setTimeout(()=>{_&&(f[U].classList.add("par"),f[F].classList.add("par"),x[g()]++,S++,w=0,d=[],p=!1,Snd.fx("gold"),Voz.say(LUGARES[c[U]][0]),t==="coop"&&(m=(m+1)%e.length),A(),S===a&&(p=!0,setTimeout(()=>{_=!1,cancelAnimationFrame(y),u.remove(),UI.open=!1,Inp.tap=null,s({pares:x,erros:M,np:a})},1500)))},450):(M++,w++,b[U]=b[F]=!0,setTimeout(()=>{_&&(f[U].classList.remove("ab"),f[F].classList.remove("ab"),d=[],p=!1,m=(m+1)%e.length,Snd.fx("no"),A())},1050+(2-r)*250))};f.forEach((D,U)=>D.addEventListener("click",()=>C(U))),f.forEach(D=>D.classList.add("ab")),Voz.say(MINIS.memoria.como,{leg:!1}),setTimeout(()=>{_&&(f.forEach(D=>D.classList.remove("ab")),p=!1,A())},[3600,2400,1500][r]),A();let O=()=>{if(!_||(y=requestAnimationFrame(O),n.pausado()))return;let D=g(),U=v%o,F=Math.floor(v/o),z=v;Inp.hit(D,"l")&&(U=(U+o-1)%o),Inp.hit(D,"r")&&(U=(U+1)%o),Inp.hit(D,"u")&&(F=(F+h-1)%h),Inp.hit(D,"d")&&(F=(F+1)%h),v=F*o+U,v!==z&&(Snd.fx("click"),A()),Inp.hit(D,"a")&&C(v)};O(),n.saiMem=()=>{_=!1,cancelAnimationFrame(y),u.remove(),UI.open=!1}})}var Fn=540,mn=(n,t)=>n+Math.random()*(t-n),Z1={voo:{tema:"morro",dur:34,teclas:["a"],cria(n){n.it=[],n.prox=0,n.js.forEach((t,e)=>Object.assign(t,{x:190+e*110,y:200+e*90,vy:0,tonto:0}))},passo(n,t){if((n.prox-=t)<=0){n.prox=[1.5,1.25,1.05][n.nv];let i=mn(110,400),s=mn(-60,60);for(let r=0;r<4;r++)n.it.push({t:"luz",x:n.W+40+r*54,y:clamp(i+Math.sin(r)*s,80,430)});Math.random()<[.25,.6,.9][n.nv]&&n.it.push({t:"nuvem",x:n.W+90,y:i>260?mn(80,180):mn(330,430)})}let e=[185,225,275][n.nv];for(let i of n.it)i.x-=e*t;n.it=n.it.filter(i=>i.x>-90&&!i.ok);for(let i of n.js){i.tonto=Math.max(0,i.tonto-t);let s=n.ent(i);if(i.vy+=(s.a?-900:620)*t,!i.dif){let r=n.it.find(a=>a.t==="luz"&&a.x>i.x-10);r&&!s.a&&(i.vy+=((r.y-i.y)*9-i.vy*2.4-620*.9)*t)}i.vy=clamp(i.vy,-330,330),i.y+=i.vy*t,(i.y<70||i.y>445)&&(i.y=clamp(i.y,70,445),i.vy*=-.25);for(let r of n.it)!r.ok&&Math.abs(r.x-i.x)<(r.t==="luz"?46:58)&&Math.abs(r.y-i.y)<(r.t==="luz"?58:48)&&(r.t==="luz"?(r.ok=!0,n.ponto(i,1,r.x,r.y)):!i.tonto&&i.dif&&(i.tonto=1.1,i.vy=200,Snd.fx("hit"),n.treme=.3))}},desenha(n,t){Fundo.cena("morro",n.t*130,0,n.W,n.t);for(let e of n.it)if(e.t==="luz"){let i=t.createRadialGradient(e.x,e.y,2,e.x,e.y,30);i.addColorStop(0,"rgba(255,240,160,.95)"),i.addColorStop(1,"rgba(255,220,90,0)"),E(e.x,e.y,30,30,i),estrela(e.x,e.y,15,"#ffc21f",n.t*2)}else nuvem(e.x,e.y,1,"#75679f"),nuvem(e.x+6,e.y+6,.7,"#8f80b8");for(let e of n.js)t.save(),t.translate(e.x,e.y),t.rotate(clamp(e.vy/900,-.35,.35)+(e.tonto?Math.sin(n.t*30)*.2:0)),Pg([0,-118,96,-66,0,-42,-96,-66],e.n?"#1463a5":"#ef5b3f"),Pg([0,-118,96,-66,0,-42],e.n?"#33b5b0":"#ffc533"),L([0,-118,0,-42],"#fff",3),L([-60,-62,-14,-22],"#fff",2),L([60,-62,14,-22],"#fff",2),n.corpo(e,0,74,.42,e.tonto?"susto":"voa"),t.restore()}},surfe:{tema:"margrosso",dur:34,teclas:["a"],onda:(n,t)=>372+Math.sin(t*.009+n.t*1.9)*24+Math.sin(t*.021-n.t)*7,cria(n){n.it=[],n.prox=.6,n.js.forEach((t,e)=>Object.assign(t,{x:210+e*130,y:0,vy:0,ar:!1,tonto:0}))},passo(n,t){if((n.prox-=t)<=0)if(n.prox=[1.7,1.25,.95][n.nv],Math.random()<[.35,.5,.6][n.nv]){n.it.push({t:"lixo",x:n.W+60,e:Math.random()*4|0});for(let i=0;i<3;i++)n.it.push({t:"estrela",x:n.W+10+i*50,h:110+(i===1?45:0)})}else for(let i=0;i<3;i++)n.it.push({t:"estrela",x:n.W+40+i*60,h:44});let e=[210,260,320][n.nv];for(let i of n.it)i.x-=e*t,i.y=this.onda(n,i.x)-(i.h||12);n.it=n.it.filter(i=>i.x>-60&&!i.ok);for(let i of n.js){let s=n.ent(i),r=this.onda(n,i.x);i.tonto=Math.max(0,i.tonto-t);let a=!i.dif&&n.it.some(o=>o.t==="lixo"&&o.x>i.x&&o.x-i.x<120);!i.ar&&(s.ja||a)&&(i.ar=!0,i.vy=-610,i.y=r,Snd.fx("jump")),i.ar?(i.vy+=(s.a||!i.dif?1250:1750)*t,i.y+=i.vy*t,i.y>=r&&i.vy>0&&(i.ar=!1,Snd.fx("splash"),n.solta(i.x,r,"#fff",8))):i.y=r;for(let o of n.it)!o.ok&&Math.abs(o.x-i.x)<42&&Math.abs(o.y-(i.y-46))<(o.t==="lixo"?46:62)&&(o.t==="estrela"?(o.ok=!0,n.ponto(i,1,o.x,o.y)):!i.ar&&!i.tonto&&i.dif&&(i.tonto=1,o.ok=!0,Snd.fx("hit"),n.treme=.3))}},desenha(n,t){Fundo.cena("margrosso",n.t*120,0,n.W,n.t),t.beginPath(),t.moveTo(0,Fn);for(let i=0;i<=n.W+20;i+=20)t.lineTo(i,this.onda(n,i)+6);t.lineTo(n.W+20,Fn);let e=t.createLinearGradient(0,360,0,Fn);e.addColorStop(0,"#2fb6c4"),e.addColorStop(1,"#14708f"),fill(e),t.beginPath();for(let i=0;i<=n.W+20;i+=20)t.lineTo(i,this.onda(n,i)+6);line("#fff",8);for(let i of n.it)i.t==="lixo"?lixo(i.x,i.y,i.e,1.5):estrela(i.x,i.y,17,"#ffc21f",n.t*2);for(let i of n.js){let s=i.ar?clamp(i.vy/1500,-.35,.35):Math.cos(i.x*.009+n.t*1.9)*.2;t.save(),t.translate(i.x,i.y),t.rotate(s+(i.tonto?Math.sin(n.t*26)*.15:0)),E(0,4,74,10,i.n?"#1463a5":"#ef5b3f"),E(0,1,70,7,"#fff"),n.corpo(i,0,0,.4,i.tonto?"susto":i.ar?"feliz":"normal"),t.restore()}}},conchas:{tema:"gi",dur:34,teclas:["l","r"],cria(n){n.it=[],n.prox=0,n.js.forEach((t,e)=>Object.assign(t,{x:n.W*(n.js.length>1?.33+e*.34:.5),vx:0,tonto:0}))},passo(n,t){if((n.prox-=t)<=0){n.prox=[.95,.72,.5][n.nv];let i=Math.random();n.it.push({t:i<[0,.16,.26][n.nv]?"agua":i>.93?"estrela":"concha",x:mn(70,n.W-70),y:-30,g:Math.random()*6})}let e=[135,175,225][n.nv];for(let i of n.it)i.y+=e*t,i.x+=Math.sin(n.t*2+i.g)*18*t;n.it=n.it.filter(i=>i.y<500&&!i.ok);for(let i of n.js){let s=n.ent(i),r=(s.r?1:0)-(s.l?1:0);i.tonto=Math.max(0,i.tonto-t),i.vx+=(r*400-i.vx)*Math.min(1,t*9),i.x=clamp(i.x+i.vx*t*(i.tonto?.35:1),50,n.W-50);for(let a of n.it)!i.dif&&a.t!=="agua"&&a.y>240&&Math.abs(a.x-i.x)<190&&(a.x+=(i.x-a.x)*t*2.2),!a.ok&&Math.abs(a.x-i.x)<52&&Math.abs(a.y-352)<26&&(a.ok=!0,a.t==="agua"?(i.tonto=1.2,Snd.fx("hit"),n.treme=.3):n.ponto(i,a.t==="estrela"?3:1,a.x,a.y))}},desenha(n,t){Fundo.cena("gi",0,0,n.W,n.t),R(0,470,n.W,70,"#ecc683"),R(0,470,n.W,8,"#f9dea4");for(let e of n.it)e.t==="concha"?concha(e.x,e.y,2,n.t):e.t==="estrela"?estrela(e.x,e.y,17,"#ffc21f",n.t*2):J1(t,e.x,e.y,n.t);for(let e of n.js)n.corpo(e,e.x,476,.44,e.tonto?"susto":Math.abs(e.vx)>60?"feliz":"voa",e.vx*4e-4,Math.abs(Math.sin(n.t*11))*Math.min(6,Math.abs(e.vx)*.02)),Pg([e.x-46,340,e.x+46,340,e.x+34,388,e.x-34,388],e.n?"#1463a5":"#ef5b3f"),R(e.x-50,334,100,10,"#fff",5)}},bateira:{tema:"ponte",dur:50,teclas:["a"],cria(n){n.D=200,n.cap={p:0},n.bs=n.modo==="comp"?n.js.map(t=>({js:[t],p:0,v:0})):[{js:n.js,p:0,v:0}]},passo(n,t){let e=Math.max(...n.bs.map(s=>s.p)),i=[4,5.4,8][n.nv];n.nv||(i=n.cap.p>e-8?Math.max(0,n.bs[0].v*.7):4),n.cap.p=Math.min(n.D,n.cap.p+i*t);for(let s of n.bs){for(let r of s.js){let a=n.ent(r);r.rem=Math.max(0,(r.rem||0)-t*4),r.cad=(r.cad||0)-t,a.ja||!r.dif&&a.a&&r.cad<=0?(s.v+=(s.js.length>1?1.7:2.7)*(r.dif?1:1.3),r.rem=1,r.cad=.24,Snd.fx("splash")):r.dif||(s.v+=1.6*t)}s.v*=Math.exp(-1.25*t),s.p=Math.min(n.D,s.p+s.v*t)}if(n.bs.some(s=>s.p>=n.D)&&!n.fimEm){n.fimEm=n.t+.9;let s=n.bs.reduce((r,a)=>a.p>r.p?a:r);for(let r of n.bs)for(let a of r.js)n.ponto(a,(r===s?14:8)+(s.p>n.cap.p?6:0),300,300);n.recado=s.p>n.cap.p?"Passamos o Capit\xE3o Siri!":"Chegamos!",Snd.fx("win")}if(n.fimEm&&n.t>n.fimEm&&(n.fim=!0),n.t>48)for(let s of n.bs)for(let r of s.js)r.pts||n.ponto(r,8,300,300)},desenha(n,t){let e=Math.max(...n.bs.map(u=>u.p)),i=Math.max(e,Math.min(n.cap.p,e+6)),s=i*42-n.W*.5,r=u=>u*42-s;Fundo.cena("ponte",s,0,n.W,n.t),R(0,330,n.W,210,"#2b7fa8");for(let u=0;u<26;u++){let f=((u*137-s)%(n.W+200)+n.W+200)%(n.W+200)-100;R(f,345+u*53%190,60,3,"rgba(255,255,255,.35)",2)}let a=r(n.D)+90;R(a,250,6,260,"#fff");for(let u=0;u<10;u++)R(a+6+u%2*18,250+u*12,18,12,"#22303c");let o=n.bs.length>1?[392,450]:[420],l=u=>u+Math.sin(n.t*3+u)*4,c=(u,f,m)=>{bateira(u,l(f)+20,1.15,m)};siri(r(n.cap.p),l(348)-30,1.5,n.t),c(r(n.cap.p),344,"#8f6a3c"),n.bs.forEach((u,f)=>{let m=r(u.p),v=l(o[f]);if(u.js.forEach((d,p)=>{let x=m+(u.js.length>1?p?34:-34:0);n.corpo(d,x,v+26,.34,d.rem>.3?"feliz":"normal",d.rem*.18);let M=-.9+d.rem*1.5;L([x+8,v-40,x+8+Math.cos(M+1.2)*84,v-40+Math.sin(M+1.2)*84],"#d8b080",7)}),c(m,o[f],f?"#1463a5":"#ef5b3f"),u.v>4)for(let d=0;d<4;d++)E(m-110-d*16,v+14,9,4,"rgba(255,255,255,.6)")}),R(n.W*.2,505,n.W*.6,12,"#0d2b4e88",6);let h=u=>n.W*.2+n.W*.6*u/n.D;siri(h(n.cap.p),512,.55,0),n.bs.forEach((u,f)=>{u.js.forEach((m,v)=>n.rosto(m,h(u.p)+v*26,506,34))})}},tarrafa:{tema:"molhes",dur:36,teclas:["a"],cria(n){n.b={f:0,t:mn(1.2,2.4),x:n.W*.5},n.px=[],n.js.forEach((t,e)=>Object.assign(t,{x:n.js.length>1?e?n.W-130:130:170,net:0,jogou:!1,cans:0}))},passo(n,t){let e=n.b,i=[2.4,1.15,.8][n.nv];e.t-=t,e.f||(e.x=n.W*(.5+.16*Math.sin(n.t*.9))),e.t<=0&&(e.f=e.f?0:1,e.t=e.f?i:mn(1.3,[2.4,3,3.2][n.nv]),e.f&&(Snd.fx("boto"),Snd.fx("splash"),n.solta(e.x,400,"#fff",12)),n.js.forEach(s=>{s.jogou=!1}));for(let s of n.js){let r=n.ent(s);s.net=Math.max(0,s.net-t),s.cans=Math.max(0,s.cans-t);let a=!s.dif&&e.f&&e.t<.5&&!s.jogou;if((r.ja||a)&&!s.jogou&&!s.cans)if(s.net=.9,Snd.fx("papel"),e.f){s.jogou=!0;let o=a?1:1+Math.round(2*e.t/i);n.ponto(s,o,s.x+(s.x<n.W/2?150:-150),380);for(let l=0;l<o;l++)n.px.push({j:s,x:s.x+(s.x<n.W/2?150:-150),y:400,t:l*-.1})}else s.cans=1.1,s.dica=1.2,Snd.fx("no");s.dica&&(s.dica=Math.max(0,s.dica-t))}for(let s of n.px)s.t+=t;n.px=n.px.filter(s=>s.t<.8)},desenha(n,t){Fundo.cena("molhes",0,0,n.W,n.t);let e=t.createLinearGradient(0,370,0,Fn);e.addColorStop(0,"#2aa5b5"),e.addColorStop(1,"#125f7c"),R(0,372,n.W,168,e);for(let s=0;s<12;s++)R((s*131+Math.sin(n.t+s)*14)%n.W,388+s*37%140,54,3,"rgba(255,255,255,.35)",2);let i=n.b;if(i.f){let s=clamp(1-(i.t-([2.4,1.15,.8][n.nv]-.8))/.8,0,1);boto(i.x+s*50,410-Math.sin(s*Math.PI)*120,1.9,-1+s*2),t.save(),t.translate(n.W/2,170);let r=1+Math.sin(n.t*18)*.07;t.scale(r,r),R(-118,-40,236,76,"#ffc533",38),T("Agora!",0,16,50,"#0d2b4e"),t.restore()}else Q(`M${i.x-16} 404q4-26 24-30q-4 16 4 30z`,"#587489"),E(i.x+2,406,34,4,"rgba(255,255,255,.5)");for(let s of n.js){let r=s.x<n.W/2?1:-1;for(let a=0;a<4;a++)E(s.x-60+a*40,448+a%2*8,34,20,["#8f8880","#a59d94"][a%2]);if(n.corpo(s,s.x,444,.46,s.net?"feliz":"normal",0,0,r),s.net){let a=1-s.net/.9;tarrafa(s.x+r*(40+130*Math.min(1,a*2)),300+Math.min(1,a*2)*104-Math.sin(Math.min(1,a*2)*Math.PI)*70,20+52*Math.min(1,a*2),.55)}s.dica&&(R(s.x-92,196,184,44,"#fffaf0",22),T("Espere o boto!",s.x,226,24,"#0d2b4e"))}for(let s of n.px)if(s.t>0){let r=s.t/.8;tainha(lerp(s.x,s.j.x,r),lerp(s.y,330,r)-Math.sin(r*Math.PI)*110,1.5)}}},neblina:{tema:"farol",dur:999,teclas:["a"],cria(n){let t=[7,9,12][n.nv];n.nu=[...Array(t)].map((e,i)=>({a:.3+(Math.PI-.6)*(i+.5)/t,r:[250,310][i%2]*Math.min(1,n.W/900),vida:1,pas:0,era:0})),n.ang=.2,n.luz=0,n.feliz=0},passo(n,t){let e=n.ang;n.ang=Math.PI*(.5-.46*Math.cos(n.t*[.75,1,1.3][n.nv])),n.luz=Math.max(0,n.luz-t*3);let i=[.16,.1,.07][n.nv]+Math.max(0,n.t-25)*.005,s=(r,a)=>{r.vida=0;let[o,l]=this.pos(n,r);n.ponto(a,2,o,l),n.solta(o,l,"#fff3a8",16),Snd.fx("luz"),n.treme=.25,n.luz=1};for(let r of n.nu)if(r.vida&&(e-r.a)*(n.ang-r.a)<0){r.pas++;let a=n.js.find(o=>!o.dif);(a&&r.pas>1||n.t>70)&&s(r,a||n.js[0])}for(let r of n.js)if(n.ent(r).ja){let a=n.nu.filter(o=>o.vida).sort((o,l)=>Math.abs(o.a-n.ang)-Math.abs(l.a-n.ang))[0];a&&Math.abs(a.a-n.ang)<i?s(a,r):(n.luz=.5,Snd.fx("click"))}n.nu.every(r=>!r.vida)&&(n.feliz||(n.recado="Dona Neblina sorriu!",Snd.fx("win")),(n.feliz+=t)>2.6&&(n.fim=!0))},pos:(n,t)=>[n.W/2+Math.cos(t.a)*t.r*1.25,345-Math.sin(t.a)*t.r],desenha(n,t){let e=n.nu.filter(r=>r.vida).length/n.nu.length;Fundo.cena("farol",0,0,n.W,n.t),t.globalAlpha=e*.45,R(0,0,n.W,Fn,"#3a3566"),t.globalAlpha=1;let i=n.W/2,s=345;t.save(),t.globalCompositeOperation="lighter";for(let r of[0,Math.PI]){let a=n.ang+r,o=t.createRadialGradient(i,s,8,i,s,620);o.addColorStop(0,`rgba(255,226,130,${.55+n.luz*.4})`),o.addColorStop(1,"rgba(255,200,90,0)"),t.fillStyle=o,t.beginPath(),t.moveTo(i,s),t.arc(i,s,620,-a-.09,-a+.09),t.fill()}t.restore(),neblina(i,86,.62+e*.25,n.t,n.feliz>0);for(let r of n.nu)if(r.vida){let[a,o]=this.pos(n,r),l=Math.abs(r.a-n.ang)<.12;nuvem(a,o+Math.sin(n.t*2+r.a*9)*5,.8,l?"#c9b8ff":"#75679f");for(let c of[-1,1])E(a+c*9,o-8,3.4,4.6,"#fff")}R(0,500,n.W,40,"#6e5b4c"),t.save(),t.translate(i,512),t.scale(.46,.46),farol(!0),t.restore(),n.js.forEach((r,a)=>n.corpo(r,i+(n.js.length>1&&a?190:-190),508,.44,n.feliz?"feliz":n.luz>.6?"uau":"normal"))}}};function J1(n,t,e,i){Q(`M${t-24} ${e}q0-28 24-28t24 28z`,"rgba(225,120,200,.85)");for(let s=-2;s<3;s++)Q(`M${t+s*9} ${e}q${Math.sin(i*5+s)*9} 14 0 30`,null,"rgba(235,150,215,.9)",3);E(t-7,e-11,3,4,"#fff"),E(t+7,e-11,3,4,"#fff"),E(t-7,e-10,1.6,2,"#222"),E(t+7,e-10,1.6,2,"#222")}function fc(n,t,e){return t==="memoria"?ap(n,e).then(i=>({pts:e.quem.map((s,r)=>i.pares[r]*5)})):new Promise(i=>{let s=Z1[t],r=MINIS[t],{modo:a,quem:o,dif:l}=e,c=document.createElement("section");c.className="mini",c.innerHTML=`<canvas></canvas><header><h2>${r.nome}</h2><div class="pla">${o.map((w,S)=>`<span class="j${w}"><canvas width="84" height="84"></canvas><b>0</b></span>`).join("")}</div><i class="tempo"><i></i></i><button class="parar" data-v="pausamini" aria-label="Pausar"><svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg></button></header><div class="regra"><h2>${r.nome}</h2><p>${r.como}</p></div>`,$("#ui").append(c),UI.open=!1;let h=c.querySelector("canvas"),u=h.getContext("2d"),f=[...c.querySelectorAll(".pla b")],m=c.querySelector(".tempo i"),v=c.querySelector(".regra");c.querySelectorAll(".pla canvas").forEach((w,S)=>w.getContext("2d").drawImage(n.retratos.foto(o[S],"rosto","feliz"),0,0,84,84));let d={W:960,t:0,modo:a,nv:Math.min(...o.map(w=>l[w])),js:o.map((w,S)=>({i:w,n:S,dif:l[w],pts:0,seq:0})),treme:0,px:[],fx:[],fase:"regra",e:0,ent:w=>({a:!!(Inp.now[w.i].a||Inp.now[w.i].u),ja:Inp.act(w.i)||Inp.hit(w.i,"b"),l:!!Inp.now[w.i].l,r:!!Inp.now[w.i].r}),ponto(w,S,y,_){w.pts+=S,w.seq=d.t-(w.ts||-9)<1.2?Math.min(w.seq+1,8):0,w.ts=d.t,Snd.fx("shell",{semi:[0,2,4,7,9,12,14,16,19][w.seq]}),d.solta(y,_,"#ffe27a",7),f[w.n].textContent=w.pts,f[w.n].parentNode.classList.remove("pop"),f[w.n].offsetWidth,f[w.n].parentNode.classList.add("pop"),d.fx.push({x:y,y:_,t:0,txt:"+"+S})},solta(w,S,y,_){for(let g=0;g<_;g++){let b=Math.random()*TAU,A=mn(60,240);d.fx.push({x:w,y:S,t:0,vx:Math.cos(b)*A,vy:Math.sin(b)*A-60,cor:y})}},corpo(w,S,y,_,g,b=0,A=0,C=1){let O=n.retratos.foto(w.i,"corpo",g),D=_*(.8+.2*alturaDe(perfil(w.i).idade));u.save(),u.translate(S,y-A),u.rotate(b),u.scale(D*C,D),u.drawImage(O,-O.width/2,-O.height+24),u.restore()},rosto(w,S,y,_){u.drawImage(n.retratos.foto(w.i,"rosto"),S-_/2,y-_/2,_,_)}},p=()=>{let w=c.clientWidth||innerWidth,S=c.clientHeight||innerHeight,y=Math.min(devicePixelRatio||1,1.5);d.W=clamp(Fn*w/S,760,1250),h.width=w*y,h.height=S*y,d.k=Math.min(h.width/d.W,h.height/Fn),d.ox=(h.width-d.W*d.k)/2,d.oy=(h.height-Fn*d.k)/2};p(),addEventListener("resize",p),s.cria(d),n.toque.monta(o,l,s.teclas);let x=!1;Voz.say(r.como,{leg:!1,fim:()=>{x=!0}});let M=()=>{removeEventListener("resize",p),c.remove(),n.mini=null,n.saiMem=null,Inp.clear()};n.mini={id:t,S:d,passo(w){if(d.e+=w,d.fase==="regra"){(x&&d.e>2||d.e>9||d.e>1&&o.some(S=>Inp.act(S)||Inp.hit(S,"b")))&&(d.fase="vai",v.remove(),Snd.fx("power"));return}if(d.fase==="vai"){if(d.t+=w,s.passo(d,w),d.t>=s.dur||d.fim){d.fase="fim",d.e=0,Snd.fx("win"),d.recado=d.recado||"Muito bem!";for(let S=0;S<4;S++)d.solta(mn(200,d.W-200),mn(120,300),["#ffc533","#ef5b3f","#33b5b0"][S%3],12)}}else if(d.e>2.2){d.fase="acabou",M(),i({pts:d.js.map(S=>Math.min(30,Math.round(S.pts/r.alvo*(r.alvo>1?24:1))))});return}d.treme=Math.max(0,d.treme-w);for(let S of d.fx)S.t+=w,S.vx!==void 0?(S.x+=S.vx*w,S.y+=S.vy*w,S.vy+=420*w):S.y-=60*w;d.fx=d.fx.filter(S=>S.t<.8)},desenha(){u.setTransform(1,0,0,1,0,0),u.fillStyle="#0d2b4e",u.fillRect(0,0,h.width,h.height);let w=Save.d.opt.calmo?0:d.treme*18;u.setTransform(d.k,0,0,d.k,d.ox+Math.sin(d.t*70)*w,d.oy+Math.cos(d.t*60)*w),u.save(),u.beginPath(),u.rect(0,0,d.W,Fn),u.clip(),u.lineCap=u.lineJoin="round",Art.use(u),s.desenha(d,u);for(let S of d.fx)u.globalAlpha=1-S.t/.8,S.txt?T(S.txt,S.x,S.y-20,30,"#fff","center","#0d2b4e"):E(S.x,S.y,6,6,S.cor),u.globalAlpha=1;if(d.fase==="fim"){let S=Math.min(1,d.e*4);u.save(),u.translate(d.W/2,250),u.scale(S,S),R(-280,-56,560,104,"#ffc533",52),T(d.recado,0,16,46,"#0d2b4e"),u.restore()}u.restore(),m.style.transform=`scaleX(${s.dur>100?d.nu.filter(S=>!S.vida).length/d.nu.length:clamp(1-d.t/s.dur,0,1)})`}},n.saiMem=M})}function hu(n,t,{modo:e,quem:i,dif:s}){return new Promise(r=>{let a=Math.min(...i.map(p=>s[p])),o=[...PERGUNTAS[t]].sort(()=>Math.random()-.5).slice(0,3),l=i.map(()=>0),c=0,h=0,u=!0,f=document.createElement("section");f.className="saber",$("#ui").append(f),UI.open=!0;let m=()=>{u=!1,f.remove(),n.saiMem=null,UI.open=!1,Inp.clear()},v=()=>{m(),r({pts:l,certas:h,total:o.length})};n.saiMem=m;let d=()=>{let[p,x,M,w]=o[c],S=[M,...w.slice(0,a?2:1)].sort(()=>Math.random()-.5),y=c%i.length,_=!1;f.innerHTML=`<div class="ficha"><header><h2>Desafio do saber</h2><span>${c+1} de ${o.length}</span><button class="parar" data-v="pausamini" aria-label="Pausar"><svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg></button></header><canvas width="480" height="320" data-lugar="${x}"></canvas><div><p class="per">${e==="comp"?`<b class="j${i[y]}">${NOMES[i[y]]}</b> `:""}${p}</p><div class="ops3">${S.map((A,C)=>`<button data-o="${C}">${A}</button>`).join("")}</div><button class="ouve">Ouvir de novo</button></div></div>`,fr(f.querySelector("canvas"),x);let g=[...f.querySelectorAll("[data-o]")];g[0].focus();let b=()=>{let A=C=>{!u||C>S.length||!g[0].isConnected||(g.forEach((O,D)=>O.classList.toggle("lendo",D===C-1)),Voz.say(C?S[C-1]:p,{leg:!1,fim:()=>A(C+1)}),C===S.length&&setTimeout(()=>g.forEach(O=>O.classList.remove("lendo")),1600))};A(0)};b(),f.querySelector(".ouve").onclick=A=>{A.stopPropagation(),b()},g.forEach((A,C)=>{A.onclick=O=>{if(O.stopPropagation(),!f.dataset.trava)if(S[C]===M){f.dataset.trava=1,A.classList.add("certa"),Snd.fx("gold"),Tato.bate(20),_||h++,(e==="comp"?[y]:i.map((F,z)=>z)).forEach(F=>{l[F]+=_?2:5}),g.forEach(F=>F.classList.remove("lendo"));let D=!1,U=()=>{D||!u||(D=!0,delete f.dataset.trava,++c<o.length?d():v())};Voz.say("Isso mesmo!",{leg:!1,fim:()=>setTimeout(U,350)}),setTimeout(U,3500)}else A.disabled||(_=!0,A.disabled=!0,Snd.fx("no"),g.forEach(D=>D.classList.remove("lendo")),Voz.say("Quase! Tente de novo.",{leg:!1}),(g.find(D=>!D.disabled)||A).focus())}})};d()})}var dc=class{constructor(t,e){let i=rng(77),s=new Float32Array(e*3),r=new Float32Array(e);for(let u=0;u<e;u++)s.set([i()*40,i()*13,i()*16],u*3),r[u]=i();let a=new Se;a.setAttribute("position",new Xe(s,3)),a.setAttribute("s",new Xe(r,1)),this.u={uT:{value:0},uC:{value:new st},uQ:{value:0},uE:{value:600}},this.po=new ds(a,new ye({transparent:!0,depthWrite:!1,blending:ln,uniforms:this.u,vertexShader:`attribute float s; uniform float uT,uQ,uE; uniform vec2 uC; varying float a; void main(){ vec3 p=position; p.x+=uT*(.25+s*.5); p.y+=sin(uT*(.3+s*.5)+s*40.)*.8-uT*.1*(1.-uQ); p.x=uC.x-20.+mod(p.x-uC.x,40.); p.y=uC.y-4.+mod(p.y-uC.y,13.); p.z-=11.;
        a=(.35+.65*sin(uT*(1.+s*2.)+s*60.))*smoothstep(0.,2.,20.-abs(p.x-uC.x))*mix(.28,1.,uQ); vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=(.05+s*.07)*uE/-m.z; }`,fragmentShader:"varying float a; uniform float uQ; void main(){ float d=smoothstep(.5,.0,length(gl_PointCoord-.5)); gl_FragColor=vec4(mix(vec3(.5,.56,.8),vec3(1.,.7,.28),uQ)*d*max(a,0.)*.85,1.); }"})),this.po.frustumCulled=!1,this.po.renderOrder=6,t.add(this.po);let o=[],l=[],c=[];for(let u=0;u<14;u++){let f=[i()*70,4+i()*9,-14-i()*26],m=.55+i()*.5;for(let[v,d,p]of[[.28,0,0],[-.18,.5,.6],[-.05,1.35,1],[.28,0,0],[-.16,0,0],[-.18,.5,.6],[.28,0,0],[-.18,-.5,.6],[-.05,-1.35,1],[.28,0,0],[-.16,0,0],[-.18,-.5,.6]])o.push(...f),l.push(v*m,d*m,p*m),c.push(u*1.7)}let h=new Se;h.setAttribute("position",new ee(o,3)),h.setAttribute("w",new ee(l,3)),h.setAttribute("f",new ee(c,1)),this.ga=new Vt(h,new ye({side:ri,uniforms:this.u,vertexShader:"attribute vec3 w; attribute float f; uniform float uT,uQ; uniform vec2 uC; varying float v; void main(){ vec3 p=position; p.x=uC.x-35.+mod(p.x+uT*(1.6+fract(f)*1.4)-uC.x*.7,70.); p.y+=uC.y*.8+sin(uT*.5+f)*1.1; float plana=smoothstep(-.2,.5,sin(uT*.6+f)); v=w.z; p+=vec3(w.x,w.z*(.18+plana*sin(uT*9.+f)*.55),w.y); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }",fragmentShader:"varying float v; uniform float uQ; void main(){ gl_FragColor=vec4(mix(mix(vec3(.74,.76,.86),vec3(1.,.95,.86),uQ),vec3(.32,.35,.42),smoothstep(.75,1.,v)),1.); }"})),this.ga.frustumCulled=!1,t.add(this.ga)}update(t,e,i,s,r){let a=this.u;a.uT.value=t,a.uC.value.set(e,i),a.uQ.value=s,a.uE.value=r}};function op(n,t){let e=n.width,i=n.height,s=n.getContext("2d"),r=p=>p/100*e,a=p=>p/100*i,o=Math.min(e,i)/700,l=rng(11);s.setTransform(1,0,0,1,0,0),Art.use(s),s.lineCap=s.lineJoin="round",R(0,0,e,i,"#e9cf98");for(let p=0;p<46;p++){let x=l()*e,M=l()*i,w=(60+l()*190)*o,S=s.createRadialGradient(x,M,0,x,M,w);S.addColorStop(0,p%3?"rgba(160,110,50,.1)":"rgba(255,244,205,.3)"),S.addColorStop(1,"rgba(160,110,50,0)"),E(x,M,w,w,S)}let c=(p,x)=>{s.beginPath(),s.moveTo(r(p[0][0]),a(p[0][1]));for(let w=1;w<p.length-1;w++){let S=[(p[w][0]+p[w+1][0])/2,(p[w][1]+p[w+1][1])/2];s.quadraticCurveTo(r(p[w][0]),a(p[w][1]),r(S[0]),a(S[1]))}let M=p[p.length-1];s.lineTo(r(M[0]),a(M[1])),x&&s.closePath()},h=[[90,0],[84,12],[82,26],[76,38],[66,48],[59,55],[60,61],[66,68],[78,76],[86,86],[82,100],[100,100],[100,0]],u=[[0,26],[10,30],[17,42],[22,56],[34,60],[48,57],[59,54],[60,61],[52,65],[54,74],[46,84],[30,88],[12,84],[0,88]];for(let[p,x]of[[h,"#86b9b4"],[u,"#9cc8bd"]]){c(p,!0),fill(x),line("#4f3a22",3.5*o),s.save(),c(p,!0),s.clip();for(let M=2;M<100;M+=5)for(let w=M%10?1:5;w<100;w+=9)s.beginPath(),s.moveTo(r(w),a(M)),s.quadraticCurveTo(r(w+1),a(M)-6*o,r(w+2),a(M)),s.quadraticCurveTo(r(w+3),a(M)+6*o,r(w+4),a(M)),line("rgba(50,95,100,.32)",2*o);s.restore()}for(let[p,x,M]of[[40,26,1],[46,20,1.25],[53,25,.9],[58,33,.8],[12,12,1],[20,9,1.2],[28,14,.9],[63,84,.7]]){let w=r(p),S=a(x),y=46*o*M;s.beginPath(),s.moveTo(w-y,S+y*.7),s.quadraticCurveTo(w-y*.3,S-y,w,S-y*.75),s.quadraticCurveTo(w+y*.5,S-y*.5,w+y,S+y*.7),fill("#b9b06c"),line("#4f3a22",3*o);for(let _=0;_<4;_++)L([w+y*(.1+_*.18),S-y*(.5-_*.25),w+y*(.02+_*.18),S+y*(.1+_*.12)],"rgba(79,58,34,.55)",2*o)}L([r(7),a(83),r(51),a(81)],"#fff6df",9*o),L([r(7),a(83),r(51),a(81)],"#4f3a22",2*o);for(let p of[18,28]){L([r(p),a(83),r(p),a(69)],"#4f3a22",4*o);for(let x=1;x<5;x++)for(let M of[-1,1])L([r(p),a(70),r(p+M*x*1.7),a(82.6)],"rgba(79,58,34,.7)",1.5*o)}s.save(),s.translate(r(50),a(69)),boto(0,0,.8*o,-.3),s.restore(),s.save(),s.translate(r(90),a(48)),bateira(0,0,.6*o,"#b4552f"),s.restore(),s.save(),s.translate(r(10),a(50)),bateira(0,0,.5*o,"#1f6e9c"),s.restore();for(let p=1;p<LEVELS.length;p++){let[x,M]=LEVELS[p-1].mapa,[w,S]=LEVELS[p].mapa;s.beginPath(),s.moveTo(r(x),a(M)),s.quadraticCurveTo(r((x+w)/2+(p%2?0:5)),a((M+S)/2-7),r(w),a(S)),s.setLineDash(t[p-1]?[]:[14*o,14*o]),line(t[p-1]?"#c33f2e":"#6d5029",6*o),s.setLineDash([])}let f=r(91),m=a(13),v=52*o;E(f,m,v*1.05,v*1.05,"rgba(255,246,215,.75)"),s.beginPath(),s.arc(f,m,v*.8,0,TAU),line("#4f3a22",2.5*o);for(let p=0;p<8;p++){let x=p*TAU/8,M=v*(p%2?.62:1),w=C=>[f+Math.sin(x+C)*v*.2,m-Math.cos(x+C)*v*.2],[S,y]=w(-.5),[_,g]=w(.5),b=f+Math.sin(x)*M,A=m-Math.cos(x)*M;Pg([f,m,S,y,b,A],"#4f3a22"),Pg([f,m,_,g,b,A],p?"#fff6df":"#c33f2e")}T("N",f,m-v*1.14,24*o,"#4f3a22");let d=s.createRadialGradient(e/2,i/2,Math.min(e,i)*.4,e/2,i/2,Math.hypot(e,i)*.56);d.addColorStop(0,"rgba(90,55,20,0)"),d.addColorStop(1,"rgba(90,55,20,.5)"),R(0,0,e,i,d)}var K1=["Ana","Davi","Bia","L\xE9o","Cora","Caio","Iara","Noah","Flora","Ravi","Maya","Gael","Nina","Tom","Luz","Sol"],Q1=[["quem","Nome"],["rosto","Rosto"],["roupa","Roupa"],["mais","Mais"]],lp=n=>n.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),pc=class{constructor(t){this.ui=t,this.i=0,this.aba="quem"}abre(t=this.i){this.i=t,this.ui.app.palco(t),this.desenha()}cores(t,e,i){let s=perfil(this.i)[t];return`<fieldset><legend>${i}</legend><div class="amostras">${e.map((r,a)=>`<button data-v="ed" data-a="${t}:${a}" style="--c:${Array.isArray(r)?r[0]:r}" aria-label="${i} ${a+1}" aria-pressed="${s===a}"></button>`).join("")}</div></fieldset>`}tipos(t,e,i){let s=perfil(this.i)[t];return`<fieldset><legend>${i}</legend><div class="tipos">${e.map(([r,a])=>`<button data-v="ed" data-a="${t}:${r}" aria-pressed="${s===r}">${a}</button>`).join("")}</div></fieldset>`}desenha(t){let e=this.i,i=perfil(e),s={quem:()=>`<fieldset><legend><label for="e-nome">Nome</label></legend><div class="nome"><input type="text" id="e-nome" maxlength="12" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" value="${lp(i.nome)}"><button data-v="sugere">Outro nome</button></div></fieldset>${this.tipos("g",[["menina","Menina"],["menino","Menino"]],"Personagem")}<fieldset><legend>Idade</legend><div class="idade"><button data-v="idade" data-a="-1" aria-label="Menos um ano" ${i.idade<=3?"disabled":""}>\u2212</button><b aria-live="polite">${i.idade} anos</b><button data-v="idade" data-a="1" aria-label="Mais um ano" ${i.idade>=14?"disabled":""}>+</button></div></fieldset>`,rosto:()=>this.cores("pele",PELES,"Pele")+this.tipos("cabelo",CABELOS,"Cabelo")+this.cores("corCab",CABCOR,"Cor do cabelo")+this.cores("olho",OLHOS,"Olhos"),roupa:()=>this.cores("camisa",PANOS,"Camiseta")+this.tipos("estampa",ESTAMPAS,"Desenho")+this.tipos("baixo",BAIXO,"Parte de baixo")+this.cores("corB",PANOS,"Cor de baixo")+this.cores("tenis",PANOS,"T\xEAnis"),mais:()=>`<fieldset><legend>Do meu jeito</legend><div class="tipos um">${EXTRAS.map(([o,l])=>`<button data-v="ed" data-a="${o}:!" aria-pressed="${i[o]}">${l}</button>`).join("")}</div></fieldset><p class="nota">Todo mundo corre, pula e salva a lagoa do mesmo jeito.</p>`},r=this.ui.el.querySelector(".corpo"),a=r?r.scrollTop:0;if(this.ui.qual="editor",this.ui.tela(`<div class="painel j${e}"><header><div class="vagas" role="group" aria-label="Jogador">${(this.ui.cfg.modo==="solo"?[e]:[0,1]).map(o=>`<button class="v${o}" data-v="vaga" data-a="${o}" aria-pressed="${o===e}">${lp(perfil(o).nome)}</button>`).join("")}</div></header><div class="abas" role="group" aria-label="O que mudar">${Q1.map(([o,l])=>`<button data-v="aba" data-a="${o}" aria-pressed="${o===this.aba}">${l}</button>`).join("")}</div><div class="corpo">${s[this.aba]()}</div><footer><button data-v="sorteia">Surpresa</button><button class="ir" data-v="edpronto" data-foco>${e===0&&!Save.d.pronto&&this.ui.cfg.modo!=="solo"?"Pr\xF3xima crian\xE7a":"Pronto"}</button></footer></div>`,"editor"),t){let o=this.ui.el.querySelector(".corpo");o.scrollTop=a;let l=this.ui.el.querySelector(t);l&&l.focus({preventScroll:!0})}}grava(t){let e=Save.d.perfis||(Save.d.perfis=[{},{}]);e[this.i]={...perfil(this.i),...t},Save.put(),leNomes()}veste(){this.ui.app.vestir(this.i);let t=this.ui.app.fase.js[this.i];t.alt=alturaDe(perfil(this.i).idade),t.feliz=.7}nome(t){this.grava({nome:limpaNome(t).trim()});let e=this.ui.el.querySelector(`.vagas .v${this.i}`);e&&(e.textContent=perfil(this.i).nome)}muda(t){let[e,i]=t.split(":"),s=perfil(this.i),r={};if(r[e]=i==="!"?!s[e]:/^\d+$/.test(i)?+i:i,e==="g"&&i!==s.g){let a=[["T\xE9o","Davi"],["Nina","Lara"]],o=a.flat();r.cabelo=i==="menina"?["rabo","cachos"][this.i]:["topete","crespo"][this.i],r.baixo=i==="menina"?"saia":"bermuda",o.includes(s.nome)&&(r.nome=a[i==="menina"?1:0][this.i])}this.grava(r),this.veste(),this.desenha(`[data-a="${t}"]`)}idade(t){let e=perfil(this.i),i=clamp(e.idade+t,3,14);this.grava({idade:i}),i<=5!=e.idade<=5&&(Save.d.diff[this.i]=i<=5?0:1),Save.put(),this.veste(),Snd.fx("jump",{tom:1.5-i*.05}),this.desenha(`[data-v=idade][data-a="${t}"]:not(:disabled)`)}sugere(){let t=perfil(1-this.i).nome,e=perfil(this.i).nome,i=K1.filter(s=>s!==t&&s!==e);this.grava({nome:i[Math.random()*i.length|0]}),this.desenha("[data-v=sugere]")}sorteia(){let t=i=>i[Math.random()*i.length|0],e=i=>Math.random()*i.length|0;this.grava({pele:e(PELES),cabelo:t(CABELOS)[0],corCab:e(CABCOR),olho:e(OLHOS),camisa:e(PANOS),estampa:t(ESTAMPAS)[0],baixo:t(BAIXO)[0],corB:e(PANOS),tenis:e(PANOS)}),this.veste(),Snd.fx("power"),this.desenha("[data-v=sorteia]")}pronto(){if(this.i===0&&!Save.d.pronto&&this.ui.cfg.modo!=="solo"){this.aba="quem",this.abre(1);return}Save.d.pronto=!0,Save.put(),this.ui.app.palco(),this.i=0,this.ui.preparar()}};var j1=[["solo","Individual","Uma crian\xE7a, no seu ritmo"],["coop","Cooperativo","A dupla joga junta e se ajuda"],["comp","Competitivo","Quem faz mais pontos?"]],cp={concha:n=>{concha(40,42,2.3,0)},estrela:n=>{estrela(40,42,26)},lixo:n=>{lixo(40,44,0,1.5)},ouro:n=>{boto(40,42,.75,-.2)},cristal:n=>{cristal(40,42,1.25,0)}},Sa=(n="inicio")=>`<button class="volta" data-v="${n}" aria-label="Voltar"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>`,Ki=(n,t="")=>`<canvas class="ic ${t}" width="80" height="80" data-ic="${n}"></canvas>`,hp=n=>`<svg viewBox="0 0 ${n*17+3} 24" aria-hidden="true">${[...Array(n)].map((t,e)=>`<circle cx="${10+e*17}" cy="7" r="5"/><path d="M${2+e*17} 23q0-9 8-9t8 9z"/>`).join("")}</svg>`,t_=[["brian","Brian, voz masculina"],["thalita","Thalita, voz feminina natural"],["dora","Dora, voz feminina"],["","Desligada"]],mc=class{constructor(t){this.app=t,this.open=!0,this.el=$("#ui"),this.hudEl=$("#hud"),this.cfg=Save.d.cfg||{modo:"coop",um:0},this.foco=null,this.ed=new pc(this),this.voos={},this.vi=0,addEventListener("resize",()=>{this.alvos=null,this.qual==="mapa"&&this.open&&this.mapa()}),this.el.addEventListener("click",e=>{let i=e.target.closest("[data-v]");i&&(Snd.wake(),this.telaCheia(),Snd.fx(i.closest("header,.abas,.mapa")?"papel":"madeira"),this.acao(i.dataset.v,i.dataset.a,i))}),this.el.addEventListener("input",e=>this.muda(e.target)),this.el.addEventListener("change",e=>this.muda(e.target))}tela(t,e,i){this.open=!0,Inp.clear(),this.el.innerHTML=`<section class="tela ${e}">${t}</section>`,this.pinta(this.el);let s=this.el.querySelector("[data-foco]")||this.el.querySelector("button");s&&s.focus({preventScroll:!0}),i&&Voz.say(i,{leg:!1})}telaCheia(){if(this.foiCheia||!matchMedia("(pointer:coarse)").matches||!matchMedia("(display-mode:standalone),(display-mode:fullscreen)").matches)return;this.foiCheia=!0;let t=document.documentElement;!document.fullscreenElement&&t.requestFullscreen&&t.requestFullscreen().catch(()=>{})}fecha(){this.el.innerHTML="",this.open=!1,Inp.clear()}pinta(t){t.querySelectorAll("[data-ic]").forEach(e=>{let i=e.getContext("2d");i.clearRect(0,0,80,80),Art.use(i),cp[e.dataset.ic](i)}),t.querySelectorAll("[data-heroi]").forEach(e=>{let i=this.app.retratos.foto(+e.dataset.heroi,e.dataset.rosto?"rosto":"corpo",e.dataset.feliz?"feliz":"normal"),s=e.getContext("2d"),r=Math.min(e.width/i.width,e.height/i.height);s.clearRect(0,0,e.width,e.height),s.drawImage(i,(e.width-i.width*r)/2,e.height-i.height*r,i.width*r,i.height*r)}),t.querySelectorAll("[data-lugar]").forEach(e=>fr(e,e.dataset.lugar))}feitas(){return LEVELS.map(t=>!!Save.d.stars[t.id])}aberta(t){return!t||!!Save.d.opt.free||!!Save.d.stars[LEVELS[t-1].id]||!!Save.d.stars[LEVELS[t].id]}inicio(){let t=this.feitas().filter(Boolean).length;this.qual="inicio",this.tela(`<h1><span>Guardi\xF5es</span> <span>de Laguna</span></h1><nav><div class="jogar"><button class="ir" data-v="comeco" data-a="solo" ${this.cfg.modo==="solo"?"data-foco":""}>${hp(1)}Jogar sozinho</button><button class="ir" data-v="comeco" data-a="dupla" ${this.cfg.modo==="solo"?"":"data-foco"}>${hp(2)}Jogar em dupla</button></div><div><button data-v="brincadeiras">Brincadeiras</button><button data-v="album">\xC1lbum de selos</button><button data-v="opcoes">Op\xE7\xF5es</button><button data-v="escola">Para quem educa</button></div></nav><p class="saldo">${Ki("concha")}<b>${Save.d.shells}</b>${t?Ki("cristal")+`<b>${t} de ${LEVELS.length}</b>`:""}</p>`,"inicio")}modos(){return`<div class="modos" role="group" aria-label="Modo de jogo">${j1.map(([t,e,i])=>`<button data-v="modo" data-a="${t}" aria-pressed="${this.cfg.modo===t}"><b>${e}</b><small>${i}</small></button>`).join("")}</div>`}preparar(){this.qual="preparar";let t=this.cfg.modo,e=this.app.quem(),i=Save.d;this.tela(`<header>${Sa()}<h2>Quem vai jogar?</h2><p class="saldo">${Ki("concha")}<b>${i.shells}</b></p></header>${this.modos()}
      <div class="herois">${[0,1].map(s=>{let r=this.ver?this.ver[s]:HATS.findIndex(u=>u[0]===i.hat[s]),[a,o,l]=HATS[r],c=i.hats.includes(a),h=e.includes(s);return`<article class="j${s} ${h?"":"fora"}"><button class="foto" data-v="escolhe" data-a="${s}" aria-label="${t==="solo"?"Jogar com":"Mudar"} ${NOMES[s]}"><canvas width="230" height="330" data-heroi="${s}"></canvas></button><div><h3>${NOMES[s]} <button class="lapis" data-v="editar" data-a="${s}">Editar</button></h3>
        <div class="difs" role="group" aria-label="Dificuldade">${DIFS.map((u,f)=>`<button data-v="dif" data-a="${s}${f}" aria-pressed="${i.diff[s]===f}">${u.nome}</button>`).join("")}</div><small class="ds">${DIFS[i.diff[s]].desc}</small>
        <div class="chap"><button data-v="hat" data-a="${s}-" aria-label="Chap\xE9u anterior">\u2039</button><span>${o}</span><button data-v="hat" data-a="${s}+" aria-label="Pr\xF3ximo chap\xE9u">\u203A</button></div>${c?"":`<button class="compra" data-v="compra" data-a="${s}" ${i.shells<l?"disabled":""}>${i.shells<l?`Faltam ${l-i.shells} conchas`:`Trocar por ${l} conchas`}</button>`}</div></article>`}).join("")}</div>
      <footer><button class="ir" data-v="mapa" data-foco>Abrir o mapa de Anita</button></footer>`,"preparar")}mapa(){let t=Save.d,e=this.feitas(),i=this.sel;(i===void 0||!this.aberta(i))&&(i=e.findIndex((c,h)=>!c&&this.aberta(h)),i<0&&(i=this.app.atual||0)),this.sel=i;let s=LEVELS[i];this.qual="mapa",this.tela(`<canvas class="papel"></canvas>${Sa("voltaprep")}<div class="selos">${LEVELS.map((c,h)=>{let u=this.aberta(h);return`<button class="selo ${u?"":"tranca"}" style="left:${c.mapa[0]}%;top:${c.mapa[1]}%;--c:${c.cor}" data-v="fase" data-a="${h}" aria-pressed="${h===i}" ${h===i?"data-foco":""} aria-label="${c.nome}${u?"":", fechada"}"><canvas width="160" height="160" data-selo="${c.id}"></canvas><b>${c.curto}</b><span class="mini-est">${u?[1,2,3].map(f=>`<i class="${(t.stars[c.id]||0)>=f?"on":""}"></i>`).join(""):""}</span></button>`}).join("")}</div>
      <div class="rota"><div><h2>${s.nome}</h2><p>${s.frase}</p></div><button class="ir" data-v="jogar" data-a="${i}">Come\xE7ar</button></div>`,"mapa");let r=this.el.querySelector(".papel"),a=r.getBoundingClientRect(),o=Math.min(devicePixelRatio||1,1.5);r.width=Math.max(300,a.width*o),r.height=Math.max(200,a.height*o),op(r,e);let l={centro:"igreja",morro:"gloria",praias:"frade",lagoa:"ponte1",farol:"farol"};this.el.querySelectorAll("[data-selo]").forEach(c=>fr(c,l[c.dataset.selo]))}brincadeiras(){let t={memoria:"museu",voo:"mirante",surfe:"surfista",conchas:"siri",bateira:"bateira",tarrafa:"boto",neblina:"farol"},e=Save.d.saber;this.qual="brincadeiras",this.tela(`<header>${Sa()}<h2>Brincadeiras</h2><p class="saldo">${Ki("concha")}<b>${Save.d.shells}</b></p></header>${this.modos()}<div class="cols"><div class="figs">${Object.entries(MINIS).map(([i,s],r)=>`<button class="fig" data-v="brinca" data-a="${i}" ${r?"":"data-foco"}><canvas width="320" height="240" data-lugar="${t[i]}"></canvas><b>${s.nome}</b></button>`).join("")}</div><h3>Desafio do saber</h3><div class="sabe">${LEVELS.map(i=>`<button data-v="brinca" data-a="q-${i.id}">${i.nome}${e[i.id]?`<small>Melhor: ${e[i.id]} de 3</small>`:""}</button>`).join("")}</div></div>`,"brincas")}escola(t="cidade"){let e=(r,...a)=>`<section><h3>${r}</h3>${a.map(o=>`<p${o[0]==="?"?' class="roda">Para a roda de conversa: '+o.slice(1):">"+o}</p>`).join("")}</section>`,i=[["cidade","A cidade"],["escolas","Escolas"],["oscs","OSCs"],["servicos","Servi\xE7os p\xFAblicos"],["passeio","Passeio"],["cuidados","Cuidados"]],s={cidade:`<p>O jogo apresenta ${Object.keys(LUGARES).length} lugares, bichos e costumes de Laguna. Cada fase termina com uma brincadeira e tr\xEAs perguntas sobre o que a crian\xE7a viu e ouviu no caminho.</p>`+e("Centro Hist\xF3rico","Laguna foi fundada em 1676. Em 1839, a Rep\xFAblica Juliana foi proclamada na antiga Casa de C\xE2mara e Cadeia, hoje Museu Anita Garibaldi. O conjunto do Centro \xE9 protegido pelo Iphan desde 1985.","?O que mudou na cidade desde o tempo de Anita?")+e("Morro da Gl\xF3ria","Do alto se entende a cidade: o porto na lagoa de um lado, o mar do outro e a mata que protege a \xE1gua.","?O que d\xE1 para ver do lugar mais alto do seu bairro?")+e("Praias do Mar Grosso e do Gi","A Pedra do Frade, a vida da praia, a coruja, o pinguim e o siri. Visitar tamb\xE9m \xE9 cuidar.","?Para onde vai o lixo que fica na areia?")+e("Lagoa, Ponte e Molhes","A pesca com os botos \xE9 patrim\xF4nio cultural de Santa Catarina desde 2018 e do Brasil desde 2026. \xC9 um saber que passa de gera\xE7\xE3o em gera\xE7\xE3o.","?Algu\xE9m da sua fam\xEDlia pesca ou j\xE1 viu os botos?")+e("Farol de Santa Marta","Os sambaquis guardam a presen\xE7a dos primeiros moradores, milhares de anos antes da cidade. O Farol guia os barcos desde 1891.","?Quem morava aqui antes de a cidade existir?"),escolas:e("Como usar com a turma","Uma fase por aula j\xE1 basta. Converse antes sobre o lugar, jogue em duplas e termine com um desenho, um mapa ou um texto coletivo.")+e("Liga\xE7\xF5es com as mat\xE9rias","Hist\xF3ria e Geografia da cidade, Ci\xEAncias (lagoa, mar e animais), L\xEDngua Portuguesa (contar e escrever) e Arte (fachadas, azulejos e barcos).")+e("Pouco tempo ou poucos aparelhos","Em Brincadeiras d\xE1 para jogar s\xF3 uma atividade ou s\xF3 as perguntas. Na TV, a turma responde junta e duas crian\xE7as jogam por vez.")+e("Para levar adiante","Pe\xE7a que cada crian\xE7a entreviste algu\xE9m mais velho sobre um lugar do jogo e monte com a turma um \xE1lbum de mem\xF3rias do bairro."),oscs:e("Oficinas e contraturno","O jogo abre a conversa e a oficina continua fora da tela: maquete do casario, teatro da Rep\xFAblica Juliana, hist\xF3ria de pescador, mutir\xE3o de limpeza.")+e("Cooperar antes de competir","Comece no modo cooperativo, com idades diferentes na mesma dupla. Quem joga bem ajuda quem est\xE1 aprendendo.")+e("Valorizar quem \xE9 da cidade","Convide pescadores, rendeiras, guias e moradores antigos. A crian\xE7a percebe que a hist\xF3ria tamb\xE9m est\xE1 na fam\xEDlia e na rua dela.")+e("Nos projetos","A atividade cabe em planos de trabalho de cultura, educa\xE7\xE3o patrimonial, turismo e conviv\xEAncia. Registre encontros, participantes e produ\xE7\xF5es das crian\xE7as."),servicos:e("CRAS e conviv\xEAncia","No SCFV, o jogo apoia conversas sobre pertencimento, fam\xEDlia e territ\xF3rio. At\xE9 6 anos, a crian\xE7a joga com quem cuida dela.")+e("CREAS e acolhimento","Use como momento l\xFAdico e de aproxima\xE7\xE3o, com a escolha da crian\xE7a. O jogo n\xE3o \xE9 teste, n\xE3o avalia e n\xE3o substitui o atendimento t\xE9cnico.")+e("Sa\xFAde","Na sala de espera, prefira as brincadeiras curtas, com som baixo e legendas. Limpe o aparelho entre um uso e outro.")+e("Cultura, turismo e bibliotecas","Jogue a fase antes da visita guiada e deixe as perguntas para o final. Serve a quem mora aqui e a quem est\xE1 conhecendo Laguna."),passeio:"<p>Depois de jogar, leve as crian\xE7as para encontrar os lugares de verdade. Confirme antes os hor\xE1rios, o acesso e as autoriza\xE7\xF5es.</p>"+e("Centro a p\xE9","Museu Anita Garibaldi, est\xE1tua de Anita, Igreja Santo Ant\xF4nio dos Anjos, Casa de Anita, Fonte da Carioca, Cine Teatro Mussi, Docas e Marco de Tordesilhas.","?Que detalhe voc\xEA viu aqui e n\xE3o viu no jogo?")+e("Morro da Gl\xF3ria","Procurem a lagoa, o mar, a igreja e o caminho de casa.","?Onde a cidade cresceu?")+e("Molhes e botos","Observem os pescadores em sil\xEAncio, sem entrar na \xE1gua nem atrapalhar a pesca.","?Como algu\xE9m aprende a pescar com os botos?")+e("Praia do Gi e Farol","Vejam a Pedra do Frade, os sambaquis e o Farol sem subir nas conchas nem levar nada para casa.","?O que precisa ser cuidado para continuar existindo?"),cuidados:e("Tempo de tela","At\xE9 2 anos, sem telas. De 2 a 5, at\xE9 uma hora por dia; de 6 a 10, at\xE9 duas, sempre com um adulto e contando os outros usos do dia. Em grupo, 15 a 20 minutos de jogo bastam. Em Op\xE7\xF5es h\xE1 um aviso de descanso.")+e("Dados das crian\xE7as","Os nomes, as idades e os personagens ficam salvos s\xF3 neste aparelho. O jogo n\xE3o tem conta, propaganda nem compra, e n\xE3o envia nada para a internet. Em aparelho coletivo, use apelidos e apague tudo em Op\xE7\xF5es no fim da atividade.")+e("Todo mundo joga","Narra\xE7\xE3o, legendas, alto contraste e menos movimento ficam em Op\xE7\xF5es. O n\xEDvel Fraldinha ajuda nos pulos e ningu\xE9m perde.")+e("Preparar o aparelho","Abra o jogo uma vez com internet antes da atividade. Em Op\xE7\xF5es, libere todas as fases para escolher o lugar do dia.")};s[t]||(t="cidade"),this.qual="escola",this.tela(`<header>${Sa()}<h2>Para quem educa</h2></header><nav class="abas">${i.map(([r,a])=>`<button data-v="escola" data-a="${r}" aria-pressed="${r===t}" ${r===t?"data-foco":""}>${a}</button>`).join("")}</nav><div class="texto" tabindex="0">${s[t]}</div>`,"escola")}album(){let t=Save.d,e=Object.keys(LUGARES),i=s=>t.stickers.includes(s)?`<button class="fig" data-v="fig" data-a="${s}"><canvas width="320" height="240" data-lugar="${s}"></canvas><b>${LUGARES[s][0]}</b></button>`:'<div class="fig falta"><span>?</span><b>Ainda n\xE3o encontrado</b></div>';this.qual="album",this.tela(`<header>${Sa()}<h2>\xC1lbum de selos</h2><p class="saldo"><b>${t.stickers.length} de ${e.length}</b></p></header><div class="cols">${LEVELS.map(s=>`<h3>${s.nome}</h3><div class="figs">${(s.id==="centro"?["centro"]:[]).concat([...s.t.matchAll(/\*(\w+)/g)].map(r=>r[1])).map(i).join("")}</div>`).join("")}</div>`,"album")}fig(t){let e=document.createElement("div");e.className="ver",e.innerHTML=`<div><canvas width="720" height="480" data-lugar="${t}"></canvas><h2>${LUGARES[t][0]}</h2><p>${LUGARES[t][1]}</p><button data-v="ouvir" data-a="${t}">Ouvir de novo</button><button class="ir" data-v="fechafig">Fechar</button></div>`,this.el.append(e),this.pinta(e),e.querySelector(".ir").focus(),this.daFig=t,Voz.say(LUGARES[t].join(". "),{leg:!1})}opcoes(t){let e=Save.d.opt,i=(s,r)=>`<label>${r}<input type="range" id="o-${s}" min="0" max="1" step=".1" value="${e[s]}"></label>`;this.qual="opcoes",this.dePausa=t,this.conf=this.conf2=!1,this.tela(`<header><button class="volta" data-v="${t?"pausa":"inicio"}" data-foco aria-label="Voltar"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><h2>Op\xE7\xF5es</h2></header><div class="ops">${i("music","M\xFAsica")}${i("sfx","Efeitos")}<label>Narra\xE7\xE3o<select id="o-voz">${t_.map(([s,r])=>`<option value="${s}" ${(e.voice?e.voz:"")===s?"selected":""}>${r}</option>`).join("")}</select></label>${[["cap","Legendas"],["contraste","Alto contraste"],["calmo","Menos movimento"],["vibra","Vibra\xE7\xE3o"],["saber","Perguntas no fim da fase"],["free","Abrir todas as fases"]].map(([s,r])=>`<label>${r}<input type="checkbox" id="o-${s}" ${e[s]?"checked":""}></label>`).join("")}<label>Qualidade da imagem<select id="o-qual"><option value="">Autom\xE1tica</option>${Object.keys(ga).map(s=>`<option value="${s}" ${e.qual===s?"selected":""}>${{baixa:"Leve",media:"M\xE9dia",alta:"Alta"}[s]}</option>`).join("")}</select></label><label>Aviso de descanso<select id="o-limit">${[[0,"Desligado"],[15,"A cada 15 minutos"],[30,"A cada 30 minutos"],[45,"A cada 45 minutos"]].map(([s,r])=>`<option value="${s}" ${+e.limit===s?"selected":""}>${r}</option>`).join("")}</select></label><button data-v="cheia">Tela cheia</button>${t?"":'<button data-v="apaga">Apagar progresso</button><button data-v="apagatudo">Apagar tudo, com os personagens</button>'}</div><div class="teclas"><p><b>${NOMES[0]}</b> A e D andam, W ou espa\xE7o pula, F faz a a\xE7\xE3o, S desliza.</p><p><b>${NOMES[1]}</b> setas andam, seta para cima ou Enter pula, Shift direito ou L faz a a\xE7\xE3o, seta para baixo desliza.</p><p><b>Controle</b> direcional anda, A pula, B faz a a\xE7\xE3o, para baixo desliza, Start pausa.</p><p><b>No ar</b> segure o pulo para planar e aperte para baixo para o pis\xE3o. A a\xE7\xE3o rodopia, chama os botos e faz o toca aqui.</p></div>`,"opcoes")}muda(t){if(t.id==="e-nome"){this.ed.nome(t.value);return}let e=t.id&&t.id.slice(2),i=Save.d.opt;if(!(!t.id||!t.id.startsWith("o-"))){if(e==="voz")i.voice=!!t.value,t.value?(i.voz=t.value,Voz.say(LEVELS[0].frase,{leg:!1})):Voz.stop();else if(t.type==="checkbox")i[e]=t.checked,this.app.opcoes(),e==="cap"&&Leg.some();else if(e==="qual"){if((i.qual||"")===t.value)return;i.qual=t.value,Save.put(),this.dePausa?(this.aviso("A nova qualidade vale ao voltar para o in\xEDcio."),this.app.recarrega=!0):location.reload();return}else i[e]=+t.value;Save.put(),Snd.wake(),Snd.vol()}}pausa(t){this.qual="pausa",this.tela(`<h2>Pausa</h2><nav><button class="ir" data-v="segue" data-foco>Continuar</button>${t?'<button data-v="sairlivre">Sair da brincadeira</button>':'<button data-v="oppausa">Op\xE7\xF5es</button><button data-v="refaz">Recome\xE7ar a fase</button><button data-v="sair">Voltar ao in\xEDcio</button>'}</nav>`,"pausa")}historia(t,e){let i=t[e][1];this.qual="historia",this.tela(`<div class="fala"><p>${i}</p><button data-v="pula">Pular</button><button class="ir" data-v="prox" data-foco>${e<t.length-1?"Continuar":t===FINAL?"Viva!":"Vamos l\xE1!"}</button></div>`,"hist",i)}pulaIntro(t){if(t){let e=document.createElement("button");e.className="pulaintro",e.textContent="Pular abertura",e.onclick=()=>this.app.fimIntro(),this.el.append(e)}else{let e=this.el.querySelector(".pulaintro");e&&e.remove()}document.body.classList.toggle("cinema",t)}resultado(t){let{fase:e,est:i,figs:s,n:r}=t,a=r===LEVELS.length-1,o=e.saber,l=a?"A luz do Farol voltou!":`Pr\xF3xima pista de Anita: ${PISTAS[r+1]}`,c=e.js,h=e.cfg.modo==="comp";this.qual="resultado";let u=c[0],f=c[1],m=f&&u.pontos===f.pontos,v=f&&!m?u.pontos>f.pontos?u:f:null,d=h?m?"Empate de campe\xF5es!":`${NOMES[v.i]} venceu!`:`${ORDEM[r][0].toUpperCase()+ORDEM[r].slice(1)} cristal de luz!`;this.tela(`<div class="res"><h2>${d}</h2><div class="est">${[1,2,3].map(p=>`<canvas width="80" height="80" class="ic ${p<=i?"":"nao"}" data-ic="estrela"></canvas>`).join("")}</div><div class="quem">${c.map(p=>`<div class="j${p.i}"><canvas width="150" height="150" data-heroi="${p.i}" data-rosto="1" data-feliz="1"></canvas><div><b>${NOMES[p.i]}</b>${h?`<strong>${p.pontos} pontos</strong>`:""}<span>${Ki("concha")}${p.conchas} ${Ki("estrela")}${p.estrelas} ${Ki("lixo")}${p.lixo}</span><em>${this.titulo(p,c)}</em></div></div>`).join("")}</div><p class="metas">Lixo recolhido: ${e.feitos||0} de ${e.total}. Botos dourados: ${c.reduce((p,x)=>p+x.ouro,0)} de ${e.dourados}.${o?` Perguntas: ${o.certas} de ${o.total}.`:""}</p><div class="novas">${s.slice(0,5).map(p=>`<div class="fig"><canvas width="240" height="180" data-lugar="${p}"></canvas><b>${LUGARES[p][0]}</b></div>`).join("")}</div><p class="pista">${l}</p><nav>${a?'<button class="ir" data-v="vermapa" data-foco>Ver o mapa</button>':`<button class="ir" data-v="jogar" data-a="${r+1}" data-foco>Pr\xF3xima fase</button>`}<button data-v="refaz">Jogar de novo</button><button data-v="sairalbum">\xC1lbum</button><button data-v="sair">In\xEDcio</button></nav></div>`,"resultado"),Snd.fx("win"),Voz.say(l,{leg:!1})}titulo(t,e){let i=e.find(s=>s!==t)||{lixo:-1,conchas:-1,estrelas:-1};return t.lixo>i.lixo?"Estrela da limpeza":t.conchas>i.conchas?"Tesouro de conchas":t.estrelas>i.estrelas?"Alturas sem medo":"Cora\xE7\xE3o valente"}descanso(){this.tela('<h2>Hora de descansar</h2><p>Os guardi\xF5es tamb\xE9m param para beber \xE1gua, olhar longe e correr l\xE1 fora.</p><nav><button class="ir" data-v="descansou" data-foco>Est\xE1 bem</button></nav>',"pausa","Hora de descansar! Vamos beber \xE1gua e brincar l\xE1 fora?")}acao(t,e,i){let s=this.app,r=Save.d;({inicio:()=>{this.ver=null,this.chapeus(),s.palco(),this.inicio()},comeco:()=>{e==="solo"?this.cfg.modo="solo":this.cfg.modo==="solo"&&(this.cfg.modo="coop"),this.guarda(),r.pronto?(s.palco(),this.preparar()):(this.ed.aba="quem",this.ed.abre(e==="solo"?this.cfg.um:0))},voltaprep:()=>this.preparar(),mapa:()=>{this.ver=null,this.chapeus(),this.sel=void 0,this.mapa()},fase:()=>{let a=+e;if(!this.aberta(a)){Snd.fx("no"),this.aviso(`Primeiro ajude em: ${LEVELS[a-1].nome}`);return}let o=this.sel===a;if(this.sel=a,o&&Inp.porPad){s.comecar(a);return}this.mapa(),Voz.say(LEVELS[a].nome+". "+LEVELS[a].frase,{leg:!1})},brincadeiras:()=>this.brincadeiras(),escola:()=>this.escola(e),brinca:()=>s.brincar(e),sairlivre:()=>{s.estado="livre",s.menu("brincadeiras")},vermapa:()=>s.menu("mapa"),pausamini:()=>s.pausar(!0),editar:()=>{this.ver=null,this.chapeus(),this.ed.aba="quem",this.ed.abre(+e)},vaga:()=>this.ed.abre(+e),aba:()=>{this.ed.aba=e,this.ed.desenha(),this.el.querySelector(`[data-v=aba][data-a="${e}"]`).focus()},ed:()=>this.ed.muda(e),idade:()=>this.ed.idade(+e),sugere:()=>this.ed.sugere(),sorteia:()=>this.ed.sorteia(),edpronto:()=>this.ed.pronto(),album:()=>this.album(),opcoes:()=>this.opcoes(),oppausa:()=>this.opcoes(!0),pausa:()=>this.pausa(),fig:()=>this.fig(e),ouvir:()=>Voz.say(LUGARES[e].join(". "),{leg:!1}),fechafig:()=>{this.el.querySelector(".ver").remove(),Voz.stop();let a=this.el.querySelector(`[data-a="${this.daFig}"]`);a&&a.focus()},modo:()=>{this.cfg.modo=e,this.guarda(),s.palco(),this.re(`[data-a="${e}"]`)},escolhe:()=>{if(this.cfg.modo!=="solo"){this.acao("editar",e);return}this.cfg.um=+e,this.guarda(),s.palco(),this.re(`[data-v=escolhe][data-a="${e}"]`)},dif:()=>{r.diff[+e[0]]=+e[1],Save.put(),this.re(`[data-v=dif][data-a="${e}"]`)},hat:()=>{let a=+e[0];this.ver=this.ver||[0,1].map(l=>HATS.findIndex(c=>c[0]===r.hat[l])),this.ver[a]=(this.ver[a]+(e[1]==="+"?1:HATS.length-1))%HATS.length;let o=HATS[this.ver[a]][0];s.herois[a].chapeu(o),r.hats.includes(o)&&(r.hat[a]=o,Save.put()),this.re(`[data-v=hat][data-a="${e}"]`)},compra:()=>{let a=+e,[o,,l]=HATS[this.ver[a]];r.shells<l||(r.shells-=l,r.hats.push(o),r.hat[a]=o,Save.put(),Snd.fx("gold"),this.re(`[data-v=hat][data-a="${a}+"]`))},jogar:()=>s.comecar(+e),segue:()=>s.pausar(!1),refaz:()=>s.comecar(),sair:()=>s.menu(),sairalbum:()=>s.menu().then(()=>this.album()),prox:()=>s.proxCena(),pula:()=>s.proxCena(!0),descansou:()=>{s.jogado=0,s.menu()},cheia:()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>this.aviso("Este aparelho n\xE3o permite tela cheia aqui."))},apaga:()=>{this.conf?(Save.reset(),this.cfg={modo:"coop",um:0},this.chapeus(),this.inicio()):(this.conf=!0,i.textContent="Toque de novo para apagar tudo",i.classList.add("perigo"))},apagatudo:()=>{this.conf2?(Save.reset(),Save.d.perfis=null,Save.d.pronto=!1,Save.put(),s.vestir(),this.chapeus(),this.inicio()):(this.conf2=!0,i.textContent="Toque de novo para apagar tudo",i.classList.add("perigo"))}}[t]||(()=>{}))()}chapeus(){this.app.herois.forEach((t,e)=>t.chapeu(Save.d.hat[e]))}guarda(){Save.d.cfg=this.cfg,Save.put()}re(t){let e=this.el.querySelector(".tela").scrollTop;this[this.qual==="brincadeiras"?"brincadeiras":"preparar"](),this.el.querySelector(".tela").scrollTop=e;let i=this.el.querySelector(t);i&&i.focus({preventScroll:!0})}navega(){if(!this.open||this.el.querySelector(".mem")||document.activeElement&&document.activeElement.id==="e-nome"&&!Inp.porPad)return;let t=u=>[0,1].some(f=>Inp.hitMenu(f,u)),e=this.el.querySelector(".ver")||this.el,i=[...e.querySelectorAll('button:not(:disabled):not([tabindex="-1"]),input,select')].filter(u=>u.offsetParent);if(!i.length)return;let s=document.activeElement;if(!i.includes(s)){"lrud".split("").some(t)&&i[0].focus();return}if(t("a")&&Inp.porPad){s.click();return}this.qual==="editor"&&Inp.porPad&&s.id==="e-nome"&&s.blur();let r=t("l")?[-1,0]:t("r")?[1,0]:t("u")?[0,-1]:t("d")?[0,1]:null;if(!r)return;if(s.type==="range"&&r[0]){Inp.porPad&&(s.value=+s.value+r[0]*.1,this.muda(s));return}if(s.tagName==="SELECT"&&r[0]&&Inp.porPad){s.selectedIndex=clamp(s.selectedIndex+r[0],0,s.options.length-1),this.muda(s);return}let a=s.getBoundingClientRect(),o=a.x+a.width/2,l=a.y+a.height/2,c=null,h=1e9;for(let u of i){if(u===s)continue;let f=u.getBoundingClientRect(),m=f.x+f.width/2-o,v=f.y+f.height/2-l,d=m*r[0]+v*r[1],p=Math.abs(m*r[1])+Math.abs(v*r[0]);if(d<6)continue;let x=d+p*2.2;x<h&&(h=x,c=u)}c&&(c.focus(),c.scrollIntoView({block:"nearest"}),Snd.fx("click"))}hud(t){this.hudEl.dataset.on||(this.hudEl.dataset.on=1,this.alvos=null,this.hudEl.innerHTML=t.js.map(e=>`<div class="jog j${e.i}"><canvas width="120" height="120" data-heroi="${e.i}" data-rosto="1"></canvas><div><div class="vida"></div><div class="cont">${Ki("concha")}<b></b>${Ki("estrela")}<b></b><strong></strong></div></div></div>`).join("")+`<div class="meta"><div class="barra" role="img" aria-label="Limpeza da fase"><i></i>${Ki("lixo")}</div><div class="our">${Ki("ouro")}<b></b></div></div><button id="bpausa" aria-label="Pausar"><svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg></button>`,this.pinta(this.hudEl),$("#bpausa").onclick=e=>{e.currentTarget.blur(),this.app.pausar(!0)}),t.js.forEach((e,i)=>{let s=this.hudEl.children[i],r=s.querySelectorAll(".cont>b"),a=e.filhote?`<span>${DIFS[0].nome}</span>`:[...Array(DIFS[e.dif].hp)].map((l,c)=>`<svg viewBox="-12 -12 24 24" class="${c<e.hp?"":"vazio"}"><path d="M0 9q-13-9-10-17q5-7 10 0q5-7 10 0q3 8-10 17z"/></svg>`).join(""),o=s.querySelector(".vida");o.dataset.h!==a&&(o.innerHTML=a,o.dataset.h=a),r[0].textContent=e.conchas,r[1].textContent=e.estrelas,s.querySelector("strong").textContent=t.cfg.modo==="comp"?e.pontos+" pts":""}),this.hudEl.querySelector(".barra i").style.width=(t.feitos||0)/t.total*100+"%",this.hudEl.querySelector(".our b").textContent=`${t.js.reduce((e,i)=>e+i.ouro,0)}/${t.dourados}`}semHud(){this.hudEl.innerHTML="",delete this.hudEl.dataset.on,$("#aviso").className="",$("#lugar").className=""}voa(t,e,i,s){if(Save.d.opt.calmo||!this.hudEl.dataset.on)return;let r={concha:"concha",estrela:"estrela",lixo:"lixo",dourado:"ouro"}[t];if(!r)return;this.alvos||(this.alvos={},this.hudEl.querySelectorAll("[data-ic]").forEach(m=>{let v=m.getBoundingClientRect(),d=m.closest(".jog"),p=m.dataset.ic+(d?d.classList.contains("j1")?1:0:"");this.alvos[p]=[v.x+v.width/2,v.y+v.height/2]}));let a=this.alvos[r+s]||this.alvos[r];if(!a)return;this.voos[r]||(this.voos[r]=[...Array(5)].map(()=>{let m=document.createElement("canvas");m.width=m.height=80,m.className="voo",m.dataset.ic=r;let v=m.getContext("2d");return Art.use(v),cp[r](v),document.body.append(m),m}));let o=this.voos[r][this.vi++%5],[l,c]=this.app.naTela(e,i),h=(l+a[0])/2+60,u=Math.min(c,a[1])+Math.abs(c-a[1])*.28;o.getAnimations().forEach(m=>m.cancel());let f=(m,v,d)=>`translate(${m}px,${v}px) translate(-50%,-50%) scale(${d})`;o.animate([{transform:f(l,c,1),opacity:1},{transform:f(h,u,1.25),opacity:1,offset:.45},{transform:f(a[0],a[1],.55),opacity:.9}],{duration:520,easing:"cubic-bezier(.45,.05,.65,1)"})}aviso(t,e){let i=$("#aviso");i.textContent=t,i.className="",i.offsetWidth,i.className="on",e&&!Voz.tocando&&Voz.say(typeof e=="string"?e:t,{leg:!1})}lugar(t){let e=$("#lugar");e.innerHTML=`<canvas width="200" height="150" data-lugar="${t}"></canvas><div><b>${LUGARES[t][0]}</b><p>${LUGARES[t][1]}</p></div>`,this.pinta(e),e.className="",e.offsetWidth,e.className="on",Voz.say(LUGARES[t].join(". "),{leg:!1})}};var e_={l:"M15 5l-7 7 7 7",r:"M9 5l7 7-7 7",a:"M6 15l6-7 6 7",d:"M6 9l6 7 6-7",b:"M12 4a8 8 0 1 1-7.6 5.5M4 4v5.500h5.500"},i_={l:"Esquerda",r:"Direita",a:"Pular",d:"Deslizar",b:"A\xE7\xE3o"},gc=class{constructor(){this.el=document.createElement("div"),this.el.id="toque",this.el.hidden=!0,document.body.append(this.el),this.usa=matchMedia("(pointer:coarse)").matches,this.bs=[],addEventListener("touchstart",()=>{this.usa=!0},{passive:!0}),addEventListener("keydown",t=>{!t.repeat&&/^(Arrow|Key[WASD]|Space)/.test(t.code)&&!(t.target.matches&&t.target.matches("input"))&&(this.usa=!1)}),addEventListener("resize",()=>{this.rs=null});for(let t of["touchstart","touchmove","touchend","touchcancel"])this.el.addEventListener(t,e=>{e.preventDefault(),Snd.wake(),this.le(e.touches)},{passive:!1})}monta(t,e,i="lrdab"){let s=[...i],r=(l,c,h="")=>s.includes(c)?`<i class="bt ${h}" data-j="${l}" data-k="${c}" role="img" aria-label="${i_[c]}"><svg viewBox="0 0 24 24"><path d="${e_[c]}"/></svg></i>`:"",a=l=>s.includes("l")?`<div class="anda">${e[l]?r(l,"d","desce"):""}<div>${r(l,"l",e[l]?"":"menor")}${r(l,"r",e[l]?"":"maior")}</div></div>`:"",o=l=>s.includes("a")||s.includes("b")?`<div class="acoes">${r(l,"b","acao")}${r(l,"a","pulo")}</div>`:"";this.el.className=t.length>1?"dupla":"um",this.el.innerHTML=t.length>1?t.map(l=>`<div class="lado j${l}">${l?o(l)+a(l):a(l)+o(l)}</div>`).join(""):`<div class="lado j${t[0]}">${a(t[0])}</div><div class="lado j${t[0]}">${o(t[0])}</div>`,this.bs=[...this.el.querySelectorAll(".bt")],this.rs=null,Inp.touch=[{},{}]}le(t){(!this.rs||!this.rs[0]||!this.rs[0].r)&&(this.rs=this.bs.map(i=>{let s=i.getBoundingClientRect();return{b:i,x:s.x+s.width/2,y:s.y+s.height/2,r:s.width/2}})),Inp.touch=[{},{}];let e=new Set;for(let i of t){let s=null,r=30;for(let a of this.rs){let o=Math.hypot(i.clientX-a.x,i.clientY-a.y)-a.r;o<r&&(r=o,s=a.b)}s&&(Inp.touch[s.dataset.j][s.dataset.k]=!0,e.add(s))}this.bs.forEach(i=>i.classList.toggle("on",e.has(i)))}mostra(t){let e=!(t&&this.usa&&!Inp.pads);this.el.hidden!==e&&(this.el.hidden=e,this.rs=null,Inp.touch=[{},{}])}};var xc=1/60,es=(n=30)=>new Promise(t=>setTimeout(t,n)),Ea=n=>{$("#carga i").style.width=n*100+"%"},up=[{},{}],uu=[{},{}];Inp.hitMenu=(n,t)=>!!uu[n][t]&&!up[n][t];function n_(){up=uu,uu=[0,1].map(n=>{let t={};for(let e of"lruda")t[e]=!!Inp.pad[n][e]||Inp.map[n][e].some(i=>Inp.keys[i]);return t}),Inp.porPad=[0,1].some(n=>Object.values(Inp.pad[n]).some(Boolean))}var fu=class{async inicia(){try{await Promise.race([document.fonts.load("800 20px Grandstander"),es(2500)])}catch{}let t=this.motor=await Xl.cria();Ea(.1),await es(),zd(t.q.tex),Ea(.25),await es();let e=this.mats=kd(t.q);Ea(.6),await es(),this.ceu=eu(),t.cena.add(this.ceu),t.cena.environment=Fd(t.r),t.cena.environmentIntensity=.62,this.lagoa=t.lagoa=new Kl(t.cena,-1.35,t.q),this.part=new jl(t.cena),this.ar=new dc(t.cena,{baixa:90,media:180,alta:300}[t.nome]||150),this.camera=new tc(t.cam),this.v=new B,this.herois=[0,1].map(i=>new sc(i,e)),this.herois.forEach(i=>t.cena.add(i.g)),this.retratos=new uc(this),Ea(.75),await es(),this.ui=window.UI=new mc(this),this.toque=new gc,this.t=this.gelo=this.jogado=0,this.atual=0,this.cena=null,this.opcoes(),await this.menu(),Ea(1),await es(60),this.ult=performance.now(),t.r.setAnimationLoop(i=>this.quadro(i)),$("#carga").classList.add("fim"),setTimeout(()=>$("#carga").remove(),700),window.ABERTURA.pronto(),t.r.domElement.addEventListener("webglcontextlost",()=>{Save.put(),setTimeout(()=>{t.r.getContext().isContextLost()&&location.reload()},4e3)})}opcoes(){let t=Save.d.opt;document.body.classList.toggle("contraste",!!t.contraste),document.body.classList.toggle("calmo",!!t.calmo),this.part.calmo=!!t.calmo}quem(){let t=this.ui?this.ui.cfg:{modo:"coop"};return t.modo==="solo"?[t.um]:[0,1]}cfg(){return{modo:this.ui.cfg.modo,quem:this.quem(),dif:[...Save.d.diff]}}pausado(){return this.estado==="pausa"}congela(t){Save.d.opt.calmo||(this.gelo=Math.max(this.gelo,t))}vestir(t){this.herois.forEach((e,i)=>{(t===void 0||t===i)&&e.veste(perfil(i))}),leNomes()}naTela(t,e){let i=this.v.set(t,e,0).project(this.motor.cam);return[(i.x*.5+.5)*innerWidth,(.5-i.y*.5)*innerHeight]}async nova(t,e=0){this.fase&&(this.fase.desmonta(),this.fase=null),this.camera.solta(),this.fase=new hc(LEVELS[e],this,t),this.motor.sol.shadow.needsUpdate=!0,this.camera.segue(this.fase.js,1,!0),this.fase.atualiza3D(.016),this.motor.r.compile(this.motor.cena,this.motor.cam)}limpaTela(){Voz.stop(),this.saiMem&&(this.saiMem(),this.saiMem=null),this.mini=null,this.ui.semHud()}async menu(t){if(this.recarrega){location.reload();return}this.limpaTela(),Inp.solo=-1,(this.estado!=="livre"||!this.fase)&&(this.ui.el.innerHTML='<section class="tela espera"></section>',await es(),await this.nova({modo:"coop",quem:[0,1],dif:[1,1]},LEVELS.length-1),this.fase.estado="menu"),this.estado="menu",this.palco(),Snd.play("menu"),Snd.clima(1),this.cansou()?this.ui.descanso():this.ui[t||"inicio"]()}palco(t){let e=this.fase,i=e.L,s=this.px=e.marco.x+3.4,r=this.ui.cfg.modo==="solo"?this.ui.cfg.um:-1;for(let a of[i.barris,i.bichos,i.perigos,i.caixas,i.bandeiras])for(let o of a)o.fora=o.ok=!0,o.m.visible=!1;i.itens.forEach(a=>{a.ok=!0,a.m&&(a.m.visible=!1),a.nev&&(a.nev.visible=!1)}),e.js.forEach((a,o)=>{a.x=t===void 0?r<0?s-.7+o*1.4:o===r?s:s-90:o===t?s:s-90,a.z=1.9,a.y=e.solo(a.x)??0}),this.edita=t}cansou(){let t=+Save.d.opt.limit;return t>0&&this.jogado>t*60}async comecar(t=this.atual){if(this.cansou()){this.ui.descanso();return}let e=this.estado==="pausa"||this.ui.qual==="resultado"&&t===this.atual;this.atual=t,this.limpaTela(),this.ui.el.innerHTML=`<section class="tela espera"><p>${LEVELS[t].nome}</p></section>`,await es(40);let i=this.cfg(),s=i.quem;await this.nova(i,t),Inp.solo=s.length>1?-1:s[0],this.toque.monta(s,Save.d.diff),this.pausaPor=null,Save.d.intro?this.vai(!e):this.conta(s.length>1?HISTORIA:HISTORIA_SO,()=>{Save.d.intro=!0,Save.put(),this.vai(!0)})}conta(t,e){this.roteiro={lista:t,fim:e},this.cena=0,this.estado="historia",this.camera.solta(),this.ui.historia(t,0)}proxCena(t){let e=this.roteiro;t||++this.cena>=e.lista.length?(Voz.stop(),e.fim()):this.ui.historia(e.lista,this.cena)}vai(t){let e=this.fase,i=e.def;this.estado="jogo",this.ui.fecha(),this.ui.hud(e),Snd.play(i.som),Snd.clima(0),Snd.ambiente(),Voz.say(i.nome+". "+i.frase),this.camera.solta(),t&&!Save.d.opt.calmo?(e.comecaIntro(),this.ui.pulaIntro(!0)):(this.camera.segue(e.js,1,!0),this.ui.aviso(i.nome))}fimIntro(){this.fase.fimIntro(),this.ui.pulaIntro(!1),this.ui.aviso(this.fase.def.nome),Inp.clear()}pausar(t){if(t&&(this.estado==="jogo"||this.estado==="livre"))this.antes=this.estado,this.estado="pausa",Voz.stop(),this.mem=$("#ui > .mem, #ui > .mini, #ui > .saber"),this.mem&&this.mem.remove(),this.ui.pausa(this.antes==="livre");else if(!t&&this.estado==="pausa"&&(this.estado=this.antes,this.ui.fecha(),this.mem)){this.ui.el.append(this.mem),this.ui.open=!this.mini;let e=this.mem.querySelector("button");e&&!this.mini&&e.focus(),this.mem=null}}async meio(t){let e=await fc(this,t.def.minis[0],t.cfg);t===this.fase&&(this.soma(t,e),this.volta(t))}volta(t){this.toque.monta(t.cfg.quem,Save.d.diff),this.ui.open=!1,Inp.clear(),this.ui.hud(t)}soma(t,e){t.js.forEach(i=>{i.pontos+=e.pts[t.cfg.quem.indexOf(i.i)]})}async chegou(t){Snd.play("menu");let e=t.def.minis,i=await fc(this,e[e.length-1],t.cfg);if(t===this.fase){if(this.soma(t,i),Save.d.opt.saber!==!1){let s=await hu(this,t.def.id,t.cfg);if(t!==this.fase)return;this.soma(t,s),t.saber=s;let r=Save.d.saber,a=s.certas;r[t.def.id]=Math.max(r[t.def.id]||0,a),t.js.forEach(o=>{o.conchas+=a*2})}this.toque.monta(t.cfg.quem,Save.d.diff),this.camera.solta(),t.premio(),this.ui.semHud(),this.premiar(t)}}premiar(t){let e=Save.d,i=t.def.id,s=LEVELS.indexOf(t.def),r=[];if(i==="centro")for(let l of["centro","casario"])Save.sticker(l)&&r.push(l);r.push(...t.figs);let a=1+((t.feitos||0)>=t.total*.7?1:0)+(t.js.reduce((l,c)=>l+c.ouro,0)>=t.dourados?1:0);if(e.stars[i]=Math.max(e.stars[i]||0,a),e.vezes[i]=(e.vezes[i]||0)+1,e.shells+=t.js.reduce((l,c)=>l+c.conchas,0),t.cfg.modo==="coop"&&e.coop++,t.cfg.modo==="comp"){let[l,c]=t.js;l.pontos!==c.pontos&&e.wins[l.pontos>c.pontos?0:1]++}Save.put(),Voz.say(`${t.js.length>1?"Voc\xEAs conseguiram":"Voc\xEA conseguiu"} o ${ORDEM[s]} cristal de luz!`);let o=()=>{t===this.fase&&(this.estado="jogo",this.ui.resultado({fase:t,est:a,figs:r,n:s}))};setTimeout(()=>{t!==this.fase||t.estado!=="premio"||(i==="farol"?(t.dona.visible=!0,t.dona.humor(!0),t.dona.position.set(t.marco.x-3.7,t.marco.y+3.9,-1),t.dona.scale.setScalar(.42),e.end=!0,Save.put(),this.conta(FINAL,o)):o())},4600)}async brincar(t){let e=this.cfg();Voz.stop(),this.estado="livre",this.ui.fecha(),Inp.solo=e.quem.length>1?-1:e.quem[0];let i=t.startsWith("q-"),s=i?await hu(this,t.slice(2),e):await fc(this,t,e);if(this.estado==="livre"){if(i){let r=t.slice(2);Save.d.saber[r]=Math.max(Save.d.saber[r]||0,s.certas)}Save.d.shells+=i?s.certas*2:Math.round(s.pts.reduce((r,a)=>r+a,0)/s.pts.length/3),Save.put(),Inp.solo=-1,this.estado="menu",Snd.play("menu"),this.ui.brincadeiras()}}quadro(t){let e=(t-this.ult)/1e3,i=Math.min(.1,Math.max(0,e));if(this.ult=t,!this.fase)return;this.t+=i;let s=this.estado==="jogo",r=s||this.estado==="livre",a=this.fase;this.gelo>0&&(this.gelo-=i);let o=this.gelo>0&&a.estado==="jogo"&&!this.mini;this.acum=o?0:(this.acum||0)+i;let l=0;for(Inp.pause&&(Inp.pause=!1,this.pausar(r));this.acum>=xc;)if(this.acum-=xc,Inp.read(),n_(),Inp.start&&this.pausar(this.estado==="jogo"||this.estado==="livre"),this.ui.navega(),this.mini?(this.estado==="jogo"||this.estado==="livre")&&this.mini.passo(xc):a.estado==="intro"?s&&Inp.now.some((c,h)=>Inp.act(h)||Inp.hit(h,"b"))&&this.fimIntro():this.estado!=="pausa"&&this.estado!=="historia"&&this.fase&&a.passo(xc),++l>6||a!==this.fase){this.acum=0;break}r&&(this.jogado+=i),!(a!==this.fase||!this.fase)&&(this.mini?this.estado!=="pausa"&&this.mini.desenha():(this.desenha(this.estado==="pausa"?0:o?1e-4:i),this.motor.ritmo(e)),this.toque.mostra(r&&this.estado!=="pausa"&&(this.mini?!0:a.estado==="jogo"&&!this.ui.open)))}desenha(t){let e=this.fase,i=this.camera,s=this.motor.cam.aspect,r=this.estado==="pausa"?this.antes:this.estado;if(e.atualiza3D(t),r==="menu"||r==="livre")if(this.edita!==void 0){let c=e.js[this.edita],h=alturaDe(perfil(this.edita).idade),u=s<1;i.x=c.x,i.plano(c.x+(u?.1:1.3*s/1.9),c.y+(u?h*2-2.3:.95),u?11.1:5.9,c.x+(u?0:1.3*s/1.9),c.y+(u?h*2-2.6:.84),1.9,t||.016,5)}else{let c=s<1,h=this.ui.qual==="inicio",u=e.marco.y,f=this.px,m=Math.sin(this.t*.2)*.35;i.x=f,h&&!c?i.plano(f-5.2+m,u+1.3,12.2,f-5.2,u+4.35,0,t||.016,2.5):h?i.plano(f-1.9+m,u+1.4,18.5,f-1.9,u+3.3,0,t||.016,2.5):i.plano(f+m,u+2.1,c?11.4:7.6,f,u+(c?.6:1.25),0,t||.016,2.5)}else if(r==="historia"&&e.estado!=="premio"){let c=e.L.pontos,h=[c[3],c[7],c[1]][this.cena||0]||c[0];i.x=h.x,i.plano(h.x+Math.sin(this.t*.25)*3,h.y+4,15,h.x,h.y+3.4,-5,t||.016,1.3)}else e.estado==="intro"?e.intro3D(t)&&this.fimIntro():t&&e.camera3D(t);let a=r==="menu"&&this.edita===void 0&&this.ui.qual==="inicio"?48:32,o=this.motor.cam;o.fov!==a&&(o.fov=Math.abs(o.fov-a)<.1?a:o.fov+(a-o.fov)*Math.min(1,(t||.016)*4),o.updateProjectionMatrix());let l=this.motor.r.domElement.height/2/Math.tan(this.motor.cam.fov*Math.PI/360);this.part.update(t),this.ar.ga.visible=e.estado!=="intro",this.ar.update(this.t,i.x,i.y||0,e.estado==="menu"?1:e.limpo,l),this.ceu.material.uniforms.uT.value=this.t,this.ceu.position.copy(this.motor.cam.position),this.lagoa.update(this.t,i.x),this.part.m.material.uniforms.uE.value=l,this.motor.foco(i.x,this.estado==="jogo"?i.y-2:0),this.motor.desenha(t||.016)}},du=window.JOGO=new fu;window.THREE_REV="188";du.inicia().catch(n=>{console.error(n),window.ABERTURA.falhou(n)});document.addEventListener("visibilitychange",()=>{document.hidden?(du.ui&&du.pausar(!0),Voz.stop(),Snd.ac&&Snd.ac.suspend()):Snd.ac&&Snd.ac.resume()});"serviceWorker"in navigator&&/^https?:$/.test(location.protocol)&&window.PWA&&navigator.serviceWorker.register("sw.js").catch(()=>{});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
