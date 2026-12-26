/* ArchitMind Modeler — three.js (MIT) inclus. Source : modeler/src */
var _l="170";var _u=0,tc=1,yu=2;var dh=1,yl=2,Pn=3,fn=0,Oe=1,je=2,Jn=0,Hi=1,ec=2,nc=3,ic=4,bu=5,fi=100,Mu=101,Su=102,Eu=103,wu=104,Tu=200,Au=201,Ru=202,Cu=203,ia=204,sa=205,Pu=206,Iu=207,Lu=208,Du=209,Uu=210,Nu=211,Fu=212,Ou=213,Bu=214,ra=0,oa=1,aa=2,Yi=3,la=4,ca=5,ha=6,ua=7,fh=0,zu=1,ku=2,Kn=0,Vu=1,Hu=2,Gu=3,Wu=4,Xu=5,Yu=6,bl=7;var ph=300,qi=301,$i=302,da=303,fa=304,Vr=306,bs=1e3,gi=1001,pa=1002,dn=1003,qu=1004;var ks=1005;var _n=1006,Ao=1007;var xi=1008;var Un=1009,mh=1010,gh=1011,Ms=1012,Ml=1013,vi=1014,In=1015,Ls=1016,Sl=1017,El=1018,Zi=1020,xh=35902,vh=1021,_h=1022,hn=1023,yh=1024,bh=1025,Gi=1026,Ji=1027,Mh=1028,wl=1029,Sh=1030,Tl=1031;var Al=1033,dr=33776,fr=33777,pr=33778,mr=33779,ma=35840,ga=35841,xa=35842,va=35843,_a=36196,ya=37492,ba=37496,Ma=37808,Sa=37809,Ea=37810,wa=37811,Ta=37812,Aa=37813,Ra=37814,Ca=37815,Pa=37816,Ia=37817,La=37818,Da=37819,Ua=37820,Na=37821,gr=36492,Fa=36494,Oa=36495,Eh=36283,Ba=36284,za=36285,ka=36286;var xr=2300,Va=2301,Ro=2302,sc=2400,rc=2401,oc=2402;var $u=3200,Zu=3201;var wh=0,Ju=1,Zn="",Fe="srgb",ns="srgb-linear",Hr="linear",ne="srgb";var wi=7680;var ac=519,Ku=512,ju=513,Qu=514,Th=515,td=516,ed=517,nd=518,id=519,lc=35044;var cc="300 es",Ln=2e3,vr=2001,jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hc=1234567,vs=Math.PI/180,Ss=180/Math.PI;function is(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function Ve(i,t,e){return Math.max(t,Math.min(e,i))}function Rl(i,t){return(i%t+t)%t}function sd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function rd(i,t,e){return i!==t?(e-i)/(t-i):0}function _s(i,t,e){return(1-e)*i+e*t}function od(i,t,e,n){return _s(i,t,1-Math.exp(-e*n))}function ad(i,t=1){return t-Math.abs(Rl(i,t*2)-t)}function ld(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function cd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function hd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ud(i,t){return i+Math.random()*(t-i)}function dd(i){return i*(.5-Math.random())}function fd(i){i!==void 0&&(hc=i);let t=hc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function pd(i){return i*vs}function md(i){return i*Ss}function gd(i){return(i&i-1)===0&&i!==0}function xd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function vd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function _d(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ze(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ss={DEG2RAD:vs,RAD2DEG:Ss,generateUUID:is,clamp:Ve,euclideanModulo:Rl,mapLinear:sd,inverseLerp:rd,lerp:_s,damp:od,pingpong:ad,smoothstep:ld,smootherstep:cd,randInt:hd,randFloat:ud,randFloatSpread:dd,seededRandom:fd,degToRad:pd,radToDeg:md,isPowerOfTwo:gd,ceilPowerOfTwo:xd,floorPowerOfTwo:vd,setQuaternionFromProperEuler:_d,normalize:ze,denormalize:zi},Xt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],x=s[0],m=s[3],f=s[6],b=s[1],_=s[4],v=s[7],C=s[2],E=s[5],R=s[8];return r[0]=o*x+a*b+l*C,r[3]=o*m+a*_+l*E,r[6]=o*f+a*v+l*R,r[1]=c*x+h*b+u*C,r[4]=c*m+h*_+u*E,r[7]=c*f+h*v+u*R,r[2]=d*x+p*b+g*C,r[5]=d*m+p*_+g*E,r[8]=d*f+p*v+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,g=e*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Co.makeScale(t,e)),this}rotate(t){return this.premultiply(Co.makeRotation(-t)),this}translate(t,e){return this.premultiply(Co.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Co=new Vt;function Ah(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function _r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yd(){let i=_r("canvas");return i.style.display="block",i}var uc={};function gs(i){i in uc||(uc[i]=!0,console.warn(i))}function bd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Md(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Sd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var $t={enabled:!0,workingColorSpace:ns,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ne&&(i.r=Dn(i.r),i.g=Dn(i.g),i.b=Dn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ne&&(i.r=Wi(i.r),i.g=Wi(i.g),i.b=Wi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Zn?Hr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Dn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var dc=[.64,.33,.3,.6,.15,.06],fc=[.2126,.7152,.0722],pc=[.3127,.329],mc=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gc=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);$t.define({[ns]:{primaries:dc,whitePoint:pc,transfer:Hr,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:fc,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:dc,whitePoint:pc,transfer:ne,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:fc,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}});var Ti,Ha=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ti===void 0&&(Ti=_r("canvas")),Ti.width=t.width,Ti.height=t.height;let n=Ti.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ti}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_r("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Dn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Dn(e[n]/255)*255):e[n]=Dn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ed=0,yr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=is(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Po(s[o].image)):r.push(Po(s[o]))}else r=Po(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Po(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ha.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wd=0,$e=class i extends jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=gi,s=gi,r=_n,o=xi,a=hn,l=Un,c=i.DEFAULT_ANISOTROPY,h=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=is(),this.name="",this.source=new yr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bs:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case pa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bs:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case pa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=ph;$e.DEFAULT_ANISOTROPY=1;var ve=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(p+1)/2,C=(f+1)/2,E=(h+d)/4,R=(u+x)/4,N=(g+m)/4;return _>v&&_>C?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=R/n):v>C?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=N/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=R/r,s=N/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-x)/b,this.z=(d-h)/b,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ga=class extends jn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new $e(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new yr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends Ga{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},br=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wa=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==p||h!==g){let m=1-a,f=l*d+c*p+h*g+u*x,b=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){let C=Math.sqrt(_),E=Math.atan2(C,f*b);m=Math.sin(m*E)/C,a=Math.sin(a*E)/C}let v=a*b;if(l=l*m+d*v,c=c*m+p*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*p-c*d,t[e+1]=l*g+h*d+c*u-a*p,t[e+2]=c*g+h*p+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Io.copy(this).projectOnVector(t),this.sub(Io)}reflect(t){return this.sub(Io.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Io=new D,xc=new pn,Fn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(an.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(an.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=an.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,an):an.fromBufferAttribute(r,o),an.applyMatrix4(t.matrixWorld),this.expandByPoint(an);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vs.copy(n.boundingBox)),Vs.applyMatrix4(t.matrixWorld),this.union(Vs)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,an),an.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(us),Hs.subVectors(this.max,us),Ai.subVectors(t.a,us),Ri.subVectors(t.b,us),Ci.subVectors(t.c,us),Gn.subVectors(Ri,Ai),Wn.subVectors(Ci,Ri),oi.subVectors(Ai,Ci);let e=[0,-Gn.z,Gn.y,0,-Wn.z,Wn.y,0,-oi.z,oi.y,Gn.z,0,-Gn.x,Wn.z,0,-Wn.x,oi.z,0,-oi.x,-Gn.y,Gn.x,0,-Wn.y,Wn.x,0,-oi.y,oi.x,0];return!Lo(e,Ai,Ri,Ci,Hs)||(e=[1,0,0,0,1,0,0,0,1],!Lo(e,Ai,Ri,Ci,Hs))?!1:(Gs.crossVectors(Gn,Wn),e=[Gs.x,Gs.y,Gs.z],Lo(e,Ai,Ri,Ci,Hs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,an).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(an).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},wn=[new D,new D,new D,new D,new D,new D,new D,new D],an=new D,Vs=new Fn,Ai=new D,Ri=new D,Ci=new D,Gn=new D,Wn=new D,oi=new D,us=new D,Hs=new D,Gs=new D,ai=new D;function Lo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ai.fromArray(i,r);let a=s.x*Math.abs(ai.x)+s.y*Math.abs(ai.y)+s.z*Math.abs(ai.z),l=t.dot(ai),c=e.dot(ai),h=n.dot(ai);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Td=new Fn,ds=new D,Do=new D,Qn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Td.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ds.subVectors(t,this.center);let e=ds.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ds,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Do.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ds.copy(t.center).add(Do)),this.expandByPoint(ds.copy(t.center).sub(Do))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Tn=new D,Uo=new D,Ws=new D,Xn=new D,No=new D,Xs=new D,Fo=new D,Es=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Tn.copy(this.origin).addScaledVector(this.direction,e),Tn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Uo.copy(t).add(e).multiplyScalar(.5),Ws.copy(e).sub(t).normalize(),Xn.copy(this.origin).sub(Uo);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ws),a=Xn.dot(this.direction),l=-Xn.dot(Ws),c=Xn.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Uo).addScaledVector(Ws,d),p}intersectSphere(t,e){Tn.subVectors(t.center,this.origin);let n=Tn.dot(this.direction),s=Tn.dot(Tn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Tn)!==null}intersectTriangle(t,e,n,s,r){No.subVectors(e,t),Xs.subVectors(n,t),Fo.crossVectors(No,Xs);let o=this.direction.dot(Fo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xn.subVectors(this.origin,t);let l=a*this.direction.dot(Xs.crossVectors(Xn,Xs));if(l<0)return null;let c=a*this.direction.dot(No.cross(Xn));if(c<0||l+c>o)return null;let h=-a*Xn.dot(Fo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ce=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,d,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,p,g,x,m)}set(t,e,n,s,r,o,a,l,c,h,u,d,p,g,x,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Pi.setFromMatrixColumn(t,0).length(),r=1/Pi.setFromMatrixColumn(t,1).length(),o=1/Pi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,p=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ad,t,Rd)}lookAt(t,e,n){let s=this.elements;return Ye.subVectors(t,e),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),Yn.crossVectors(n,Ye),Yn.lengthSq()===0&&(Math.abs(n.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),Yn.crossVectors(n,Ye)),Yn.normalize(),Ys.crossVectors(Ye,Yn),s[0]=Yn.x,s[4]=Ys.x,s[8]=Ye.x,s[1]=Yn.y,s[5]=Ys.y,s[9]=Ye.y,s[2]=Yn.z,s[6]=Ys.z,s[10]=Ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],b=n[3],_=n[7],v=n[11],C=n[15],E=s[0],R=s[4],N=s[8],w=s[12],M=s[1],T=s[5],O=s[9],P=s[13],k=s[2],q=s[6],W=s[10],nt=s[14],V=s[3],J=s[7],et=s[11],at=s[15];return r[0]=o*E+a*M+l*k+c*V,r[4]=o*R+a*T+l*q+c*J,r[8]=o*N+a*O+l*W+c*et,r[12]=o*w+a*P+l*nt+c*at,r[1]=h*E+u*M+d*k+p*V,r[5]=h*R+u*T+d*q+p*J,r[9]=h*N+u*O+d*W+p*et,r[13]=h*w+u*P+d*nt+p*at,r[2]=g*E+x*M+m*k+f*V,r[6]=g*R+x*T+m*q+f*J,r[10]=g*N+x*O+m*W+f*et,r[14]=g*w+x*P+m*nt+f*at,r[3]=b*E+_*M+v*k+C*V,r[7]=b*R+_*T+v*q+C*J,r[11]=b*N+_*O+v*W+C*et,r[15]=b*w+_*P+v*nt+C*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],x=t[7],m=t[11],f=t[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*p-n*l*p)+x*(+e*l*p-e*c*d+r*o*d-s*o*p+s*c*h-r*l*h)+m*(+e*c*u-e*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+f*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],x=t[13],m=t[14],f=t[15],b=u*m*c-x*d*c+x*l*p-a*m*p-u*l*f+a*d*f,_=g*d*c-h*m*c-g*l*p+o*m*p+h*l*f-o*d*f,v=h*x*c-g*u*c+g*a*p-o*x*p-h*a*f+o*u*f,C=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,E=e*b+n*_+s*v+r*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return t[0]=b*R,t[1]=(x*d*r-u*m*r-x*s*p+n*m*p+u*s*f-n*d*f)*R,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*f+n*l*f)*R,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*p-n*l*p)*R,t[4]=_*R,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*f+e*d*f)*R,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*f-e*l*f)*R,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*p+e*l*p)*R,t[8]=v*R,t[9]=(g*u*r-h*x*r-g*n*p+e*x*p+h*n*f-e*u*f)*R,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*f+e*a*f)*R,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*p-e*a*p)*R,t[12]=C*R,t[13]=(h*x*s-g*u*s+g*n*d-e*x*d-h*n*m+e*u*m)*R,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*R,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,g=r*u,x=o*h,m=o*u,f=a*u,b=l*c,_=l*h,v=l*u,C=n.x,E=n.y,R=n.z;return s[0]=(1-(x+f))*C,s[1]=(p+v)*C,s[2]=(g-_)*C,s[3]=0,s[4]=(p-v)*E,s[5]=(1-(d+f))*E,s[6]=(m+b)*E,s[7]=0,s[8]=(g+_)*R,s[9]=(m-b)*R,s[10]=(1-(d+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Pi.set(s[0],s[1],s[2]).length(),o=Pi.set(s[4],s[5],s[6]).length(),a=Pi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ln.copy(this);let c=1/r,h=1/o,u=1/a;return ln.elements[0]*=c,ln.elements[1]*=c,ln.elements[2]*=c,ln.elements[4]*=h,ln.elements[5]*=h,ln.elements[6]*=h,ln.elements[8]*=u,ln.elements[9]*=u,ln.elements[10]*=u,e.setFromRotationMatrix(ln),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ln){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,g;if(a===Ln)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===vr)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ln){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*c,p=(n+s)*h,g,x;if(a===Ln)g=(o+r)*u,x=-2*u;else if(a===vr)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Pi=new D,ln=new ce,Ad=new D(0,0,0),Rd=new D(1,1,1),Yn=new D,Ys=new D,Ye=new D,vc=new ce,_c=new pn,yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _c.setFromEuler(this),this.setFromQuaternion(_c,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var ws=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Cd=0,yc=new D,Ii=new pn,An=new ce,qs=new D,fs=new D,Pd=new D,Id=new pn,bc=new D(1,0,0),Mc=new D(0,1,0),Sc=new D(0,0,1),Ec={type:"added"},Ld={type:"removed"},Li={type:"childadded",child:null},Oo={type:"childremoved",child:null},Pe=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new yn,n=new pn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new Vt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.premultiply(Ii),this}rotateX(t){return this.rotateOnAxis(bc,t)}rotateY(t){return this.rotateOnAxis(Mc,t)}rotateZ(t){return this.rotateOnAxis(Sc,t)}translateOnAxis(t,e){return yc.copy(t).applyQuaternion(this.quaternion),this.position.add(yc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bc,t)}translateY(t){return this.translateOnAxis(Mc,t)}translateZ(t){return this.translateOnAxis(Sc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qs.copy(t):qs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(fs,qs,this.up):An.lookAt(qs,fs,this.up),this.quaternion.setFromRotationMatrix(An),s&&(An.extractRotation(s.matrixWorld),Ii.setFromRotationMatrix(An),this.quaternion.premultiply(Ii.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ec),Li.child=t,this.dispatchEvent(Li),Li.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ld),Oo.child=t,this.dispatchEvent(Oo),Oo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),An.multiply(t.parent.matrixWorld)),t.applyMatrix4(An),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ec),Li.child=t,this.dispatchEvent(Li),Li.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,t,Pd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,Id,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Pe.DEFAULT_UP=new D(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var cn=new D,Rn=new D,Bo=new D,Cn=new D,Di=new D,Ui=new D,wc=new D,zo=new D,ko=new D,Vo=new D,Ho=new ve,Go=new ve,Wo=new ve,pi=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),cn.subVectors(t,e),s.cross(cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){cn.subVectors(s,e),Rn.subVectors(n,e),Bo.subVectors(t,e);let o=cn.dot(cn),a=cn.dot(Rn),l=cn.dot(Bo),c=Rn.dot(Rn),h=Rn.dot(Bo),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Cn.x),l.addScaledVector(o,Cn.y),l.addScaledVector(a,Cn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ho.setScalar(0),Go.setScalar(0),Wo.setScalar(0),Ho.fromBufferAttribute(t,e),Go.fromBufferAttribute(t,n),Wo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ho,r.x),o.addScaledVector(Go,r.y),o.addScaledVector(Wo,r.z),o}static isFrontFacing(t,e,n,s){return cn.subVectors(n,e),Rn.subVectors(t,e),cn.cross(Rn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return cn.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),cn.cross(Rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Di.subVectors(s,n),Ui.subVectors(r,n),zo.subVectors(t,n);let l=Di.dot(zo),c=Ui.dot(zo);if(l<=0&&c<=0)return e.copy(n);ko.subVectors(t,s);let h=Di.dot(ko),u=Ui.dot(ko);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Di,o);Vo.subVectors(t,r);let p=Di.dot(Vo),g=Ui.dot(Vo);if(g>=0&&p<=g)return e.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ui,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return wc.subVectors(r,s),a=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(wc,a);let f=1/(m+x+d);return o=x*f,a=d*f,e.copy(n).addScaledVector(Di,o).addScaledVector(Ui,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},$s={h:0,s:0,l:0};function Xo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=$t.workingColorSpace){if(t=Rl(t,1),e=Ve(e,0,1),n=Ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Xo(o,r,t+1/3),this.g=Xo(o,r,t),this.b=Xo(o,r,t-1/3)}return $t.toWorkingColorSpace(this,s),this}setStyle(t,e=Fe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let n=Rh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Dn(t.r),this.g=Dn(t.g),this.b=Dn(t.b),this}copyLinearToSRGB(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return $t.fromWorkingColorSpace(Ne.copy(this),t),Math.round(Ve(Ne.r*255,0,255))*65536+Math.round(Ve(Ne.g*255,0,255))*256+Math.round(Ve(Ne.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.fromWorkingColorSpace(Ne.copy(this),e);let n=Ne.r,s=Ne.g,r=Ne.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.fromWorkingColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=Fe){$t.fromWorkingColorSpace(Ne.copy(this),t);let e=Ne.r,n=Ne.g,s=Ne.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(qn),this.setHSL(qn.h+t,qn.s+e,qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qn),t.getHSL($s);let n=_s(qn.h,$s.h,e),s=_s(qn.s,$s.s,e),r=_s(qn.l,$s.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ne=new Ot;Ot.NAMES=Rh;var Dd=0,On=class extends jn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=is(),this.name="",this.blending=Hi,this.side=fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ia,this.blendDst=sa,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ac,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wi,this.stencilZFail=wi,this.stencilZPass=wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(n.blending=this.blending),this.side!==fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ia&&(n.blendSrc=this.blendSrc),this.blendDst!==sa&&(n.blendDst=this.blendDst),this.blendEquation!==fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ac&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ti=class extends On{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Me=new D,Zs=new Xt,Qe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=lc,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zs.fromBufferAttribute(this,e),Zs.applyMatrix3(t),this.setXY(e,Zs.x,Zs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=zi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=zi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=zi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=zi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=zi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array),r=ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==lc&&(t.usage=this.usage),t}};var Mr=class extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Sr=class extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ue=class extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ud=0,Ke=new ce,Yo=new Pe,Ni=new D,qe=new Fn,ps=new Fn,Ae=new D,de=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ah(t)?Sr:Mr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ke.makeRotationFromQuaternion(t),this.applyMatrix4(Ke),this}rotateX(t){return Ke.makeRotationX(t),this.applyMatrix4(Ke),this}rotateY(t){return Ke.makeRotationY(t),this.applyMatrix4(Ke),this}rotateZ(t){return Ke.makeRotationZ(t),this.applyMatrix4(Ke),this}translate(t,e,n){return Ke.makeTranslation(t,e,n),this.applyMatrix4(Ke),this}scale(t,e,n){return Ke.makeScale(t,e,n),this.applyMatrix4(Ke),this}lookAt(t){return Yo.lookAt(t),Yo.updateMatrix(),this.applyMatrix4(Yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ni).negate(),this.translate(Ni.x,Ni.y,Ni.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ue(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,qe.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,qe.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(qe.min),this.boundingBox.expandByPoint(qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(qe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ps.setFromBufferAttribute(a),this.morphTargetsRelative?(Ae.addVectors(qe.min,ps.min),qe.expandByPoint(Ae),Ae.addVectors(qe.max,ps.max),qe.expandByPoint(Ae)):(qe.expandByPoint(ps.min),qe.expandByPoint(ps.max))}qe.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ae.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ae));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ae.fromBufferAttribute(a,c),l&&(Ni.fromBufferAttribute(t,c),Ae.add(Ni)),s=Math.max(s,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let N=0;N<n.count;N++)a[N]=new D,l[N]=new D;let c=new D,h=new D,u=new D,d=new Xt,p=new Xt,g=new Xt,x=new D,m=new D;function f(N,w,M){c.fromBufferAttribute(n,N),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,N),p.fromBufferAttribute(r,w),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let T=1/(p.x*g.y-g.x*p.y);isFinite(T)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(T),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(T),a[N].add(x),a[w].add(x),a[M].add(x),l[N].add(m),l[w].add(m),l[M].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let N=0,w=b.length;N<w;++N){let M=b[N],T=M.start,O=M.count;for(let P=T,k=T+O;P<k;P+=3)f(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let _=new D,v=new D,C=new D,E=new D;function R(N){C.fromBufferAttribute(s,N),E.copy(C);let w=a[N];_.copy(w),_.sub(C.multiplyScalar(C.dot(w))).normalize(),v.crossVectors(E,w);let T=v.dot(l[N])<0?-1:1;o.setXYZW(N,_.x,_.y,_.z,T)}for(let N=0,w=b.length;N<w;++N){let M=b[N],T=M.start,O=M.count;for(let P=T,k=T+O;P<k;P+=3)R(t.getX(P+0)),R(t.getX(P+1)),R(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new Qe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tc=new ce,li=new Es,Js=new Qn,Ac=new D,Ks=new D,js=new D,Qs=new D,qo=new D,tr=new D,Rc=new D,er=new D,Ce=class extends Pe{constructor(t=new de,e=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){tr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(qo.fromBufferAttribute(u,t),o?tr.addScaledVector(qo,h):tr.addScaledVector(qo.sub(e),h))}e.add(tr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(r),li.copy(t.ray).recast(t.near),!(Js.containsPoint(li.origin)===!1&&(li.intersectSphere(Js,Ac)===null||li.origin.distanceToSquared(Ac)>(t.far-t.near)**2))&&(Tc.copy(r).invert(),li.copy(t.ray).applyMatrix4(Tc),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,li)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],b=Math.max(m.start,p.start),_=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,C=_;v<C;v+=3){let E=a.getX(v),R=a.getX(v+1),N=a.getX(v+2);s=nr(this,f,t,n,c,h,u,E,R,N),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let b=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);s=nr(this,o,t,n,c,h,u,b,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],b=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,C=_;v<C;v+=3){let E=v,R=v+1,N=v+2;s=nr(this,f,t,n,c,h,u,E,R,N),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let b=m,_=m+1,v=m+2;s=nr(this,o,t,n,c,h,u,b,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Nd(i,t,e,n,s,r,o,a){let l;if(t.side===Oe?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===fn,a),l===null)return null;er.copy(a),er.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(er);return c<e.near||c>e.far?null:{distance:c,point:er.clone(),object:i}}function nr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ks),i.getVertexPosition(l,js),i.getVertexPosition(c,Qs);let h=Nd(i,t,e,n,Ks,js,Qs,Rc);if(h){let u=new D;pi.getBarycoord(Rc,Ks,js,Qs,u),s&&(h.uv=pi.getInterpolatedAttribute(s,a,l,c,u,new Xt)),r&&(h.uv1=pi.getInterpolatedAttribute(r,a,l,c,u,new Xt)),o&&(h.normal=pi.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};pi.getNormal(Ks,js,Qs,d.normal),h.face=d,h.barycoord=u}return h}var Ts=class i extends de{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2));function g(x,m,f,b,_,v,C,E,R,N,w){let M=v/R,T=C/N,O=v/2,P=C/2,k=E/2,q=R+1,W=N+1,nt=0,V=0,J=new D;for(let et=0;et<W;et++){let at=et*T-P;for(let gt=0;gt<q;gt++){let L=gt*M-O;J[x]=L*b,J[m]=at*_,J[f]=k,c.push(J.x,J.y,J.z),J[x]=0,J[m]=0,J[f]=E>0?1:-1,h.push(J.x,J.y,J.z),u.push(gt/R),u.push(1-et/N),nt+=1}}for(let et=0;et<N;et++)for(let at=0;at<R;at++){let gt=d+at+q*et,L=d+at+q*(et+1),I=d+(at+1)+q*(et+1),H=d+(at+1)+q*et;l.push(gt,L,H),l.push(L,I,H),V+=6}a.addGroup(p,V,w),p+=V,d+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ki(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ke(i){let t={};for(let e=0;e<i.length;e++){let n=Ki(i[e]);for(let s in n)t[s]=n[s]}return t}function Fd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ch(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}var Od={clone:Ki,merge:ke},Bd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends On{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bd,this.fragmentShader=zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ki(t.uniforms),this.uniformsGroups=Fd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Er=class extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Ln}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$n=new D,Cc=new Xt,Pc=new Xt,He=class extends Er{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ss*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ss*2*Math.atan(Math.tan(vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($n.x,$n.y).multiplyScalar(-t/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($n.x,$n.y).multiplyScalar(-t/$n.z)}getViewSize(t,e){return this.getViewBounds(t,Cc,Pc),e.subVectors(Pc,Cc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Fi=-90,Oi=1,Xa=class extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new He(Fi,Oi,t,e);s.layers=this.layers,this.add(s);let r=new He(Fi,Oi,t,e);r.layers=this.layers,this.add(r);let o=new He(Fi,Oi,t,e);o.layers=this.layers,this.add(o);let a=new He(Fi,Oi,t,e);a.layers=this.layers,this.add(a);let l=new He(Fi,Oi,t,e);l.layers=this.layers,this.add(l);let c=new He(Fi,Oi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},wr=class extends $e{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:qi,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ya=class extends Nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new wr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:_n}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ts(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Oe,blending:Jn});r.uniforms.tEquirect.value=e;let o=new Ce(s,r),a=e.minFilter;return e.minFilter===xi&&(e.minFilter=_n),new Xa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},$o=new D,kd=new D,Vd=new Vt,Re=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=$o.subVectors(n,e).cross(kd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta($o),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Vd.getNormalMatrix(t),s=this.coplanarPoint($o).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ci=new Qn,ir=new D,As=class{constructor(t=new Re,e=new Re,n=new Re,s=new Re,r=new Re,o=new Re){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],x=s[10],m=s[11],f=s[12],b=s[13],_=s[14],v=s[15];if(n[0].setComponents(l-r,d-c,m-p,v-f).normalize(),n[1].setComponents(l+r,d+c,m+p,v+f).normalize(),n[2].setComponents(l+o,d+h,m+g,v+b).normalize(),n[3].setComponents(l-o,d-h,m-g,v-b).normalize(),n[4].setComponents(l-a,d-u,m-x,v-_).normalize(),e===Ln)n[5].setComponents(l+a,d+u,m+x,v+_).normalize();else if(e===vr)n[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(t){return ci.center.set(0,0,0),ci.radius=.7071067811865476,ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ir.x=s.normal.x>0?t.max.x:t.min.x,ir.y=s.normal.y>0?t.max.y:t.min.y,ir.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ir)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ph(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Hd(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var ji=class i extends de{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let b=f*d-o;for(let _=0;_<c;_++){let v=_*u-r;g.push(v,-b,0),x.push(0,0,1),m.push(_/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<a;b++){let _=b+c*f,v=b+c*(f+1),C=b+1+c*(f+1),E=b+1+c*f;p.push(_,v,E),p.push(v,C,E)}this.setIndex(p),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(x,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Gd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wd=`#ifdef USE_ALPHAHASH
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
#endif`,Xd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$d=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zd=`#ifdef USE_AOMAP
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
#endif`,Jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kd=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,jd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ef=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nf=`#ifdef USE_IRIDESCENCE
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
#endif`,sf=`#ifdef USE_BUMPMAP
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
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,ff=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,pf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,mf=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,gf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_f=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yf="gl_FragColor = linearToOutputTexel( gl_FragColor );",bf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Sf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ef=`#ifdef USE_ENVMAP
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
#endif`,wf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Af=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,If=`#ifdef USE_GRADIENTMAP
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
}`,Lf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Df=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nf=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Ff=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Of=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Hf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Gf=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Wf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$f=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qf=`#if defined( USE_POINTS_UV )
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
#endif`,tp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ep=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ip=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rp=`#ifdef USE_MORPHTARGETS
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
#endif`,op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ap=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,lp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,up=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dp=`#ifdef USE_NORMALMAP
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
#endif`,fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,_p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ep=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Tp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Rp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Cp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pp=`#ifdef USE_SKINNING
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
#endif`,Ip=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lp=`#ifdef USE_SKINNING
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
#endif`,Dp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Up=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Np=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Op=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Bp=`#ifdef USE_TRANSMISSION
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wp=`uniform sampler2D t2D;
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$p=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zp=`#include <common>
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
}`,Jp=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Kp=`#define DISTANCE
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
}`,jp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,em=`uniform float scale;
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
}`,nm=`uniform vec3 diffuse;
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
}`,im=`#include <common>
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
}`,sm=`uniform vec3 diffuse;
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
}`,rm=`#define LAMBERT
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
}`,om=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,am=`#define MATCAP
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
}`,lm=`#define MATCAP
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
}`,cm=`#define NORMAL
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
}`,hm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,um=`#define PHONG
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
}`,dm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,fm=`#define STANDARD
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
}`,pm=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,mm=`#define TOON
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
}`,gm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,xm=`uniform float size;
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
}`,vm=`uniform vec3 diffuse;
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
}`,_m=`#include <common>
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
}`,ym=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,bm=`uniform float rotation;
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
}`,Mm=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:Gd,alphahash_pars_fragment:Wd,alphamap_fragment:Xd,alphamap_pars_fragment:Yd,alphatest_fragment:qd,alphatest_pars_fragment:$d,aomap_fragment:Zd,aomap_pars_fragment:Jd,batching_pars_vertex:Kd,batching_vertex:jd,begin_vertex:Qd,beginnormal_vertex:tf,bsdfs:ef,iridescence_fragment:nf,bumpmap_pars_fragment:sf,clipping_planes_fragment:rf,clipping_planes_pars_fragment:of,clipping_planes_pars_vertex:af,clipping_planes_vertex:lf,color_fragment:cf,color_pars_fragment:hf,color_pars_vertex:uf,color_vertex:df,common:ff,cube_uv_reflection_fragment:pf,defaultnormal_vertex:mf,displacementmap_pars_vertex:gf,displacementmap_vertex:xf,emissivemap_fragment:vf,emissivemap_pars_fragment:_f,colorspace_fragment:yf,colorspace_pars_fragment:bf,envmap_fragment:Mf,envmap_common_pars_fragment:Sf,envmap_pars_fragment:Ef,envmap_pars_vertex:wf,envmap_physical_pars_fragment:Ff,envmap_vertex:Tf,fog_vertex:Af,fog_pars_vertex:Rf,fog_fragment:Cf,fog_pars_fragment:Pf,gradientmap_pars_fragment:If,lightmap_pars_fragment:Lf,lights_lambert_fragment:Df,lights_lambert_pars_fragment:Uf,lights_pars_begin:Nf,lights_toon_fragment:Of,lights_toon_pars_fragment:Bf,lights_phong_fragment:zf,lights_phong_pars_fragment:kf,lights_physical_fragment:Vf,lights_physical_pars_fragment:Hf,lights_fragment_begin:Gf,lights_fragment_maps:Wf,lights_fragment_end:Xf,logdepthbuf_fragment:Yf,logdepthbuf_pars_fragment:qf,logdepthbuf_pars_vertex:$f,logdepthbuf_vertex:Zf,map_fragment:Jf,map_pars_fragment:Kf,map_particle_fragment:jf,map_particle_pars_fragment:Qf,metalnessmap_fragment:tp,metalnessmap_pars_fragment:ep,morphinstance_vertex:np,morphcolor_vertex:ip,morphnormal_vertex:sp,morphtarget_pars_vertex:rp,morphtarget_vertex:op,normal_fragment_begin:ap,normal_fragment_maps:lp,normal_pars_fragment:cp,normal_pars_vertex:hp,normal_vertex:up,normalmap_pars_fragment:dp,clearcoat_normal_fragment_begin:fp,clearcoat_normal_fragment_maps:pp,clearcoat_pars_fragment:mp,iridescence_pars_fragment:gp,opaque_fragment:xp,packing:vp,premultiplied_alpha_fragment:_p,project_vertex:yp,dithering_fragment:bp,dithering_pars_fragment:Mp,roughnessmap_fragment:Sp,roughnessmap_pars_fragment:Ep,shadowmap_pars_fragment:wp,shadowmap_pars_vertex:Tp,shadowmap_vertex:Ap,shadowmask_pars_fragment:Rp,skinbase_vertex:Cp,skinning_pars_vertex:Pp,skinning_vertex:Ip,skinnormal_vertex:Lp,specularmap_fragment:Dp,specularmap_pars_fragment:Up,tonemapping_fragment:Np,tonemapping_pars_fragment:Fp,transmission_fragment:Op,transmission_pars_fragment:Bp,uv_pars_fragment:zp,uv_pars_vertex:kp,uv_vertex:Vp,worldpos_vertex:Hp,background_vert:Gp,background_frag:Wp,backgroundCube_vert:Xp,backgroundCube_frag:Yp,cube_vert:qp,cube_frag:$p,depth_vert:Zp,depth_frag:Jp,distanceRGBA_vert:Kp,distanceRGBA_frag:jp,equirect_vert:Qp,equirect_frag:tm,linedashed_vert:em,linedashed_frag:nm,meshbasic_vert:im,meshbasic_frag:sm,meshlambert_vert:rm,meshlambert_frag:om,meshmatcap_vert:am,meshmatcap_frag:lm,meshnormal_vert:cm,meshnormal_frag:hm,meshphong_vert:um,meshphong_frag:dm,meshphysical_vert:fm,meshphysical_frag:pm,meshtoon_vert:mm,meshtoon_frag:gm,points_vert:xm,points_frag:vm,shadow_vert:_m,shadow_frag:ym,sprite_vert:bm,sprite_frag:Mm},ct={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},vn={basic:{uniforms:ke([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:ke([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:ke([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:ke([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:ke([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:ke([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:ke([ct.points,ct.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:ke([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:ke([ct.common,ct.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:ke([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:ke([ct.sprite,ct.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:ke([ct.common,ct.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:ke([ct.lights,ct.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};vn.physical={uniforms:ke([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var sr={r:0,b:0,g:0},hi=new yn,Sm=new ce;function Em(i,t,e,n,s,r,o){let a=new Ot(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?e:t).get(_)),_}function x(b){let _=!1,v=g(b);v===null?f(a,l):v&&v.isColor&&(f(v,1),_=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,_){let v=g(_);v&&(v.isCubeTexture||v.mapping===Vr)?(h===void 0&&(h=new Ce(new Ts(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:Ki(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:Oe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),hi.copy(_.backgroundRotation),hi.x*=-1,hi.y*=-1,hi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Sm.makeRotationFromEuler(hi)),h.material.toneMapped=$t.getTransfer(v.colorSpace)!==ne,(u!==v||d!==v.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,p=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ce(new ji(2,2),new bn({name:"BackgroundMaterial",uniforms:Ki(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=$t.getTransfer(v.colorSpace)!==ne,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,p=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function f(b,_){b.getRGB(sr,Ch(i)),n.buffers.color.setClear(sr.r,sr.g,sr.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),l=_,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,f(a,l)},render:x,addToRenderList:m}}function wm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(M,T,O,P,k){let q=!1,W=u(P,O,T);r!==W&&(r=W,c(r.object)),q=p(M,P,O,k),q&&g(M,P,O,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(M,T,O,P),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,T,O){let P=O.wireframe===!0,k=n[M.id];k===void 0&&(k={},n[M.id]=k);let q=k[T.id];q===void 0&&(q={},k[T.id]=q);let W=q[P];return W===void 0&&(W=d(l()),q[P]=W),W}function d(M){let T=[],O=[],P=[];for(let k=0;k<e;k++)T[k]=0,O[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:O,attributeDivisors:P,object:M,attributes:{},index:null}}function p(M,T,O,P){let k=r.attributes,q=T.attributes,W=0,nt=O.getAttributes();for(let V in nt)if(nt[V].location>=0){let et=k[V],at=q[V];if(at===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(at=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(at=M.instanceColor)),et===void 0||et.attribute!==at||at&&et.data!==at.data)return!0;W++}return r.attributesNum!==W||r.index!==P}function g(M,T,O,P){let k={},q=T.attributes,W=0,nt=O.getAttributes();for(let V in nt)if(nt[V].location>=0){let et=q[V];et===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(et=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(et=M.instanceColor));let at={};at.attribute=et,et&&et.data&&(at.data=et.data),k[V]=at,W++}r.attributes=k,r.attributesNum=W,r.index=P}function x(){let M=r.newAttributes;for(let T=0,O=M.length;T<O;T++)M[T]=0}function m(M){f(M,0)}function f(M,T){let O=r.newAttributes,P=r.enabledAttributes,k=r.attributeDivisors;O[M]=1,P[M]===0&&(i.enableVertexAttribArray(M),P[M]=1),k[M]!==T&&(i.vertexAttribDivisor(M,T),k[M]=T)}function b(){let M=r.newAttributes,T=r.enabledAttributes;for(let O=0,P=T.length;O<P;O++)T[O]!==M[O]&&(i.disableVertexAttribArray(O),T[O]=0)}function _(M,T,O,P,k,q,W){W===!0?i.vertexAttribIPointer(M,T,O,k,q):i.vertexAttribPointer(M,T,O,P,k,q)}function v(M,T,O,P){x();let k=P.attributes,q=O.getAttributes(),W=T.defaultAttributeValues;for(let nt in q){let V=q[nt];if(V.location>=0){let J=k[nt];if(J===void 0&&(nt==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),nt==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),J!==void 0){let et=J.normalized,at=J.itemSize,gt=t.get(J);if(gt===void 0)continue;let L=gt.buffer,I=gt.type,H=gt.bytesPerElement,K=I===i.INT||I===i.UNSIGNED_INT||J.gpuType===Ml;if(J.isInterleavedBufferAttribute){let Z=J.data,rt=Z.stride,lt=J.offset;if(Z.isInstancedInterleavedBuffer){for(let xt=0;xt<V.locationSize;xt++)f(V.location+xt,Z.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let xt=0;xt<V.locationSize;xt++)m(V.location+xt);i.bindBuffer(i.ARRAY_BUFFER,L);for(let xt=0;xt<V.locationSize;xt++)_(V.location+xt,at/V.locationSize,I,et,rt*H,(lt+at/V.locationSize*xt)*H,K)}else{if(J.isInstancedBufferAttribute){for(let Z=0;Z<V.locationSize;Z++)f(V.location+Z,J.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Z=0;Z<V.locationSize;Z++)m(V.location+Z);i.bindBuffer(i.ARRAY_BUFFER,L);for(let Z=0;Z<V.locationSize;Z++)_(V.location+Z,at/V.locationSize,I,et,at*H,at/V.locationSize*Z*H,K)}}else if(W!==void 0){let et=W[nt];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(V.location,et);break;case 3:i.vertexAttrib3fv(V.location,et);break;case 4:i.vertexAttrib4fv(V.location,et);break;default:i.vertexAttrib1fv(V.location,et)}}}}b()}function C(){N();for(let M in n){let T=n[M];for(let O in T){let P=T[O];for(let k in P)h(P[k].object),delete P[k];delete T[O]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let T=n[M.id];for(let O in T){let P=T[O];for(let k in P)h(P[k].object),delete P[k];delete T[O]}delete n[M.id]}function R(M){for(let T in n){let O=n[T];if(O[M.id]===void 0)continue;let P=O[M.id];for(let k in P)h(P[k].object),delete P[k];delete O[M.id]}}function N(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function Tm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function l(c,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Am(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==hn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let N=R===Ls&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Un&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==In&&!N)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:C,maxSamples:E}}function Rm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Re,a=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,_=b*4,v=f.clippingState||null;l.value=v,v=h(g,d,_,p);for(let C=0;C!==_;++C)v[C]=e[C];f.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let f=p+x*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<f)&&(m=new Float32Array(f));for(let _=0,v=p;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(b,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Cm(i){let t=new WeakMap;function e(o,a){return a===da?o.mapping=qi:a===fa&&(o.mapping=$i),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===da||a===fa)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ya(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Qi=class extends Er{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ki=4,Ic=[.125,.215,.35,.446,.526,.582],mi=20,Zo=new Qi,Lc=new Ot,Jo=null,Ko=0,jo=0,Qo=!1,di=(1+Math.sqrt(5))/2,Bi=1/di,Dc=[new D(-di,Bi,0),new D(di,Bi,0),new D(-Bi,0,di),new D(Bi,0,di),new D(0,di,-Bi),new D(0,di,Bi),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Tr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Jo=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),jo=this._renderer.getActiveMipmapLevel(),Qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Jo,Ko,jo),this._renderer.xr.enabled=Qo,t.scissorTest=!1,rr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qi||t.mapping===$i?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Jo=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),jo=this._renderer.getActiveMipmapLevel(),Qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:Ls,format:hn,colorSpace:ns,depthBuffer:!1},s=Uc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Pm(r)),this._blurMaterial=Im(r,t,e)}return s}_compileMaterial(t){let e=new Ce(this._lodPlanes[0],t);this._renderer.compile(e,Zo)}_sceneToCubeUV(t,e,n,s){let a=new He(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Lc),h.toneMapping=Kn,h.autoClear=!1;let p=new ti({name:"PMREM.Background",side:Oe,depthWrite:!1,depthTest:!1}),g=new Ce(new Ts,p),x=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(Lc),x=!0);for(let f=0;f<6;f++){let b=f%3;b===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):b===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));let _=this._cubeSize;rr(s,b*_,f>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===qi||t.mapping===$i;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;rr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Zo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Dc[(s-r-1)%Dc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ce(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*mi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):mi;m>mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${mi}`);let f=[],b=0;for(let R=0;R<mi;++R){let N=R/x,w=Math.exp(-N*N/2);f.push(w),R===0?b+=w:R<m&&(b+=2*w)}for(let R=0;R<f.length;R++)f[R]=f[R]/b;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let v=this._sizeLods[s],C=3*v*(s>_-ki?s-_+ki:0),E=4*(this._cubeSize-v);rr(e,C,E,3*v,2*v),l.setRenderTarget(e),l.render(u,Zo)}};function Pm(i){let t=[],e=[],n=[],s=i,r=i-ki+1+Ic.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ki?l=Ic[o-i+ki-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,f=1,b=new Float32Array(x*g*p),_=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let E=0;E<p;E++){let R=E%3*2/3-1,N=E>2?0:-1,w=[R,N,0,R+2/3,N,0,R+2/3,N+1,0,R,N,0,R+2/3,N+1,0,R,N+1,0];b.set(w,x*g*E),_.set(d,m*g*E);let M=[E,E,E,E,E,E];v.set(M,f*g*E)}let C=new de;C.setAttribute("position",new Qe(b,x)),C.setAttribute("uv",new Qe(_,m)),C.setAttribute("faceIndex",new Qe(v,f)),t.push(C),s>ki&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Uc(i,t,e){let n=new Nn(i,t,e);return n.texture.mapping=Vr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function rr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Im(i,t,e){let n=new Float32Array(mi),s=new D(0,1,0);return new bn({name:"SphericalGaussianBlur",defines:{n:mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Nc(){return new bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Fc(){return new bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Cl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Lm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===da||l===fa,h=l===qi||l===$i;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Tr(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Tr(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Dm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&gs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Um(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,f=x.length;m<f;m++)t.remove(x[m])}d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let x=p[g];for(let m=0,f=x.length;m<f;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let b=p.array;x=p.version;for(let _=0,v=b.length;_<v;_+=3){let C=b[_+0],E=b[_+1],R=b[_+2];d.push(C,E,E,R,R,C)}}else if(g!==void 0){let b=g.array;x=g.version;for(let _=0,v=b.length/3-1;_<v;_+=3){let C=_+0,E=_+1,R=_+2;d.push(C,E,E,R,R,C)}}else return;let m=new(Ah(d)?Sr:Mr)(d,1);m.version=x;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Nm(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*o),e.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*o,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function u(d,p,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,x,0,g);let f=0;for(let b=0;b<g;b++)f+=p[b]*x[b];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Fm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Om(i,t,e){let n=new WeakMap,s=new ve;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let w=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],_=0;p===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,C=1;v>t.maxTextureSize&&(C=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*C*4*u),R=new br(E,v,C,u);R.type=In,R.needsUpdate=!0;let N=_*4;for(let M=0;M<u;M++){let T=m[M],O=f[M],P=b[M],k=v*C*4*M;for(let q=0;q<T.count;q++){let W=q*N;p===!0&&(s.fromBufferAttribute(T,q),E[k+W+0]=s.x,E[k+W+1]=s.y,E[k+W+2]=s.z,E[k+W+3]=0),g===!0&&(s.fromBufferAttribute(O,q),E[k+W+4]=s.x,E[k+W+5]=s.y,E[k+W+6]=s.z,E[k+W+7]=0),x===!0&&(s.fromBufferAttribute(P,q),E[k+W+8]=s.x,E[k+W+9]=s.y,E[k+W+10]=s.z,E[k+W+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new Xt(v,C)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Bm(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Ar=class extends $e{constructor(t,e,n,s,r,o,a,l,c,h=Gi){if(h!==Gi&&h!==Ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Gi&&(n=vi),n===void 0&&h===Ji&&(n=Zi),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:dn,this.minFilter=l!==void 0?l:dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ih=new $e,Oc=new Ar(1,1),Lh=new br,Dh=new Wa,Uh=new wr,Bc=[],zc=[],kc=new Float32Array(16),Vc=new Float32Array(9),Hc=new Float32Array(4);function rs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Bc[s];if(r===void 0&&(r=new Float32Array(s),Bc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ee(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function we(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Gr(i,t){let e=zc[t];e===void 0&&(e=new Int32Array(t),zc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function zm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2fv(this.addr,t),we(e,t)}}function Vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;i.uniform3fv(this.addr,t),we(e,t)}}function Hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4fv(this.addr,t),we(e,t)}}function Gm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),we(e,t)}else{if(Ee(e,n))return;Hc.set(n),i.uniformMatrix2fv(this.addr,!1,Hc),we(e,n)}}function Wm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),we(e,t)}else{if(Ee(e,n))return;Vc.set(n),i.uniformMatrix3fv(this.addr,!1,Vc),we(e,n)}}function Xm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),we(e,t)}else{if(Ee(e,n))return;kc.set(n),i.uniformMatrix4fv(this.addr,!1,kc),we(e,n)}}function Ym(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2iv(this.addr,t),we(e,t)}}function $m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3iv(this.addr,t),we(e,t)}}function Zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4iv(this.addr,t),we(e,t)}}function Jm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2uiv(this.addr,t),we(e,t)}}function jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3uiv(this.addr,t),we(e,t)}}function Qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4uiv(this.addr,t),we(e,t)}}function tg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Oc.compareFunction=Th,r=Oc):r=Ih,e.setTexture2D(t||r,s)}function eg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Dh,s)}function ng(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Uh,s)}function ig(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Lh,s)}function sg(i){switch(i){case 5126:return zm;case 35664:return km;case 35665:return Vm;case 35666:return Hm;case 35674:return Gm;case 35675:return Wm;case 35676:return Xm;case 5124:case 35670:return Ym;case 35667:case 35671:return qm;case 35668:case 35672:return $m;case 35669:case 35673:return Zm;case 5125:return Jm;case 36294:return Km;case 36295:return jm;case 36296:return Qm;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return ng;case 36289:case 36303:case 36311:case 36292:return ig}}function rg(i,t){i.uniform1fv(this.addr,t)}function og(i,t){let e=rs(t,this.size,2);i.uniform2fv(this.addr,e)}function ag(i,t){let e=rs(t,this.size,3);i.uniform3fv(this.addr,e)}function lg(i,t){let e=rs(t,this.size,4);i.uniform4fv(this.addr,e)}function cg(i,t){let e=rs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function hg(i,t){let e=rs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ug(i,t){let e=rs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function dg(i,t){i.uniform1iv(this.addr,t)}function fg(i,t){i.uniform2iv(this.addr,t)}function pg(i,t){i.uniform3iv(this.addr,t)}function mg(i,t){i.uniform4iv(this.addr,t)}function gg(i,t){i.uniform1uiv(this.addr,t)}function xg(i,t){i.uniform2uiv(this.addr,t)}function vg(i,t){i.uniform3uiv(this.addr,t)}function _g(i,t){i.uniform4uiv(this.addr,t)}function yg(i,t,e){let n=this.cache,s=t.length,r=Gr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ih,r[o])}function bg(i,t,e){let n=this.cache,s=t.length,r=Gr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Dh,r[o])}function Mg(i,t,e){let n=this.cache,s=t.length,r=Gr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Uh,r[o])}function Sg(i,t,e){let n=this.cache,s=t.length,r=Gr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Lh,r[o])}function Eg(i){switch(i){case 5126:return rg;case 35664:return og;case 35665:return ag;case 35666:return lg;case 35674:return cg;case 35675:return hg;case 35676:return ug;case 5124:case 35670:return dg;case 35667:case 35671:return fg;case 35668:case 35672:return pg;case 35669:case 35673:return mg;case 5125:return gg;case 36294:return xg;case 36295:return vg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return Mg;case 36289:case 36303:case 36311:case 36292:return Sg}}var qa=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sg(e.type)}},$a=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Eg(e.type)}},Za=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ta=/(\w+)(\])?(\[|\.)?/g;function Gc(i,t){i.seq.push(t),i.map[t.id]=t}function wg(i,t,e){let n=i.name,s=n.length;for(ta.lastIndex=0;;){let r=ta.exec(n),o=ta.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Gc(e,c===void 0?new qa(a,i,t):new $a(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Za(a),Gc(e,u)),e=u}}}var Xi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);wg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Wc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Tg=37297,Ag=0;function Rg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Xc=new Vt;function Cg(i){$t._getMatrix(Xc,$t.workingColorSpace,i);let t=`mat3( ${Xc.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(i)){case Hr:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Yc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Rg(i.getShaderSource(t),o)}else return s}function Pg(i,t){let e=Cg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ig(i,t){let e;switch(t){case Vu:e="Linear";break;case Hu:e="Reinhard";break;case Gu:e="Cineon";break;case Wu:e="ACESFilmic";break;case Yu:e="AgX";break;case bl:e="Neutral";break;case Xu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var or=new D;function Lg(){$t.getLuminanceCoefficients(or);let i=or.x.toFixed(4),t=or.y.toFixed(4),e=or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xs).join(`
`)}function Ug(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ng(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function xs(i){return i!==""}function qc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $c(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Fg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ja(i){return i.replace(Fg,Bg)}var Og=new Map;function Bg(i,t){let e=Gt[t];if(e===void 0){let n=Og.get(t);if(n!==void 0)e=Gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ja(e)}var zg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zc(i){return i.replace(zg,kg)}function kg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Vg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===dh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===yl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pn&&(t="SHADOWMAP_TYPE_VSM"),t}function Hg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qi:case $i:t="ENVMAP_TYPE_CUBE";break;case Vr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Gg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case $i:t="ENVMAP_MODE_REFRACTION";break}return t}function Wg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case fh:t="ENVMAP_BLENDING_MULTIPLY";break;case zu:t="ENVMAP_BLENDING_MIX";break;case ku:t="ENVMAP_BLENDING_ADD";break}return t}function Xg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Yg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Vg(e),c=Hg(e),h=Gg(e),u=Wg(e),d=Xg(e),p=Dg(e),g=Ug(r),x=s.createProgram(),m,f,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xs).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xs).join(`
`),f.length>0&&(f+=`
`)):(m=[Jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xs).join(`
`),f=[Jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Kn?Ig("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,Pg("linearToOutputTexel",e.outputColorSpace),Lg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xs).join(`
`)),o=Ja(o),o=qc(o,e),o=$c(o,e),a=Ja(a),a=qc(a,e),a=$c(a,e),o=Zc(o),a=Zc(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=b+m+o,v=b+f+a,C=Wc(s,s.VERTEX_SHADER,_),E=Wc(s,s.FRAGMENT_SHADER,v);s.attachShader(x,C),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(T){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(x).trim(),P=s.getShaderInfoLog(C).trim(),k=s.getShaderInfoLog(E).trim(),q=!0,W=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,C,E);else{let nt=Yc(s,C,"vertex"),V=Yc(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+O+`
`+nt+`
`+V)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(P===""||k==="")&&(W=!1);W&&(T.diagnostics={runnable:q,programLog:O,vertexShader:{log:P,prefix:m},fragmentShader:{log:k,prefix:f}})}s.deleteShader(C),s.deleteShader(E),N=new Xi(s,x),w=Ng(s,x)}let N;this.getUniforms=function(){return N===void 0&&R(this),N};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Tg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ag++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=E,this}var qg=0,Ka=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ja(t),e.set(t,n)),n}},ja=class{constructor(t){this.id=qg++,this.code=t,this.usedTimes=0}};function $g(i,t,e,n,s,r,o){let a=new ws,l=new Ka,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,M,T,O,P){let k=O.fog,q=P.geometry,W=w.isMeshStandardMaterial?O.environment:null,nt=(w.isMeshStandardMaterial?e:t).get(w.envMap||W),V=nt&&nt.mapping===Vr?nt.image.height:null,J=g[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let et=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,at=et!==void 0?et.length:0,gt=0;q.morphAttributes.position!==void 0&&(gt=1),q.morphAttributes.normal!==void 0&&(gt=2),q.morphAttributes.color!==void 0&&(gt=3);let L,I,H,K;if(J){let te=vn[J];L=te.vertexShader,I=te.fragmentShader}else L=w.vertexShader,I=w.fragmentShader,l.update(w),H=l.getVertexShaderID(w),K=l.getFragmentShaderID(w);let Z=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),lt=P.isInstancedMesh===!0,xt=P.isBatchedMesh===!0,Wt=!!w.map,At=!!w.matcap,Ft=!!nt,U=!!w.aoMap,ye=!!w.lightMap,Dt=!!w.bumpMap,Bt=!!w.normalMap,Pt=!!w.displacementMap,Jt=!!w.emissiveMap,It=!!w.metalnessMap,A=!!w.roughnessMap,y=w.anisotropy>0,G=w.clearcoat>0,Q=w.dispersion>0,it=w.iridescence>0,j=w.sheen>0,Rt=w.transmission>0,ut=y&&!!w.anisotropyMap,vt=G&&!!w.clearcoatMap,qt=G&&!!w.clearcoatNormalMap,st=G&&!!w.clearcoatRoughnessMap,_t=it&&!!w.iridescenceMap,Lt=it&&!!w.iridescenceThicknessMap,Ut=j&&!!w.sheenColorMap,yt=j&&!!w.sheenRoughnessMap,Yt=!!w.specularMap,Ht=!!w.specularColorMap,se=!!w.specularIntensityMap,F=Rt&&!!w.transmissionMap,ht=Rt&&!!w.thicknessMap,$=!!w.gradientMap,tt=!!w.alphaMap,pt=w.alphaTest>0,dt=!!w.alphaHash,zt=!!w.extensions,xe=Kn;w.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(xe=i.toneMapping);let De={shaderID:J,shaderType:w.type,shaderName:w.name,vertexShader:L,fragmentShader:I,defines:w.defines,customVertexShaderID:H,customFragmentShaderID:K,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:xt,batchingColor:xt&&P._colorsTexture!==null,instancing:lt,instancingColor:lt&&P.instanceColor!==null,instancingMorph:lt&&P.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:ns,alphaToCoverage:!!w.alphaToCoverage,map:Wt,matcap:At,envMap:Ft,envMapMode:Ft&&nt.mapping,envMapCubeUVHeight:V,aoMap:U,lightMap:ye,bumpMap:Dt,normalMap:Bt,displacementMap:d&&Pt,emissiveMap:Jt,normalMapObjectSpace:Bt&&w.normalMapType===Ju,normalMapTangentSpace:Bt&&w.normalMapType===wh,metalnessMap:It,roughnessMap:A,anisotropy:y,anisotropyMap:ut,clearcoat:G,clearcoatMap:vt,clearcoatNormalMap:qt,clearcoatRoughnessMap:st,dispersion:Q,iridescence:it,iridescenceMap:_t,iridescenceThicknessMap:Lt,sheen:j,sheenColorMap:Ut,sheenRoughnessMap:yt,specularMap:Yt,specularColorMap:Ht,specularIntensityMap:se,transmission:Rt,transmissionMap:F,thicknessMap:ht,gradientMap:$,opaque:w.transparent===!1&&w.blending===Hi&&w.alphaToCoverage===!1,alphaMap:tt,alphaTest:pt,alphaHash:dt,combine:w.combine,mapUv:Wt&&x(w.map.channel),aoMapUv:U&&x(w.aoMap.channel),lightMapUv:ye&&x(w.lightMap.channel),bumpMapUv:Dt&&x(w.bumpMap.channel),normalMapUv:Bt&&x(w.normalMap.channel),displacementMapUv:Pt&&x(w.displacementMap.channel),emissiveMapUv:Jt&&x(w.emissiveMap.channel),metalnessMapUv:It&&x(w.metalnessMap.channel),roughnessMapUv:A&&x(w.roughnessMap.channel),anisotropyMapUv:ut&&x(w.anisotropyMap.channel),clearcoatMapUv:vt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:qt&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:yt&&x(w.sheenRoughnessMap.channel),specularMapUv:Yt&&x(w.specularMap.channel),specularColorMapUv:Ht&&x(w.specularColorMap.channel),specularIntensityMapUv:se&&x(w.specularIntensityMap.channel),transmissionMapUv:F&&x(w.transmissionMap.channel),thicknessMapUv:ht&&x(w.thicknessMap.channel),alphaMapUv:tt&&x(w.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Bt||y),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!q.attributes.uv&&(Wt||tt),fog:!!k,useFog:w.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:rt,skinning:P.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:gt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:Wt&&w.map.isVideoTexture===!0&&$t.getTransfer(w.map.colorSpace)===ne,decodeVideoTextureEmissive:Jt&&w.emissiveMap.isVideoTexture===!0&&$t.getTransfer(w.emissiveMap.colorSpace)===ne,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===je,flipSided:w.side===Oe,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:zt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&w.extensions.multiDraw===!0||xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return De.vertexUv1s=c.has(1),De.vertexUv2s=c.has(2),De.vertexUv3s=c.has(3),c.clear(),De}function f(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let T in w.defines)M.push(T),M.push(w.defines[T]);return w.isRawShaderMaterial===!1&&(b(M,w),_(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function b(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function _(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let M=g[w.type],T;if(M){let O=vn[M];T=Od.clone(O.uniforms)}else T=w.uniforms;return T}function C(w,M){let T;for(let O=0,P=h.length;O<P;O++){let k=h[O];if(k.cacheKey===M){T=k,++T.usedTimes;break}}return T===void 0&&(T=new Yg(i,M,w,r),h.push(T)),T}function E(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function R(w){l.remove(w)}function N(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:C,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:N}}function Zg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Jg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Kc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function jc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,p,g,x,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),t++,f}function a(u,d,p,g,x,m){let f=o(u,d,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(u,d,p,g,x,m){let f=o(u,d,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||Jg),n.length>1&&n.sort(d||Kc),s.length>1&&s.sort(d||Kc)}function h(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Kg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new jc,i.set(n,[o])):s>=r.length?(o=new jc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function jg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Ot};break;case"SpotLight":e={position:new D,direction:new D,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function Qg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var t0=0;function e0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function n0(i){let t=new jg,e=Qg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new ce,o=new ce;function a(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,b=0,_=0,v=0,C=0,E=0,R=0;c.sort(e0);for(let w=0,M=c.length;w<M;w++){let T=c[w],O=T.color,P=T.intensity,k=T.distance,q=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=O.r*P,u+=O.g*P,d+=O.b*P;else if(T.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(T.sh.coefficients[W],P);R++}else if(T.isDirectionalLight){let W=t.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let nt=T.shadow,V=e.get(T);V.shadowIntensity=nt.intensity,V.shadowBias=nt.bias,V.shadowNormalBias=nt.normalBias,V.shadowRadius=nt.radius,V.shadowMapSize=nt.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=T.shadow.matrix,b++}n.directional[p]=W,p++}else if(T.isSpotLight){let W=t.get(T);W.position.setFromMatrixPosition(T.matrixWorld),W.color.copy(O).multiplyScalar(P),W.distance=k,W.coneCos=Math.cos(T.angle),W.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),W.decay=T.decay,n.spot[x]=W;let nt=T.shadow;if(T.map&&(n.spotLightMap[C]=T.map,C++,nt.updateMatrices(T),T.castShadow&&E++),n.spotLightMatrix[x]=nt.matrix,T.castShadow){let V=e.get(T);V.shadowIntensity=nt.intensity,V.shadowBias=nt.bias,V.shadowNormalBias=nt.normalBias,V.shadowRadius=nt.radius,V.shadowMapSize=nt.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=q,v++}x++}else if(T.isRectAreaLight){let W=t.get(T);W.color.copy(O).multiplyScalar(P),W.halfWidth.set(T.width*.5,0,0),W.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=W,m++}else if(T.isPointLight){let W=t.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),W.distance=T.distance,W.decay=T.decay,T.castShadow){let nt=T.shadow,V=e.get(T);V.shadowIntensity=nt.intensity,V.shadowBias=nt.bias,V.shadowNormalBias=nt.normalBias,V.shadowRadius=nt.radius,V.shadowMapSize=nt.mapSize,V.shadowCameraNear=nt.camera.near,V.shadowCameraFar=nt.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=T.shadow.matrix,_++}n.point[g]=W,g++}else if(T.isHemisphereLight){let W=t.get(T);W.skyColor.copy(T.color).multiplyScalar(P),W.groundColor.copy(T.groundColor).multiplyScalar(P),n.hemi[f]=W,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let N=n.hash;(N.directionalLength!==p||N.pointLength!==g||N.spotLength!==x||N.rectAreaLength!==m||N.hemiLength!==f||N.numDirectionalShadows!==b||N.numPointShadows!==_||N.numSpotShadows!==v||N.numSpotMaps!==C||N.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+C-E,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,N.directionalLength=p,N.pointLength=g,N.spotLength=x,N.rectAreaLength=m,N.hemiLength=f,N.numDirectionalShadows=b,N.numPointShadows=_,N.numSpotShadows=v,N.numSpotMaps=C,N.numLightProbes=R,n.version=t0++)}function l(c,h){let u=0,d=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,b=c.length;f<b;f++){let _=c[f];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(_.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Qc(i){let t=new n0(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function i0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Qc(i),t.set(s,[a])):r>=o.length?(a=new Qc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Qa=class extends On{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=$u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},tl=class extends On{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},s0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function o0(i,t,e){let n=new As,s=new Xt,r=new Xt,o=new ve,a=new Qa({depthPacking:Zu}),l=new tl,c={},h=e.maxTextureSize,u={[fn]:Oe,[Oe]:fn,[je]:je},d=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:s0,fragmentShader:r0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new de;g.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ce(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dh;let f=this.type;this.render=function(E,R,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let w=i.getRenderTarget(),M=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Jn),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let P=f!==Pn&&this.type===Pn,k=f===Pn&&this.type!==Pn;for(let q=0,W=E.length;q<W;q++){let nt=E[q],V=nt.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let J=V.getFrameExtents();if(s.multiply(J),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,V.mapSize.y=r.y)),V.map===null||P===!0||k===!0){let at=this.type!==Pn?{minFilter:dn,magFilter:dn}:{};V.map!==null&&V.map.dispose(),V.map=new Nn(s.x,s.y,at),V.map.texture.name=nt.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let et=V.getViewportCount();for(let at=0;at<et;at++){let gt=V.getViewport(at);o.set(r.x*gt.x,r.y*gt.y,r.x*gt.z,r.y*gt.w),O.viewport(o),V.updateMatrices(nt,at),n=V.getFrustum(),v(R,N,V.camera,nt,this.type)}V.isPointLightShadow!==!0&&this.type===Pn&&b(V,N),V.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(w,M,T)};function b(E,R){let N=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Nn(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(R,null,N,d,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(R,null,N,p,x,null)}function _(E,R,N,w){let M=null,T=N.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(T!==void 0)M=T;else if(M=N.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let O=M.uuid,P=R.uuid,k=c[O];k===void 0&&(k={},c[O]=k);let q=k[P];q===void 0&&(q=M.clone(),k[P]=q,R.addEventListener("dispose",C)),M=q}if(M.visible=R.visible,M.wireframe=R.wireframe,w===Pn?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,N.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let O=i.properties.get(M);O.light=N}return M}function v(E,R,N,w,M){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Pn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,E.matrixWorld);let P=t.update(E),k=E.material;if(Array.isArray(k)){let q=P.groups;for(let W=0,nt=q.length;W<nt;W++){let V=q[W],J=k[V.materialIndex];if(J&&J.visible){let et=_(E,J,w,M);E.onBeforeShadow(i,E,R,N,P,et,V),i.renderBufferDirect(N,null,P,et,E,V),E.onAfterShadow(i,E,R,N,P,et,V)}}}else if(k.visible){let q=_(E,k,w,M);E.onBeforeShadow(i,E,R,N,P,q,null),i.renderBufferDirect(N,null,P,q,E,null),E.onAfterShadow(i,E,R,N,P,q,null)}}let O=E.children;for(let P=0,k=O.length;P<k;P++)v(O[P],R,N,w,M)}function C(E){E.target.removeEventListener("dispose",C);for(let N in c){let w=c[N],M=E.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var a0={[ra]:oa,[aa]:ha,[la]:ua,[Yi]:ca,[oa]:ra,[ha]:aa,[ua]:la,[ca]:Yi};function l0(i,t){function e(){let F=!1,ht=new ve,$=null,tt=new ve(0,0,0,0);return{setMask:function(pt){$!==pt&&!F&&(i.colorMask(pt,pt,pt,pt),$=pt)},setLocked:function(pt){F=pt},setClear:function(pt,dt,zt,xe,De){De===!0&&(pt*=xe,dt*=xe,zt*=xe),ht.set(pt,dt,zt,xe),tt.equals(ht)===!1&&(i.clearColor(pt,dt,zt,xe),tt.copy(ht))},reset:function(){F=!1,$=null,tt.set(-1,0,0,0)}}}function n(){let F=!1,ht=!1,$=null,tt=null,pt=null;return{setReversed:function(dt){if(ht!==dt){let zt=t.get("EXT_clip_control");ht?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);let xe=pt;pt=null,this.setClear(xe)}ht=dt},getReversed:function(){return ht},setTest:function(dt){dt?Z(i.DEPTH_TEST):rt(i.DEPTH_TEST)},setMask:function(dt){$!==dt&&!F&&(i.depthMask(dt),$=dt)},setFunc:function(dt){if(ht&&(dt=a0[dt]),tt!==dt){switch(dt){case ra:i.depthFunc(i.NEVER);break;case oa:i.depthFunc(i.ALWAYS);break;case aa:i.depthFunc(i.LESS);break;case Yi:i.depthFunc(i.LEQUAL);break;case la:i.depthFunc(i.EQUAL);break;case ca:i.depthFunc(i.GEQUAL);break;case ha:i.depthFunc(i.GREATER);break;case ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=dt}},setLocked:function(dt){F=dt},setClear:function(dt){pt!==dt&&(ht&&(dt=1-dt),i.clearDepth(dt),pt=dt)},reset:function(){F=!1,$=null,tt=null,pt=null,ht=!1}}}function s(){let F=!1,ht=null,$=null,tt=null,pt=null,dt=null,zt=null,xe=null,De=null;return{setTest:function(te){F||(te?Z(i.STENCIL_TEST):rt(i.STENCIL_TEST))},setMask:function(te){ht!==te&&!F&&(i.stencilMask(te),ht=te)},setFunc:function(te,rn,Sn){($!==te||tt!==rn||pt!==Sn)&&(i.stencilFunc(te,rn,Sn),$=te,tt=rn,pt=Sn)},setOp:function(te,rn,Sn){(dt!==te||zt!==rn||xe!==Sn)&&(i.stencilOp(te,rn,Sn),dt=te,zt=rn,xe=Sn)},setLocked:function(te){F=te},setClear:function(te){De!==te&&(i.clearStencil(te),De=te)},reset:function(){F=!1,ht=null,$=null,tt=null,pt=null,dt=null,zt=null,xe=null,De=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,b=null,_=null,v=null,C=null,E=null,R=new Ot(0,0,0),N=0,w=!1,M=null,T=null,O=null,P=null,k=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,nt=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(V)[1]),W=nt>=1):V.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),W=nt>=2);let J=null,et={},at=i.getParameter(i.SCISSOR_BOX),gt=i.getParameter(i.VIEWPORT),L=new ve().fromArray(at),I=new ve().fromArray(gt);function H(F,ht,$,tt){let pt=new Uint8Array(4),dt=i.createTexture();i.bindTexture(F,dt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<$;zt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(ht+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return dt}let K={};K[i.TEXTURE_2D]=H(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=H(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=H(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=H(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(i.DEPTH_TEST),o.setFunc(Yi),Dt(!1),Bt(tc),Z(i.CULL_FACE),U(Jn);function Z(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function rt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function lt(F,ht){return u[F]!==ht?(i.bindFramebuffer(F,ht),u[F]=ht,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ht),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function xt(F,ht){let $=p,tt=!1;if(F){$=d.get(ht),$===void 0&&($=[],d.set(ht,$));let pt=F.textures;if($.length!==pt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,zt=pt.length;dt<zt;dt++)$[dt]=i.COLOR_ATTACHMENT0+dt;$.length=pt.length,tt=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,tt=!0);tt&&i.drawBuffers($)}function Wt(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let At={[fi]:i.FUNC_ADD,[Mu]:i.FUNC_SUBTRACT,[Su]:i.FUNC_REVERSE_SUBTRACT};At[Eu]=i.MIN,At[wu]=i.MAX;let Ft={[Tu]:i.ZERO,[Au]:i.ONE,[Ru]:i.SRC_COLOR,[ia]:i.SRC_ALPHA,[Uu]:i.SRC_ALPHA_SATURATE,[Lu]:i.DST_COLOR,[Pu]:i.DST_ALPHA,[Cu]:i.ONE_MINUS_SRC_COLOR,[sa]:i.ONE_MINUS_SRC_ALPHA,[Du]:i.ONE_MINUS_DST_COLOR,[Iu]:i.ONE_MINUS_DST_ALPHA,[Nu]:i.CONSTANT_COLOR,[Fu]:i.ONE_MINUS_CONSTANT_COLOR,[Ou]:i.CONSTANT_ALPHA,[Bu]:i.ONE_MINUS_CONSTANT_ALPHA};function U(F,ht,$,tt,pt,dt,zt,xe,De,te){if(F===Jn){x===!0&&(rt(i.BLEND),x=!1);return}if(x===!1&&(Z(i.BLEND),x=!0),F!==bu){if(F!==m||te!==w){if((f!==fi||v!==fi)&&(i.blendEquation(i.FUNC_ADD),f=fi,v=fi),te)switch(F){case Hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ec:i.blendFunc(i.ONE,i.ONE);break;case nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ic:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ec:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ic:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}b=null,_=null,C=null,E=null,R.set(0,0,0),N=0,m=F,w=te}return}pt=pt||ht,dt=dt||$,zt=zt||tt,(ht!==f||pt!==v)&&(i.blendEquationSeparate(At[ht],At[pt]),f=ht,v=pt),($!==b||tt!==_||dt!==C||zt!==E)&&(i.blendFuncSeparate(Ft[$],Ft[tt],Ft[dt],Ft[zt]),b=$,_=tt,C=dt,E=zt),(xe.equals(R)===!1||De!==N)&&(i.blendColor(xe.r,xe.g,xe.b,De),R.copy(xe),N=De),m=F,w=!1}function ye(F,ht){F.side===je?rt(i.CULL_FACE):Z(i.CULL_FACE);let $=F.side===Oe;ht&&($=!$),Dt($),F.blending===Hi&&F.transparent===!1?U(Jn):U(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let tt=F.stencilWrite;a.setTest(tt),tt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Jt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(F){M!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),M=F)}function Bt(F){F!==_u?(Z(i.CULL_FACE),F!==T&&(F===tc?i.cullFace(i.BACK):F===yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):rt(i.CULL_FACE),T=F}function Pt(F){F!==O&&(W&&i.lineWidth(F),O=F)}function Jt(F,ht,$){F?(Z(i.POLYGON_OFFSET_FILL),(P!==ht||k!==$)&&(i.polygonOffset(ht,$),P=ht,k=$)):rt(i.POLYGON_OFFSET_FILL)}function It(F){F?Z(i.SCISSOR_TEST):rt(i.SCISSOR_TEST)}function A(F){F===void 0&&(F=i.TEXTURE0+q-1),J!==F&&(i.activeTexture(F),J=F)}function y(F,ht,$){$===void 0&&(J===null?$=i.TEXTURE0+q-1:$=J);let tt=et[$];tt===void 0&&(tt={type:void 0,texture:void 0},et[$]=tt),(tt.type!==F||tt.texture!==ht)&&(J!==$&&(i.activeTexture($),J=$),i.bindTexture(F,ht||K[F]),tt.type=F,tt.texture=ht)}function G(){let F=et[J];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Rt(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function vt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function qt(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _t(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ut(F){L.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),L.copy(F))}function yt(F){I.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),I.copy(F))}function Yt(F,ht){let $=c.get(ht);$===void 0&&($=new WeakMap,c.set(ht,$));let tt=$.get(F);tt===void 0&&(tt=i.getUniformBlockIndex(ht,F.name),$.set(F,tt))}function Ht(F,ht){let tt=c.get(ht).get(F);l.get(ht)!==tt&&(i.uniformBlockBinding(ht,tt,F.__bindingPointIndex),l.set(ht,tt))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},J=null,et={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,b=null,_=null,v=null,C=null,E=null,R=new Ot(0,0,0),N=0,w=!1,M=null,T=null,O=null,P=null,k=null,L.set(0,0,i.canvas.width,i.canvas.height),I.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:rt,bindFramebuffer:lt,drawBuffers:xt,useProgram:Wt,setBlending:U,setMaterial:ye,setFlipSided:Dt,setCullFace:Bt,setLineWidth:Pt,setPolygonOffset:Jt,setScissorTest:It,activeTexture:A,bindTexture:y,unbindTexture:G,compressedTexImage2D:Q,compressedTexImage3D:it,texImage2D:_t,texImage3D:Lt,updateUBOMapping:Yt,uniformBlockBinding:Ht,texStorage2D:qt,texStorage3D:st,texSubImage2D:j,texSubImage3D:Rt,compressedTexSubImage2D:ut,compressedTexSubImage3D:vt,scissor:Ut,viewport:yt,reset:se}}function th(i,t,e,n){let s=c0(n);switch(e){case vh:return i*t;case yh:return i*t;case bh:return i*t*2;case Mh:return i*t/s.components*s.byteLength;case wl:return i*t/s.components*s.byteLength;case Sh:return i*t*2/s.components*s.byteLength;case Tl:return i*t*2/s.components*s.byteLength;case _h:return i*t*3/s.components*s.byteLength;case hn:return i*t*4/s.components*s.byteLength;case Al:return i*t*4/s.components*s.byteLength;case dr:case fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pr:case mr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ga:case va:return Math.max(i,16)*Math.max(t,8)/4;case ma:case xa:return Math.max(i,8)*Math.max(t,8)/2;case _a:case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ea:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Aa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ca:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case La:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Da:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ua:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Na:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case gr:case Fa:case Oa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Eh:case Ba:return Math.ceil(i/4)*Math.ceil(t/4)*8;case za:case ka:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function c0(i){switch(i){case Un:case mh:return{byteLength:1,components:1};case Ms:case gh:case Ls:return{byteLength:2,components:1};case Sl:case El:return{byteLength:2,components:4};case vi:case Ml:case In:return{byteLength:4,components:1};case xh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function h0(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xt,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,y){return p?new OffscreenCanvas(A,y):_r("canvas")}function x(A,y,G){let Q=1,it=It(A);if((it.width>G||it.height>G)&&(Q=G/Math.max(it.width,it.height)),Q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let j=Math.floor(Q*it.width),Rt=Math.floor(Q*it.height);u===void 0&&(u=g(j,Rt));let ut=y?g(j,Rt):u;return ut.width=j,ut.height=Rt,ut.getContext("2d").drawImage(A,0,0,j,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+j+"x"+Rt+")."),ut}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){i.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(A,y,G,Q,it=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let j=y;if(y===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8)),y===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),y===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8)),y===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),y===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),y===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),y===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),y===i.RGBA){let Rt=it?Hr:$t.getTransfer(Q);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=Rt===ne?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(A,y){let G;return A?y===null||y===vi||y===Zi?G=i.DEPTH24_STENCIL8:y===In?G=i.DEPTH32F_STENCIL8:y===Ms&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===vi||y===Zi?G=i.DEPTH_COMPONENT24:y===In?G=i.DEPTH_COMPONENT32F:y===Ms&&(G=i.DEPTH_COMPONENT16),G}function C(A,y){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==dn&&A.minFilter!==_n?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function E(A){let y=A.target;y.removeEventListener("dispose",E),N(y),y.isVideoTexture&&h.delete(y)}function R(A){let y=A.target;y.removeEventListener("dispose",R),M(y)}function N(A){let y=n.get(A);if(y.__webglInit===void 0)return;let G=A.source,Q=d.get(G);if(Q){let it=Q[y.__cacheKey];it.usedTimes--,it.usedTimes===0&&w(A),Object.keys(Q).length===0&&d.delete(G)}n.remove(A)}function w(A){let y=n.get(A);i.deleteTexture(y.__webglTexture);let G=A.source,Q=d.get(G);delete Q[y.__cacheKey],o.memory.textures--}function M(A){let y=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let it=0;it<y.__webglFramebuffer[Q].length;it++)i.deleteFramebuffer(y.__webglFramebuffer[Q][it]);else i.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)i.deleteFramebuffer(y.__webglFramebuffer[Q]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let G=A.textures;for(let Q=0,it=G.length;Q<it;Q++){let j=n.get(G[Q]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(G[Q])}n.remove(A)}let T=0;function O(){T=0}function P(){let A=T;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),T+=1,A}function k(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function q(A,y){let G=n.get(A);if(A.isVideoTexture&&Pt(A),A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){let Q=A.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{I(G,A,y);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+y)}function W(A,y){let G=n.get(A);if(A.version>0&&G.__version!==A.version){I(G,A,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+y)}function nt(A,y){let G=n.get(A);if(A.version>0&&G.__version!==A.version){I(G,A,y);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+y)}function V(A,y){let G=n.get(A);if(A.version>0&&G.__version!==A.version){H(G,A,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+y)}let J={[bs]:i.REPEAT,[gi]:i.CLAMP_TO_EDGE,[pa]:i.MIRRORED_REPEAT},et={[dn]:i.NEAREST,[qu]:i.NEAREST_MIPMAP_NEAREST,[ks]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[Ao]:i.LINEAR_MIPMAP_NEAREST,[xi]:i.LINEAR_MIPMAP_LINEAR},at={[Ku]:i.NEVER,[id]:i.ALWAYS,[ju]:i.LESS,[Th]:i.LEQUAL,[Qu]:i.EQUAL,[nd]:i.GEQUAL,[td]:i.GREATER,[ed]:i.NOTEQUAL};function gt(A,y){if(y.type===In&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===_n||y.magFilter===Ao||y.magFilter===ks||y.magFilter===xi||y.minFilter===_n||y.minFilter===Ao||y.minFilter===ks||y.minFilter===xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,J[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,J[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,J[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,et[y.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,et[y.minFilter]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,at[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===dn||y.minFilter!==ks&&y.minFilter!==xi||y.type===In&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function L(A,y){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",E));let Q=y.source,it=d.get(Q);it===void 0&&(it={},d.set(Q,it));let j=k(y);if(j!==A.__cacheKey){it[j]===void 0&&(it[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),it[j].usedTimes++;let Rt=it[A.__cacheKey];Rt!==void 0&&(it[A.__cacheKey].usedTimes--,Rt.usedTimes===0&&w(y)),A.__cacheKey=j,A.__webglTexture=it[j].texture}return G}function I(A,y,G){let Q=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Q=i.TEXTURE_3D);let it=L(A,y),j=y.source;e.bindTexture(Q,A.__webglTexture,i.TEXTURE0+G);let Rt=n.get(j);if(j.version!==Rt.__version||it===!0){e.activeTexture(i.TEXTURE0+G);let ut=$t.getPrimaries($t.workingColorSpace),vt=y.colorSpace===Zn?null:$t.getPrimaries(y.colorSpace),qt=y.colorSpace===Zn||ut===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let st=x(y.image,!1,s.maxTextureSize);st=Jt(y,st);let _t=r.convert(y.format,y.colorSpace),Lt=r.convert(y.type),Ut=_(y.internalFormat,_t,Lt,y.colorSpace,y.isVideoTexture);gt(Q,y);let yt,Yt=y.mipmaps,Ht=y.isVideoTexture!==!0,se=Rt.__version===void 0||it===!0,F=j.dataReady,ht=C(y,st);if(y.isDepthTexture)Ut=v(y.format===Ji,y.type),se&&(Ht?e.texStorage2D(i.TEXTURE_2D,1,Ut,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,Ut,st.width,st.height,0,_t,Lt,null));else if(y.isDataTexture)if(Yt.length>0){Ht&&se&&e.texStorage2D(i.TEXTURE_2D,ht,Ut,Yt[0].width,Yt[0].height);for(let $=0,tt=Yt.length;$<tt;$++)yt=Yt[$],Ht?F&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,yt.width,yt.height,_t,Lt,yt.data):e.texImage2D(i.TEXTURE_2D,$,Ut,yt.width,yt.height,0,_t,Lt,yt.data);y.generateMipmaps=!1}else Ht?(se&&e.texStorage2D(i.TEXTURE_2D,ht,Ut,st.width,st.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st.width,st.height,_t,Lt,st.data)):e.texImage2D(i.TEXTURE_2D,0,Ut,st.width,st.height,0,_t,Lt,st.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ht&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ht,Ut,Yt[0].width,Yt[0].height,st.depth);for(let $=0,tt=Yt.length;$<tt;$++)if(yt=Yt[$],y.format!==hn)if(_t!==null)if(Ht){if(F)if(y.layerUpdates.size>0){let pt=th(yt.width,yt.height,y.format,y.type);for(let dt of y.layerUpdates){let zt=yt.data.subarray(dt*pt/yt.data.BYTES_PER_ELEMENT,(dt+1)*pt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,dt,yt.width,yt.height,1,_t,zt)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,yt.width,yt.height,st.depth,_t,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Ut,yt.width,yt.height,st.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,yt.width,yt.height,st.depth,_t,Lt,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,Ut,yt.width,yt.height,st.depth,0,_t,Lt,yt.data)}else{Ht&&se&&e.texStorage2D(i.TEXTURE_2D,ht,Ut,Yt[0].width,Yt[0].height);for(let $=0,tt=Yt.length;$<tt;$++)yt=Yt[$],y.format!==hn?_t!==null?Ht?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,yt.width,yt.height,_t,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,$,Ut,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?F&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,yt.width,yt.height,_t,Lt,yt.data):e.texImage2D(i.TEXTURE_2D,$,Ut,yt.width,yt.height,0,_t,Lt,yt.data)}else if(y.isDataArrayTexture)if(Ht){if(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ht,Ut,st.width,st.height,st.depth),F)if(y.layerUpdates.size>0){let $=th(st.width,st.height,y.format,y.type);for(let tt of y.layerUpdates){let pt=st.data.subarray(tt*$/st.data.BYTES_PER_ELEMENT,(tt+1)*$/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,st.width,st.height,1,_t,Lt,pt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,_t,Lt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,st.width,st.height,st.depth,0,_t,Lt,st.data);else if(y.isData3DTexture)Ht?(se&&e.texStorage3D(i.TEXTURE_3D,ht,Ut,st.width,st.height,st.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,_t,Lt,st.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,st.width,st.height,st.depth,0,_t,Lt,st.data);else if(y.isFramebufferTexture){if(se)if(Ht)e.texStorage2D(i.TEXTURE_2D,ht,Ut,st.width,st.height);else{let $=st.width,tt=st.height;for(let pt=0;pt<ht;pt++)e.texImage2D(i.TEXTURE_2D,pt,Ut,$,tt,0,_t,Lt,null),$>>=1,tt>>=1}}else if(Yt.length>0){if(Ht&&se){let $=It(Yt[0]);e.texStorage2D(i.TEXTURE_2D,ht,Ut,$.width,$.height)}for(let $=0,tt=Yt.length;$<tt;$++)yt=Yt[$],Ht?F&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,_t,Lt,yt):e.texImage2D(i.TEXTURE_2D,$,Ut,_t,Lt,yt);y.generateMipmaps=!1}else if(Ht){if(se){let $=It(st);e.texStorage2D(i.TEXTURE_2D,ht,Ut,$.width,$.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,Lt,st)}else e.texImage2D(i.TEXTURE_2D,0,Ut,_t,Lt,st);m(y)&&f(Q),Rt.__version=j.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function H(A,y,G){if(y.image.length!==6)return;let Q=L(A,y),it=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+G);let j=n.get(it);if(it.version!==j.__version||Q===!0){e.activeTexture(i.TEXTURE0+G);let Rt=$t.getPrimaries($t.workingColorSpace),ut=y.colorSpace===Zn?null:$t.getPrimaries(y.colorSpace),vt=y.colorSpace===Zn||Rt===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let qt=y.isCompressedTexture||y.image[0].isCompressedTexture,st=y.image[0]&&y.image[0].isDataTexture,_t=[];for(let tt=0;tt<6;tt++)!qt&&!st?_t[tt]=x(y.image[tt],!0,s.maxCubemapSize):_t[tt]=st?y.image[tt].image:y.image[tt],_t[tt]=Jt(y,_t[tt]);let Lt=_t[0],Ut=r.convert(y.format,y.colorSpace),yt=r.convert(y.type),Yt=_(y.internalFormat,Ut,yt,y.colorSpace),Ht=y.isVideoTexture!==!0,se=j.__version===void 0||Q===!0,F=it.dataReady,ht=C(y,Lt);gt(i.TEXTURE_CUBE_MAP,y);let $;if(qt){Ht&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ht,Yt,Lt.width,Lt.height);for(let tt=0;tt<6;tt++){$=_t[tt].mipmaps;for(let pt=0;pt<$.length;pt++){let dt=$[pt];y.format!==hn?Ut!==null?Ht?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,pt,0,0,dt.width,dt.height,Ut,dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,pt,Yt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,pt,0,0,dt.width,dt.height,Ut,yt,dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,pt,Yt,dt.width,dt.height,0,Ut,yt,dt.data)}}}else{if($=y.mipmaps,Ht&&se){$.length>0&&ht++;let tt=It(_t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ht,Yt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(st){Ht?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,_t[tt].width,_t[tt].height,Ut,yt,_t[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Yt,_t[tt].width,_t[tt].height,0,Ut,yt,_t[tt].data);for(let pt=0;pt<$.length;pt++){let zt=$[pt].image[tt].image;Ht?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,pt+1,0,0,zt.width,zt.height,Ut,yt,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,pt+1,Yt,zt.width,zt.height,0,Ut,yt,zt.data)}}else{Ht?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ut,yt,_t[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Yt,Ut,yt,_t[tt]);for(let pt=0;pt<$.length;pt++){let dt=$[pt];Ht?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,pt+1,0,0,Ut,yt,dt.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,pt+1,Yt,Ut,yt,dt.image[tt])}}}m(y)&&f(i.TEXTURE_CUBE_MAP),j.__version=it.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function K(A,y,G,Q,it,j){let Rt=r.convert(G.format,G.colorSpace),ut=r.convert(G.type),vt=_(G.internalFormat,Rt,ut,G.colorSpace),qt=n.get(y),st=n.get(G);if(st.__renderTarget=y,!qt.__hasExternalTextures){let _t=Math.max(1,y.width>>j),Lt=Math.max(1,y.height>>j);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,j,vt,_t,Lt,y.depth,0,Rt,ut,null):e.texImage2D(it,j,vt,_t,Lt,0,Rt,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),Bt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,it,st.__webglTexture,0,Dt(y)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,it,st.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(A,y,G){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){let Q=y.depthTexture,it=Q&&Q.isDepthTexture?Q.type:null,j=v(y.stencilBuffer,it),Rt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=Dt(y);Bt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,j,y.width,y.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,j,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,j,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,A)}else{let Q=y.textures;for(let it=0;it<Q.length;it++){let j=Q[it],Rt=r.convert(j.format,j.colorSpace),ut=r.convert(j.type),vt=_(j.internalFormat,Rt,ut,j.colorSpace),qt=Dt(y);G&&Bt(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,vt,y.width,y.height):Bt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt,vt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,vt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function rt(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(y.depthTexture);Q.__renderTarget=y,(!Q.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),q(y.depthTexture,0);let it=Q.__webglTexture,j=Dt(y);if(y.depthTexture.format===Gi)Bt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(y.depthTexture.format===Ji)Bt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function lt(A){let y=n.get(A),G=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let Q=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Q){let it=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Q.removeEventListener("dispose",it)};Q.addEventListener("dispose",it),y.__depthDisposeCallback=it}y.__boundDepthTexture=Q}if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");rt(y.__webglFramebuffer,A)}else if(G){y.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Q]),y.__webglDepthbuffer[Q]===void 0)y.__webglDepthbuffer[Q]=i.createRenderbuffer(),Z(y.__webglDepthbuffer[Q],A,!1);else{let it=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,j)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Z(y.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(A,y,G){let Q=n.get(A);y!==void 0&&K(Q.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&lt(A)}function Wt(A){let y=A.texture,G=n.get(A),Q=n.get(y);A.addEventListener("dispose",R);let it=A.textures,j=A.isWebGLCubeRenderTarget===!0,Rt=it.length>1;if(Rt||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=y.version,o.memory.textures++),j){G.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer[ut]=[];for(let vt=0;vt<y.mipmaps.length;vt++)G.__webglFramebuffer[ut][vt]=i.createFramebuffer()}else G.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer=[];for(let ut=0;ut<y.mipmaps.length;ut++)G.__webglFramebuffer[ut]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let ut=0,vt=it.length;ut<vt;ut++){let qt=n.get(it[ut]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&Bt(A)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ut=0;ut<it.length;ut++){let vt=it[ut];G.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ut]);let qt=r.convert(vt.format,vt.colorSpace),st=r.convert(vt.type),_t=_(vt.internalFormat,qt,st,vt.colorSpace,A.isXRRenderTarget===!0),Lt=Dt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,_t,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,G.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Z(G.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),gt(i.TEXTURE_CUBE_MAP,y);for(let ut=0;ut<6;ut++)if(y.mipmaps&&y.mipmaps.length>0)for(let vt=0;vt<y.mipmaps.length;vt++)K(G.__webglFramebuffer[ut][vt],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,vt);else K(G.__webglFramebuffer[ut],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(y)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let ut=0,vt=it.length;ut<vt;ut++){let qt=it[ut],st=n.get(qt);e.bindTexture(i.TEXTURE_2D,st.__webglTexture),gt(i.TEXTURE_2D,qt),K(G.__webglFramebuffer,A,qt,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,0),m(qt)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ut=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,Q.__webglTexture),gt(ut,y),y.mipmaps&&y.mipmaps.length>0)for(let vt=0;vt<y.mipmaps.length;vt++)K(G.__webglFramebuffer[vt],A,y,i.COLOR_ATTACHMENT0,ut,vt);else K(G.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,ut,0);m(y)&&f(ut),e.unbindTexture()}A.depthBuffer&&lt(A)}function At(A){let y=A.textures;for(let G=0,Q=y.length;G<Q;G++){let it=y[G];if(m(it)){let j=b(A),Rt=n.get(it).__webglTexture;e.bindTexture(j,Rt),f(j),e.unbindTexture()}}}let Ft=[],U=[];function ye(A){if(A.samples>0){if(Bt(A)===!1){let y=A.textures,G=A.width,Q=A.height,it=i.COLOR_BUFFER_BIT,j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(A),ut=y.length>1;if(ut)for(let vt=0;vt<y.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let vt=0;vt<y.length;vt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[vt]);let qt=n.get(y[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qt,0)}i.blitFramebuffer(0,0,G,Q,0,0,G,Q,it,i.NEAREST),l===!0&&(Ft.length=0,U.length=0,Ft.push(i.COLOR_ATTACHMENT0+vt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ft.push(j),U.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ft))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let vt=0;vt<y.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[vt]);let qt=n.get(y[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Dt(A){return Math.min(s.maxSamples,A.samples)}function Bt(A){let y=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Pt(A){let y=o.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function Jt(A,y){let G=A.colorSpace,Q=A.format,it=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==ns&&G!==Zn&&($t.getTransfer(G)===ne?(Q!==hn||it!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),y}function It(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=O,this.setTexture2D=q,this.setTexture2DArray=W,this.setTexture3D=nt,this.setTextureCube=V,this.rebindTextures=xt,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=At,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=K,this.useMultisampledRTT=Bt}function u0(i,t){function e(n,s=Zn){let r,o=$t.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===Sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===El)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mh)return i.BYTE;if(n===gh)return i.SHORT;if(n===Ms)return i.UNSIGNED_SHORT;if(n===Ml)return i.INT;if(n===vi)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===Ls)return i.HALF_FLOAT;if(n===vh)return i.ALPHA;if(n===_h)return i.RGB;if(n===hn)return i.RGBA;if(n===yh)return i.LUMINANCE;if(n===bh)return i.LUMINANCE_ALPHA;if(n===Gi)return i.DEPTH_COMPONENT;if(n===Ji)return i.DEPTH_STENCIL;if(n===Mh)return i.RED;if(n===wl)return i.RED_INTEGER;if(n===Sh)return i.RG;if(n===Tl)return i.RG_INTEGER;if(n===Al)return i.RGBA_INTEGER;if(n===dr||n===fr||n===pr||n===mr)if(o===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ma||n===ga||n===xa||n===va)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ma)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_a||n===ya||n===ba)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_a||n===ya)return o===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ba)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ma||n===Sa||n===Ea||n===wa||n===Ta||n===Aa||n===Ra||n===Ca||n===Pa||n===Ia||n===La||n===Da||n===Ua||n===Na)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ma)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sa)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ea)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wa)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ta)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Aa)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ra)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ca)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pa)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ia)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===La)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Da)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ua)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Na)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gr||n===Fa||n===Oa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===gr)return o===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Eh||n===Ba||n===za||n===ka)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===gr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ba)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ka)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var el=class extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},un=class extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}},d0={type:"move"},ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(d0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new un;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},f0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p0=`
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

}`,nl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new $e,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new bn({vertexShader:f0,fragmentShader:p0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new ji(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},il=class extends jn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,x=new nl,m=e.getContextAttributes(),f=null,b=null,_=[],v=[],C=new Xt,E=null,R=new He;R.viewport=new ve;let N=new He;N.viewport=new ve;let w=[R,N],M=new el,T=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let H=_[I];return H===void 0&&(H=new ys,_[I]=H),H.getTargetRaySpace()},this.getControllerGrip=function(I){let H=_[I];return H===void 0&&(H=new ys,_[I]=H),H.getGripSpace()},this.getHand=function(I){let H=_[I];return H===void 0&&(H=new ys,_[I]=H),H.getHandSpace()};function P(I){let H=v.indexOf(I.inputSource);if(H===-1)return;let K=_[H];K!==void 0&&(K.update(I.inputSource,I.frame,c||o),K.dispatchEvent({type:I.type,data:I.inputSource}))}function k(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",q);for(let I=0;I<_.length;I++){let H=v[I];H!==null&&(v[I]=null,_[I].disconnect(H))}T=null,O=null,x.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,b=null,L.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){r=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){a=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(I){c=I},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(I){if(s=I,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",k),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){let H={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,H),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Nn(p.framebufferWidth,p.framebufferHeight,{format:hn,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let H=null,K=null,Z=null;m.depth&&(Z=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,H=m.stencil?Ji:Gi,K=m.stencil?Zi:vi);let rt={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(rt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new Nn(d.textureWidth,d.textureHeight,{format:hn,type:Un,depthTexture:new Ar(d.textureWidth,d.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),L.setContext(s),L.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function q(I){for(let H=0;H<I.removed.length;H++){let K=I.removed[H],Z=v.indexOf(K);Z>=0&&(v[Z]=null,_[Z].disconnect(K))}for(let H=0;H<I.added.length;H++){let K=I.added[H],Z=v.indexOf(K);if(Z===-1){for(let lt=0;lt<_.length;lt++)if(lt>=v.length){v.push(K),Z=lt;break}else if(v[lt]===null){v[lt]=K,Z=lt;break}if(Z===-1)break}let rt=_[Z];rt&&rt.connect(K)}}let W=new D,nt=new D;function V(I,H,K){W.setFromMatrixPosition(H.matrixWorld),nt.setFromMatrixPosition(K.matrixWorld);let Z=W.distanceTo(nt),rt=H.projectionMatrix.elements,lt=K.projectionMatrix.elements,xt=rt[14]/(rt[10]-1),Wt=rt[14]/(rt[10]+1),At=(rt[9]+1)/rt[5],Ft=(rt[9]-1)/rt[5],U=(rt[8]-1)/rt[0],ye=(lt[8]+1)/lt[0],Dt=xt*U,Bt=xt*ye,Pt=Z/(-U+ye),Jt=Pt*-U;if(H.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(Jt),I.translateZ(Pt),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert(),rt[10]===-1)I.projectionMatrix.copy(H.projectionMatrix),I.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let It=xt+Pt,A=Wt+Pt,y=Dt-Jt,G=Bt+(Z-Jt),Q=At*Wt/A*It,it=Ft*Wt/A*It;I.projectionMatrix.makePerspective(y,G,Q,it,It,A),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()}}function J(I,H){H===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(H.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(s===null)return;let H=I.near,K=I.far;x.texture!==null&&(x.depthNear>0&&(H=x.depthNear),x.depthFar>0&&(K=x.depthFar)),M.near=N.near=R.near=H,M.far=N.far=R.far=K,(T!==M.near||O!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),T=M.near,O=M.far),R.layers.mask=I.layers.mask|2,N.layers.mask=I.layers.mask|4,M.layers.mask=R.layers.mask|N.layers.mask;let Z=I.parent,rt=M.cameras;J(M,Z);for(let lt=0;lt<rt.length;lt++)J(rt[lt],Z);rt.length===2?V(M,R,N):M.projectionMatrix.copy(R.projectionMatrix),et(I,M,Z)};function et(I,H,K){K===null?I.matrix.copy(H.matrixWorld):(I.matrix.copy(K.matrixWorld),I.matrix.invert(),I.matrix.multiply(H.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(H.projectionMatrix),I.projectionMatrixInverse.copy(H.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=Ss*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(I){l=I,d!==null&&(d.fixedFoveation=I),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=I)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let at=null;function gt(I,H){if(h=H.getViewerPose(c||o),g=H,h!==null){let K=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let Z=!1;K.length!==M.cameras.length&&(M.cameras.length=0,Z=!0);for(let lt=0;lt<K.length;lt++){let xt=K[lt],Wt=null;if(p!==null)Wt=p.getViewport(xt);else{let Ft=u.getViewSubImage(d,xt);Wt=Ft.viewport,lt===0&&(t.setRenderTargetTextures(b,Ft.colorTexture,d.ignoreDepthValues?void 0:Ft.depthStencilTexture),t.setRenderTarget(b))}let At=w[lt];At===void 0&&(At=new He,At.layers.enable(lt),At.viewport=new ve,w[lt]=At),At.matrix.fromArray(xt.transform.matrix),At.matrix.decompose(At.position,At.quaternion,At.scale),At.projectionMatrix.fromArray(xt.projectionMatrix),At.projectionMatrixInverse.copy(At.projectionMatrix).invert(),At.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),lt===0&&(M.matrix.copy(At.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Z===!0&&M.cameras.push(At)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")){let lt=u.getDepthInformation(K[0]);lt&&lt.isValid&&lt.texture&&x.init(t,lt,s.renderState)}}for(let K=0;K<_.length;K++){let Z=v[K],rt=_[K];Z!==null&&rt!==void 0&&rt.update(Z,H,c||o)}at&&at(I,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),g=null}let L=new Ph;L.setAnimationLoop(gt),this.setAnimationLoop=function(I){at=I},this.dispose=function(){}}},ui=new yn,m0=new ce;function g0(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Ch(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,b,_,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,b,_):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Oe&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Oe&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let b=t.get(f),_=b.envMap,v=b.envMapRotation;_&&(m.envMap.value=_,ui.copy(v),ui.x*=-1,ui.y*=-1,ui.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),m.envMapRotation.value.setFromMatrix4(m0.makeRotationFromEuler(ui)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,b,_){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*b,m.scale.value=_*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,b){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Oe&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let b=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function x0(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,_){let v=_.program;n.uniformBlockBinding(b,v)}function c(b,_){let v=s[b.id];v===void 0&&(g(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",m));let C=_.program;n.updateUBOMapping(b,C);let E=t.render.frame;r[b.id]!==E&&(d(b),r[b.id]=E)}function h(b){let _=u();b.__bindingPointIndex=_;let v=i.createBuffer(),C=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,C,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let _=s[b.id],v=b.uniforms,C=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,R=v.length;E<R;E++){let N=Array.isArray(v[E])?v[E]:[v[E]];for(let w=0,M=N.length;w<M;w++){let T=N[w];if(p(T,E,w,C)===!0){let O=T.__offset,P=Array.isArray(T.value)?T.value:[T.value],k=0;for(let q=0;q<P.length;q++){let W=P[q],nt=x(W);typeof W=="number"||typeof W=="boolean"?(T.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,O+k,T.__data)):W.isMatrix3?(T.__data[0]=W.elements[0],T.__data[1]=W.elements[1],T.__data[2]=W.elements[2],T.__data[3]=0,T.__data[4]=W.elements[3],T.__data[5]=W.elements[4],T.__data[6]=W.elements[5],T.__data[7]=0,T.__data[8]=W.elements[6],T.__data[9]=W.elements[7],T.__data[10]=W.elements[8],T.__data[11]=0):(W.toArray(T.__data,k),k+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,_,v,C){let E=b.value,R=_+"_"+v;if(C[R]===void 0)return typeof E=="number"||typeof E=="boolean"?C[R]=E:C[R]=E.clone(),!0;{let N=C[R];if(typeof E=="number"||typeof E=="boolean"){if(N!==E)return C[R]=E,!0}else if(N.equals(E)===!1)return N.copy(E),!0}return!1}function g(b){let _=b.uniforms,v=0,C=16;for(let R=0,N=_.length;R<N;R++){let w=Array.isArray(_[R])?_[R]:[_[R]];for(let M=0,T=w.length;M<T;M++){let O=w[M],P=Array.isArray(O.value)?O.value:[O.value];for(let k=0,q=P.length;k<q;k++){let W=P[k],nt=x(W),V=v%C,J=V%nt.boundary,et=V+J;v+=J,et!==0&&C-et<nt.storage&&(v+=C-et),O.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=v,v+=nt.storage}}}let E=v%C;return E>0&&(v+=C-E),b.__size=v,b.__cache={},this}function x(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function m(b){let _=b.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Rr=class{constructor(t={}){let{canvas:e=yd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,b=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Fe,this.toneMapping=Kn,this.toneMappingExposure=1;let v=this,C=!1,E=0,R=0,N=null,w=-1,M=null,T=new ve,O=new ve,P=null,k=new Ot(0),q=0,W=e.width,nt=e.height,V=1,J=null,et=null,at=new ve(0,0,W,nt),gt=new ve(0,0,W,nt),L=!1,I=new As,H=!1,K=!1,Z=new ce,rt=new ce,lt=new D,xt=new ve,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},At=!1;function Ft(){return N===null?V:1}let U=n;function ye(S,B){return e.getContext(S,B)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${_l}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),U===null){let B="webgl2";if(U=ye(B,S),U===null)throw ye(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Dt,Bt,Pt,Jt,It,A,y,G,Q,it,j,Rt,ut,vt,qt,st,_t,Lt,Ut,yt,Yt,Ht,se,F;function ht(){Dt=new Dm(U),Dt.init(),Ht=new u0(U,Dt),Bt=new Am(U,Dt,t,Ht),Pt=new l0(U,Dt),Bt.reverseDepthBuffer&&d&&Pt.buffers.depth.setReversed(!0),Jt=new Fm(U),It=new Zg,A=new h0(U,Dt,Pt,It,Bt,Ht,Jt),y=new Cm(v),G=new Lm(v),Q=new Hd(U),se=new wm(U,Q),it=new Um(U,Q,Jt,se),j=new Bm(U,it,Q,Jt),Ut=new Om(U,Bt,A),st=new Rm(It),Rt=new $g(v,y,G,Dt,Bt,se,st),ut=new g0(v,It),vt=new Kg,qt=new i0(Dt),Lt=new Em(v,y,G,Pt,j,p,l),_t=new o0(v,j,Bt),F=new x0(U,Jt,Bt,Pt),yt=new Tm(U,Dt,Jt),Yt=new Nm(U,Dt,Jt),Jt.programs=Rt.programs,v.capabilities=Bt,v.extensions=Dt,v.properties=It,v.renderLists=vt,v.shadowMap=_t,v.state=Pt,v.info=Jt}ht();let $=new il(v,U);this.xr=$,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let S=Dt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Dt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(S){S!==void 0&&(V=S,this.setSize(W,nt,!1))},this.getSize=function(S){return S.set(W,nt)},this.setSize=function(S,B,X=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=S,nt=B,e.width=Math.floor(S*V),e.height=Math.floor(B*V),X===!0&&(e.style.width=S+"px",e.style.height=B+"px"),this.setViewport(0,0,S,B)},this.getDrawingBufferSize=function(S){return S.set(W*V,nt*V).floor()},this.setDrawingBufferSize=function(S,B,X){W=S,nt=B,V=X,e.width=Math.floor(S*X),e.height=Math.floor(B*X),this.setViewport(0,0,S,B)},this.getCurrentViewport=function(S){return S.copy(T)},this.getViewport=function(S){return S.copy(at)},this.setViewport=function(S,B,X,Y){S.isVector4?at.set(S.x,S.y,S.z,S.w):at.set(S,B,X,Y),Pt.viewport(T.copy(at).multiplyScalar(V).round())},this.getScissor=function(S){return S.copy(gt)},this.setScissor=function(S,B,X,Y){S.isVector4?gt.set(S.x,S.y,S.z,S.w):gt.set(S,B,X,Y),Pt.scissor(O.copy(gt).multiplyScalar(V).round())},this.getScissorTest=function(){return L},this.setScissorTest=function(S){Pt.setScissorTest(L=S)},this.setOpaqueSort=function(S){J=S},this.setTransparentSort=function(S){et=S},this.getClearColor=function(S){return S.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(S=!0,B=!0,X=!0){let Y=0;if(S){let z=!1;if(N!==null){let ot=N.texture.format;z=ot===Al||ot===Tl||ot===wl}if(z){let ot=N.texture.type,ft=ot===Un||ot===vi||ot===Ms||ot===Zi||ot===Sl||ot===El,St=Lt.getClearColor(),Et=Lt.getClearAlpha(),Nt=St.r,kt=St.g,wt=St.b;ft?(g[0]=Nt,g[1]=kt,g[2]=wt,g[3]=Et,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=Nt,x[1]=kt,x[2]=wt,x[3]=Et,U.clearBufferiv(U.COLOR,0,x))}else Y|=U.COLOR_BUFFER_BIT}B&&(Y|=U.DEPTH_BUFFER_BIT),X&&(Y|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),vt.dispose(),qt.dispose(),It.dispose(),y.dispose(),G.dispose(),j.dispose(),se.dispose(),F.dispose(),Rt.dispose(),$.dispose(),$.removeEventListener("sessionstart",Yl),$.removeEventListener("sessionend",ql),ri.stop()};function tt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let S=Jt.autoReset,B=_t.enabled,X=_t.autoUpdate,Y=_t.needsUpdate,z=_t.type;ht(),Jt.autoReset=S,_t.enabled=B,_t.autoUpdate=X,_t.needsUpdate=Y,_t.type=z}function dt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function zt(S){let B=S.target;B.removeEventListener("dispose",zt),xe(B)}function xe(S){De(S),It.remove(S)}function De(S){let B=It.get(S).programs;B!==void 0&&(B.forEach(function(X){Rt.releaseProgram(X)}),S.isShaderMaterial&&Rt.releaseShaderCache(S))}this.renderBufferDirect=function(S,B,X,Y,z,ot){B===null&&(B=Wt);let ft=z.isMesh&&z.matrixWorld.determinant()<0,St=gu(S,B,X,Y,z);Pt.setMaterial(Y,ft);let Et=X.index,Nt=1;if(Y.wireframe===!0){if(Et=it.getWireframeAttribute(X),Et===void 0)return;Nt=2}let kt=X.drawRange,wt=X.attributes.position,Zt=kt.start*Nt,re=(kt.start+kt.count)*Nt;ot!==null&&(Zt=Math.max(Zt,ot.start*Nt),re=Math.min(re,(ot.start+ot.count)*Nt)),Et!==null?(Zt=Math.max(Zt,0),re=Math.min(re,Et.count)):wt!=null&&(Zt=Math.max(Zt,0),re=Math.min(re,wt.count));let ae=re-Zt;if(ae<0||ae===1/0)return;se.setup(z,Y,St,X,Et);let Ge,Kt=yt;if(Et!==null&&(Ge=Q.get(Et),Kt=Yt,Kt.setIndex(Ge)),z.isMesh)Y.wireframe===!0?(Pt.setLineWidth(Y.wireframeLinewidth*Ft()),Kt.setMode(U.LINES)):Kt.setMode(U.TRIANGLES);else if(z.isLine){let Ct=Y.linewidth;Ct===void 0&&(Ct=1),Pt.setLineWidth(Ct*Ft()),z.isLineSegments?Kt.setMode(U.LINES):z.isLineLoop?Kt.setMode(U.LINE_LOOP):Kt.setMode(U.LINE_STRIP)}else z.isPoints?Kt.setMode(U.POINTS):z.isSprite&&Kt.setMode(U.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Kt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Dt.get("WEBGL_multi_draw"))Kt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ct=z._multiDrawStarts,En=z._multiDrawCounts,jt=z._multiDrawCount,on=Et?Q.get(Et).bytesPerElement:1,Ei=It.get(Y).currentProgram.getUniforms();for(let Xe=0;Xe<jt;Xe++)Ei.setValue(U,"_gl_DrawID",Xe),Kt.render(Ct[Xe]/on,En[Xe])}else if(z.isInstancedMesh)Kt.renderInstances(Zt,ae,z.count);else if(X.isInstancedBufferGeometry){let Ct=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,En=Math.min(X.instanceCount,Ct);Kt.renderInstances(Zt,ae,En)}else Kt.render(Zt,ae)};function te(S,B,X){S.transparent===!0&&S.side===je&&S.forceSinglePass===!1?(S.side=Oe,S.needsUpdate=!0,zs(S,B,X),S.side=fn,S.needsUpdate=!0,zs(S,B,X),S.side=je):zs(S,B,X)}this.compile=function(S,B,X=null){X===null&&(X=S),f=qt.get(X),f.init(B),_.push(f),X.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),S!==X&&S.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),f.setupLights();let Y=new Set;return S.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ot=z.material;if(ot)if(Array.isArray(ot))for(let ft=0;ft<ot.length;ft++){let St=ot[ft];te(St,X,z),Y.add(St)}else te(ot,X,z),Y.add(ot)}),_.pop(),f=null,Y},this.compileAsync=function(S,B,X=null){let Y=this.compile(S,B,X);return new Promise(z=>{function ot(){if(Y.forEach(function(ft){It.get(ft).currentProgram.isReady()&&Y.delete(ft)}),Y.size===0){z(S);return}setTimeout(ot,10)}Dt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let rn=null;function Sn(S){rn&&rn(S)}function Yl(){ri.stop()}function ql(){ri.start()}let ri=new Ph;ri.setAnimationLoop(Sn),typeof self<"u"&&ri.setContext(self),this.setAnimationLoop=function(S){rn=S,$.setAnimationLoop(S),S===null?ri.stop():ri.start()},$.addEventListener("sessionstart",Yl),$.addEventListener("sessionend",ql),this.render=function(S,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(B),B=$.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,B,N),f=qt.get(S,_.length),f.init(B),_.push(f),rt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),I.setFromProjectionMatrix(rt),K=this.localClippingEnabled,H=st.init(this.clippingPlanes,K),m=vt.get(S,b.length),m.init(),b.push(m),$.enabled===!0&&$.isPresenting===!0){let ot=v.xr.getDepthSensingMesh();ot!==null&&To(ot,B,-1/0,v.sortObjects)}To(S,B,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(J,et),At=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,At&&Lt.addToRenderList(m,S),this.info.render.frame++,H===!0&&st.beginShadows();let X=f.state.shadowsArray;_t.render(X,S,B),H===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,z=m.transmissive;if(f.setupLights(),B.isArrayCamera){let ot=B.cameras;if(z.length>0)for(let ft=0,St=ot.length;ft<St;ft++){let Et=ot[ft];Zl(Y,z,S,Et)}At&&Lt.render(S);for(let ft=0,St=ot.length;ft<St;ft++){let Et=ot[ft];$l(m,S,Et,Et.viewport)}}else z.length>0&&Zl(Y,z,S,B),At&&Lt.render(S),$l(m,S,B);N!==null&&(A.updateMultisampleRenderTarget(N),A.updateRenderTargetMipmap(N)),S.isScene===!0&&S.onAfterRender(v,S,B),se.resetDefaultState(),w=-1,M=null,_.pop(),_.length>0?(f=_[_.length-1],H===!0&&st.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function To(S,B,X,Y){if(S.visible===!1)return;if(S.layers.test(B.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(B);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||I.intersectsSprite(S)){Y&&xt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(rt);let ft=j.update(S),St=S.material;St.visible&&m.push(S,ft,St,X,xt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||I.intersectsObject(S))){let ft=j.update(S),St=S.material;if(Y&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),xt.copy(S.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),xt.copy(ft.boundingSphere.center)),xt.applyMatrix4(S.matrixWorld).applyMatrix4(rt)),Array.isArray(St)){let Et=ft.groups;for(let Nt=0,kt=Et.length;Nt<kt;Nt++){let wt=Et[Nt],Zt=St[wt.materialIndex];Zt&&Zt.visible&&m.push(S,ft,Zt,X,xt.z,wt)}}else St.visible&&m.push(S,ft,St,X,xt.z,null)}}let ot=S.children;for(let ft=0,St=ot.length;ft<St;ft++)To(ot[ft],B,X,Y)}function $l(S,B,X,Y){let z=S.opaque,ot=S.transmissive,ft=S.transparent;f.setupLightsView(X),H===!0&&st.setGlobalState(v.clippingPlanes,X),Y&&Pt.viewport(T.copy(Y)),z.length>0&&Bs(z,B,X),ot.length>0&&Bs(ot,B,X),ft.length>0&&Bs(ft,B,X),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function Zl(S,B,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Y.id]===void 0&&(f.state.transmissionRenderTarget[Y.id]=new Nn(1,1,{generateMipmaps:!0,type:Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float")?Ls:Un,minFilter:xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));let ot=f.state.transmissionRenderTarget[Y.id],ft=Y.viewport||T;ot.setSize(ft.z,ft.w);let St=v.getRenderTarget();v.setRenderTarget(ot),v.getClearColor(k),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),At&&Lt.render(X);let Et=v.toneMapping;v.toneMapping=Kn;let Nt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),f.setupLightsView(Y),H===!0&&st.setGlobalState(v.clippingPlanes,Y),Bs(S,X,Y),A.updateMultisampleRenderTarget(ot),A.updateRenderTargetMipmap(ot),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let wt=0,Zt=B.length;wt<Zt;wt++){let re=B[wt],ae=re.object,Ge=re.geometry,Kt=re.material,Ct=re.group;if(Kt.side===je&&ae.layers.test(Y.layers)){let En=Kt.side;Kt.side=Oe,Kt.needsUpdate=!0,Jl(ae,X,Y,Ge,Kt,Ct),Kt.side=En,Kt.needsUpdate=!0,kt=!0}}kt===!0&&(A.updateMultisampleRenderTarget(ot),A.updateRenderTargetMipmap(ot))}v.setRenderTarget(St),v.setClearColor(k,q),Nt!==void 0&&(Y.viewport=Nt),v.toneMapping=Et}function Bs(S,B,X){let Y=B.isScene===!0?B.overrideMaterial:null;for(let z=0,ot=S.length;z<ot;z++){let ft=S[z],St=ft.object,Et=ft.geometry,Nt=Y===null?ft.material:Y,kt=ft.group;St.layers.test(X.layers)&&Jl(St,B,X,Et,Nt,kt)}}function Jl(S,B,X,Y,z,ot){S.onBeforeRender(v,B,X,Y,z,ot),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),z.onBeforeRender(v,B,X,Y,S,ot),z.transparent===!0&&z.side===je&&z.forceSinglePass===!1?(z.side=Oe,z.needsUpdate=!0,v.renderBufferDirect(X,B,Y,z,S,ot),z.side=fn,z.needsUpdate=!0,v.renderBufferDirect(X,B,Y,z,S,ot),z.side=je):v.renderBufferDirect(X,B,Y,z,S,ot),S.onAfterRender(v,B,X,Y,z,ot)}function zs(S,B,X){B.isScene!==!0&&(B=Wt);let Y=It.get(S),z=f.state.lights,ot=f.state.shadowsArray,ft=z.state.version,St=Rt.getParameters(S,z.state,ot,B,X),Et=Rt.getProgramCacheKey(St),Nt=Y.programs;Y.environment=S.isMeshStandardMaterial?B.environment:null,Y.fog=B.fog,Y.envMap=(S.isMeshStandardMaterial?G:y).get(S.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&S.envMap===null?B.environmentRotation:S.envMapRotation,Nt===void 0&&(S.addEventListener("dispose",zt),Nt=new Map,Y.programs=Nt);let kt=Nt.get(Et);if(kt!==void 0){if(Y.currentProgram===kt&&Y.lightsStateVersion===ft)return jl(S,St),kt}else St.uniforms=Rt.getUniforms(S),S.onBeforeCompile(St,v),kt=Rt.acquireProgram(St,Et),Nt.set(Et,kt),Y.uniforms=St.uniforms;let wt=Y.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(wt.clippingPlanes=st.uniform),jl(S,St),Y.needsLights=vu(S),Y.lightsStateVersion=ft,Y.needsLights&&(wt.ambientLightColor.value=z.state.ambient,wt.lightProbe.value=z.state.probe,wt.directionalLights.value=z.state.directional,wt.directionalLightShadows.value=z.state.directionalShadow,wt.spotLights.value=z.state.spot,wt.spotLightShadows.value=z.state.spotShadow,wt.rectAreaLights.value=z.state.rectArea,wt.ltc_1.value=z.state.rectAreaLTC1,wt.ltc_2.value=z.state.rectAreaLTC2,wt.pointLights.value=z.state.point,wt.pointLightShadows.value=z.state.pointShadow,wt.hemisphereLights.value=z.state.hemi,wt.directionalShadowMap.value=z.state.directionalShadowMap,wt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,wt.spotShadowMap.value=z.state.spotShadowMap,wt.spotLightMatrix.value=z.state.spotLightMatrix,wt.spotLightMap.value=z.state.spotLightMap,wt.pointShadowMap.value=z.state.pointShadowMap,wt.pointShadowMatrix.value=z.state.pointShadowMatrix),Y.currentProgram=kt,Y.uniformsList=null,kt}function Kl(S){if(S.uniformsList===null){let B=S.currentProgram.getUniforms();S.uniformsList=Xi.seqWithValue(B.seq,S.uniforms)}return S.uniformsList}function jl(S,B){let X=It.get(S);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function gu(S,B,X,Y,z){B.isScene!==!0&&(B=Wt),A.resetTextureUnits();let ot=B.fog,ft=Y.isMeshStandardMaterial?B.environment:null,St=N===null?v.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ns,Et=(Y.isMeshStandardMaterial?G:y).get(Y.envMap||ft),Nt=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,kt=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),wt=!!X.morphAttributes.position,Zt=!!X.morphAttributes.normal,re=!!X.morphAttributes.color,ae=Kn;Y.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(ae=v.toneMapping);let Ge=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Kt=Ge!==void 0?Ge.length:0,Ct=It.get(Y),En=f.state.lights;if(H===!0&&(K===!0||S!==M)){let Je=S===M&&Y.id===w;st.setState(Y,S,Je)}let jt=!1;Y.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==En.state.version||Ct.outputColorSpace!==St||z.isBatchedMesh&&Ct.batching===!1||!z.isBatchedMesh&&Ct.batching===!0||z.isBatchedMesh&&Ct.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ct.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ct.instancing===!1||!z.isInstancedMesh&&Ct.instancing===!0||z.isSkinnedMesh&&Ct.skinning===!1||!z.isSkinnedMesh&&Ct.skinning===!0||z.isInstancedMesh&&Ct.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ct.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ct.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ct.instancingMorph===!1&&z.morphTexture!==null||Ct.envMap!==Et||Y.fog===!0&&Ct.fog!==ot||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==st.numPlanes||Ct.numIntersection!==st.numIntersection)||Ct.vertexAlphas!==Nt||Ct.vertexTangents!==kt||Ct.morphTargets!==wt||Ct.morphNormals!==Zt||Ct.morphColors!==re||Ct.toneMapping!==ae||Ct.morphTargetsCount!==Kt)&&(jt=!0):(jt=!0,Ct.__version=Y.version);let on=Ct.currentProgram;jt===!0&&(on=zs(Y,B,z));let Ei=!1,Xe=!1,cs=!1,le=on.getUniforms(),xn=Ct.uniforms;if(Pt.useProgram(on.program)&&(Ei=!0,Xe=!0,cs=!0),Y.id!==w&&(w=Y.id,Xe=!0),Ei||M!==S){Pt.buffers.depth.getReversed()?(Z.copy(S.projectionMatrix),Md(Z),Sd(Z),le.setValue(U,"projectionMatrix",Z)):le.setValue(U,"projectionMatrix",S.projectionMatrix),le.setValue(U,"viewMatrix",S.matrixWorldInverse);let Vn=le.map.cameraPosition;Vn!==void 0&&Vn.setValue(U,lt.setFromMatrixPosition(S.matrixWorld)),Bt.logarithmicDepthBuffer&&le.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&le.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,Xe=!0,cs=!0)}if(z.isSkinnedMesh){le.setOptional(U,z,"bindMatrix"),le.setOptional(U,z,"bindMatrixInverse");let Je=z.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),le.setValue(U,"boneTexture",Je.boneTexture,A))}z.isBatchedMesh&&(le.setOptional(U,z,"batchingTexture"),le.setValue(U,"batchingTexture",z._matricesTexture,A),le.setOptional(U,z,"batchingIdTexture"),le.setValue(U,"batchingIdTexture",z._indirectTexture,A),le.setOptional(U,z,"batchingColorTexture"),z._colorsTexture!==null&&le.setValue(U,"batchingColorTexture",z._colorsTexture,A));let hs=X.morphAttributes;if((hs.position!==void 0||hs.normal!==void 0||hs.color!==void 0)&&Ut.update(z,X,on),(Xe||Ct.receiveShadow!==z.receiveShadow)&&(Ct.receiveShadow=z.receiveShadow,le.setValue(U,"receiveShadow",z.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(xn.envMap.value=Et,xn.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&B.environment!==null&&(xn.envMapIntensity.value=B.environmentIntensity),Xe&&(le.setValue(U,"toneMappingExposure",v.toneMappingExposure),Ct.needsLights&&xu(xn,cs),ot&&Y.fog===!0&&ut.refreshFogUniforms(xn,ot),ut.refreshMaterialUniforms(xn,Y,V,nt,f.state.transmissionRenderTarget[S.id]),Xi.upload(U,Kl(Ct),xn,A)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Xi.upload(U,Kl(Ct),xn,A),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&le.setValue(U,"center",z.center),le.setValue(U,"modelViewMatrix",z.modelViewMatrix),le.setValue(U,"normalMatrix",z.normalMatrix),le.setValue(U,"modelMatrix",z.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Je=Y.uniformsGroups;for(let Vn=0,Hn=Je.length;Vn<Hn;Vn++){let Ql=Je[Vn];F.update(Ql,on),F.bind(Ql,on)}}return on}function xu(S,B){S.ambientLightColor.needsUpdate=B,S.lightProbe.needsUpdate=B,S.directionalLights.needsUpdate=B,S.directionalLightShadows.needsUpdate=B,S.pointLights.needsUpdate=B,S.pointLightShadows.needsUpdate=B,S.spotLights.needsUpdate=B,S.spotLightShadows.needsUpdate=B,S.rectAreaLights.needsUpdate=B,S.hemisphereLights.needsUpdate=B}function vu(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(S,B,X){It.get(S.texture).__webglTexture=B,It.get(S.depthTexture).__webglTexture=X;let Y=It.get(S);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=X===void 0,Y.__autoAllocateDepthBuffer||Dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,B){let X=It.get(S);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(S,B=0,X=0){N=S,E=B,R=X;let Y=!0,z=null,ot=!1,ft=!1;if(S){let Et=It.get(S);if(Et.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(U.FRAMEBUFFER,null),Y=!1;else if(Et.__webglFramebuffer===void 0)A.setupRenderTarget(S);else if(Et.__hasExternalTextures)A.rebindTextures(S,It.get(S.texture).__webglTexture,It.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let wt=S.depthTexture;if(Et.__boundDepthTexture!==wt){if(wt!==null&&It.has(wt)&&(S.width!==wt.image.width||S.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(S)}}let Nt=S.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(ft=!0);let kt=It.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(kt[B])?z=kt[B][X]:z=kt[B],ot=!0):S.samples>0&&A.useMultisampledRTT(S)===!1?z=It.get(S).__webglMultisampledFramebuffer:Array.isArray(kt)?z=kt[X]:z=kt,T.copy(S.viewport),O.copy(S.scissor),P=S.scissorTest}else T.copy(at).multiplyScalar(V).floor(),O.copy(gt).multiplyScalar(V).floor(),P=L;if(Pt.bindFramebuffer(U.FRAMEBUFFER,z)&&Y&&Pt.drawBuffers(S,z),Pt.viewport(T),Pt.scissor(O),Pt.setScissorTest(P),ot){let Et=It.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,Et.__webglTexture,X)}else if(ft){let Et=It.get(S.texture),Nt=B||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Et.__webglTexture,X||0,Nt)}w=-1},this.readRenderTargetPixels=function(S,B,X,Y,z,ot,ft){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=It.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ft!==void 0&&(St=St[ft]),St){Pt.bindFramebuffer(U.FRAMEBUFFER,St);try{let Et=S.texture,Nt=Et.format,kt=Et.type;if(!Bt.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Bt.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=S.width-Y&&X>=0&&X<=S.height-z&&U.readPixels(B,X,Y,z,Ht.convert(Nt),Ht.convert(kt),ot)}finally{let Et=N!==null?It.get(N).__webglFramebuffer:null;Pt.bindFramebuffer(U.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(S,B,X,Y,z,ot,ft){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=It.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ft!==void 0&&(St=St[ft]),St){let Et=S.texture,Nt=Et.format,kt=Et.type;if(!Bt.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Bt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=S.width-Y&&X>=0&&X<=S.height-z){Pt.bindFramebuffer(U.FRAMEBUFFER,St);let wt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,wt),U.bufferData(U.PIXEL_PACK_BUFFER,ot.byteLength,U.STREAM_READ),U.readPixels(B,X,Y,z,Ht.convert(Nt),Ht.convert(kt),0);let Zt=N!==null?It.get(N).__webglFramebuffer:null;Pt.bindFramebuffer(U.FRAMEBUFFER,Zt);let re=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await bd(U,re,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,wt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ot),U.deleteBuffer(wt),U.deleteSync(re),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,B=null,X=0){S.isTexture!==!0&&(gs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,S=arguments[1]);let Y=Math.pow(2,-X),z=Math.floor(S.image.width*Y),ot=Math.floor(S.image.height*Y),ft=B!==null?B.x:0,St=B!==null?B.y:0;A.setTexture2D(S,0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,ft,St,z,ot),Pt.unbindTexture()},this.copyTextureToTexture=function(S,B,X=null,Y=null,z=0){S.isTexture!==!0&&(gs("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,S=arguments[1],B=arguments[2],z=arguments[3]||0,X=null);let ot,ft,St,Et,Nt,kt,wt,Zt,re,ae=S.isCompressedTexture?S.mipmaps[z]:S.image;X!==null?(ot=X.max.x-X.min.x,ft=X.max.y-X.min.y,St=X.isBox3?X.max.z-X.min.z:1,Et=X.min.x,Nt=X.min.y,kt=X.isBox3?X.min.z:0):(ot=ae.width,ft=ae.height,St=ae.depth||1,Et=0,Nt=0,kt=0),Y!==null?(wt=Y.x,Zt=Y.y,re=Y.z):(wt=0,Zt=0,re=0);let Ge=Ht.convert(B.format),Kt=Ht.convert(B.type),Ct;B.isData3DTexture?(A.setTexture3D(B,0),Ct=U.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(A.setTexture2DArray(B,0),Ct=U.TEXTURE_2D_ARRAY):(A.setTexture2D(B,0),Ct=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);let En=U.getParameter(U.UNPACK_ROW_LENGTH),jt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),on=U.getParameter(U.UNPACK_SKIP_PIXELS),Ei=U.getParameter(U.UNPACK_SKIP_ROWS),Xe=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ae.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ae.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Et),U.pixelStorei(U.UNPACK_SKIP_ROWS,Nt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,kt);let cs=S.isDataArrayTexture||S.isData3DTexture,le=B.isDataArrayTexture||B.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let xn=It.get(S),hs=It.get(B),Je=It.get(xn.__renderTarget),Vn=It.get(hs.__renderTarget);Pt.bindFramebuffer(U.READ_FRAMEBUFFER,Je.__webglFramebuffer),Pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Vn.__webglFramebuffer);for(let Hn=0;Hn<St;Hn++)cs&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,It.get(S).__webglTexture,z,kt+Hn),S.isDepthTexture?(le&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,It.get(B).__webglTexture,z,re+Hn),U.blitFramebuffer(Et,Nt,ot,ft,wt,Zt,ot,ft,U.DEPTH_BUFFER_BIT,U.NEAREST)):le?U.copyTexSubImage3D(Ct,z,wt,Zt,re+Hn,Et,Nt,ot,ft):U.copyTexSubImage2D(Ct,z,wt,Zt,re+Hn,Et,Nt,ot,ft);Pt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else le?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(Ct,z,wt,Zt,re,ot,ft,St,Ge,Kt,ae.data):B.isCompressedArrayTexture?U.compressedTexSubImage3D(Ct,z,wt,Zt,re,ot,ft,St,Ge,ae.data):U.texSubImage3D(Ct,z,wt,Zt,re,ot,ft,St,Ge,Kt,ae):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,z,wt,Zt,ot,ft,Ge,Kt,ae.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,z,wt,Zt,ae.width,ae.height,Ge,ae.data):U.texSubImage2D(U.TEXTURE_2D,z,wt,Zt,ot,ft,Ge,Kt,ae);U.pixelStorei(U.UNPACK_ROW_LENGTH,En),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,jt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,on),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ei),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Xe),z===0&&B.generateMipmaps&&U.generateMipmap(Ct),Pt.unbindTexture()},this.copyTextureToTexture3D=function(S,B,X=null,Y=null,z=0){return S.isTexture!==!0&&(gs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Y=arguments[1]||null,S=arguments[2],B=arguments[3],z=arguments[4]||0),gs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,B,X,Y,z)},this.initRenderTarget=function(S){It.get(S).__webglFramebuffer===void 0&&A.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?A.setTextureCube(S,0):S.isData3DTexture?A.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?A.setTexture2DArray(S,0):A.setTexture2D(S,0),Pt.unbindTexture()},this.resetState=function(){E=0,R=0,N=null,Pt.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}};var Cr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ot(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Pr=class extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var tn=class extends On{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ir=new D,Lr=new D,eh=new ce,ms=new Es,ar=new Qn,ea=new D,nh=new D,Rs=class extends Pe{constructor(t=new de,e=new tn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ir.fromBufferAttribute(e,s-1),Lr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ir.distanceTo(Lr);t.setAttribute("lineDistance",new ue(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ar.copy(n.boundingSphere),ar.applyMatrix4(s),ar.radius+=r,t.ray.intersectsSphere(ar)===!1)return;eh.copy(s).invert(),ms.copy(t.ray).applyMatrix4(eh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let f=h.getX(x),b=h.getX(x+1),_=lr(this,t,ms,l,f,b);_&&e.push(_)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(p),f=lr(this,t,ms,l,x,m);f&&e.push(f)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let f=lr(this,t,ms,l,x,x+1);f&&e.push(f)}if(this.isLineLoop){let x=lr(this,t,ms,l,g-1,p);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function lr(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(Ir.fromBufferAttribute(o,s),Lr.fromBufferAttribute(o,r),e.distanceSqToSegment(Ir,Lr,ea,nh)>n)return;ea.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ea);if(!(l<t.near||l>t.far))return{distance:l,point:nh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var ih=new D,sh=new D,Bn=class extends Rs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)ih.fromBufferAttribute(e,s),sh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ih.distanceTo(sh);t.setAttribute("lineDistance",new ue(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Dr=class extends $e{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var v0={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Nh(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,p;if(n&&(r=S0(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return Cs(r,o,e,a,l,p,0),o}};function Nh(i,t,e,n,s){let r,o;if(s===U0(i,t,e,n)>0)for(r=t;r<e;r+=n)o=rh(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=rh(r,i[r],i[r+1],o);return o&&Wr(o,o.next)&&(Is(o),o=o.next),o}function _i(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Wr(e,e.next)||me(e.prev,e,e.next)===0)){if(Is(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Cs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&R0(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?y0(i,n,s,r):_0(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Is(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=b0(_i(i),t,e),Cs(i,t,e,n,s,r,2)):o===2&&M0(i,t,e,n,s,r):Cs(_i(i),t,e,n,s,r,1);break}}}function _0(i){let t=i.prev,e=i,n=i.next;if(me(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,p=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Vi(s,a,r,l,o,c,g.x,g.y)&&me(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function y0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(me(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,p=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,f=sl(p,g,t,e,n),b=sl(x,m,t,e,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=f&&v&&v.z<=b;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Vi(a,h,l,u,c,d,_.x,_.y)&&me(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Vi(a,h,l,u,c,d,v.x,v.y)&&me(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=f;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Vi(a,h,l,u,c,d,_.x,_.y)&&me(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=b;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Vi(a,h,l,u,c,d,v.x,v.y)&&me(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function b0(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Wr(s,r)&&Fh(s,n,n.next,r)&&Ps(s,r)&&Ps(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Is(n),Is(n.next),n=i=r),n=n.next}while(n!==i);return _i(n)}function M0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&I0(o,a)){let l=Oh(o,a);o=_i(o,o.next),l=_i(l,l.next),Cs(o,t,e,n,s,r,0),Cs(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function S0(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Nh(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(P0(c));for(s.sort(E0),r=0;r<s.length;r++)e=w0(s[r],e);return e}function E0(i,t){return i.x-t.x}function w0(i,t){let e=T0(i,t);if(!e)return t;let n=Oh(e,i);return _i(n,n.next),_i(e,e.next)}function T0(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Vi(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Ps(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&A0(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function A0(i,t){return me(i.prev,i,t.prev)<0&&me(t.next,i,i.next)<0}function R0(i,t,e,n){let s=i;do s.z===0&&(s.z=sl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,C0(s)}function C0(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function sl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function P0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Vi(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function I0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!L0(i,t)&&(Ps(i,t)&&Ps(t,i)&&D0(i,t)&&(me(i.prev,i,t.prev)||me(i,t.prev,t))||Wr(i,t)&&me(i.prev,i,i.next)>0&&me(t.prev,t,t.next)>0)}function me(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Wr(i,t){return i.x===t.x&&i.y===t.y}function Fh(i,t,e,n){let s=hr(me(i,t,e)),r=hr(me(i,t,n)),o=hr(me(e,n,i)),a=hr(me(e,n,t));return!!(s!==r&&o!==a||s===0&&cr(i,e,t)||r===0&&cr(i,n,t)||o===0&&cr(e,i,n)||a===0&&cr(e,t,n))}function cr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function hr(i){return i>0?1:i<0?-1:0}function L0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Fh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ps(i,t){return me(i.prev,i,i.next)<0?me(i,t,i.next)>=0&&me(i,i.prev,t)>=0:me(i,t,i.prev)<0||me(i,i.next,t)<0}function D0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Oh(i,t){let e=new rl(i.i,i.x,i.y),n=new rl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function rh(i,t,e,n){let s=new rl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Is(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function rl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function U0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ur=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];oh(t),ah(n,t);let o=t.length;e.forEach(oh);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,ah(n,e[l]);let a=v0.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function oh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ah(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Nr=class extends On{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new Ot(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var yi=class extends On{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wh,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Fr=class extends tn{static get type(){return"LineDashedMaterial"}constructor(t){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function ur(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function N0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ts=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ol=class extends ts{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sc,endingEnd:sc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case rc:r=t,a=2*e-n;break;case oc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case rc:o=t,l=2*n-e;break;case oc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,f=-d*m+2*d*x-d*g,b=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-p)*m+(1.5+p)*x+.5*g,v=p*m-p*x;for(let C=0;C!==a;++C)r[C]=f*o[h+C]+b*o[c+C]+_*o[l+C]+v*o[u+C];return r}},al=class extends ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},ll=class extends ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},mn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ur(e,this.TimeBufferType),this.values=ur(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ur(t.times,Array),values:ur(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ol(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case xr:e=this.InterpolantFactoryMethodDiscrete;break;case Va:e=this.InterpolantFactoryMethodLinear;break;case Ro:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xr;case this.InterpolantFactoryMethodLinear:return Va;case this.InterpolantFactoryMethodSmooth:return Ro}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&N0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ro,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=Va;var bi=class extends mn{constructor(t,e,n){super(t,e,n)}};bi.prototype.ValueTypeName="bool";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=xr;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends mn{};cl.prototype.ValueTypeName="color";var hl=class extends mn{};hl.prototype.ValueTypeName="number";var ul=class extends ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)pn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Or=class extends mn{InterpolantFactoryMethodLinear(t){return new ul(this.times,this.values,this.getValueSize(),t)}};Or.prototype.ValueTypeName="quaternion";Or.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends mn{constructor(t,e,n){super(t,e,n)}};Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=xr;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends mn{};dl.prototype.ValueTypeName="vector";var fl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},F0=new fl,pl=class{constructor(t){this.manager=t!==void 0?t:F0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Br=class extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},zr=class extends Br{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},na=new ce,lh=new D,ch=new D,ml=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;lh.setFromMatrixPosition(t.matrixWorld),e.position.copy(lh),ch.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ch),e.updateMatrixWorld(),na.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(na),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(na)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var gl=class extends ml{constructor(){super(new Qi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},kr=class extends Br{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new gl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Pl="\\[\\]\\.:\\/",O0=new RegExp("["+Pl+"]","g"),Il="[^"+Pl+"]",B0="[^"+Pl.replace("\\.","")+"]",z0=/((?:WC+[\/:])*)/.source.replace("WC",Il),k0=/(WCOD+)?/.source.replace("WCOD",B0),V0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Il),H0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Il),G0=new RegExp("^"+z0+k0+V0+H0+"$"),W0=["material","materials","bones","map"],xl=class{constructor(t,e,n){let s=n||he.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},he=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(O0,"")}static parseTrackName(t){let e=G0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);W0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};he.Composite=xl;he.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};he.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};he.prototype.GetterByBindingType=[he.prototype._getValue_direct,he.prototype._getValue_array,he.prototype._getValue_arrayElement,he.prototype._getValue_toArray];he.prototype.SetterByBindingTypeAndVersioning=[[he.prototype._setValue_direct,he.prototype._setValue_direct_setNeedsUpdate,he.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[he.prototype._setValue_array,he.prototype._setValue_array_setNeedsUpdate,he.prototype._setValue_array_setMatrixWorldNeedsUpdate],[he.prototype._setValue_arrayElement,he.prototype._setValue_arrayElement_setNeedsUpdate,he.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[he.prototype._setValue_fromArray,he.prototype._setValue_fromArray_setNeedsUpdate,he.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ax=new Float32Array(1);var hh=new ce,es=class{constructor(t,e,n=0,s=1/0){this.ray=new Es(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ws,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return hh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hh),this}intersectObject(t,e=!0,n=[]){return vl(t,this,n,e),n.sort(uh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)vl(t[s],this,n,e);return n.sort(uh),n}};function uh(i,t){return i.distance-t.distance}function vl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)vl(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_l}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_l);var Bh=i=>{let t,e=new Set,n=(c,h)=>{let u=typeof c=="function"?c(t):c;if(!Object.is(u,t)){let d=t;t=h??(typeof u!="object"||u===null)?u:Object.assign({},t,u),e.forEach(p=>p(t,d))}},s=()=>t,a={setState:n,getState:s,getInitialState:()=>l,subscribe:c=>(e.add(c),()=>e.delete(c))},l=t=i(n,s,a);return a},zh=i=>i?Bh(i):Bh;var kh=()=>zh()(i=>({projection:"perspective",view:"persp",activeTool:"select",units:"m",cursor:null,message:"",vcbLabel:"",vcbValue:"",selection:{faces:[],edges:[]},canUndo:!1,canRedo:!1,undoLabel:"",redoLabel:"",stats:{faces:0,edges:0},paintColor:"#c9a27a",set:t=>i(t)}));var Mt=(i,t)=>[i[0]+t[0],i[1]+t[1],i[2]+t[2]],mt=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],Tt=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],bt=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],en=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],nn=i=>Math.hypot(i[0],i[1],i[2]),ee=(i,t)=>nn(mt(i,t)),fe=i=>{let t=nn(i)||1;return[i[0]/t,i[1]/t,i[2]/t]},zn=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e];function gn(i){let t=0,e=0,n=0;for(let s=0;s<i.length;s++){let r=i[s],o=i[(s+1)%i.length];t+=(r[1]-o[1])*(r[2]+o[2]),e+=(r[2]-o[2])*(r[0]+o[0]),n+=(r[0]-o[0])*(r[1]+o[1])}return[t,e,n]}function Te(i){let t=fe(i),e=Math.abs(t[2])>.999?[1,0,0]:fe(en([0,0,1],t));Math.abs(t[2])>.999&&t[2]<0&&(e=[1,0,0]);let n=fe(en(t,e));return[e,n]}var We=(i,t,e,n)=>{let s=mt(i,t);return[bt(s,e),bt(s,n)]};function Ze(i,t){let e=!1;for(let n=0,s=t.length-1;n<t.length;s=n++){let r=t[n],o=t[s];r[1]>i[1]!=o[1]>i[1]&&i[0]<(o[0]-r[0])*(i[1]-r[1])/(o[1]-r[1])+r[0]&&(e=!e)}return e}function Ll(i,t,e,n){let s=(h,u,d)=>(u[0]-h[0])*(d[1]-h[1])-(u[1]-h[1])*(d[0]-h[0]),r=s(i,t,e),o=s(i,t,n),a=s(e,n,i),l=s(e,n,t),c=1e-9;return(r>c&&o<-c||r<-c&&o>c)&&(a>c&&l<-c||a<-c&&l>c)}function sn(i,t,e,n){let s=mt(i,e),r=bt(t,t),o=bt(t,n),a=bt(n,n),l=bt(t,s),c=bt(n,s),h=r*a-o*o;return h<1e-12?[NaN,NaN]:[(o*c-a*l)/h,(r*c-o*l)/h]}var Xr=1e-4,X0=.1,Vh=.04,Ds=.12,Hh=.02,Dl="#fdfcfa",Gh="#3a3d42",Y0="#8fb4cc",q0="#7a4a2b",Ul="#8f5a36",$0="#d9d4cb",Z0="#dcd7cc",Wh=.06,Nl="#a9cfe3",_e=(i,t)=>i[(t+i.length)%i.length],ei=class{constructor(){this.verts=new Map;this.edges=new Map;this.faces=new Map;this.openings=new Map;this.items=new Map;this.solo=new Set;this.adj=new Map;this.grid=new Map;this.nextId=1;this.version=0}key(t){let e=n=>Math.round(n/Xr);return e(t[0])+","+e(t[1])+","+e(t[2])}p(t){return this.verts.get(t)}findVertex(t){return this.grid.get(this.key(t))}addVertex(t){let e=this.key(t),n=this.grid.get(e);if(n!==void 0)return n;let s=this.nextId++;return this.verts.set(s,[t[0],t[1],t[2]]),this.grid.set(e,s),this.adj.set(s,new Set),s}moveVertex(t,e){let n=this.verts.get(t);this.grid.get(this.key(n))===t&&this.grid.delete(this.key(n)),this.verts.set(t,[e[0],e[1],e[2]]),this.solo.has(t)||this.grid.set(this.key(e),t)}edgeBetween(t,e){for(let n of this.adj.get(t)||[]){let[s,r]=this.edges.get(n);if(s===t&&r===e||s===e&&r===t)return n}}addEdge(t,e){if(t===e)return-1;let n=this.edgeBetween(t,e);if(n!==void 0)return n;let s=this.nextId++;return this.edges.set(s,[t,e]),this.adj.get(t).add(s),this.adj.get(e).add(s),s}dropEdge(t){let e=this.edges.get(t);e&&(this.edges.delete(t),this.adj.get(e[0])?.delete(t),this.adj.get(e[1])?.delete(t))}neighbors(t){return[...this.adj.get(t)||[]].map(e=>{let[n,s]=this.edges.get(e);return n===t?s:n})}degree(t){return this.adj.get(t)?.size||0}usedByFace(t){for(let e of this.faces.values())for(let n of this.rings(e))if(n.includes(t))return!0;return!1}dropVertexIfOrphan(t){if(this.degree(t)===0&&!this.usedByFace(t)){let e=this.verts.get(t);e&&this.grid.get(this.key(e))===t&&this.grid.delete(this.key(e)),this.verts.delete(t),this.adj.delete(t),this.solo.delete(t)}}rings(t){return[t.loop,...t.holes]}ringHas(t,e,n){for(let s=0;s<t.length;s++){let r=t[s],o=_e(t,s+1);if(r===e&&o===n||r===n&&o===e)return!0}return!1}facesOfEdge(t){let[e,n]=this.edges.get(t);return[...this.faces.values()].filter(s=>this.rings(s).some(r=>this.ringHas(r,e,n)))}normal(t){return fe(gn(t.loop.map(e=>this.p(e))))}area(t){let e=nn(gn(t.loop.map(n=>this.p(n))))/2;for(let n of t.holes)e-=nn(gn(n.map(s=>this.p(s))))/2;return e}addFace(t,e=[],n){let s={id:this.nextId++,loop:t,holes:e,color:n};for(let r of this.rings(s))for(let o=0;o<r.length;o++)this.addEdge(r[o],_e(r,o+1));return this.faces.set(s.id,s),s}poly2(t,e){let n=this.normal(t),[s,r]=Te(n),o=this.p(t.loop[0]);return e.map(a=>We(this.p(a),o,s,r))}insideFace(t,e){let n=this.normal(t),s=this.p(t.loop[0]);if(Math.abs(bt(mt(e,s),n))>.001)return!1;let[r,o]=Te(n),a=We(e,s,r,o);return Ze(a,t.loop.map(l=>We(this.p(l),s,r,o)))?!t.holes.some(l=>Ze(a,l.map(c=>We(this.p(c),s,r,o)))):!1}coplanar(t,e){let n=this.normal(t),s=this.normal(e);return Math.abs(Math.abs(bt(n,s))-1)<1e-4&&Math.abs(bt(mt(this.p(e.loop[0]),this.p(t.loop[0])),n))<.001}insertPoint(t){let e=this.findVertex(t);if(e!==void 0)return e;for(let[n,[s,r]]of this.edges){if(this.solo.has(s))continue;let o=this.p(s),a=this.p(r),l=mt(a,o),c=bt(l,l);if(c<1e-12)continue;let h=bt(mt(t,o),l)/c;if(!(h<=1e-6||h>=1-1e-6)&&ee(Mt(o,Tt(l,h)),t)<Xr)return this.splitEdge(n,t)}return this.addVertex(t)}splitEdge(t,e){let[n,s]=this.edges.get(t),r=this.addVertex(e);if(r===n||r===s)return r;for(let o of this.faces.values())for(let a of this.rings(o))for(let l=0;l<a.length;l++){let c=a[l],h=_e(a,l+1);if(c===n&&h===s||c===s&&h===n){a.splice(l+1,0,r);break}}return this.dropEdge(t),this.addEdge(n,r),this.addEdge(r,s),r}drawSegment(t,e){let n=this.insertPoint(t),s=this.insertPoint(e);if(n===s)return[];let r=this.p(n),o=this.p(s),a=mt(o,r),l=bt(a,a),c=[];for(let[p,g]of this.verts){if(p===n||p===s||this.solo.has(p))continue;let x=bt(mt(g,r),a)/l;x>1e-6&&x<1-1e-6&&ee(Mt(r,Tt(a,x)),g)<Xr&&c.push({t:x,v:p})}for(let[p,[g,x]]of this.edges){if(g===n||g===s||x===n||x===s||this.solo.has(g))continue;let m=this.p(g),f=mt(this.p(x),m),[b,_]=sn(r,a,m,f);if(!(b>1e-6&&b<1-1e-6&&_>1e-6&&_<1-1e-6))continue;let v=Mt(r,Tt(a,b)),C=Mt(m,Tt(f,_));ee(v,C)<Xr&&c.push({t:b,e:p,p:v})}c.sort((p,g)=>p.t-g.t);let h=[],u=n;for(let p of c){let g=p.v??(this.edges.has(p.e)?this.splitEdge(p.e,p.p):this.insertPoint(p.p)),x=this.link(u,g);x>=0&&h.push(x),u=g}let d=this.link(u,s);return d>=0&&h.push(d),this.version++,h}link(t,e){if(t===e)return-1;let n=this.edgeBetween(t,e);if(n!==void 0)return n;if(this.inOpening(zn(this.p(t),this.p(e),.5)))return-1;let s=this.addEdge(t,e);return this.afterEdge(t,e),s}inOpening(t){for(let e of this.openings.values()){let n=e.ring.map(a=>this.p(a)),s=fe(gn(n));if(Math.abs(bt(mt(t,n[0]),s))>.001)continue;let[r,o]=Te(s);if(Ze(We(t,n[0],r,o),n.map(a=>We(a,n[0],r,o))))return!0}return!1}afterEdge(t,e){let n=this.p(t),s=this.p(e),r=zn(n,s,.5);for(let l of[...this.faces.values()]){let c=l.loop.indexOf(t),h=l.loop.indexOf(e);if(c<0||h<0||!this.insideFace(l,r))continue;let u=l.loop,d=[],p=[];for(let m=c;d.push(u[m]),m!==h;m=(m+1)%u.length);for(let m=h;p.push(u[m]),m!==c;m=(m+1)%u.length);if(d.length<3||p.length<3)continue;this.faces.delete(l.id);let g=this.addFace(d,[],l.color),x=this.addFace(p,[],l.color);for(let m of l.holes){let f=this.p(m[0]);(this.insideFace(g,f)||!this.insideFace(x,f)?g:x).holes.push(m)}return}let o=[],a=mt(s,n);for(let l of[...this.neighbors(t),...this.neighbors(e)]){if(l===t||l===e)continue;let c=en(a,mt(this.p(l),n));if(nn(c)<1e-9*Math.max(1,bt(a,a)))continue;let h=fe(c);o.some(u=>Math.abs(Math.abs(bt(u.n,h))-1)<1e-6)||o.push({n:h,o:n})}for(let l of o){let c=this.planePath(e,t,l.n,l.o);if(!c||c.length<3||!this.simple(c,l.n))continue;let h=[...c].sort((u,d)=>u-d).join(",");[...this.faces.values()].some(u=>[...u.loop].sort((d,p)=>d-p).join(",")===h)||[...this.openings.values()].some(u=>u.ring.some(d=>c.includes(d))&&this.openingHost(u.id)&&c.every(d=>Math.abs(bt(mt(this.p(d),this.p(u.ring[0])),this.normal(this.openingHost(u.id))))<.001))||this.newFace(c)}}planePath(t,e,n,s){let r=l=>Math.abs(bt(mt(this.p(l),s),n))<.001,o=new Map([[t,-1]]),a=[t];for(;a.length;){let l=a.shift();for(let c of this.neighbors(l))if(!(l===t&&c===e)&&!(o.has(c)||!r(c))){if(o.set(c,l),c===e){let h=[e],u=l;for(;u!==-1;)h.push(u),u=o.get(u);return h.reverse().reverse()}a.push(c)}}return null}simple(t,e){let[n,s]=Te(e),r=this.p(t[0]),o=t.map(l=>We(this.p(l),r,n,s)),a=o.length;if(Math.abs(nn(gn(t.map(l=>this.p(l)))))<1e-8)return!1;for(let l=0;l<a;l++)for(let c=l+2;c<a;c++)if(!(l===0&&c===a-1)&&Ll(o[l],o[(l+1)%a],o[c],o[(c+1)%a]))return!1;return!0}centroid(t){let e=[0,0,0],n=0;for(let[s,r]of this.verts)t?.has(s)||this.solo.has(s)||(e=Mt(e,r),n++);return n?Tt(e,1/n):null}newFace(t){let e=t.map(a=>this.p(a)),n=fe(gn(e)),s=this.addFace(t),r=[...this.faces.values()].filter(a=>a!==s&&!this.items.has(a.g)&&this.coplanar(s,a)&&!a.loop.some(l=>t.includes(l))&&t.every(l=>this.insideFace(a,this.p(l)))).sort((a,l)=>this.area(a)-this.area(l))[0],o;if(r)o=this.normal(r);else if(Math.abs(n[2])>.999)o=[0,0,1];else{let a=this.centroid(new Set(t));o=a&&Math.abs(bt(mt(e[0],a),n))>.001?bt(mt(e[0],a),n)>0?n:Tt(n,-1):n}bt(n,o)<0&&(s.loop.reverse(),n=Tt(n,-1)),r&&r.holes.push([...s.loop].reverse());for(let a of[...this.faces.values()]){if(a===s||this.items.has(a.g)||!this.coplanar(s,a)||a.loop.some(c=>t.includes(c))||!a.loop.every(c=>this.insideFace(s,this.p(c))))continue;let l=this.normal(a);s.holes.push(bt(l,n)>0?[...a.loop].reverse():[...a.loop])}}deleteFace(t){let e=this.faces.get(t);if(!e)return;if(e.g){this.removeOpening(e.g);return}let n=this.openingsIn(e);this.faces.delete(t),n.forEach(s=>this.removeOpening(s.id)),this.version++}deleteEdge(t){if(!this.edges.has(t))return;let e=this.facesOfEdge(t),[n,s]=this.edges.get(t),r=e.find(o=>o.g);if(r){this.removeOpening(r.g);return}if(e.length===2&&this.coplanar(e[0],e[1])&&e[0].loop.includes(n)&&e[1].loop.includes(n)&&e[0].loop.includes(s)&&e[1].loop.includes(s)&&e[0].holes.length+e[1].holes.length===0)this.merge(e[0],e[1],n,s);else{let o=e.flatMap(a=>this.openingsIn(a));e.forEach(a=>this.faces.delete(a.id)),o.forEach(a=>this.removeOpening(a.id)),this.dropEdge(t)}this.dropVertexIfOrphan(n),this.dropVertexIfOrphan(s),this.version++}merge(t,e,n,s){bt(this.normal(t),this.normal(e))<0&&e.loop.reverse();let r=(g,x,m)=>{let f=g.indexOf(x),b=[];for(let _=0;_<g.length&&(b.push(_e(g,f+_)),_e(g,f+_)!==m);_++);return b},o=t.loop.indexOf(n),a=_e(t.loop,o+1),[l,c]=a===s?[s,n]:[n,s],h=r(t.loop,l,c),u=r(e.loop,c,l),d=[...h,...u.slice(1,-1)];this.faces.delete(t.id),this.faces.delete(e.id),this.dropEdge(this.edgeBetween(n,s)),d=this.cleanRing(d);let p=this.addFace(d,[...t.holes,...e.holes],t.color);for(let g of[...p.loop])this.heal(g)}cleanRing(t){let e=!0;for(;e&&t.length>3;){e=!1;for(let n=0;n<t.length;n++)if(_e(t,n-1)===_e(t,n+1)){let s=t[n],r=_e(t,n+1),o=this.edgeBetween(s,r);t.splice(n,1);let a=t.indexOf(r);t.splice(a,1),o!==void 0&&!this.facesOfEdge(o).length&&(this.dropEdge(o),this.dropVertexIfOrphan(s)),e=!0;break}}return t}heal(t){if(this.degree(t)!==2)return;let[e,n]=this.neighbors(t),s=this.p(t),r=fe(mt(this.p(e),s)),o=fe(mt(this.p(n),s));if(!(nn(en(r,o))>1e-6||bt(r,o)>0)){for(let a of this.faces.values())for(let l of this.rings(a)){let c=l.indexOf(t);c>=0&&l.splice(c,1)}this.dropEdge(this.edgeBetween(t,e)),this.dropEdge(this.edgeBetween(t,n)),this.addEdge(e,n),this.dropVertexIfOrphan(t)}}pushPull(t,e){let n=this.faces.get(t);if(!n)return!1;let s=this.normal(n),r=n.loop[0],o=[...this.p(r)],a=n.loop.map(u=>this.p(u)),l=s[2]>.99?[...this.items.values()].filter(u=>this.insideFace(n,zn(u.p[0],u.p[u.p.length-1],.5))):[],c=[];if(Math.abs(s[2])<.01){let u=Te(s)[0],d=a.map(x=>bt(x,u)),p=Math.min(...d)-.1,g=Math.max(...d)+.1;for(let x of this.items.values())x.k==="rail"&&x.p.forEach((m,f)=>{let b=bt(mt(m,o),s);b>-.2&&b<.02&&bt(m,u)>p&&bt(m,u)<g&&a.some(_=>Math.abs(_[2]-m[2])<.001)&&c.push([x,f])})}if(!this.push(t,e))return!1;let h=new Set(l);for(let u of l)u.p=u.p.map(d=>Mt(d,Tt(s,e)));if(this.verts.has(r)&&Math.abs(bt(mt(this.p(r),o),s)-e)<1e-6)for(let[u,d]of c)u.p[d]=Mt(u.p[d],Tt(s,e)),h.add(u);for(let u of h)u.k==="rail"&&ee(u.p[0],u.p[1])<.2?this.removeItem(u.id):this.build(u);return!0}push(t,e){let n=this.faces.get(t);if(!n||n.g||Math.abs(e)<1e-6)return!1;let s=this.normal(n),r=this.rings(n),o=this.p(n.loop[0]),a=[];r.forEach(x=>x.forEach((m,f)=>a.push([m,_e(x,f+1)])));let l=a.map(([x,m])=>this.facesOfEdge(this.edgeBetween(x,m)).filter(f=>f!==n)),c=this.openingsIn(n);for(let x of this.openings.values())if(!c.includes(x)&&(x.ring.some(m=>n.loop.includes(m))||l.some(m=>m.some(f=>this.holdsRing(f,x.ring)))&&x.ring.some(m=>bt(mt(this.p(m),o),s)>e-.02)))return!1;let h=l.every(x=>x.length>0);if(h&&l.every(x=>x.length>0&&x.every(m=>Math.abs(bt(this.normal(m),s))<1e-4))){if(e<0){let m=0;for(let f of l)for(let b of f)for(let _ of b.loop)m=Math.min(m,bt(mt(this.p(_),o),s));if(e<=m+.001)return!1}let x=new Set(r.flat());c.forEach(m=>this.openingFaces(m.id).forEach(f=>this.rings(f).flat().forEach(b=>x.add(b))));for(let m of x)this.moveVertex(m,Mt(this.p(m),Tt(s,e)));return this.version++,!0}if(c.length)return!1;let u=new Map;for(let x of new Set(r.flat()))u.set(x,this.addVertex(Mt(this.p(x),Tt(s,e))));let d=Math.sign(e),p=[];for(let x of r)for(let m=0;m<x.length;m++){let f=x[m],b=_e(x,m+1),_=u.get(f),v=u.get(b),C=[f,b,v,_],E=Tt(en(mt(this.p(b),this.p(f)),s),d);bt(gn(C.map(R=>this.p(R))),E)<0&&(C=C.reverse()),p.push(this.addFace(C,[],n.color))}let g=this.addFace(n.loop.map(x=>u.get(x)),n.holes.map(x=>x.map(m=>u.get(m))),n.color);h?this.faces.delete(n.id):e<0?(g.loop.reverse(),g.holes.forEach(x=>x.reverse())):(n.loop.reverse(),n.holes.forEach(x=>x.reverse()));for(let x of p)if(this.faces.has(x.id))for(let m=0;m<x.loop.length;m++){let f=x.loop[m],b=_e(x.loop,m+1);if(u.has(f)===!1||u.has(b)===!1)continue;let _=this.edgeBetween(f,b);if(_===void 0)continue;let v=this.facesOfEdge(_).filter(C=>C!==x&&C!==n&&this.faces.has(C.id));if(v.length===1&&this.coplanar(x,v[0])&&bt(this.normal(x),this.normal(v[0]))>0&&!v[0].holes.length){this.merge(v[0],x,f,b);break}}return this.version++,!0}translate(t,e){for(let n of new Set(t))this.moveVertex(n,Mt(this.p(n),e));this.version++}setColor(t,e){let n=this.faces.get(t),s=n&&this.items.get(n.g);s?(s.c=e,this.build(s),this.version++):n&&(n.color=e,this.version++)}openingFaces(t){return[...this.faces.values()].filter(e=>e.g===t)}holdsRing(t,e){return!t.g&&(t.holes.some(n=>n.includes(e[2])&&n.includes(e[3]))||t.loop.includes(e[2])&&t.loop.includes(e[3]))}openingsIn(t){return t.g?[]:[...this.openings.values()].filter(e=>this.holdsRing(t,e.ring))}openingHost(t){let e=this.openings.get(t);return e&&[...this.faces.values()].find(n=>this.holdsRing(n,e.ring))}fitOpening(t,e,n,s,r,o=!1){let a=this.faces.get(t);if(!a||a.g)return"Touchez un mur.";let l=this.normal(a);if(Math.abs(l[2])>.01)return"Une fen\xEAtre ou une porte se pose sur un mur vertical.";let[c,h]=Te(l),u=this.p(a.loop[0]),d=V=>V.map(J=>We(this.p(J),u,c,h)),p=d(a.loop),g=a.holes.map(d),[x,m]=We(e,u,c,h),f=X0,b=.02,_=p.map(V=>V[0]),v=p.map(V=>V[1]),C=Math.min(..._),E=Math.max(..._),R=Math.min(...v),N=Math.max(...v),w=(V,J,et)=>J>et?(J+et)/2:Math.max(J,Math.min(et,V)),M=w(o?x-s/2:C+Math.round((x-s/2-C)/.05)*.05,C+f+b,E-s-f-b),T,O=R;if(n==="door"){let V=new Set([...this.openings.values()].flatMap(gt=>[gt.ring[2],gt.ring[3]])),J=M+s/2,et=-1/0,at=(gt,L,I)=>{let H=gt;for(let K=0;K<60;K++){let Z=p.findIndex((rt,lt)=>{let xt=_e(p,lt+1);return Math.abs(rt[1]-I)<1e-6&&Math.abs(xt[1]-I)<1e-6&&rt[0]<=H+1e-6&&xt[0]>H+1e-6});if(Z<0)return!1;if(H=_e(p,Z+1)[0],H>=L-1e-6)return!0}return!1};if(p.forEach((gt,L)=>{let I=_e(p,L+1);Math.abs(gt[1]-I[1])>1e-6||V.has(a.loop[L])||I[0]<=gt[0]||gt[0]<=J&&I[0]>=J&&gt[1]<=m+1e-6&&gt[1]>et&&(et=gt[1])}),et===-1/0||(O=et,T=O+Hh,!at(M-f,M+s+f,O)))return"Pas la place pour une porte ici : visez le bas d'un mur libre."}else{let V=[...this.openingsIn(a).filter(at=>at.k==="window").map(at=>We(this.p(at.ring[0]),u,c,h)[1]+f),R+1],J=m-r/2,et=V.filter(at=>Math.abs(at-J)<.3).sort((at,gt)=>Math.abs(at-J)-Math.abs(gt-J))[0];T=w(o?J:et??R+Math.round((J-R)/.05)*.05,R+f+b,N-r-f-b)}let P=(V,J,et,at)=>[[V,J],[et,J],[et,at],[V,at]],k=n==="door"?O:T-f,q=P(M-f-b+1e-4,n==="door"?O+.001:k-b+1e-4,M+s+f+b-1e-4,T+r+f+b-1e-4),W=q.every(V=>Ze(V,p)&&!g.some(J=>Ze(V,J)))&&![p,...g].some(V=>V.some((J,et)=>Ze(J,q)||q.some((at,gt)=>Ll(J,_e(V,et+1),at,q[(gt+1)%4])))),nt=V=>V.map(([J,et])=>Mt(u,Mt(Tt(c,J),Tt(h,et))));return{face:t,k:n,w:s,h:r,sill:T-O,left:M-C,x:M,y:T,ok:W,outer:nt(P(M-f,k,M+s+f,T+r+f)),inner:nt(P(M,T,M+s,T+r))}}placeOpening(t,e=this.nextId++){let n=this.faces.get(t.face);if(!n||!t.ok)return!1;let s=this.normal(n),[r,o]=Te(s),a=[...this.p(n.loop[0])],{x:l,y:c,w:h,h:u}=t,d=(P,k,q)=>this.addVertex(Mt(a,Mt(Mt(Tt(r,P),Tt(o,k)),Tt(s,q)))),p=(P,k)=>P.map(q=>this.addVertex(Mt(q,Tt(s,k)))),g=t.outer.map((P,k)=>t.k==="door"&&k<2?this.insertPoint(P):this.addVertex(P)),x=[];if(t.k==="door"){let P=n.loop.indexOf(g[0]);if(P<0||!n.loop.includes(g[1]))return!1;let k=[...n.loop.slice(P),...n.loop.slice(0,P)];x=k.slice(1,k.indexOf(g[1])),n.loop=[g[0],g[3],g[2],...k.slice(k.indexOf(g[1]))],this.addEdge(g[0],g[3]),this.addEdge(g[1],g[2])}else n.holes.push([...g].reverse());let m=(P,k,q=[])=>{this.addFace(P,q,k).g=e},f=p(t.outer,Vh),b=p(t.inner,Vh),_=p(t.inner,-Ds),v=[0,1,2,3],C=P=>(P+1)%4;v.forEach(P=>m([g[P],...P?[]:x,g[C(P)],f[C(P)],f[P]],Dl)),m(f,Dl,[[...b].reverse()]),v.forEach(P=>m([b[P],b[C(P)],_[C(P)],_[P]],Dl));let E=[],R=(P,k,q,W,nt)=>E.push({r:[d(P,k,-Ds),d(q,k,-Ds),d(q,W,-Ds),d(P,W,-Ds)],c:nt}),N=.06,w=t.k==="window",M=w?h<.8?1:h<1.9?2:Math.min(6,Math.round(h/.9)):h<1.3?1:2,T=w?N:.11,O=(h-T*(M+1))/M;for(let P=0;P<M;P++){let k=l+T+P*(O+T);w?R(k,c+N,k+O,c+u-N,Y0):u>1.5?(R(k,c+.14,k+O,c+u*.42,Ul),R(k,c+u*.42+.2,k+O,c+u-.12,Ul)):R(k,c+.14,k+O,c+u-.12,Ul)}if(!w&&u>1.5){let P=c+u*.42+.03,k=M===1?l+h-.085:l+h/2-.02;R(k,P,k+.04,P+.14,$0)}return m(_,w?Gh:q0,E.map(P=>[...P.r].reverse())),E.forEach(P=>m(P.r,P.c)),this.openings.set(e,{id:e,k:t.k,w:h,h:u,sill:t.sill,ring:g}),this.version++,!0}openingCenter(t){let e=t.ring.map(n=>this.p(n));return t.k==="window"?zn(e[0],e[2],.5):Mt(zn(e[0],e[1],.5),[0,0,Hh+t.h/2])}moveOpening(t,e){if(!this.openings.has(t)||!e.ok)return!1;let n=this.openingFaces(t).map(r=>r.color);if(this.removeOpening(t),!this.placeOpening(e,t))throw new Error("place introuvable");let s=this.openingFaces(t);return s.length===n.length&&s.forEach((r,o)=>{r.color=n[o]}),!0}moveItem(t){let e=this.items.get(t.id);return!e||e.h===t.h&&e.p.every((n,s)=>ee(n,t.p[s])<1e-6)?!1:(e.p=t.p.map(n=>[...n]),e.h=t.h,this.build(e),this.version++,!0)}standsAt(t){return Math.abs(t[2])<1e-6||[...this.faces.values()].some(e=>!e.g&&this.normal(e)[2]>.99&&this.insideFace(e,t))}removeOpening(t){if(this.items.has(t)){this.removeItem(t);return}let e=this.openings.get(t);if(!e)return;let n=e.ring,s=this.openingHost(t),r=new Set(n),o=h=>{let u=h.indexOf(n[0]),d=[...h.slice(u),...h.slice(0,u)];return{R:d,j:d.indexOf(n[1])}},a=this.openingFaces(t).find(h=>h.loop.includes(n[0])&&h.loop.includes(n[1])),l=a&&o(a.loop),c=l?l.R.slice(1,l.j):[];for(let h of this.openingFaces(t))this.rings(h).flat().forEach(u=>r.add(u)),this.faces.delete(h.id);if(this.openings.delete(t),s){let h=s.holes.findIndex(u=>u.includes(n[2])&&u.includes(n[3]));if(h>=0)s.holes.splice(h,1);else{let u=o(s.loop);s.loop=[n[0],...c,...u.R.slice(u.j)]}}for(let[h,[u,d]]of[...this.edges])r.has(u)&&r.has(d)&&!this.facesOfEdge(h).length&&this.dropEdge(h);for(let h of r)this.verts.has(h)&&this.dropVertexIfOrphan(h);if(e.k==="door")for(let h of[n[0],n[1]])this.verts.has(h)&&this.heal(h);this.version++}fitPost(t,e,n,s=!1){let r=u=>s?u:Math.round(u/.05)*.05,o=r(t[0]),a=r(t[1]),l=[...this.items.values()].filter(u=>u.k==="post");if(!s)for(let u of[0,1]){let d=l.map(p=>p.p[0][u]).filter(p=>Math.abs(p-t[u])<.2).sort((p,g)=>Math.abs(p-t[u])-Math.abs(g-t[u]))[0];d!==void 0&&(u?a=d:o=d)}let c=1/0;for(let u of this.faces.values()){if(u.g||Math.abs(this.normal(u)[2])<.99)continue;let d=this.p(u.loop[0])[2];d>t[2]+.2&&d<c&&this.insideFace(u,[o,a,d])&&(c=d)}let h=Math.min(c-t[2],n??(c<1/0?12:2.8));return l.some(u=>Math.abs(u.p[0][0]-o)<(u.w+e)/2-1e-6&&Math.abs(u.p[0][1]-a)<(u.w+e)/2-1e-6&&u.p[0][2]<t[2]+h-1e-6&&u.p[0][2]+u.h>t[2]+1e-6)?"Il y a d\xE9j\xE0 un poteau ici.":{id:0,k:"post",p:[[o,a,t[2]]],w:e,h}}railEdge(t,e){let n=this.faces.get(t);if(!n||this.normal(n)[2]<.99)return"Touchez le bord d'un toit ou d'une dalle.";let s=1/0,r=[],o=0;for(let _ of this.rings(n)){let v=_.map(C=>this.p(C));v.forEach((C,E)=>{let R=mt(_e(v,E+1),C),N=Math.max(0,Math.min(1,bt(mt(e,C),R)/bt(R,R))),w=ee(e,Mt(C,Tt(R,N)));w<s&&(s=w,r=v,o=E)})}let a=r.length,l=_=>fe(mt(_e(r,_+1),_e(r,_))),c=l(o),h=_=>bt(l(_),c)>1-1e-6,u=o,d=o;for(let _=0;_<a&&h(u-1+a);_++)u=(u-1+a)%a;for(let _=0;_<a&&h((d+1)%a);_++)d=(d+1)%a;let p=_=>[.25,.5,.75].some(v=>{let C=Mt(zn(_e(r,_),_e(r,_+1),v),[0,0,.3]);return[...this.faces.values()].some(E=>!this.items.has(E.g)&&Math.abs(this.normal(E)[2])<.01&&this.insideFace(E,C))});if(p(o))return"Il y a d\xE9j\xE0 un mur le long de ce bord.";let g=(u-1+a)%a,x=(d+1)%a,m=(_,v)=>Math.atan2(_[0]*v[1]-_[1]*v[0],bt(_,v)),f=(_,v)=>p(_)?.03:Math.max(-.5,Math.min(.5,Wh*Math.tan(v/2))),b=Tt(en([0,0,1],c),Wh);return{a:Mt(Mt(r[u],b),Tt(c,f(g,m(l(g),c)))),b:Mt(Mt(_e(r,d+1),b),Tt(c,-f(x,m(c,l(x)))))}}fitRail(t,e,n){let s=ee(t,e);if(s<.3)return"Trop court : au moins 0,30 m.";let r=Tt(mt(e,t),1/s);for(let o of this.items.values()){if(o.k!=="rail")continue;let a=o.p.map(l=>{let c=mt(l,t),h=bt(c,r);return{t:h,e:nn(mt(c,Tt(r,h)))}});if(a.every(l=>l.e<.05)&&Math.min(s,Math.max(a[0].t,a[1].t))-Math.max(0,Math.min(a[0].t,a[1].t))>.1)return"Il y a d\xE9j\xE0 un garde-corps ici."}return{id:0,k:"rail",p:[t,e],w:.04,h:n}}itemBoxes(t){let e=[],n=t.p[0],s=(u,d,p,g,x,m,f,b)=>{let _=en([0,0,1],d),v=C=>[[p,-x/2],[g,-x/2],[g,x/2],[p,x/2]].map(([E,R])=>Mt(Mt(u,[0,0,C]),Mt(Tt(d,E),Tt(_,R))));e.push({p:[...v(m),...v(f)],c:b})};if(t.k==="post")return s(n,[1,0,0],-t.w/2,t.w/2,t.w,0,t.h,t.c||Z0),e;let r=ee(n,t.p[1]),o=Tt(mt(t.p[1],n),1/r),a=Math.max(1,Math.ceil(r/1.3)),l=t.w/2,c=t.c||Gh,h=u=>r*u/a;for(let u=0;u<=a;u++)s(n,o,h(u)-l,h(u)+l,t.w,0,t.h-.04,c);s(n,o,-.025,r+.025,.05,t.h-.04,t.h,c);for(let u=0;u<a;u++)h(u+1)-h(u)>.15&&s(n,o,h(u)+l+.02,h(u+1)-l-.02,.012,.08,t.h-.08,Nl);return e}placeItem(t){let e={...t,p:t.p.map(n=>[...n]),id:this.nextId++};return this.items.set(e.id,e),this.build(e),this.version++,!0}build(t){this.clearItem(t.id);for(let e of this.itemBoxes(t)){let n=e.p.map(s=>{let r=this.nextId++;return this.verts.set(r,[...s]),this.adj.set(r,new Set),this.solo.add(r),r});for(let s of[[3,2,1,0],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])this.addFace(s.map(r=>n[r]),[],e.c).g=t.id}}clearItem(t){let e=new Set;for(let n of this.openingFaces(t))n.loop.forEach(s=>e.add(s)),this.faces.delete(n.id);for(let n of e)for(let s of[...this.adj.get(n)||[]])this.dropEdge(s);for(let n of e)this.dropVertexIfOrphan(n)}removeItem(t){this.clearItem(t),this.items.delete(t),this.version++}bounds(){if(!this.verts.size)return null;let t=[1/0,1/0,1/0],e=[-1/0,-1/0,-1/0];for(let n of this.verts.values())for(let s=0;s<3;s++)t[s]=Math.min(t[s],n[s]),e[s]=Math.max(e[s],n[s]);return{min:t,max:e}}toJSON(){return{...this.items.size?{i:[...this.items.values()].map(t=>({...t,p:t.p.map(e=>[...e])}))}:{},...this.openings.size?{o:[...this.openings.values()].map(t=>({...t,ring:[...t.ring]}))}:{},n:this.nextId,v:[...this.verts].map(([t,e])=>[t,...e]),e:[...this.edges].map(([t,[e,n]])=>[t,e,n]),f:[...this.faces.values()].map(t=>({id:t.id,l:[...t.loop],...t.holes.length?{h:t.holes.map(e=>[...e])}:{},...t.color?{c:t.color}:{},...t.g?{g:t.g}:{}}))}}load(t){this.verts.clear(),this.edges.clear(),this.faces.clear(),this.adj.clear(),this.grid.clear(),this.openings.clear(),this.items.clear(),this.solo.clear();for(let e of t.i||[])this.items.set(e.id,{...e,p:e.p.map(n=>[...n])});for(let e of t.f)e.g&&this.items.has(e.g)&&e.l.forEach(n=>this.solo.add(n));for(let[e,n,s,r]of t.v)this.verts.set(e,[n,s,r]),this.solo.has(e)||this.grid.set(this.key([n,s,r]),e),this.adj.set(e,new Set);for(let[e,n,s]of t.e)this.edges.set(e,[n,s]),this.adj.get(n).add(e),this.adj.get(s).add(e);for(let e of t.f)this.faces.set(e.id,{id:e.id,loop:[...e.l],holes:(e.h||[]).map(n=>[...n]),color:e.c,...e.g?{g:e.g}:{}});for(let e of t.o||[])this.openings.set(e.id,{...e,ring:[...e.ring]});this.nextId=t.n,this.version++}clear(){this.load({v:[],e:[],f:[],n:1})}};var ni=(i,t,e,n=1)=>`rgb(${Math.round(i*n)},${Math.round(t*n)},${Math.round(e*n)})`,os=(i,t,e,n)=>{i.fillStyle=n,i.fillRect(0,0,t,e)},Xh=(i,t,e,n)=>{n(t),t+e>i&&n(t-i),t<0&&n(t+i)};function ii(i,t,e,n,s,r,o,a){for(let l=0;l<s;l++){let c=n()*t,h=n()*e,u=r*(.4+n());i.fillStyle=n()<.5?`rgba(0,0,0,${o*n()})`:`rgba(255,255,255,${a*n()})`;for(let d of[0,-t])for(let p of[0,-e])c+d+u>0&&h+p+u>0&&i.fillRect(c+d,h+p,u,u)}}var kn=[{id:"brique",name:"Brique",w:.92,h:.6,rough:.9,draw(i,t,e,n){os(i,t,e,"#cfc5b8");let s=t/4,r=e/8,o=e*.017;for(let a=0;a<8;a++)for(let l=0;l<4;l++){let c=.82+n()*.32;i.fillStyle=ni(168,82,58,c),Xh(t,l*s+(a%2?s/2:0),s,h=>i.fillRect(h+o/2,a*r+o/2,s-o,r-o))}ii(i,t,e,n,2600,3,.16,.1)}},{id:"pierre",name:"Pierre",w:1.6,h:1.2,rough:.95,draw(i,t,e,n){os(i,t,e,"#8f877a");let s=6,r=e/s,o=t*.009;for(let a=0;a<s;a++){let l=[0,.2+n()*.1,.45+n()*.1,.72+n()*.1,1],c=n()*t;for(let h=0;h<4;h++){let u=.84+n()*.28,d=(l[h]*t+c)%t,p=(l[h+1]-l[h])*t,g=n()*18;i.fillStyle=ni(192+g,180+g*.6,160,u),Xh(t,d,p,x=>{i.beginPath(),i.roundRect(x+o,a*r+o,p-2*o,r-2*o,o*2.2),i.fill()})}}ii(i,t,e,n,3800,5,.13,.13)}},{id:"bois",name:"Bois",w:2.4,h:1.2,rough:.75,draw(i,t,e,n){let r=e/8;for(let o=0;o<8;o++){let a=.84+n()*.28;i.fillStyle=ni(164,112,68,a),i.fillRect(0,o*r,t,r);for(let l=0;l<16;l++){let c=o*r+2+n()*(r-5),h=1+Math.floor(n()*2),u=n()*6.28,d=n()*2.2;i.strokeStyle=`rgba(66,36,14,${.08+n()*.2})`,i.lineWidth=.7+n(),i.beginPath();for(let p=0;p<=t;p+=t/32)i.lineTo(p,c+Math.sin(p/t*6.2832*h+u)*d);i.stroke()}i.fillStyle="rgba(34,18,8,.75)",i.fillRect(0,o*r,t,Math.max(2,r*.05)),i.fillStyle="rgba(255,230,200,.16)",i.fillRect(0,o*r+Math.max(2,r*.05),t,2)}}},{id:"crepi",name:"Cr\xE9pi",w:1,h:1,rough:1,draw(i,t,e,n){os(i,t,e,"#f3ead9"),ii(i,t,e,n,9e3,5,.1,.32)}},{id:"beton",name:"B\xE9ton",w:2.4,h:2.4,rough:.9,draw(i,t,e,n){os(i,t,e,"#b3b2ad"),ii(i,t,e,n,260,60,.03,.04),ii(i,t,e,n,5200,3,.1,.1),i.fillStyle="rgba(40,40,40,.4)",i.fillRect(0,0,t,2),i.fillRect(0,e/2,t,2),i.fillRect(0,0,2,e);for(let s of[.12,.88])for(let r of[.12,.38,.62,.88])i.beginPath(),i.arc(s*t,r*e,t*.008,0,7),i.fill()}},{id:"carrelage",name:"Carrelage",w:1.2,h:1.2,rough:.45,draw(i,t,e,n){os(i,t,e,"#a9a39a");let s=t*.006;for(let r=0;r<2;r++)for(let o=0;o<2;o++)i.fillStyle=ni(222,214,200,.95+n()*.08),i.fillRect(o*t/2+s/2,r*e/2+s/2,t/2-s,e/2-s);ii(i,t,e,n,1600,5,.05,.1)}},{id:"tuile",name:"Tuile",w:1.2,h:1.4,rough:.85,draw(i,t,e,n){let o=t/6,a=e/4;for(let l=0;l<4;l++)for(let c=0;c<6;c++){let h=.86+n()*.24,u=i.createLinearGradient(c*o,0,(c+1)*o,0);u.addColorStop(0,ni(104,48,32,h)),u.addColorStop(.45,ni(198,100,68,h)),u.addColorStop(1,ni(116,54,36,h)),i.fillStyle=u,i.fillRect(c*o,l*a,o,a);let d=i.createLinearGradient(0,l*a,0,l*a+a*.22);d.addColorStop(0,"rgba(20,6,2,.6)"),d.addColorStop(1,"rgba(20,6,2,0)"),i.fillStyle=d,i.fillRect(c*o,l*a,o,a*.22)}ii(i,t,e,n,1600,3,.12,.08)}},{id:"herbe",name:"Herbe",w:2,h:2,rough:1,draw(i,t,e,n){os(i,t,e,"#6d8a45"),ii(i,t,e,n,300,50,.05,.04);for(let s=0;s<9e3;s++){let r=n()*t,o=n()*e,a=.7+n()*.6;i.fillStyle=ni(108,142,66,a),i.fillRect(r,o,1.5,3+n()*6)}}}],Fl=i=>"mat:"+i.id,Yr=i=>i&&i.startsWith("mat:")?kn.findIndex(t=>t.id===i.slice(4)):-1,Yh=new Map;function qr(i,t=512){let e=Yh.get(i.id);if(e)return e;let n=document.createElement("canvas");n.width=t,n.height=t;let s=12345,r=()=>(s=(s*1103515245+12345)%2147483648)/2147483648;return i.draw(n.getContext("2d"),t,t,r),Yh.set(i.id,n),n}var J0="#f2efe9",K0="#9fb0c8",Ol="#2f6fdf",$r=class{constructor(t){this.model=t;this.group=new un;this.triFace=[];this.edgeIds=[];this.builtVersion=-1;this.mats=[];this.bbox=null;let e=new yi({vertexColors:!0,roughness:.88,metalness:0,side:fn,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),n=new yi({color:K0,roughness:.9,side:Oe,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),s=new yi({vertexColors:!0,roughness:.2,metalness:0,transparent:!0,opacity:.4,depthWrite:!1}),r=new ti({visible:!1});this.mats=[e,s,...kn.map(()=>e)],this.front=new Ce(new de,this.mats),this.back=new Ce(this.front.geometry,[n,r,...kn.map(()=>n)]),this.front.castShadow=this.front.receiveShadow=!0,this.back.castShadow=!0,this.back.receiveShadow=!0,this.lines=new Bn(new de,new tn({color:1908514})),this.selFaces=new Ce(new de,new ti({color:Ol,transparent:!0,opacity:.28,side:je,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),this.selLines=new Bn(new de,new tn({color:Ol,depthTest:!1,transparent:!0})),this.hover=new Ce(new de,new ti({color:Ol,transparent:!0,opacity:.14,side:je,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),this.selLines.renderOrder=5,this.group.add(this.front,this.back,this.lines,this.selFaces,this.selLines,this.hover)}useMat(t){if(this.mats[t+2]!==this.mats[0])return;let e=kn[t],n=new Dr(qr(e));n.colorSpace=Fe,n.wrapS=n.wrapT=bs,n.repeat.set(1/e.w,1/e.h),n.anisotropy=8,this.mats[t+2]=new yi({map:n,roughness:e.rough,metalness:0,side:fn,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})}triangulate(t){let e=this.model,n=t.loop.map(g=>e.p(g)),s=fe(gn(n)),[r,o]=Te(s),a=n[0],l=n.map(g=>new Xt(...We(g,a,r,o))),c=t.holes.map(g=>g.map(x=>e.p(x))),h=c.map(g=>g.map(x=>new Xt(...We(x,a,r,o)))),u=[...n,...c.flat()],d=Ur.triangulateShape(l,h),p=[];for(let[g,x,m]of d){let f=u[g],b=u[x],_=u[m];bt(en(mt(b,f),mt(_,f)),s)<0&&([b,_]=[_,b]),p.push(f,b,_)}return p}sync(t=!1){let e=this.model;if(!t&&e.version===this.builtVersion)return!1;this.builtVersion=e.version;let n=[],s=[],r=[],o=[],a=[],l=new Ot,c=f=>{let b=Yr(f.color);return b>=0?b+2:f.color===Nl&&e.items.has(f.g)?1:0},h=new Map([[0,[]]]);for(let f of e.faces.values()){let b=c(f);(h.get(b)||h.set(b,[]).get(b)).push(f)}let u=[];for(let[f,b]of[...h].sort((_,v)=>_[0]===1?1:v[0]===1?-1:_[0]-v[0])){let _=n.length/3;f>1&&this.useMat(f-2);for(let v of b){let C;try{C=this.triangulate(v)}catch{continue}let E=fe(gn(v.loop.map(w=>e.p(w)))),[R,N]=Te(E);l.set(f>1?"#ffffff":v.color?.startsWith("#")?v.color:J0);for(let w=0;w<C.length;w++)n.push(...C[w]),s.push(...E),r.push(l.r,l.g,l.b),o.push(bt(C[w],R),bt(C[w],N)),w%3===0&&a.push(v.id)}u.push([_,n.length/3-_,f])}let d=new de;d.setAttribute("position",new ue(n,3)),d.setAttribute("normal",new ue(s,3)),d.setAttribute("color",new ue(r,3)),d.setAttribute("uv",new ue(o,2));for(let f of u)f[1]&&d.addGroup(...f);d.computeBoundingSphere(),d.computeBoundingBox(),this.front.geometry.dispose(),this.front.geometry=d,this.back.geometry=d,this.triFace=a;let p=[],g=[];for(let[f,[b,_]]of e.edges)p.push(...e.p(b),...e.p(_)),g.push(f);let x=new de;x.setAttribute("position",new ue(p,3)),this.lines.geometry.dispose(),this.lines.geometry=x,this.edgeIds=g;let m=e.bounds();return this.bbox=m?new Fn(new D(...m.min),new D(...m.max)):null,!0}bounds(){return this.bbox}pickFace(t){let e=new es(t.origin,t.direction),s=e.intersectObject(this.front,!1).concat(e.intersectObject(this.back,!1)).sort((a,l)=>a.distance-l.distance)[0];if(!s||s.faceIndex==null)return null;let r=this.triFace[s.faceIndex],o=this.model.faces.get(r);return o?{face:r,point:s.point,normal:new D(...this.model.normal(o))}:null}facesGeom(t){let e=[];for(let s of t){let r=this.model.faces.get(s);if(r)try{for(let o of this.triangulate(r))e.push(...o)}catch{}}let n=new de;return n.setAttribute("position",new ue(e,3)),n}setSelection(t,e){this.selFaces.geometry.dispose(),this.selFaces.geometry=this.facesGeom(t);let n=[],s=new Set(e);for(let o of t){let a=this.model.faces.get(o);if(a)for(let l of this.model.rings(a))l.forEach((c,h)=>{let u=this.model.edgeBetween(c,l[(h+1)%l.length]);u!==void 0&&s.add(u)})}for(let o of s){let a=this.model.edges.get(o);a&&n.push(...this.model.p(a[0]),...this.model.p(a[1]))}let r=new de;r.setAttribute("position",new ue(n,3)),this.selLines.geometry.dispose(),this.selLines.geometry=r}setHover(t){this.hover.geometry.dispose(),this.hover.geometry=this.facesGeom(t==null?[]:[t])}};Pe.DEFAULT_UP.set(0,0,1);var Bl={top:{label:"Dessus",dir:[0,-1e-4,1]},front:{label:"Face",dir:[0,-1,0]},right:{label:"C\xF4t\xE9 droit",dir:[1,0,0]},iso:{label:"Isom\xE9trique",dir:[1,-1,.82]},persp:{label:"Vue 3D",dir:[1.15,-1.55,.95]}},Zr=class{constructor(t,e){this.host=t;this.store=e;this.scene=new Pr;this.content=new un;this.overlay=new un;this.target=new D(0,0,0);this.raycaster=new es;this.dirty=!0;this.raf=0;this.active=!0;this.anim=null;this.nav={mode:null,x:0,y:0,pivot:new D};this.touches=new Map;this.pinch=0;this.leftNav=null;this.onChange=null;this.bbox=()=>null;this.loop=()=>{this.active&&(this.raf=requestAnimationFrame(this.loop),this.anim&&!this.anim(performance.now())&&(this.anim=null),this.anim&&(this.dirty=!0),this.dirty&&(this.dirty=!1,this.render()))};this.pickPoint=null;this.onDown=t=>{if(t.pointerType==="touch"){this.touches.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.touches.size===2&&(this.pinch=this.touchDist(),this.startNav("pan",...this.touchMid()));return}let e=t.button===0&&this.leftNav;(t.button===1||e)&&(t.preventDefault(),this.renderer.domElement.setPointerCapture?.(t.pointerId),this.startNav(t.button===1?t.shiftKey?"pan":"orbit":this.leftNav==="pan"||t.shiftKey?"pan":"orbit",t.clientX,t.clientY))};this.touchOrbitAllowed=()=>!0;this.onMove=t=>{if(t.pointerType==="touch"&&this.touches.has(t.pointerId)){let s=this.touches.get(t.pointerId);if(this.touches.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.touches.size===2){let[r,o]=this.touchMid();this.pan(r-this.nav.x,o-this.nav.y),this.nav.x=r,this.nav.y=o;let a=this.touchDist();this.pinch>0&&this.zoomAt(r,o,this.pinch/a),this.pinch=a}else this.touches.size===1&&this.touchOrbitAllowed()&&(this.nav.mode||this.startNav("orbit",s.x,s.y),this.orbit(t.clientX-s.x,t.clientY-s.y));return}if(!this.nav.mode)return;let e=t.clientX-this.nav.x,n=t.clientY-this.nav.y;this.nav.x=t.clientX,this.nav.y=t.clientY,this.nav.mode==="orbit"?this.orbit(e,n):this.pan(e,n)};this.onUp=t=>{if(t.pointerType==="touch"){this.touches.delete(t.pointerId),this.touches.size<2&&(this.pinch=0),this.touches.size||(this.nav.mode=null);return}this.nav.mode&&(this.nav.mode=null)};this.onWheel=t=>{t.preventDefault();let e=Math.pow(1.0018,t.deltaMode===1?t.deltaY*33:t.deltaY);this.zoomAt(t.clientX,t.clientY,e)};this.renderer=new Rr({antialias:!0,preserveDrawingBuffer:!1}),this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=yl,this.renderer.outputColorSpace=Fe,this.renderer.toneMapping=bl,this.renderer.domElement.className="amod-canvas",t.appendChild(this.renderer.domElement),this.scene.background=new Ot(15659508),this.scene.fog=new Cr(15659508,180,520),this.persp=new He(35,1,.05,2e3),this.ortho=new Qi(-10,10,10,-10,-1e3,2e3),this.camera=this.persp,this.persp.position.set(18,-24,14),this.scene.add(new zr(16777215,12169636,1.35)),this.sun=new kr(16777215,1.9),this.sun.position.set(30,-20,45),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.02,this.scene.add(this.sun,this.sun.target),this.shadowPlane=new Ce(new ji(400,400),new Nr({opacity:.18})),this.shadowPlane.position.z=-.002,this.shadowPlane.receiveShadow=!0,this.scene.add(this.shadowPlane),this.buildGrid(),this.buildAxes(),this.scene.add(this.content,this.overlay),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(t),this.resize();let n=this.renderer.domElement;n.addEventListener("pointerdown",this.onDown),window.addEventListener("pointermove",this.onMove),window.addEventListener("pointerup",this.onUp),n.addEventListener("wheel",this.onWheel,{passive:!1}),n.addEventListener("contextmenu",s=>s.preventDefault()),n.addEventListener("auxclick",s=>s.preventDefault()),this.loop()}buildGrid(){let t=(e,n,s,r)=>{let o=[];for(let c=-n;c<=n;c+=e)o.push(c,-n,0,c,n,0,-n,c,0,n,c,0);let a=new de;a.setAttribute("position",new ue(o,3));let l=new Bn(a,new tn({color:s,transparent:!0,opacity:r,depthWrite:!1}));return l.renderOrder=-2,l};this.gridMinor=t(1,60,10134445,.22),this.gridMajor=t(5,60,8226706,.32),this.scene.add(this.gridMinor,this.gridMajor)}buildAxes(){let e=(n,s)=>{for(let r of[1,-1]){let o=new de().setFromPoints([new D,new D(n[0]*120*r,n[1]*120*r,n[2]*120*r)]),a=r>0?new tn({color:s}):new Fr({color:s,dashSize:.6,gapSize:.4,transparent:!0,opacity:.7}),l=new Rs(o,a);r<0&&l.computeLineDistances(),l.renderOrder=-1,this.scene.add(l)}};e([1,0,0],13777980),e([0,1,0],3120708),e([0,0,1],2843337)}requestRender(){this.dirty=!0}setActive(t){this.active=t,t?(this.dirty=!0,this.loop()):cancelAnimationFrame(this.raf)}render(){this.renderer.render(this.scene,this.camera)}resize(){let t=Math.max(1,this.host.clientWidth),e=Math.max(1,this.host.clientHeight);this.renderer.setSize(t,e,!1),this.persp.aspect=t/e,this.persp.updateProjectionMatrix(),this.syncOrtho(),this.requestRender()}size(){let t=this.renderer.domElement.getBoundingClientRect();return{w:t.width,h:t.height,left:t.left,top:t.top}}syncOrtho(){let{w:t,h:e}=this.size(),n=this.persp.position.distanceTo(this.target),s=Math.tan(ss.degToRad(this.persp.fov/2))*n;this.ortho.left=-s*(t/e),this.ortho.right=s*(t/e),this.ortho.top=s,this.ortho.bottom=-s,this.ortho.position.copy(this.persp.position),this.ortho.quaternion.copy(this.persp.quaternion),this.ortho.zoom=1,this.ortho.updateProjectionMatrix()}sync(){this.persp.lookAt(this.target),this.persp.updateMatrixWorld(),this.syncOrtho(),this.ortho.updateMatrixWorld(),this.fitShadow(),this.requestRender(),this.onChange?.()}setProjection(t){this.camera=t==="orthographic"?this.ortho:this.persp,this.store.getState().set({projection:t}),this.sync()}fitShadow(){let t=this.bbox(),e=t?t.getCenter(new D):new D,n=t?Math.max(8,t.getSize(new D).length()*.75):20;this.sun.target.position.copy(e),this.sun.position.copy(e).add(new D(.55,-.35,.76).multiplyScalar(n*3));let s=this.sun.shadow.camera;s.left=-n,s.right=n,s.top=n,s.bottom=-n,s.near=.1,s.far=n*7,s.updateProjectionMatrix();let r=Math.max(1,Math.pow(10,Math.floor(Math.log10(Math.max(1,this.persp.position.distanceTo(this.target)/8)))));this.gridMinor.scale.setScalar(r),this.gridMajor.scale.setScalar(r)}animateTo(t,e,n=320){let s=this.persp.position.clone(),r=this.target.clone(),o=performance.now(),a=s.clone().sub(r),l=t.clone().sub(e),c=a.length(),h=l.length();a.normalize(),l.normalize(),this.anim=u=>{let d=Math.min(1,(u-o)/n),p=1-Math.pow(1-d,3);this.target.lerpVectors(r,e,p);let g=a.clone().lerp(l,p);return g.lengthSq()<1e-6&&g.copy(l),g.normalize(),this.persp.position.copy(this.target).addScaledVector(g,c+(h-c)*p),this.sync(),d<1},this.requestRender()}fitDistance(t){let e=t?Math.max(2,t.getBoundingSphere(new Qn).radius):10,{w:n,h:s}=this.size(),r=ss.degToRad(this.persp.fov),o=Math.min(r,2*Math.atan(Math.tan(r/2)*n/s));return e*1.15/Math.sin(o/2)}applyView(t,e=!1){let n=this.bbox(),s=n?n.getCenter(new D):new D,r=new D(...Bl[t].dir).normalize(),o=s.clone().addScaledVector(r,this.fitDistance(n));this.store.getState().set({view:t}),e?(this.target.copy(s),this.persp.position.copy(o),this.sync()):this.animateTo(o,s)}frameAll(){let t=this.bbox(),e=t?t.getCenter(new D):new D,n=this.persp.position.clone().sub(this.target).normalize();this.animateTo(e.clone().addScaledVector(n,this.fitDistance(t)),e)}ndc(t,e){let n=this.size();return new Xt((t-n.left)/n.w*2-1,-((e-n.top)/n.h)*2+1)}rayAt(t,e){return this.raycaster.setFromCamera(this.ndc(t,e),this.camera),this.raycaster.ray.clone()}toScreen(t){let e=Array.isArray(t)?new D(t[0],t[1],t[2]):t.clone();e.project(this.camera);let n=this.size();return[(e.x+1)/2*n.w,(1-e.y)/2*n.h,e.z]}groundAt(t,e){let n=this.rayAt(t,e),s=new D;return n.intersectPlane(new Re(new D(0,0,1),0),s)?s:null}startNav(t,e,n){this.nav={mode:t,x:e,y:n,pivot:this.pickPoint&&this.pickPoint(e,n)||this.target.clone()},this.store.getState().set({view:null})}touchDist(){let t=[...this.touches.values()];return Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y)}touchMid(){let t=[...this.touches.values()];return[(t[0].x+t[1].x)/2,(t[0].y+t[1].y)/2]}get navigating(){return!!this.nav.mode||this.touches.size>1}orbit(t,e){let n=this.nav.pivot,s=this.persp,r=.0065,o=new pn().setFromAxisAngle(new D(0,0,1),-t*r),a=s.position.clone().sub(n),l=this.target.clone().sub(n);a.applyQuaternion(o),l.applyQuaternion(o);let c=new D().crossVectors(this.target.clone().sub(s.position),new D(0,0,1)).normalize().applyQuaternion(o),h=this.target.clone().sub(s.position).applyQuaternion(o).normalize(),u=Math.asin(ss.clamp(h.z,-1,1)),d=ss.clamp(-e*r,-1.55-u,1.55-u),p=new pn().setFromAxisAngle(c,d);a.applyQuaternion(p),l.applyQuaternion(p),s.position.copy(n).add(a),this.target.copy(n).add(l),this.sync()}pan(t,e){let{h:n}=this.size(),r=(this.camera===this.ortho?(this.ortho.top-this.ortho.bottom)/this.ortho.zoom:2*Math.tan(ss.degToRad(this.persp.fov/2))*this.persp.position.distanceTo(this.nav.pivot))/n,o=new ce().extractRotation(this.persp.matrixWorld),a=new D(1,0,0).applyMatrix4(o),l=new D(0,1,0).applyMatrix4(o),c=a.multiplyScalar(-t*r).add(l.multiplyScalar(e*r));this.persp.position.add(c),this.target.add(c),this.sync()}zoomAt(t,e,n){let s=this.pickPoint&&this.pickPoint(t,e)||this.groundAt(t,e)||this.target.clone(),r=this.persp,o=r.position.distanceTo(s);n<1&&o*n<.3&&(n=.3/Math.max(o,.3)),r.position.sub(s).multiplyScalar(n).add(s),this.target.sub(s).multiplyScalar(n).add(s),this.target.distanceTo(r.position)<.5&&this.target.copy(r.position).add(r.getWorldDirection(new D).multiplyScalar(.5)),this.store.getState().set({view:null}),this.sync()}snapshot(t=!1){let e=[this.gridMinor.visible,this.gridMajor.visible];this.gridMinor.visible=this.gridMajor.visible=t,this.overlay.visible=!1,this.render();let n=this.renderer.domElement;return new Promise(s=>n.toBlob(r=>{this.gridMinor.visible=e[0],this.gridMajor.visible=e[1],this.overlay.visible=!0,this.requestRender(),s(r)},"image/png"))}dispose(){cancelAnimationFrame(this.raf),this.ro.disconnect(),window.removeEventListener("pointermove",this.onMove),window.removeEventListener("pointerup",this.onUp),this.renderer.dispose(),this.renderer.domElement.remove()}};var qh=[[1,0,0],[0,1,0],[0,0,1]],Jr=["#d23c3c","#2f9e44","#2b62c9"],$h=["rouge","vert","bleu"],Zh=11,Kr=class{constructor(t,e,n){this.vp=t;this.view=e;this.model=n;this.enabled=!0}closestOnLine(t,e,n){let[,s]=sn([t.origin.x,t.origin.y,t.origin.z],[t.direction.x*1e4,t.direction.y*1e4,t.direction.z*1e4],e,n);return Number.isFinite(s)?Mt(e,Tt(n,s)):null}sd(t,e,n){let s=this.vp.toScreen(n),r=this.vp.size();return{d:Math.hypot(s[0]-(t-r.left),s[1]-(e-r.top)),z:s[2]}}snap(t,e,n={}){let s=this.vp.rayAt(t,e),r=this.model,o=n.noFace?null:this.view.pickFace(s),a=this.vp.camera.position,l=o?o.point.distanceTo(a):1/0,c=g=>new D(...g).distanceTo(a)<=l+.02+l*.002,h=null,u=Zh;if(this.enabled){for(let[g,x]of r.verts){let m=this.sd(t,e,x);m.z<1&&m.d<u&&c(x)&&(u=m.d,h={p:x,kind:"endpoint",label:"Extr\xE9mit\xE9",color:"#2f9e44"})}if(!h){u=Zh;for(let[g,[x,m]]of r.edges){let f=zn(r.p(x),r.p(m),.5),b=this.sd(t,e,f);b.z<1&&b.d<u&&c(f)&&(u=b.d,h={p:f,kind:"midpoint",label:"Milieu",color:"#0fa3b1",edge:g})}}}if(n.from&&n.lock!=null){let g=qh[n.lock],x=h?Mt(n.from,Tt(g,bt(mt(h.p,n.from),g))):this.closestOnLine(s,n.from,g);if(x)return{p:x,kind:"lock",label:"Axe "+$h[n.lock]+" verrouill\xE9",color:Jr[n.lock],axis:n.lock}}if(h)return h;if(n.from&&this.enabled){let g=null,x=8;if(qh.forEach((m,f)=>{let b=this.closestOnLine(s,n.from,m);if(!b)return;let _=this.sd(t,e,b);_.z<1&&_.d<x&&Math.abs(bt(mt(b,n.from),m))>.001&&(x=_.d,g={p:b,kind:"axis",label:"Sur l'axe "+$h[f],color:Jr[f],axis:f})}),g)return g}if(this.enabled){let g=null,x=7,m=[s.origin.x,s.origin.y,s.origin.z],f=[s.direction.x*1e4,s.direction.y*1e4,s.direction.z*1e4];for(let[b,[_,v]]of r.edges){let C=r.p(_),E=r.p(v),[,R]=sn(m,f,C,mt(E,C));if(!(R>0&&R<1))continue;let N=Mt(C,Tt(mt(E,C),R)),w=this.sd(t,e,N);w.z<1&&w.d<x&&c(N)&&(x=w.d,g={p:N,kind:"edge",label:"Sur l'ar\xEAte",color:"#d23c3c",edge:b})}if(g)return g}if(n.plane){let g=new D;if(s.intersectPlane(new Re().setFromNormalAndCoplanarPoint(new D(...n.plane.n),new D(...n.plane.o)),g))return{p:[g.x,g.y,g.z],kind:"free",label:"",color:"#6b7280",normal:n.plane.n}}if(o)return{p:[o.point.x,o.point.y,o.point.z],kind:"face",label:"Sur la face",color:"#2b62c9",face:o.face,normal:[o.normal.x,o.normal.y,o.normal.z]};let d=new D;if(s.intersectPlane(new Re(new D(0,0,1),0),d))return{p:[d.x,d.y,0],kind:"ground",label:"",color:"#6b7280",normal:[0,0,1]};let p=s.at(20,new D);return{p:[p.x,p.y,p.z],kind:"free",label:"",color:"#6b7280"}}};var jr=class{constructor(t,e){this.model=t;this.onChange=e;this.undoS=[];this.redoS=[]}exec(t,e){let n=JSON.stringify(this.model.toJSON()),s=this.model.version,r;try{r=e()}catch(a){return this.model.load(JSON.parse(n)),this.onChange(),console.error(a),!1}if(r===!1||this.model.version===s)return!1;let o=JSON.stringify(this.model.toJSON());return o===n?!1:(this.undoS.push({label:t,before:n,after:o}),this.redoS=[],this.undoS.length>500&&this.undoS.shift(),this.onChange(),!0)}undo(){let t=this.undoS.pop();t&&(this.model.load(JSON.parse(t.before)),this.redoS.push(t),this.onChange())}redo(){let t=this.redoS.pop();t&&(this.model.load(JSON.parse(t.after)),this.undoS.push(t),this.onChange())}get canUndo(){return this.undoS.length>0}get canRedo(){return this.redoS.length>0}get undoLabel(){return this.undoS[this.undoS.length-1]?.label||""}get redoLabel(){return this.redoS[this.redoS.length-1]?.label||""}clear(){this.undoS=[],this.redoS=[],this.onChange()}};var Qr=(i,t)=>i.toLocaleString("fr-FR",{minimumFractionDigits:t,maximumFractionDigits:t});function Be(i,t){return t==="cm"?Qr(Math.round(i*1e3)/10,1)+" cm":t==="mm"?Qr(Math.round(i*1e3),0)+" mm":Qr(Math.round(i*100)/100,2)+" m"}function zl(i){return Qr(Math.round(i*100)/100,2)+" m\xB2"}function Mn(i,t){let e=/^\s*(-?\d+(?:[.,]\d+)?|-?[.,]\d+)\s*(mm|cm|m)?\s*$/i.exec(i);if(!e)return null;let n=parseFloat(e[1].replace(",",".")),s=(e[2]||t).toLowerCase();return s==="mm"?n/1e3:s==="cm"?n/100:n}function as(i,t){let e=i.split(/\s*[;x×*]\s*|\s+/i).filter(Boolean),n=[];for(let s of e){let r=Mn(s,t);if(r===null)return null;n.push(r)}return n.length?n:null}var ge=class{activate(t){this.c=t,this.reset()}deactivate(){this.c&&(this.reset(),this.c.ov.clear())}reset(){this.c&&(this.c.ov.clear(),this.c.store.getState().set({message:this.hint,vcbLabel:this.vcb||"",vcbValue:""}))}onPointerDown(t){}onPointerMove(t){}onPointerUp(t){}onKeyDown(t){return t.key==="Escape"?(this.reset(),!0):!1}msg(t){this.c.store.getState().set({message:t})}units(){return this.c.store.getState().units}},to=class{constructor(t,e){this.vp=t;this.snapP=null;this.dimP=null;this.lines=new Bn(new de,new tn({vertexColors:!0,depthTest:!1,transparent:!0})),this.lines.renderOrder=10,this.lines.frustumCulled=!1,t.overlay.add(this.lines);let n=s=>{let r=document.createElement("div");return r.className=s,r.hidden=!0,e.appendChild(r),r};this.marker=n("amod-mark"),this.tip=n("amod-tip"),this.dim=n("amod-dim"),this.box=n("amod-box")}showSnap(t){this.snapP=t&&t.kind!=="free"&&t.kind!=="ground"?t.p:null,this.marker.hidden=!this.snapP,this.tip.hidden=!t||!t.label,t&&(this.marker.style.setProperty("--c",t.color),this.marker.dataset.k=t.kind,this.tip.textContent=t.label,this.tip.style.setProperty("--c",t.color)),this.update()}setLines(t){let e=[],n=[],s=new Ot;for(let o of t)e.push(...o.a,...o.b),s.set(o.color||"#1d1f22"),n.push(s.r,s.g,s.b,s.r,s.g,s.b);let r=new de;r.setAttribute("position",new ue(e,3)),r.setAttribute("color",new ue(n,3)),this.lines.geometry.dispose(),this.lines.geometry=r,this.vp.requestRender()}setDim(t,e=""){this.dimP=t,this.dim.hidden=!t,this.dim.textContent=e,this.update()}setBox(t,e=!1){if(this.box.hidden=!t,!t)return;let n=this.vp.size();Object.assign(this.box.style,{left:Math.min(t.x0,t.x1)-n.left+"px",top:Math.min(t.y0,t.y1)-n.top+"px",width:Math.abs(t.x1-t.x0)+"px",height:Math.abs(t.y1-t.y0)+"px"}),this.box.classList.toggle("cross",e)}update(){let t=(e,n,s=0,r=0)=>{if(!n)return;let[o,a,l]=this.vp.toScreen(n);e.style.transform=`translate(${o+s}px,${a+r}px)`,e.style.visibility=l<1?"visible":"hidden"};t(this.marker,this.snapP),t(this.tip,this.snapP||this.dimP,14,12),t(this.dim,this.dimP)}clear(){this.showSnap(null),this.setLines([]),this.setDim(null),this.setBox(null)}};var pe=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i}</svg>`,oe={select:pe('<path d="M5 3.5l13 8.2-6 1.4-2.9 5.6z"/>'),line:pe('<path d="M5 19L19 5"/><circle cx="5" cy="19" r="1.6"/><circle cx="19" cy="5" r="1.6"/>'),rect:pe('<rect x="4" y="6" width="16" height="12" rx="0.5"/>'),circle:pe('<circle cx="12" cy="12" r="7.5"/><path d="M12 12h7.5"/>'),pushpull:pe('<path d="M4 15l8 4 8-4-8-4z"/><path d="M12 11V3m-3 3l3-3 3 3"/>'),window:pe('<rect x="4" y="4" width="16" height="16" rx="0.5"/><path d="M12 4v16M4 12h16"/>'),door:pe('<path d="M6 20.500V3.500h12v17M3.500 20.500h17"/><circle cx="14.800" cy="12.500" r="0.900"/>'),post:pe('<path d="M9.500 5v14M14.500 5v14M6 5h12M6 19h12"/>'),rail:pe('<path d="M3 7h18M5 7v12M12 7v12M19 7v12M3 19h18"/>'),move:pe('<path d="M12 3v18M3 12h18M12 3l-2.5 2.5M12 3l2.5 2.5M12 21l-2.5-2.5M12 21l2.5-2.5M3 12l2.5-2.5M3 12l2.5 2.5M21 12l-2.5-2.5M21 12l-2.5 2.5"/>'),rotate:pe('<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v4.5h-4.5"/>'),scale:pe('<rect x="4" y="10" width="10" height="10"/><path d="M10 4h10v10M14 10l6-6"/>'),tape:pe('<rect x="3" y="8" width="18" height="8" rx="1"/><path d="M7 8v3M11 8v4M15 8v3M19 8v3"/>'),eraser:pe('<path d="M8.5 19.5h11M4.6 15.4l8.8-8.8a2 2 0 0 1 2.8 0l2.2 2.2a2 2 0 0 1 0 2.8L12 18H7.2z"/>'),paint:pe('<path d="M5 11l6-6 7 7-6 6z"/><path d="M18.5 15.5s2 2.3 2 3.5a2 2 0 0 1-4 0c0-1.2 2-3.5 2-3.5z"/>'),orbit:pe('<ellipse cx="12" cy="12" rx="9" ry="4"/><path d="M15.5 6.8l1.7 1.3-1.9.9"/>'),pan:pe('<path d="M8 12V6.5a1.5 1.5 0 0 1 3 0V11m0-5.5V4.5a1.5 1.5 0 0 1 3 0V11m0-5a1.5 1.5 0 0 1 3 0v6c0 4-2.5 8-6.5 8-3 0-4.5-2-6-4.5L5 13a1.5 1.5 0 0 1 2.5-1.5L8 12"/>'),undo:pe('<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>'),redo:pe('<path d="M15 14l5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h3"/>'),file:pe('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>'),open:pe('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),save:pe('<path d="M12 4v11m-4-4l4 4 4-4"/><path d="M5 19h14"/>'),plan:pe('<path d="M4 4h16v16H4z"/><path d="M4 12h6M14 12h6M12 4v5M12 15v5"/>'),image:pe('<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-8 8"/>')};var eo=class extends ge{constructor(){super(...arguments);this.id="select";this.label="S\xE9lection";this.key="Espace";this.icon=oe.select;this.hint="Cliquez une face ou une ar\xEAte (Maj : ajouter). Glissez pour un cadre. Double-clic : face et ses ar\xEAtes ; triple-clic : tout l'objet.";this.down=null;this.drag=!1;this.clicks=0;this.lastT=0}onPointerDown(e){e.button===0&&(this.down={x:e.x,y:e.y},this.drag=!1)}onPointerMove(e){let n=this.c.snap.snap(e.x,e.y);this.c.store.getState().set({cursor:n.p}),this.down&&(!this.drag&&Math.hypot(e.x-this.down.x,e.y-this.down.y)>5&&(this.drag=!0),this.drag&&this.c.ov.setBox({x0:this.down.x,y0:this.down.y,x1:e.x,y1:e.y},e.x<this.down.x))}onPointerUp(e){if(!this.down)return;let n=this.down;this.down=null,this.c.ov.setBox(null);let s=this.c.store.getState(),r=s.selection;if(this.drag){let u=this.inBox(n.x,n.y,e.x,e.y,e.x<n.x);this.apply(u.faces,u.edges,e.shift,r);return}let o=performance.now();this.clicks=o-this.lastT<380?this.clicks+1:1,this.lastT=o;let a=this.c.pickEdge(e.x,e.y,6),l=this.c.view.pickFace(this.c.vp.rayAt(e.x,e.y));if(this.clicks>=3&&l){let u=kl(this.c.model,l.face);this.c.select(u,[]);return}if(this.clicks===2&&l){this.c.select([l.face],[]);return}let c=this.c.model,h=(a!=null?c.facesOfEdge(a).find(u=>u.g)?.g:void 0)??(l&&a==null?c.faces.get(l.face)?.g:void 0);if(h){this.apply(c.openingFaces(h).map(u=>u.id),[],e.shift,r);return}a!=null?this.apply([],[a],e.shift,r):l?this.apply([l.face],[],e.shift,r):e.shift||this.c.select([],[])}apply(e,n,s,r){if(!s){this.c.select(e,n);return}let o=(a,l)=>{let c=new Set(a);return l.forEach(h=>c.has(h)?c.delete(h):c.add(h)),[...c]};this.c.select(o(r.faces,e),o(r.edges,n))}inBox(e,n,s,r,o){let a=this.c.vp.size(),l=Math.min(e,s)-a.left,c=Math.max(e,s)-a.left,h=Math.min(n,r)-a.top,u=Math.max(n,r)-a.top,d=this.c.model,p=f=>{let[b,_,v]=this.c.vp.toScreen(d.p(f));return v<1&&b>=l&&b<=c&&_>=h&&_<=u},g=f=>o?f.some(p):f.every(p),x=[...d.faces.values()].filter(f=>g(f.loop)).map(f=>f.id),m=[...d.edges].filter(([,f])=>g(f)).map(([f])=>f);return{faces:x,edges:m}}onKeyDown(e){if(e.key==="Delete"||e.key==="Backspace"){let n=this.c.store.getState().selection;return!n.faces.length&&!n.edges.length?!1:(this.c.commit("Effacer",()=>{n.faces.forEach(s=>this.c.model.deleteFace(s)),n.edges.forEach(s=>this.c.model.deleteEdge(s))}),this.c.select([],[]),!0)}return e.key==="Escape"?(this.c.select([],[]),!0):!1}};function kl(i,t){let e=new Set([t]),n=[t];for(;n.length;){let s=i.faces.get(n.pop());for(let r of i.rings(s))r.forEach((o,a)=>{let l=i.edgeBetween(o,r[(a+1)%r.length]);if(l!==void 0)for(let c of i.facesOfEdge(l))e.has(c.id)||(e.add(c.id),n.push(c.id))})}return[...e]}var j0=i=>({ArrowRight:0,ArrowLeft:1,ArrowUp:2,ArrowDown:2,x:0,X:0,y:1,Y:1,z:2,Z:2})[i],no=class extends ge{constructor(){super(...arguments);this.id="line";this.label="Ligne";this.key="L";this.icon=oe.line;this.vcb="Longueur";this.hint="Cliquez le point de d\xE9part. Fl\xE8ches ou X / Y / Z : verrouiller un axe.";this.pts=[];this.cur=null;this.lock=null}reset(){this.pts=[],this.cur=null,this.lock=null,super.reset()}last(){return this.pts[this.pts.length-1]}onPointerMove(e){let n=this.c.snap.snap(e.x,e.y,{from:this.last(),lock:this.lock});if(this.cur=n,this.c.ov.showSnap(n),this.c.store.getState().set({cursor:n.p}),this.last()){let s=this.last(),r=n.axis!=null?Jr[n.axis]:"#1d1f22";this.c.ov.setLines([{a:s,b:n.p,color:r}]),this.c.ov.setDim(Tt(Mt(s,n.p),.5),this.c.fmt(ee(s,n.p))),this.c.store.getState().set({vcbValue:""})}}onPointerDown(e){if(e.button!==0)return;let n=this.cur||this.c.snap.snap(e.x,e.y,{from:this.last(),lock:this.lock});this.addPoint(n.p)}addPoint(e){if(!this.last()){this.pts=[e],this.msg("Cliquez le point suivant, ou tapez une longueur puis Entr\xE9e. \xC9chap : terminer.");return}let n=this.last();if(ee(n,e)<1e-4)return;let s=this.c.model.faces.size;if(this.c.commit("Ligne",()=>{this.c.model.drawSegment(n,e)}),this.c.model.faces.size>s||ee(e,this.pts[0])<1e-4){this.reset(),this.msg("Face cr\xE9\xE9e. Cliquez pour une nouvelle ligne.");return}this.pts.push(e),this.lock=null}onDoubleClick(){this.reset()}onVCB(e){let n=Mn(e,this.units());if(n===null||!this.last()||!this.cur)return!1;let s=mt(this.cur.p,this.last());return nn(s)<1e-9?!1:(this.addPoint(Mt(this.last(),Tt(fe(s),n))),!0)}onKeyDown(e){let n=j0(e.key);return n!==void 0&&this.last()?(this.lock=this.lock===n?null:n,this.msg(this.lock==null?"Axe lib\xE9r\xE9.":"Axe verrouill\xE9 : appuyez \xE0 nouveau pour le lib\xE9rer."),!0):super.onKeyDown(e)}};function Jh(i){return{o:i.p,n:i.normal&&i.kind==="face"?i.normal:[0,0,1]}}var io=class extends ge{constructor(){super(...arguments);this.id="rect";this.label="Rectangle";this.key="R";this.icon=oe.rect;this.vcb="Dimensions";this.hint="Cliquez un premier coin (au sol ou sur une face).";this.a=null;this.pl=null;this.uv=[[1,0,0],[0,1,0]];this.d=[0,0]}reset(){this.a=null,this.pl=null,this.d=[0,0],super.reset()}corners(e,n){let s=this.a,[r,o]=this.uv;return[s,Mt(s,Tt(r,e)),Mt(Mt(s,Tt(r,e)),Tt(o,n)),Mt(s,Tt(o,n))]}onPointerMove(e){if(!this.a){let l=this.c.snap.snap(e.x,e.y);this.c.ov.showSnap(l),this.c.store.getState().set({cursor:l.p});return}let n=this.c.snap.snap(e.x,e.y,{plane:this.pl}),s=mt(n.p,this.a),[r,o]=this.uv;this.d=[bt(s,r),bt(s,o)],this.c.ov.showSnap(n.kind==="free"?null:n);let a=this.corners(...this.d);this.c.ov.setLines(a.map((l,c)=>({a:l,b:a[(c+1)%4]}))),this.c.ov.setDim(a[2],this.c.fmt(Math.abs(this.d[0]))+" \xD7 "+this.c.fmt(Math.abs(this.d[1]))),this.c.store.getState().set({cursor:n.p})}onPointerDown(e){if(e.button===0){if(!this.a){let n=this.c.snap.snap(e.x,e.y);this.a=n.p,this.pl=Jh(n),this.uv=Te(this.pl.n),this.msg("Cliquez le coin oppos\xE9, ou tapez \xAB longueur;largeur \xBB puis Entr\xE9e.");return}this.finish(...this.d)}}finish(e,n){if(Math.abs(e)<1e-4||Math.abs(n)<1e-4)return;let s=this.corners(e,n);this.c.commit("Rectangle",()=>{for(let r=0;r<4;r++)this.c.model.drawSegment(s[r],s[(r+1)%4])}),this.reset()}onVCB(e){let n=as(e,this.units());if(!n||!this.a)return!1;let[s,r]=n.length===1?[n[0],n[0]]:n;return this.finish(s*(Math.sign(this.d[0])||1),r*(Math.sign(this.d[1])||1)),!0}},so=class extends ge{constructor(){super(...arguments);this.id="circle";this.label="Cercle / polygone";this.key="C";this.icon=oe.circle;this.vcb="Rayon";this.hint="Cliquez le centre. Tapez \xAB 12c \xBB pour 12 c\xF4t\xE9s (24 par d\xE9faut).";this.o=null;this.pl=null;this.sides=24;this.r=0;this.dir=[1,0,0]}reset(){this.o=null,this.pl=null,this.r=0,super.reset()}ring(e){let n=fe(this.pl.n),s=fe(this.dir),r=en(n,s),o=[];for(let a=0;a<this.sides;a++){let l=a/this.sides*Math.PI*2;o.push(Mt(this.o,Mt(Tt(s,Math.cos(l)*e),Tt(r,Math.sin(l)*e))))}return o}onPointerMove(e){if(!this.o){let l=this.c.snap.snap(e.x,e.y);this.c.ov.showSnap(l);return}let n=this.c.snap.snap(e.x,e.y,{plane:this.pl}),s=mt(n.p,this.o),r=this.pl.n,o=mt(s,Tt(r,bt(s,r)));this.r=nn(o),this.r>1e-6&&(this.dir=o);let a=this.ring(this.r);this.c.ov.setLines([...a.map((l,c)=>({a:l,b:a[(c+1)%a.length]})),{a:this.o,b:a[0],color:"#6b7280"}]),this.c.ov.setDim(a[0],"R = "+this.c.fmt(this.r)+" \xB7 "+this.sides+" c\xF4t\xE9s")}onPointerDown(e){if(e.button===0){if(!this.o){let n=this.c.snap.snap(e.x,e.y);this.o=n.p,this.pl=Jh(n),this.dir=Te(this.pl.n)[0],this.msg("Cliquez pour le rayon, ou tapez-le puis Entr\xE9e.");return}this.finish(this.r)}}finish(e){if(e<.001)return;let n=this.ring(e);this.c.commit(this.sides>=12?"Cercle":"Polygone",()=>{for(let s=0;s<n.length;s++)this.c.model.drawSegment(n[s],n[(s+1)%n.length])}),this.reset()}onVCB(e){let n=/^\s*(\d+)\s*[cs]\s*$/i.exec(e);if(n)return this.sides=Math.max(3,Math.min(96,+n[1])),this.msg(this.sides+" c\xF4t\xE9s."),!0;let s=Mn(e,this.units());return s===null||!this.o?!1:(this.finish(s),!0)}};var ro=class extends ge{constructor(){super(...arguments);this.id="pushpull";this.label="Pousser / Tirer";this.key="P";this.icon=oe.pushpull;this.vcb="Distance";this.hint="Cliquez une face, montez ou descendez, puis cliquez. Double-clic : r\xE9p\xE9ter la derni\xE8re distance.";this.f=null;this.n=[0,0,1];this.p0=[0,0,0];this.d=0;this.last=0;this.hover=null}reset(){this.f=null,this.d=0,this.setHover(null),super.reset()}setHover(e){e!==this.hover&&(this.hover=e,this.c?.view.setHover(e),this.c?.vp.requestRender())}preview(){let e=this.c.model,n=e.faces.get(this.f);if(!n)return;let s=Tt(this.n,this.d),r=[];for(let o of e.rings(n))o.forEach((a,l)=>{let c=e.p(a),h=e.p(o[(l+1)%o.length]),u=Mt(c,s),d=Mt(h,s);r.push({a:u,b:d,color:"#2f6fdf"},{a:c,b:u,color:"#2f6fdf"})});this.c.ov.setLines(r),this.c.ov.setDim(Mt(this.p0,s),this.c.fmt(this.d))}onPointerMove(e){if(this.f==null){let s=this.c.view.pickFace(this.c.vp.rayAt(e.x,e.y));this.setHover(s?s.face:null);return}let n=this.c.snap.snap(e.x,e.y,{noFace:!0});if(n.kind==="endpoint"||n.kind==="midpoint"||n.kind==="edge")this.d=bt(mt(n.p,this.p0),this.n),this.c.ov.showSnap(n);else{let s=this.c.vp.rayAt(e.x,e.y),[,r]=sn([s.origin.x,s.origin.y,s.origin.z],[s.direction.x*1e4,s.direction.y*1e4,s.direction.z*1e4],this.p0,this.n);Number.isFinite(r)&&(this.d=r),this.c.ov.showSnap(null)}this.c.store.getState().set({vcbValue:""}),this.preview()}onPointerDown(e){if(e.button===0){if(this.f==null){let n=this.c.view.pickFace(this.c.vp.rayAt(e.x,e.y));if(!n)return;if(this.c.model.faces.get(n.face)?.g){this.msg("\xC9l\xE9ment pos\xE9 : pour le retirer, utilisez la Gomme. Pour pousser le mur ou la dalle, touchez-les \xE0 c\xF4t\xE9.");return}this.f=n.face,this.n=[n.normal.x,n.normal.y,n.normal.z],this.p0=[n.point.x,n.point.y,n.point.z],this.d=0,this.setHover(null),this.msg("D\xE9placez la souris puis cliquez, ou tapez la distance puis Entr\xE9e.");return}this.finish(this.d)}}onDoubleClick(e){if(!this.last)return;let n=this.c.view.pickFace(this.c.vp.rayAt(e.x,e.y));n&&(this.f=null,this.c.commit("Pousser / Tirer",()=>this.c.model.pushPull(n.face,this.last)),this.reset())}finish(e){if(this.f==null||Math.abs(e)<1e-4)return;let n=this.c.commit("Pousser / Tirer",()=>this.c.model.pushPull(this.f,e));n?this.last=e:this.msg("Impossible : le volume deviendrait plat ou retourn\xE9.");let s=n?this.hint:"Impossible : le volume deviendrait plat ou retourn\xE9.";this.reset(),this.msg(s)}onVCB(e){let n=Mn(e,this.units());return n===null||this.f==null?!1:(this.finish(n*(this.d<0?-1:1)),!0)}};var oo=class extends ge{constructor(){super(...arguments);this.vcb="Larg. ; haut.";this.fit=null;this.down=!1}reset(){this.fit=null,this.down=!1,super.reset()}aim(e){let n=this.c.model,s=this.c.view.pickFace(this.c.vp.rayAt(e.x,e.y));if(this.fit=null,!s){this.c.ov.setLines([]),this.c.ov.setDim(null);return}let r=n.faces.get(s.face)?.g,o=r?n.openingHost(r)?.id??s.face:s.face,a=n.fitOpening(o,[s.point.x,s.point.y,s.point.z],this.kind,this.w,this.h);if(typeof a=="string"){this.c.ov.setLines([]),this.c.ov.setDim(null),this.msg(a);return}this.fit=a;let l=a.ok?"#2f6fdf":"#d23c3c",c=[a.outer,a.inner].flatMap(h=>h.map((u,d)=>({a:u,b:h[(d+1)%4],color:l})));this.c.ov.setLines(c),this.c.ov.setDim(a.outer[3],`${this.c.fmt(this.w)} \xD7 ${this.c.fmt(this.h)} \xB7 \xE0 ${this.c.fmt(a.left)} du bord`+(this.kind==="window"?` \xB7 all\xE8ge ${this.c.fmt(a.sill)}`:"")),this.msg(a.ok?this.hint:"Pas la place ici : essayez un autre endroit ou une taille plus petite.")}onPointerMove(e){this.aim(e)}onPointerDown(e){e.button===0&&(this.down=!0,this.aim(e))}onPointerUp(e){if(!this.down)return;if(this.down=!1,this.c.vp.navigating){this.reset();return}this.aim(e);let n=this.fit;if(!n||!n.ok)return;let s=this.c.commit(this.label,()=>this.c.model.placeOpening(n));this.reset(),s&&this.msg(this.label+" pos\xE9e. Touchez un mur pour en poser une autre, ou tapez une autre taille.")}onVCB(e){let n=as(e,this.units());if(!n||n.length>2)return!1;let[s,r]=n.length===1?[n[0],this.h]:n;return s>=.4&&s<=6&&r>=.4&&r<=5?(this.w=s,this.h=r,this.fit=null,this.c.ov.clear(),this.msg(`${this.label} de ${this.c.fmt(s)} \xD7 ${this.c.fmt(r)} : touchez un mur pour la poser.`),!0):(this.msg("Taille possible : de 0,40 \xE0 6 m de large et de 0,40 \xE0 5 m de haut."),!0)}},ao=class extends oo{constructor(){super(...arguments);this.id="window";this.label="Fen\xEAtre";this.key="F";this.icon=oe.window;this.kind="window";this.w=1.2;this.h=1.2;this.hint="Touchez un mur pour poser la fen\xEAtre. Autre taille : tapez \xAB largeur;hauteur \xBB puis Entr\xE9e."}},lo=class extends oo{constructor(){super(...arguments);this.id="door";this.label="Porte";this.key="D";this.icon=oe.door;this.kind="door";this.w=.9;this.h=2.15;this.hint="Touchez un mur pour poser la porte. Autre taille : tapez \xAB largeur;hauteur \xBB puis Entr\xE9e."}};var co=class extends ge{constructor(){super(...arguments);this.fit=null;this.down=null}reset(){this.fit=null,this.down=null,super.reset()}none(e){this.fit=null,this.c.ov.setLines([]),this.c.ov.setDim(null),this.msg(e)}plane(e,n){let s=new D,r=this.c.vp.rayAt(e.x,e.y);return r.intersectPlane(new Re(new D(0,0,1),-n),s)&&s.distanceTo(r.origin)<300?[s.x,s.y,n]:null}show(e,n){this.fit=e,this.c.ov.setLines(this.c.model.itemBoxes(e).flatMap(s=>{let r=s.p;return[0,1,2,3].flatMap(o=>[{a:r[o],b:r[(o+1)%4],color:"#2f6fdf"},{a:r[o+4],b:r[(o+1)%4+4],color:"#2f6fdf"},{a:r[o],b:r[o+4],color:"#2f6fdf"}])})),this.c.ov.setDim(Mt(e.p[0],[0,0,e.h]),n),this.msg(this.hint)}onPointerMove(e){this.aim(e)}onPointerDown(e){e.button===0&&(this.down=null,this.aim(e),this.down=e)}onPointerUp(e){if(!this.down)return;if(this.c.vp.navigating){this.reset();return}this.aim(e);let n=this.fit;if(this.down=null,!n)return;let s=this.c.commit(this.label,()=>this.c.model.placeItem(n));this.reset(),s&&this.msg(this.label+" pos\xE9. "+this.hint)}},ho=class extends co{constructor(){super(...arguments);this.id="post";this.label="Poteau";this.key="K";this.icon=oe.post;this.vcb="C\xF4t\xE9 ; haut.";this.w=.25;this.h=null;this.hint="Touchez le sol, une dalle ou un toit plat pour poser un poteau : il monte jusqu'\xE0 la dalle au-dessus. Autre taille : \xAB c\xF4t\xE9;hauteur \xBB."}aim(e){let n=this.c.view.pickFace(this.c.vp.rayAt(e.x,e.y)),s=this.c.model;if(n&&(n.normal.z<.99||s.faces.get(n.face)?.g)){this.none("Un poteau se pose sur le sol, une dalle ou un toit plat.");return}let r=n?[n.point.x,n.point.y,s.p(s.faces.get(n.face).loop[0])[2]]:this.plane(e,0);if(!r){this.none(this.hint);return}let o=s.fitPost(r,this.w,this.h);if(typeof o=="string"){this.none(o);return}this.show(o,`${this.c.fmt(o.w)} \xD7 ${this.c.fmt(o.w)} \xB7 hauteur ${this.c.fmt(o.h)}`)}onVCB(e){let n=as(e,this.units());return!n||n.length>2?!1:!(n[0]>=.05&&n[0]<=2)||n.length>1&&!(n[1]>=.2&&n[1]<=12)?(this.msg("Taille possible : c\xF4t\xE9 de 0,05 \xE0 2 m, hauteur de 0,20 \xE0 12 m."),!0):(this.w=n[0],this.h=n.length>1?n[1]:null,this.fit=null,this.c.ov.clear(),this.msg(`Poteau de ${this.c.fmt(this.w)} de c\xF4t\xE9, ${this.h?"hauteur "+this.c.fmt(this.h):"hauteur automatique"} : touchez l'endroit o\xF9 le poser.`),!0)}},uo=class extends co{constructor(){super(...arguments);this.id="rail";this.label="Garde-corps";this.key="G";this.icon=oe.rail;this.vcb="Hauteur";this.h=1;this.s=null;this.hint="Touchez le bord d'un toit ou d'une dalle pour prot\xE9ger tout le bord, ou glissez pour n'en faire qu'une partie."}reset(){this.s=null,super.reset()}along(e,n,s){let r=this.c.vp.rayAt(e.x,e.y),o=ee(n,s),[,a]=sn([r.origin.x,r.origin.y,r.origin.z],[r.direction.x*1e3,r.direction.y*1e3,r.direction.z*1e3],n,mt(s,n)),l=Math.max(0,Math.min(o,(Number.isFinite(a)?a:0)*o));return l<.2?0:o-l<.2?o:Math.round(l/.05)*.05}edgeAt(e){let n=this.c.model,s=this.c.vp.rayAt(e.x,e.y),r=[s.origin.x,s.origin.y,s.origin.z],o=[s.direction.x*1e3,s.direction.y*1e3,s.direction.z*1e3],a=this.c.view.pickFace(s),l=a?a.point.distanceTo(s.origin):1/0,c=this.c.vp.size(),h=null,u=22;for(let p of n.faces.values())if(!(p.g||n.normal(p)[2]<.99))for(let g of n.rings(p))g.forEach((x,m)=>{let f=n.p(x),b=mt(n.p(g[(m+1)%g.length]),f),[,_]=sn(r,o,f,b);if(!Number.isFinite(_))return;let v=Mt(f,Tt(b,Math.max(.001,Math.min(.999,_)))),C=this.c.vp.toScreen(v),E=Math.hypot(C[0]-(e.x-c.left),C[1]-(e.y-c.top));C[2]<1&&E<u&&ee(r,v)<=l+.5&&(u=E,h={f:p.id,p:v})});let d=h;return d&&n.railEdge(d.f,d.p)}aim(e){let n=this.c.model,s=this.down&&Math.hypot(e.x-this.down.x,e.y-this.down.y)>12,r,o;if(s){let l=this.s;if(!l){this.none("Partez du bord d'un toit, d'une dalle ou du sol.");return}if(l.edge){let{a:c,b:h}=l.edge,u=Tt(mt(h,c),1/ee(c,h)),d=this.along(e,c,h);r=Mt(c,Tt(u,Math.min(l.t,d))),o=Mt(c,Tt(u,Math.max(l.t,d)))}else{let c=this.plane(e,l.p[2]);if(!c)return;let h=d=>Math.round(d/.05)*.05;r=[h(l.p[0]),h(l.p[1]),l.p[2]];let u=mt(c,r);if(Math.abs(u[1])<.12*Math.abs(u[0])?u[1]=0:Math.abs(u[0])<.12*Math.abs(u[1])&&(u[0]=0),o=[h(r[0]+u[0]),h(r[1]+u[1]),r[2]],l.face&&!(n.insideFace(n.faces.get(l.face),r)&&n.insideFace(n.faces.get(l.face),o))){this.none("Le garde-corps doit rester sur la dalle.");return}}}else{let l=this.edgeAt(e);if(this.s=null,typeof l=="string"){this.none(l);return}if(!l){let c=this.c.view.pickFace(this.c.vp.rayAt(e.x,e.y)),h=c&&c.normal.z>.99&&!n.faces.get(c.face)?.g,u=h?this.plane(e,n.p(n.faces.get(c.face).loop[0])[2]):c?null:this.plane(e,0);u&&(this.s={p:u,t:0,face:h?c.face:void 0}),this.none(this.hint);return}this.s={edge:l,t:this.along(e,l.a,l.b),p:l.a},r=l.a,o=l.b}let a=n.fitRail(r,o,this.h);if(typeof a=="string"){this.none(a);return}this.show(a,`${this.c.fmt(ee(r,o))} \xB7 hauteur ${this.c.fmt(this.h)}`)}onVCB(e){let n=Mn(e,this.units());return n===null?!1:n>=.3&&n<=3?(this.h=n,this.fit=null,this.c.ov.clear(),this.msg(`Garde-corps de ${this.c.fmt(n)} de haut : touchez un bord.`),!0):(this.msg("Hauteur possible : de 0,30 \xE0 3 m."),!0)}};var fo=class extends ge{constructor(){super(...arguments);this.id="move";this.label="D\xE9placer";this.key="M";this.icon=oe.move;this.vcb="Distance";this.hint="Faites glisser une fen\xEAtre, une porte, un poteau ou un garde-corps. Tirez le bout d'un garde-corps pour changer sa longueur.";this.g=null;this.fit=null;this.item=null;this.last=null}activate(...e){this.last=null,super.activate(...e)}reset(){this.g=null,this.fit=null,this.item=null,super.reset()}none(e){this.fit=null,this.item=null,this.c.ov.setLines([]),this.c.ov.setDim(null),this.msg(e)}grab(e,n,s=0,r=0){let o=this.c.model,a=o.openings.get(e),l=o.items.get(e);if(!a&&!l)return null;let c=new ei;c.load(JSON.parse(JSON.stringify(o.toJSON()))),c.removeOpening(e);let h={id:e,ghost:c,at:n,from:a?o.openingCenter(a):l.p[0],off:[0,0],op:a,it:l,sx:s,sy:r};if(a){let[u,d]=Te(o.normal(o.openingHost(e))),p=mt(h.from,n);h.off=[bt(p,u),bt(p,d)]}if(l?.k==="post"){let u=c.fitPost(l.p[0],l.w,null,!0);h.auto=typeof u!="string"&&Math.abs(u.h-l.h)<.001}if(l?.k==="rail"){let u=ee(l.p[0],l.p[1]),d=bt(mt(n,l.p[0]),fe(mt(l.p[1],l.p[0]))),p=Math.min(.4,u*.25);d<p?h.end=0:d>u-p&&(h.end=1)}return h}onPointerDown(e){if(e.button!==0)return;let n=this.c.model,s=this.c.vp.rayAt(e.x,e.y),r=this.c.view.pickFace(s),o=r&&n.faces.get(r.face)?.g;if(this.last=null,!r||!o){this.c.select([],[]),this.msg("Touchez une fen\xEAtre, une porte, un poteau ou un garde-corps, puis faites-le glisser.");return}let a=[r.point.x,r.point.y,r.point.z],l=n.openings.has(o)?n.openingHost(o):void 0;l&&(a=this.onPlane(e,n.p(l.loop[0]),n.normal(l))||a),this.g=this.grab(o,a,e.x,e.y),this.c.select(n.openingFaces(o).map(c=>c.id),[])}onPlane(e,n,s){let r=new D,o=this.c.vp.rayAt(e.x,e.y);return o.intersectPlane(new Re().setFromNormalAndCoplanarPoint(new D(...s),new D(...n)),r)&&r.distanceTo(o.origin)<500?[r.x,r.y,r.z]:null}onPointerMove(e){this.g&&(this.fit||this.item||Math.hypot(e.x-this.g.sx,e.y-this.g.sy)>6)&&this.aim(e)}aim(e){let n=this.g,s=this.c.model;if(n.op){let h=this.c.view.pickFace(this.c.vp.rayAt(e.x,e.y)),u=h?s.faces.get(h.face)?.g:void 0,d=u?s.openingHost(u):h?s.faces.get(h.face):void 0;if(!d||Math.abs(s.normal(d)[2])>.01){this.none("Restez sur un mur.");return}let p=s.normal(d),[g,x]=Te(p),m=this.onPlane(e,s.p(d.loop[0]),p);if(!m)return;this.showOpening(n,d.id,Mt(m,Mt(Tt(g,n.off[0]),Tt(x,n.off[1]))),!1);return}let r=n.it;if(n.end!==void 0){let h=this.c.vp.rayAt(e.x,e.y),u=r.p[1-n.end],d=r.p[n.end],p=fe(mt(d,u)),g=[0,0,n.at[2]-u[2]],[,x]=sn([h.origin.x,h.origin.y,h.origin.z],[h.direction.x*1e3,h.direction.y*1e3,h.direction.z*1e3],Mt(u,g),p);Number.isFinite(x)&&this.showItem(n,this.stretch(n,Math.max(.3,Math.round((x+ee(u,d)-bt(mt(n.at,u),p))/.05)*.05)));return}let o=new D;this.c.vp.camera.getWorldDirection(o);let a=Math.abs(o.z)<.1,l=this.onPlane(e,n.at,a?fe([o.x,o.y,0]):[0,0,1]);if(!l)return;let c=mt(l,n.at);c[2]=0,r.k==="rail"&&(Math.abs(c[1])<.2*Math.abs(c[0])?c[1]=0:Math.abs(c[0])<.2*Math.abs(c[1])&&(c[0]=0),c[0]=Math.round(c[0]/.05)*.05,c[1]=Math.round(c[1]/.05)*.05),this.showItem(n,this.shift(n,c,!1))}stretch(e,n){let s=e.it,r=s.p[1-e.end],o=Mt(r,Tt(fe(mt(s.p[e.end],r)),n)),a=e.end?[r,o]:[o,r];if(!e.ghost.standsAt(o))return"Le garde-corps doit rester sur la dalle.";let l=e.ghost.fitRail(a[0],a[1],s.h);return typeof l=="string"?l:{...s,p:a}}shift(e,n,s){let r=e.it,o=r.p.map(l=>Mt(l,n));if(r.k==="post"){let l=e.ghost.fitPost(o[0],r.w,e.auto?null:r.h,s);return typeof l=="string"?l:e.ghost.standsAt(l.p[0])?{...r,p:l.p,h:l.h}:"Le poteau doit rester sur la dalle."}if(!o.every(l=>e.ghost.standsAt(l)))return"Le garde-corps doit rester sur la dalle.";let a=e.ghost.fitRail(o[0],o[1],r.h);return typeof a=="string"?a:{...r,p:o}}showItem(e,n){if(typeof n=="string"){this.none(n);return}this.item=n,this.c.ov.setLines(this.c.model.itemBoxes(n).flatMap(s=>{let r=s.p;return[0,1,2,3].flatMap(o=>[{a:r[o],b:r[(o+1)%4],color:"#2f6fdf"},{a:r[o+4],b:r[(o+1)%4+4],color:"#2f6fdf"},{a:r[o],b:r[o+4],color:"#2f6fdf"}])})),this.c.ov.setDim(Mt(n.p[0],[0,0,n.h]),e.end!==void 0?"Longueur "+this.c.fmt(ee(n.p[0],n.p[1])):"D\xE9plac\xE9 de "+this.c.fmt(ee(n.p[0],e.from))),this.msg("Rel\xE2chez pour poser ici.")}showOpening(e,n,s,r){let o=e.op,a=e.ghost.fitOpening(n,s,o.k,o.w,o.h,r);if(typeof a=="string"){this.none(a);return}this.fit=a;let l=a.ok?"#2f6fdf":"#d23c3c";this.c.ov.setLines([a.outer,a.inner].flatMap(c=>c.map((h,u)=>({a:h,b:c[(u+1)%4],color:l})))),this.c.ov.setDim(a.outer[3],`\xE0 ${this.c.fmt(a.left)} du bord`+(o.k==="window"?` \xB7 all\xE8ge ${this.c.fmt(a.sill)}`:"")),this.msg(a.ok?"Rel\xE2chez pour poser ici.":"Pas la place ici.")}onPointerUp(e){let n=this.g;if(n){if(this.c.vp.navigating){this.reset();return}if(!this.fit&&!this.item&&Math.hypot(e.x-n.sx,e.y-n.sy)<=6){this.reset(),this.msg("Gardez le doigt ou le bouton appuy\xE9 et faites glisser l'\xE9l\xE9ment.");return}this.aim(e),this.drop(n)||(this.reset(),this.msg("Pas la place \xE0 cet endroit : l'\xE9l\xE9ment n'a pas boug\xE9."))}}drop(e){let n=this.c.model,s=this.fit,r=this.item;if(!(s&&s.ok)&&!r)return!1;let o=this.c.commit("D\xE9placer",()=>s?n.moveOpening(e.id,s):n.moveItem(r)),a=n.openings.get(e.id),l=a?n.openingCenter(a):n.items.get(e.id)?.p[0];if(this.reset(),this.c.select(n.openingFaces(e.id).map(u=>u.id),[]),!o||!l)return this.msg("L'\xE9l\xE9ment est d\xE9j\xE0 \xE0 cette place."),!0;let c=mt(l,e.from),h=!a||Math.abs(bt(c,n.normal(n.openingHost(e.id))))<1e-6;return this.last=e.end!==void 0?{id:e.id,from:e.from,dir:[0,0,0],end:e.end}:h&&ee(l,e.from)>1e-6?{id:e.id,from:e.from,dir:fe(c)}:null,this.msg(e.end!==void 0?"Longueur chang\xE9e. Pour une longueur exacte, tapez-la puis Entr\xE9e.":this.last?`D\xE9plac\xE9 de ${this.c.fmt(ee(l,e.from))}. Pour une distance exacte, tapez-la puis Entr\xE9e.`:"\xC9l\xE9ment d\xE9plac\xE9 sur un autre mur."),!0}onVCB(e){let n=Mn(e,this.units()),s=this.last;if(n===null)return!1;if(!s)return this.msg("Faites d'abord glisser l'\xE9l\xE9ment, puis tapez la distance exacte."),!0;let r=this.c.model,o=this.grab(s.id,[0,0,0]);if(!o)return this.last=null,!0;if(s.end!==void 0){if(n<.3)return this.msg("Au moins 0,30 m."),!0;o.end=s.end,this.showItem(o,this.stretch(o,n))}else{let a=Mt(s.from,Tt(s.dir,n));if(o.op){this.showOpening(o,r.openingHost(s.id).id,a,!0);let l=this.fit;l&&ee(Tt(Mt(l.inner[0],l.inner[2]),.5),a)>.001&&(this.fit=null)}else this.showItem(o,this.shift(o,mt(a,o.from),!0));o.from=s.from}return this.drop(o)?this.last||(this.last=s):(this.reset(),this.last=s,this.msg("Pas la place \xE0 cette distance : l'\xE9l\xE9ment n'a pas boug\xE9.")),!0}};var po=class extends ge{constructor(){super(...arguments);this.id="eraser";this.label="Gomme";this.key="E";this.icon=oe.eraser;this.hint="Cliquez ou glissez sur des ar\xEAtes pour les effacer (les faces qu'elles bordent partent avec). Clic sur une face : effacer la face.";this.dragging=!1;this.marked=new Set}reset(){this.dragging=!1,this.marked.clear(),this.c?.select([],[]),super.reset()}onPointerDown(e){e.button===0&&(this.dragging=!0,this.marked.clear(),this.mark(e))}onPointerMove(e){if(this.dragging)this.mark(e);else{let n=this.c.pickEdge(e.x,e.y,7);this.c.select([],n!=null?[n]:[])}}mark(e){let n=this.c.pickEdge(e.x,e.y,7);n!=null&&(this.marked.add(n),this.c.select([],[...this.marked]))}onPointerUp(e){if(this.dragging){if(this.dragging=!1,this.marked.size){let n=[...this.marked];this.c.commit("Gomme",()=>n.forEach(s=>this.c.model.deleteEdge(s)))}else{let n=this.c.view.pickFace(this.c.vp.rayAt(e.x,e.y));n&&this.c.commit("Effacer la face",()=>this.c.model.deleteFace(n.face))}this.marked.clear(),this.c.select([],[])}}},mo=class extends ge{constructor(){super(...arguments);this.id="tape";this.label="M\xE8tre";this.key="T";this.icon=oe.tape;this.hint="Cliquez deux points pour mesurer la distance.";this.a=null;this.cur=null}reset(){this.a=null,super.reset()}onPointerMove(e){let n=this.c.snap.snap(e.x,e.y,{from:this.a||void 0});this.cur=n,this.c.ov.showSnap(n),this.c.store.getState().set({cursor:n.p}),this.a&&(this.c.ov.setLines([{a:this.a,b:n.p,color:"#b7791f"}]),this.c.ov.setDim(Tt(Mt(this.a,n.p),.5),this.c.fmt(ee(this.a,n.p))))}onPointerDown(e){if(e.button!==0)return;let n=(this.cur||this.c.snap.snap(e.x,e.y)).p;if(!this.a){this.a=n,this.msg("Cliquez le second point.");return}let s=ee(this.a,n);this.a=null,this.c.ov.setLines([]),this.c.ov.setDim(null),this.msg("Distance mesur\xE9e : "+this.c.fmt(s)+". Cliquez pour une nouvelle mesure.")}},go=class extends ge{constructor(){super(...arguments);this.id="paint";this.label="Peinture";this.key="B";this.icon=oe.paint;this.hint="Touchez une face pour la peindre. Deux fois de suite : tous les murs. Alt + clic : prendre la couleur d'une face."}reset(){if(super.reset(),this.c){let e=kn[Yr(this.c.store.getState().paintColor)];e&&this.msg(e.name+" : touchez une face. Deux fois de suite : tous les murs.")}}value(){let e=this.c.store.getState().paintColor;return e==="#f2efe9"?void 0:e}onDoubleClick(e){let n=this.c.model,s=this.c.view.pickFace(this.c.vp.rayAt(e.x,e.y));if(!s||e.alt||n.faces.get(s.face)?.g)return;let r=a=>{let l=n.normal(n.faces.get(a))[2];return l>.99?1:l<-.99?2:Math.abs(l)<.01?0:3},o=r(s.face);this.c.commit("Peinture",()=>kl(n,s.face).filter(a=>!n.faces.get(a).g&&r(a)===o).forEach(a=>n.setColor(a,this.value())))}onPointerMove(e){let n=this.c.view.pickFace(this.c.vp.rayAt(e.x,e.y));this.c.view.setHover(n?n.face:null),this.c.vp.requestRender()}onPointerDown(e){if(e.button!==0)return;let n=this.c.view.pickFace(this.c.vp.rayAt(e.x,e.y));if(!n)return;let s=this.c.store.getState();if(e.alt){let o=this.c.model.faces.get(n.face);s.set({paintColor:o?.color||"#f2efe9"});return}let r=s.selection.faces.includes(n.face)?s.selection.faces:[n.face];this.c.commit("Peinture",()=>r.forEach(o=>this.c.model.setColor(o,this.value())))}deactivate(){this.c?.view.setHover(null),super.deactivate()}},xo=class extends ge{constructor(){super(...arguments);this.id="orbit";this.label="Orbite";this.key="O";this.icon=oe.orbit;this.hint="Glissez pour tourner autour du mod\xE8le (ou clic molette avec n'importe quel outil).";this.nav="orbit"}},vo=class extends ge{constructor(){super(...arguments);this.id="pan";this.label="Main";this.key="H";this.icon=oe.pan;this.hint="Glissez pour d\xE9placer la vue (ou Maj + clic molette).";this.nav="pan"}},_o=class extends ge{constructor(){super(...arguments);this.id="";this.label="";this.key="";this.icon="";this.hint="";this.disabled="Arrive \xE0 l'\xE9tape 5"}},yo=class extends _o{constructor(){super(...arguments);this.id="rotate";this.label="Rotation";this.key="Q";this.icon=oe.rotate}},bo=class extends _o{constructor(){super(...arguments);this.id="scale";this.label="\xC9chelle";this.key="S";this.icon=oe.scale}};var Kh=`
.amod :is(button,select,input,label,div,span){all:revert;box-sizing:border-box}
.amod :is(button,select,input){font:inherit;color:inherit;letter-spacing:normal;text-transform:none;min-height:0;min-width:0;margin:0;box-shadow:none}
.amod{container-type:size;position:relative;width:100%;height:100%;overflow:hidden;font:14px/1.35 inherit;font-family:inherit;color:var(--ink,#111);background:#eef1f4;outline:none;touch-action:none;user-select:none;-webkit-user-select:none}
.amod .amod-stage,.amod .amod-layer{position:absolute;inset:0}.amod-canvas{display:block;width:100%;height:100%}
.amod .amod-layer{pointer-events:none;overflow:hidden}
.amod .amod-panel{position:absolute;background:var(--card,#fff);border:1px solid var(--hair,#e3e0da);border-radius:14px;box-shadow:0 8px 24px -14px rgba(0,0,0,.35);z-index:2}
.amod button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;border-radius:9px}
.amod button:focus-visible,.amod select:focus-visible,.amod input:focus-visible{outline:2px solid #2f6fdf;outline-offset:1px}
.amod .amod-tools{left:10px;top:10px;padding:5px;display:flex;flex-direction:column;gap:2px;max-height:calc(100% - 74px);overflow:auto;scrollbar-width:none}
.amod .amod-tools>*{flex:0 0 auto}
.amod .amod-tools button{position:relative;width:38px;height:38px;display:grid;place-items:center}
.amod .amod-tools button svg{width:21px;height:21px}
.amod .amod-tools button:hover{background:rgba(0,0,0,.06)}
.amod .amod-tools button[aria-pressed=true]{background:var(--ink,#111);color:var(--card,#fff)}
.amod .amod-tools button:disabled{opacity:.32;cursor:not-allowed}
.amod .amod-tools button i{position:absolute;right:2px;bottom:1px;font:600 8.5px/1 system-ui;font-style:normal;opacity:.55}
.amod .amod-tools .sep{height:1px;background:var(--hair,#e3e0da);margin:3px 4px}
.amod .amod-sw{display:grid;grid-template-columns:repeat(2,16px);gap:3px;padding:4px 7px}
.amod .amod-sw button{width:16px!important;height:16px!important;border-radius:5px;border:1px solid rgba(0,0,0,.15)!important}
.amod .amod-sw button[aria-pressed=true]{outline:2px solid #2f6fdf;outline-offset:1px}
.amod .amod-sw .mat{padding:0;overflow:hidden}.amod .amod-sw .mat canvas{display:block;width:100%;height:100%}
.amod .amod-views{top:10px;left:78px;padding:4px;display:flex;gap:2px;align-items:center;flex-wrap:nowrap;max-width:calc(100% - 88px);overflow:auto;scrollbar-width:none}
.amod .amod-views button{flex:0 0 auto}
.amod .amod-views button,.amod .amod-file button{padding:6px 10px;white-space:nowrap;font-size:13px}
.amod .amod-views button:hover,.amod .amod-file button:hover{background:rgba(0,0,0,.06)}
.amod .amod-views button[aria-pressed=true]{background:var(--ink,#111);color:var(--card,#fff)}
.amod .sp{width:1px;align-self:stretch;background:var(--hair,#e3e0da);margin:3px 3px}
.amod .amod-file{top:10px;right:10px;padding:4px;display:flex;gap:2px}
.amod .amod-file span{display:none}
.amod .amod-file button{display:flex;align-items:center;gap:5px;padding:6px 8px}.amod-file svg{width:18px;height:18px}
.amod .amod-file button:disabled{opacity:.35;cursor:default}
.amod .amod-status{left:10px;right:10px;bottom:10px;padding:6px 10px;display:flex;gap:12px;align-items:center;font-size:13px;flex-wrap:wrap}
.amod .amod-status .msg{flex:1 1 260px;min-width:0;color:var(--muted,#555)}
.amod .amod-status .vcb{display:flex;align-items:center;gap:6px}.amod-status .vcb[hidden]{display:none}
.amod .amod-status .vcb input{width:118px;font:inherit;padding:4px 8px;border:1px solid var(--hair,#d8d4cc);border-radius:8px;background:#fff;color:inherit}
.amod .amod-status .xyz{font-variant-numeric:tabular-nums;color:var(--muted,#555)}.amod-status .xyz i{font-style:normal;font-weight:700}
.amod .amod-status .x{color:#d23c3c}.amod-status .y{color:#2f9e44}.amod-status .z{color:#2b62c9}
.amod .amod-status select{font:inherit;padding:3px 6px;border-radius:8px;border:1px solid var(--hair,#d8d4cc);background:#fff;color:inherit}
.amod .amod-info{right:10px;bottom:62px;padding:8px 12px;font-size:13px;max-width:260px}.amod-info b{font-weight:600}.amod-info[hidden]{display:none}
.amod .amod-help{left:78px;bottom:62px;padding:10px 32px 10px 12px;font-size:12.5px;max-width:300px}
.amod .amod-help button{position:absolute;top:4px;right:6px;width:24px;height:24px;font-size:17px}
.amod .amod-mark{position:absolute;left:-6px;top:-6px;width:12px;height:12px;border-radius:50%;background:var(--c);border:2px solid #fff;box-shadow:0 0 0 1px var(--c)}
.amod .amod-mark[data-k=midpoint]{border-radius:2px}.amod-mark[data-k=edge],.amod-mark[data-k=face]{width:8px;height:8px;left:-4px;top:-4px}
.amod .amod-tip{position:absolute;left:0;top:0;padding:2px 7px;border-radius:6px;background:#fff;color:var(--c);font:600 11.5px/1.4 system-ui;box-shadow:0 2px 6px rgba(0,0,0,.18);white-space:nowrap}
.amod .amod-dim{position:absolute;left:0;top:0;padding:2px 8px;border-radius:7px;background:rgba(17,17,17,.86);color:#fff;font:600 12px/1.5 system-ui;white-space:nowrap;margin:-26px 0 0 -30px;font-variant-numeric:tabular-nums}
.amod .amod-box{position:absolute;border:1.5px solid #2f6fdf;background:rgba(47,111,223,.08)}.amod-box.cross{border-style:dashed;border-color:#2f9e44;background:rgba(47,158,68,.08)}
.amod .amod-mark[hidden],.amod .amod-tip[hidden],.amod .amod-dim[hidden],.amod .amod-box[hidden]{display:none}
.amod .amod-toast{position:absolute;left:50%;top:58px;transform:translateX(-50%);background:rgba(17,17,17,.9);color:#fff;padding:7px 14px;border-radius:999px;font-size:13px;z-index:5;pointer-events:none}
@container (min-width:1340px){.amod .amod-file span{display:inline}}
@container (max-width:900px){.amod .amod-file{top:58px;left:78px;right:auto}.amod .amod-help{display:none}}
@container (max-height:960px){.amod .amod-tools button:disabled{display:none}}
@container (max-height:860px) and (min-width:601px){
/* ordinateur, tablette et t\xE9l\xE9phone en paysage : outils sur deux colonnes, tous visibles */
.amod .amod-tools{display:grid;grid-template-columns:38px 38px}.amod .amod-tools .sep,.amod .amod-tools button:disabled{display:none}
.amod .amod-tools button{height:38px}.amod .amod-sw{grid-column:1/-1;grid-template-columns:repeat(4,1fr);padding:4px 2px}.amod .amod-sw button{width:auto!important}
.amod .amod-views{left:106px;max-width:calc(100% - 116px)}.amod .amod-help{left:106px}
}
@container (max-height:860px) and (min-width:601px) and (max-width:1090px){.amod .amod-file{top:58px;left:106px;right:auto}.amod .amod-help{display:none}}
.amod .amod-file button:last-child span{display:inline}
@container (max-height:480px) and (min-width:601px){.amod .amod-tools{grid-template-columns:repeat(3,38px)}.amod .amod-sw{display:none;grid-template-columns:repeat(6,1fr)}.amod[data-tool=paint] .amod-sw{display:grid}.amod .amod-sw button{height:20px!important}.amod .amod-views{left:146px;max-width:calc(100% - 156px)}.amod .amod-file{left:146px!important}}
@media (pointer:coarse){.amod .amod-views button,.amod .amod-file button{min-height:36px;min-width:36px;justify-content:center}}
@container (max-width:600px){
/* t\xE9l\xE9phone : fichier puis vues en haut, outils en grille en bas (\xE0 port\xE9e de pouce), aucune barre ne se chevauche */
.amod .amod-file{top:8px;left:8px;right:8px;justify-content:space-between;padding:3px}
.amod .amod-file button{flex:1 1 0;height:38px;padding:0;justify-content:center}.amod .amod-file button:last-child svg{display:none}
.amod .amod-views{top:60px;left:8px;right:8px;max-width:none;padding:3px;-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 28px),rgba(0,0,0,.25));mask-image:linear-gradient(90deg,#000 calc(100% - 28px),rgba(0,0,0,.25))}
.amod .amod-views button{height:36px;padding:0 11px}.amod .amod-views button:last-child{margin-right:24px}
.amod .amod-tools{top:auto;left:8px;right:8px;bottom:62px;max-height:none;padding:4px;display:grid;grid-template-columns:repeat(8,1fr);gap:1px;overflow:visible}
.amod .amod-tools button{width:auto;height:40px}.amod .amod-tools button i,.amod .amod-tools .sep,.amod .amod-tools button:disabled{display:none}
.amod .amod-sw{display:none;grid-column:1/-1;grid-row:3;grid-template-columns:repeat(8,1fr);gap:5px;padding:5px 3px 3px}
.amod[data-tool=paint] .amod-sw{display:grid}.amod .amod-sw button{width:auto!important;height:30px!important;border-radius:8px}
.amod .amod-status{left:8px;right:8px;bottom:8px;height:48px;padding:4px 10px;gap:8px;flex-wrap:nowrap}
.amod .amod-status .msg{flex:1 1 0;font-size:12px;line-height:1.25;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
.amod .amod-status .xyz{display:none}.amod .amod-status .vcb span{display:none}.amod .amod-status .vcb input{width:92px;font-size:16px;height:36px}.amod .amod-status select{font-size:16px;height:36px}
.amod .amod-info{right:8px;bottom:160px;max-width:calc(100% - 16px);padding:6px 10px;font-size:12px}.amod[data-tool=paint] .amod-info{bottom:236px}
.amod .amod-toast{top:112px;max-width:calc(100% - 24px)}
}
@container (max-height:520px){.amod .amod-help{display:none}}
/* plan 2D */
.amod .amod-plan{position:absolute;inset:0;z-index:20;display:flex;flex-direction:column;background:#e4e7ea;outline:none}
.amod .pbar{display:flex;gap:8px;align-items:center;justify-content:space-between;padding:8px;background:var(--card,#fff);border-bottom:1px solid var(--hair,#e3e0da)}
.amod .ptabs{display:flex;gap:2px;overflow-x:auto;scrollbar-width:none;min-width:0}.amod .pact{display:flex;gap:4px;align-items:center;flex:none}
.amod .pbar button{min-height:36px;min-width:36px;padding:0 11px;white-space:nowrap;font-size:13px}.amod .pbar button:hover{background:rgba(0,0,0,.06)}
.amod .pbar button[aria-pressed=true],.amod .pbar button.main{background:var(--ink,#111);color:var(--card,#fff)}
.amod .pbar button.ic{font-size:22px;line-height:1;padding:0 10px}.amod .pbar label{font-size:13px;white-space:nowrap}.amod .pbar select{height:36px;border:1px solid var(--hair,#d9d6d0);border-radius:9px;padding:0 6px;background:var(--card,#fff)}
.amod .pbody{flex:1;min-height:0;overflow:auto;touch-action:pan-x pan-y;padding:12px}.amod .ppage{width:100%;margin:0 auto}
.amod .ppage svg{display:block;width:100%;height:auto;box-shadow:0 6px 24px -12px rgba(0,0,0,.4);border-radius:3px}
@container (max-width:600px){.amod .pbar{flex-direction:column;align-items:stretch;gap:6px}.amod .pact{justify-content:space-between}.amod .pbar select{font-size:16px}.amod .pbody{padding:8px}.amod .amod-file button{min-width:0}}
@media (prefers-reduced-motion:reduce){.amod *{transition:none!important}}
`;var Q0=["#f2efe9","#c9a27a","#b85042","#e7d8b8","#8a9a5b","#6b7f99","#3a3d42","#d9d4cb"],ie=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e&&(n.innerHTML=e),n},Mo=class{constructor(t,e,n,s,r){this.root=t;this.store=e;this.act=s;this.describe=r;this.toolBtns=new Map;this.viewBtns=new Map;this.projBtns=new Map;this.swBtns=[];this.toastT=0;this.toastEl=null;if(!document.getElementById("amod-css")){let m=ie("style");m.id="amod-css",m.textContent=Kh,document.head.appendChild(m)}let o=ie("div","amod-tools amod-panel");o.setAttribute("role","toolbar"),o.setAttribute("aria-label","Outils"),o.setAttribute("aria-orientation","vertical"),[["select"],["line","rect","circle"],["window","door","post","rail"],["pushpull","move","rotate","scale"],["tape","eraser","paint"],["orbit","pan"]].forEach((m,f)=>{f&&o.appendChild(ie("div","sep"));for(let b of m){let _=n.find(C=>C.id===b);if(!_)continue;let v=ie("button","",_.icon+`<i>${_.key==="Espace"?"\u2423":_.key}</i>`);v.type="button",v.title=`${_.label} (${_.key})${_.disabled?" \u2014 "+_.disabled:""}`,v.setAttribute("aria-label",_.label),v.setAttribute("aria-pressed","false"),_.disabled&&(v.disabled=!0),v.addEventListener("click",()=>s.activate(b)),o.appendChild(v),this.toolBtns.set(b,v)}if(m.includes("paint")){let b=ie("div","amod-sw");Q0.forEach(_=>{let v=ie("button");v.type="button",v.style.background=_,v.title="Couleur de peinture",v.dataset.c=_,v.setAttribute("aria-label","Couleur "+_),v.addEventListener("click",()=>{e.getState().set({paintColor:_}),s.activate("paint")}),b.appendChild(v),this.swBtns.push(v)});for(let _ of kn){let v=ie("button");v.type="button",v.className="mat",v.title=_.name,v.dataset.c=Fl(_),v.setAttribute("aria-label","Mat\xE9riau "+_.name);let C=qr(_),E=document.createElement("canvas");E.width=E.height=48,E.getContext("2d").drawImage(C,0,0,256,256,0,0,48,48),v.appendChild(E),v.addEventListener("click",()=>{e.getState().set({paintColor:Fl(_)}),s.activate("paint")}),b.appendChild(v),this.swBtns.push(v)}o.appendChild(b)}});let l=ie("div","amod-views amod-panel");l.setAttribute("role","toolbar"),l.setAttribute("aria-label","Vues"),["persp","top","front","right","iso"].forEach(m=>{let f=ie("button","",Bl[m].label);f.type="button",f.addEventListener("click",()=>s.view(m)),l.appendChild(f),this.viewBtns.set(m,f)}),l.appendChild(ie("span","sp")),[["perspective","Perspective"],["orthographic","Parall\xE8le"]].forEach(([m,f])=>{let b=ie("button","",f);b.type="button",b.title=m==="perspective"?"Projection en perspective":"Projection parall\xE8le (orthographique)",b.addEventListener("click",()=>s.projection(m)),l.appendChild(b),this.projBtns.set(m,b)}),l.appendChild(ie("span","sp"));let c=ie("button","","Tout voir");c.type="button",c.title="Cadrer tout le mod\xE8le (Maj + Z)",c.addEventListener("click",()=>s.frameAll()),l.appendChild(c);let h=ie("div","amod-file amod-panel");h.setAttribute("role","toolbar"),h.setAttribute("aria-label","Fichier");let u=(m,f,b,_)=>{let v=ie("button","",oe[m]+`<span>${f}</span>`);return v.type="button",v.title=b,v.setAttribute("aria-label",f),v.addEventListener("click",_),h.appendChild(v),v};this.undoB=u("undo","","Annuler (Ctrl + Z)",s.undo),this.redoB=u("redo","","R\xE9tablir (Ctrl + Y)",s.redo),this.undoB.setAttribute("aria-label","Annuler"),this.redoB.setAttribute("aria-label","R\xE9tablir"),h.appendChild(ie("span","sp")),u("file","Nouveau","Nouveau mod\xE8le",s.newModel),u("open","Ouvrir","Ouvrir un mod\xE8le (.json) (Ctrl + O)",s.open),u("save","Enregistrer","Enregistrer le mod\xE8le (.json) (Ctrl + S)",s.save),u("plan","Plan","Plan 2D avec les cotes, et PDF",s.plan),u("image","Image","Image PNG de la vue",s.png),u("save","OBJ","Exporter en OBJ",s.obj);let d=ie("div","amod-status amod-panel");this.msg=ie("div","msg"),this.msg.setAttribute("aria-live","polite"),this.vcbBox=ie("label","vcb"),this.vcbLab=ie("span"),this.vcbInput=ie("input"),this.vcbInput.inputMode="decimal",this.vcbInput.autocomplete="off",this.vcbInput.enterKeyHint="done",matchMedia("(pointer: coarse)").matches&&(this.vcbInput.inputMode="text"),this.vcbInput.addEventListener("keydown",m=>{if(m.key==="Enter"){m.preventDefault();let f=this.vcbInput.value;this.vcbInput.value="",s.vcb(f),this.vcbInput.value="",e.getState().set({vcbValue:""})}m.stopPropagation()}),this.vcbInput.addEventListener("input",()=>e.getState().set({vcbValue:this.vcbInput.value})),this.vcbBox.append(this.vcbLab,this.vcbInput),this.xyz=ie("div","xyz");let p=ie("select");p.setAttribute("aria-label","Unit\xE9s"),["m","cm","mm"].forEach(m=>p.add(new Option(m,m))),p.addEventListener("change",()=>e.getState().set({units:p.value})),p.addEventListener("keydown",m=>m.stopPropagation()),d.append(this.msg,this.vcbBox,this.xyz,p),this.info=ie("div","amod-info amod-panel"),this.info.setAttribute("aria-live","polite");let g=ie("div","amod-help amod-panel","<b>Navigation</b><br>Molette : zoom vers le curseur \xB7 Clic molette + glisser : orbite \xB7 Maj + clic molette : d\xE9placer \xB7 Tactile : 1 doigt orbite, 2 doigts d\xE9placer et pincer.<br><b>Dessin</b> : tapez une cote puis Entr\xE9e pendant le trac\xE9."),x=ie("button","","\xD7");x.type="button",x.setAttribute("aria-label","Fermer l'aide"),x.addEventListener("click",()=>g.remove()),g.appendChild(x),t.append(o,l,h,this.info,g,d),this.unsub=e.subscribe(m=>this.update(m)),this.update(e.getState())}update(t){this.root.dataset.tool=t.activeTool,this.toolBtns.forEach((s,r)=>s.setAttribute("aria-pressed",String(r===t.activeTool))),this.viewBtns.forEach((s,r)=>s.setAttribute("aria-pressed",String(r===t.view))),this.projBtns.forEach((s,r)=>s.setAttribute("aria-pressed",String(r===t.projection))),this.swBtns.forEach(s=>s.setAttribute("aria-pressed",String(s.dataset.c===t.paintColor))),this.msg.textContent=t.message,this.vcbBox.hidden=!t.vcbLabel,this.vcbLab.textContent=t.vcbLabel,this.vcbInput.placeholder=t.vcbLabel,this.vcbInput.setAttribute("aria-label",t.vcbLabel||"Cote"),document.activeElement!==this.vcbInput&&this.vcbInput.value!==t.vcbValue&&(this.vcbInput.value=t.vcbValue);let e=t.cursor;this.xyz.innerHTML=e?`<i class="x">X</i> ${Be(e[0],t.units)} &nbsp;<i class="y">Y</i> ${Be(e[1],t.units)} &nbsp;<i class="z">Z</i> ${Be(e[2],t.units)}`:"",this.undoB.disabled=!t.canUndo,this.redoB.disabled=!t.canRedo,this.undoB.title=t.canUndo?`Annuler \xAB ${t.undoLabel} \xBB (Ctrl + Z)`:"Rien \xE0 annuler",this.redoB.title=t.canRedo?`R\xE9tablir \xAB ${t.redoLabel} \xBB (Ctrl + Y)`:"Rien \xE0 r\xE9tablir";let n=this.describe(t);this.info.hidden=!n,this.info.innerHTML=n}same(t,e){let n=document.createElement("div");return n.style.background=e,n.style.background===t}toast(t){this.toastEl?.remove();let e=ie("div","amod-toast","");e.textContent=t,this.root.appendChild(e),this.toastEl=e,clearTimeout(this.toastT),this.toastT=window.setTimeout(()=>e.remove(),2400)}dispose(){this.unsub()}};var jh="architmind-modeler";function Vl(i){return JSON.stringify({format:jh,version:1,unit:"m",model:i.toJSON()})}function Hl(i){let t=JSON.parse(i);if(t&&t.format===jh&&t.model&&Array.isArray(t.model.v))return t.model;throw new Error("Ce fichier n'est pas un mod\xE8le ArchitMind.")}function ls(i,t,e="application/json"){let n=typeof t=="string"?new Blob([t],{type:e}):t,s=document.createElement("a");s.href=URL.createObjectURL(n),s.download=i,s.rel="noopener",document.body.appendChild(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(s.href),4e3)}function Qh(i){return new Promise(t=>{let e=document.createElement("input");e.type="file",e.accept=i,e.onchange=()=>t(e.files?.[0]||null),e.click()})}function tu(i,t){let e=["# ArchitMind \u2014 mod\xE8le export\xE9","o architmind"],n=0;for(let s of i.faces.values()){let r;try{r=t.triangulate(s)}catch{continue}for(let o=0;o<r.length;o+=3){for(let a=0;a<3;a++){let l=r[o+a];e.push(`v ${l[0].toFixed(4)} ${l[2].toFixed(4)} ${(-l[1]).toFixed(4)}`)}e.push(`f ${n+1} ${n+2} ${n+3}`),n+=3}}return e.join(`
`)+`
`}var Gl="am_modeler_draft_v1";function eu(i){try{localStorage.setItem(Gl,Vl(i))}catch{}}function nu(){try{let i=localStorage.getItem(Gl);return i?Hl(i):null}catch{return null}}function iu(){try{localStorage.removeItem(Gl)}catch{}}var su=1.2,si=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1]),So=i=>i.reduce((t,e,n)=>{let s=i[(n+1)%i.length];return t+e[0]*s[1]-s[0]*e[1]},0)/2;function ru(i,t){let e=[];t+=.00137;for(let n of i.faces.values()){let s=i.normal(n),r=Math.hypot(s[0],s[1]);if(r<.05)continue;let o=[-s[1]/r,s[0]/r],a=[];for(let l of i.rings(n))l.forEach((c,h)=>{let u=i.p(c),d=i.p(l[(h+1)%l.length]);if(u[2]>t!=d[2]>t){let p=(t-u[2])/(d[2]-u[2]);a.push([u[0]+(d[0]-u[0])*p,u[1]+(d[1]-u[1])*p])}});a.sort((l,c)=>(l[0]-c[0])*o[0]+(l[1]-c[1])*o[1]);for(let l=0;l+1<a.length;l+=2)si(a[l],a[l+1])>1e-4&&e.push({a:a[l],b:a[l+1]})}return e}function tx(i){let t=new Set(i),e=[];for(;t.size;){let n=[...t].find(o=>![...t].some(a=>a!==o&&si(a.b,o.a)<.002))||[...t][0];t.delete(n);let s=[n.a,n.b],r=!1;for(;;){let o=s[s.length-1];if(s.length>2&&si(o,s[0])<.002){s.pop(),r=!0;break}let a=[...t].find(l=>si(l.a,o)<.002);if(!a)break;t.delete(a),s.push(a.b)}for(let o=s.length-1;o>=0&&s.length>2;o--){if(!r&&(o===0||o===s.length-1))continue;let a=s[(o-1+s.length)%s.length],l=s[o],c=s[(o+1)%s.length];Math.abs((l[0]-a[0])*(c[1]-l[1])-(l[1]-a[1])*(c[0]-l[0]))<1e-6*Math.max(1,si(a,c))&&s.splice(o,1)}e.push({p:s,closed:r})}return e}function ex(i,t,e=!0){let n=i.length,s=r=>{let o=i[(r+n)%n],a=i[(r+1+n)%n],l=si(o,a)||1;return[(a[0]-o[0])/l,(a[1]-o[1])/l]};return i.map((r,o)=>{let a=s(!e&&o===n-1?o-1:o),l=s(!e&&o===0?0:o-1),c=1+a[0]*l[0]+a[1]*l[1],h=t/Math.max(.2,c);return[r[0]-(a[1]+l[1])*h,r[1]+(a[0]+l[0])*h]})}function Us(i,t=[]){let e=i.map(u=>u[0]),n=i.map(u=>u[1]),s=Math.min(...e),r=Math.max(...e),o=Math.min(...n),a=Math.max(...n),l=[(s+r)/2,(o+a)/2],c=-1,h=(u,d)=>Math.min(...d.map((p,g)=>{let x=d[(g+1)%d.length],m=x[0]-p[0],f=x[1]-p[1],b=Math.max(0,Math.min(1,((u[0]-p[0])*m+(u[1]-p[1])*f)/(m*m+f*f||1)));return Math.hypot(p[0]+m*b-u[0],p[1]+f*b-u[1])}));for(let u=1;u<24;u++)for(let d=1;d<24;d++){let p=[s+(r-s)*u/24,o+(a-o)*d/24];if(!Ze(p,i)||t.some(x=>Ze(p,x)))continue;let g=Math.min(h(p,i),...t.map(x=>h(p,x)))-.02*si(p,[(s+r)/2,(o+a)/2]);g>c&&(c=g,l=p)}return l}function ou(i,t=.2){if(!i.bounds()||!i.faces.size)return[];let n=new ei;n.load(JSON.parse(JSON.stringify(i.toJSON())));for(let h of[...i.items.keys(),...i.openings.keys()])n.removeOpening(h);let s=[...n.faces.values()].filter(h=>Math.abs(n.normal(h)[2])>.99).map(h=>({z:n.p(h.loop[0])[2],up:n.normal(h)[2]>0,area:n.area(h),p:h.loop.map(u=>n.p(u).slice(0,2))})),r=[...n.faces.values()].flatMap(h=>h.loop.map(u=>n.p(u)[2]));if(!r.length)return[];let o=Math.min(...r),a=h=>{let u=i.openingCenter(h)[2];return{lo:u-h.h/2,mid:u}},l=[o],c=[...s.filter(h=>h.up&&h.area>4).map(h=>({z:h.z,a:h.area})),...[...i.openings.values()].filter(h=>h.k==="door").map(h=>({z:a(h).lo-.02,a:1e3}))].sort((h,u)=>u.a-h.a);for(let h of c)l.every(u=>Math.abs(u-h.z)>1.99)&&ru(n,h.z+su).length&&l.push(h.z);for(let h of[...i.openings.values()].sort((u,d)=>a(u).mid-a(d).mid)){let u=a(h),d=Math.max(...l.filter(p=>p<=u.mid));if(u.mid-d>3.3){let p=Math.max(d+2.2,Math.round((u.lo-1)/.05)*.05);l.every(g=>Math.abs(g-p)>1.99)&&l.push(p)}}return l.sort((h,u)=>h-u),l.map((h,u)=>{let d=l[u+1]??1/0,p=h+su,x=tx(ru(n,p)).map(({p:E,closed:R})=>{let N=R?So(E):0,w=E.reduce((T,O,P)=>T+(R||P<E.length-1?si(O,E[(P+1)%E.length]):0),0),M=ex(E,R?t:.1,R);return{p:E,closed:R,area:N,inner:M,outer:!1,solid:R&&N>0&&(2*N/w<.45||So(M)<.05)}});for(let E of x)E.outer=E.closed&&E.area>0&&!E.solid&&!x.some(R=>R!==E&&R.closed&&!R.solid&&R.area>E.area&&Ze(Us(E.p),R.p));let m=x.filter(E=>E.outer),f=x.filter(E=>E.closed&&E.area<0),b=E=>m.some(R=>Ze(E,R.p))&&!f.some(R=>Ze(E,R.p)),_=[...i.openings.values()].filter(E=>{let R=a(E).mid;return R>=h&&R<d}).map(E=>{let R=i.normal(i.openingHost(E.id)),N=i.openingCenter(E),w=Te(R)[0];return{k:E.k,c:[N[0],N[1]],n:[R[0],R[1]],u:[w[0],w[1]],w:E.w,h:E.h,sill:N[2]-E.h/2-h}}),v=[...i.items.values()].filter(E=>E.p[0][2]>h-.3&&E.p[0][2]<Math.min(d-.3,h+2)),C=u?s.filter(E=>E.up&&Math.abs(E.z-h)<.05&&E.area>1&&!b(Us(E.p))).map(E=>({p:E.p,area:E.area})):[];return{z:h,name:u?"\xC9tage "+u:"Rez-de-chauss\xE9e",loops:x,openings:_,terraces:C,posts:v.filter(E=>E.k==="post").map(E=>({c:[E.p[0][0],E.p[0][1]],w:E.w})),rails:v.filter(E=>E.k==="rail").map(E=>E.p.map(R=>[R[0],R[1]])),below:s.filter(E=>E.up&&E.z<=p&&(u>0||E.z>o+.001)).map(E=>E.p),above:s.filter(E=>E.up&&E.z>p).map(E=>E.p),net:m.reduce((E,R)=>E+Math.max(0,So(R.inner)),0)+f.reduce((E,R)=>E+So(R.inner),0),gross:m.reduce((E,R)=>E+R.area,0)+f.reduce((E,R)=>E+R.area,0)}})}var be=297,Ie=210,Qt="#16181b",Fs="#8a9099",Ns="#3b5b8c",nx=[20,25,50,75,100,125,150,200,250,300,400,500,750,1e3,2e3],Le=(i,t=2)=>i.toFixed(t).replace(".",","),au=[278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584],Eo=(i,t,e=!1)=>{let n=0,s=e?1.06:1;for(let r of i.normalize("NFD").replace(/[\u0300-\u036f]/g,"")){let o=r.charCodeAt(0)-32;n+=r==="\xB2"?333:r==="\xD7"?584:r==="\xB7"?278:o<32?au[o]??556:(au[o]??556)*s}return n/1e3*t};function cu(i,t,e,n,s){i.push({t:"poly",p:[[8,8],[be-8,8],[be-8,Ie-8],[8,Ie-8]],close:!0,stroke:Qt,w:.35},{t:"poly",p:[[8,Ie-26],[be-8,Ie-26]],stroke:Qt,w:.25}),i.push({t:"text",x:12,y:Ie-18.5,s:t,size:5,bold:!0,c:Qt},{t:"text",x:12,y:Ie-12,s:e,size:3,c:Qt},{t:"text",x:be-12,y:Ie-18.5,s:"ArchitMind",size:4.2,bold:!0,al:"e",c:Qt},{t:"text",x:be-12,y:Ie-12,s:n+" \xB7 page "+s,size:3,al:"e",c:Qt}),i.push({t:"text",x:be/2+28,y:Ie-18.5,s:"Document indicatif tir\xE9 du dessin 3D.",size:2.6,al:"m",c:Fs},{t:"text",x:be/2+28,y:Ie-14,s:"\xC0 faire v\xE9rifier par un professionnel avant travaux.",size:2.6,al:"m",c:Fs})}function ix(i,t,e,n){let s=[],r=[...i.loops.flatMap(L=>L.p),...i.posts.flatMap(L=>[[L.c[0]-L.w/2,L.c[1]-L.w/2],[L.c[0]+L.w/2,L.c[1]+L.w/2]]),...i.rails.flat(),...i.terraces.flatMap(L=>L.p),...i.above.flat(),...i.below.flat()],o=r.map(L=>L[0]),a=r.map(L=>L[1]),l=Math.min(...o),c=Math.max(...o),h=Math.min(...a),u=Math.max(...a),d=be-16-44,p=Ie-34-44,g=nx.find(L=>(c-l)*1e3/L<=d&&(u-h)*1e3/L<=p)??Math.ceil(Math.max((c-l)*1e3/d,(u-h)*1e3/p)/500)*500,x=1e3/g,m=be/2-(l+c)/2*x,f=8+(Ie-34)/2+(h+u)/2*x,b=L=>[m+L[0]*x,f-L[1]*x],_=(L,I)=>s.push({t:"poly",p:L.map(b),...I}),v=(L,I,H)=>[L[0]+I[0]*H,L[1]+I[1]*H];for(let L of i.below)_(L,{close:!0,stroke:"#b9bec5",w:.13});for(let L of i.terraces)_(L.p,{close:!0,fill:"#f3f1ec",stroke:Fs,w:.18});let C=i.loops.filter(L=>L.closed&&!L.solid&&L.area>0),E=i.loops.filter(L=>L.closed&&L.area<0);for(let L of C)_(L.p,{close:!0,fill:"#4a4e55",stroke:Qt,w:.3}),_(L.inner,{close:!0,fill:"#ffffff",stroke:Qt,w:.3});for(let L of E)_(L.inner,{close:!0,fill:"#4a4e55",stroke:Qt,w:.3}),_(L.p,{close:!0,fill:"#ffffff",stroke:Qt,w:.3});let R=L=>i.loops.some(I=>I.p.some((H,K)=>{let Z=I.p[(K+1)%I.p.length],rt=Z[0]-H[0],lt=Z[1]-H[1],xt=Math.max(0,Math.min(1,((L[0]-H[0])*rt+(L[1]-H[1])*lt)/(rt*rt+lt*lt||1)));return Math.hypot(H[0]+rt*xt-L[0],H[1]+lt*xt-L[1])<.02})),N=new Set;for(let L of i.above)L.forEach((I,H)=>{let K=L[(H+1)%L.length],Z=[I,K].map(rt=>rt.map(lt=>lt.toFixed(3)).join()).sort().join("|");N.has(Z)||(N.add(Z),![.1,.5,.9].every(rt=>R([I[0]+(K[0]-I[0])*rt,I[1]+(K[1]-I[1])*rt]))&&_([I,K],{stroke:Fs,w:.18,dash:[2,1.2]}))});for(let L of i.loops)L.solid?_(L.p,{close:!0,fill:"#4a4e55",stroke:Qt,w:.3}):L.closed||_([...L.p,...[...L.inner].reverse()],{close:!0,fill:"#4a4e55",stroke:Qt,w:.3});for(let L of i.posts){let I=L.w/2,[H,K]=L.c;_([[H-I,K-I],[H+I,K-I],[H+I,K+I],[H-I,K+I]],{close:!0,fill:Qt,stroke:Qt,w:.2})}for(let[L,I]of i.rails){let H=Math.hypot(I[0]-L[0],I[1]-L[1])||1,K=[-(I[1]-L[1])/H,(I[0]-L[0])/H];for(let Z of[-.025,.025])_([v(L,K,Z),v(I,K,Z)],{stroke:Ns,w:.18})}let w=(L,I,H,K={})=>{let[Z,rt]=b(L);s.push({t:"text",x:Z,y:rt,s:I,size:H,c:Qt,al:"m",...K})};for(let L of i.openings){let I=v(L.c,L.u,-L.w/2),H=v(L.c,L.u,L.w/2),K=[-L.n[0],-L.n[1]],Z=v(I,K,n),rt=v(H,K,n),lt=Math.abs(L.u[0])>.7?0:-90;_([v(I,L.n,.02),v(H,L.n,.02),v(rt,K,.02),v(Z,K,.02)],{close:!0,fill:"#ffffff"}),_([I,Z],{stroke:Qt,w:.3}),_([H,rt],{stroke:Qt,w:.3});let xt=n;if(L.k==="window"){_([I,H],{stroke:Qt,w:.18}),_([Z,rt],{stroke:Qt,w:.18});for(let Ft of[.42,.58])_([v(I,K,n*Ft),v(H,K,n*Ft)],{stroke:"#2f7fb5",w:.18})}else{let Ft=L.w>=1.3,U=Ft?L.w/2:L.w;xt+=U;for(let[ye,Dt]of Ft?[[Z,L.u],[rt,[-L.u[0],-L.u[1]]]]:[[Z,L.u]])_([ye,v(ye,K,U)],{stroke:Qt,w:.35}),_(Array.from({length:17},(Bt,Pt)=>{let Jt=Pt/16*(Math.PI/2);return v(v(ye,K,Math.cos(Jt)*U),Dt,Math.sin(Jt)*U)}),{stroke:Fs,w:.15})}let Wt=[`${L.k==="door"?"P":"F"} ${Le(L.w)} \xD7 ${Le(L.h)}`,...L.k==="window"?[`all\xE8ge ${Le(L.sill)}`]:[]];lt&&L.n[0]>0&&Wt.reverse();let At=lt?L.n[0]<0:L.n[1]>0;Wt.forEach((Ft,U)=>{let[ye,Dt]=b(v(L.c,K,xt)),Bt=At?2.8+(Wt[0]===Ft||lt,U*2.6):1.2+(Wt.length-1-U)*2.6;s.push(lt?{t:"text",x:L.n[0]<0?ye+2.8+U*2.6:ye-1.2-U*2.6,y:Dt,s:Ft,size:2.1,a:-90,al:"m",c:Qt}:{t:"text",x:ye,y:At?Dt+Bt:Dt-Bt,s:Ft,size:2.1,al:"m",c:Qt})})}let[M,T]=b([l,h]),[O,P]=b([c,u]),k=(L,I,H,K,Z)=>{let rt=Math.hypot(I[0]-L[0],I[1]-L[1])||1,lt=[(I[0]-L[0])/rt,(I[1]-L[1])/rt],xt=At=>v(L,lt,(At-Z)*x);s.push({t:"poly",p:[v(L,lt,-1.5),v(I,lt,1.5)],stroke:Ns,w:.15}),K.forEach(At=>{let Ft=xt(At);s.push({t:"poly",p:[v(Ft,H,-1.5),v(Ft,H,1.5)],stroke:Ns,w:.12},{t:"poly",p:[v(v(Ft,lt,-.9),H,-.9),v(v(Ft,lt,.9),H,.9)],stroke:Ns,w:.35})});let Wt=!1;for(let At=0;At+1<K.length;At++){let Ft=Le(K[At+1]-K[At]),U=xt((K[At]+K[At+1])/2);Wt=Eo(Ft,2.4)+.8>(K[At+1]-K[At])*x&&!Wt;let Dt=Math.atan2(lt[1],lt[0])*180/Math.PI;Dt>90-1e-6&&(Dt-=180),Dt<-90-1e-6&&(Dt+=180);let Bt=Dt*Math.PI/180,Pt=[Math.sin(Bt),-Math.cos(Bt)],[Jt,It]=v(U,Pt,Wt?3.2:.8);s.push({t:"text",x:Jt,y:It,s:Ft,size:2.4,a:Dt,al:"m",c:Ns})}},q=L=>[...L].sort((I,H)=>I-H).filter((I,H,K)=>!H||I-K[H-1]>.015),W=[],nt=[{n:[0,-1],v:[]},{n:[0,1],v:[]},{n:[-1,0],v:[]},{n:[1,0],v:[]}],V=L=>nt.find(I=>I.n[0]*L[0]+I.n[1]*L[1]>.9998);for(let L of[...i.loops.filter(I=>I.outer).map(I=>I.p),...i.terraces.map(I=>I.p)])L.forEach((I,H)=>{let K=L[(H+1)%L.length],Z=Math.hypot(K[0]-I[0],K[1]-I[1]),rt=[(K[1]-I[1])/Z,-(K[0]-I[0])/Z],lt=V(rt),xt=rt[0]?1:0;lt?lt.v.push(I[xt],K[xt]):i.terraces.some(Wt=>Wt.p===L)||W.push([I,K,rt])});for(let L of i.openings){let I=V(L.n);if(I){let H=L.n[0]?1:0;I.v.push(L.c[H]-L.w/2,L.c[H]+L.w/2)}}for(let L of nt){let I=q(L.v);if(I.length<2)continue;let H=[I[0],I[I.length-1]];(I.length>2?[I,H]:[H]).forEach((Z,rt)=>{let lt=9+rt*7;if(L.n[1]){let xt=L.n[1]<0?T+lt:P-lt+2;k([m+Z[0]*x,xt],[m+Z[Z.length-1]*x,xt],[0,1],Z,Z[0])}else{let xt=L.n[0]<0?M-lt+2:O+lt;k([xt,f-Z[0]*x],[xt,f-Z[Z.length-1]*x],[1,0],Z,Z[0])}})}for(let[L,I,H]of W){let K=b(L),Z=b(I),rt=[H[0],-H[1]],lt=Math.hypot(I[0]-L[0],I[1]-L[1]);k(v(K,rt,6),v(Z,rt,6),rt,[0,lt],0)}let J=[...C].sort((L,I)=>I.area-L.area)[0];if(J){let L=Us(J.inner,[...E,...i.loops.filter(Z=>Z.solid)].map(Z=>Z.p)),[I,H]=b(L),K=Eo(`Surface int\xE9rieure : ${Le(i.net)} m\xB2`,2.8)/2+1.5;s.push({t:"poly",p:[[I-K,H-5],[I+K,H-5],[I+K,H+4.6],[I-K,H+4.6]],close:!0,fill:"#ffffff"},{t:"text",x:I,y:H-1,s:i.name,size:3.6,bold:!0,al:"m",c:Qt},{t:"text",x:I,y:H+3.4,s:`Surface int\xE9rieure : ${Le(i.net)} m\xB2`,size:2.8,al:"m",c:Qt})}for(let L of i.terraces){let I=Us(L.p);w(I,`Terrasse / toit : ${Le(L.area)} m\xB2`,2.8)}let et=[.5,1,2,5,10,20,50].find(L=>L*x*4>=32)??100,at=14,gt=Ie-30;for(let L=0;L<4;L++)s.push({t:"poly",p:[[at+L*et*x,gt],[at+(L+1)*et*x,gt],[at+(L+1)*et*x,gt+1.4],[at+L*et*x,gt+1.4]],close:!0,fill:L%2?"#ffffff":Qt,stroke:Qt,w:.15});for(let L of[0,2,4])s.push({t:"text",x:at+L*et*x,y:gt-1,s:Le(L*et,(et<1&&L,0))+(L===4?" m":""),size:2.2,al:"m",c:Qt});return cu(s,`Plan \xB7 ${i.name}`,`\xC9chelle 1:${g} sur A4 \xB7 niveau ${i.z>=0?"+":""}${Le(i.z)} m \xB7 murs dessin\xE9s \xE0 ${Le(n)} m d'\xE9paisseur`,t,e),{title:i.name,prims:s,scale:g}}function Wl(i,t,e,n){let s=ou(i,t).filter(p=>p.loops.length);if(!s.length)return[];let r=s.length+1,o=[];if(n){let p=Math.min(168/n.w,150/n.h),g=n.w*p,x=n.h*p;o.push({t:"img",x:14+(168-g)/2,y:20+(150-x)/2,w:g,h:x,jpg:n})}let a=22,l=(p,g=!1)=>{p.forEach(([x,m,f])=>o.push({t:"text",x:m,y:a,s:x,size:2.9,al:f||"s",bold:g,c:Qt})),o.push({t:"poly",p:[[190,a+1.8],[be-12,a+1.8]],stroke:"#d5d8dc",w:.12}),a+=5.6},c=p=>{o.push({t:"text",x:190,y:a,s:p,size:3.8,bold:!0,c:Qt}),a+=6.4};c("Surfaces"),l([["Niveau",190],["Int\xE9rieure",252,"e"],["Avec murs",be-12,"e"]],!0);for(let p of s)l([[p.name,190],[Le(p.net)+" m\xB2",252,"e"],[Le(p.gross)+" m\xB2",be-12,"e"]]);s.length>1&&l([["Total",190],[Le(s.reduce((p,g)=>p+g.net,0))+" m\xB2",252,"e"],[Le(s.reduce((p,g)=>p+g.gross,0))+" m\xB2",be-12,"e"]],!0);let h=new Map;for(let p of i.openings.values()){let g=`${p.k==="door"?"Porte":"Fen\xEAtre"}|${Le(p.w)} \xD7 ${Le(p.h)} m`;h.set(g,(h.get(g)||0)+1)}if(h.size){a+=5,c("Fen\xEAtres et portes"),l([["Type",190],["Largeur \xD7 hauteur",262,"e"],["Nombre",be-12,"e"]],!0);let p=[...h].sort();for(let[g,x]of p.slice(0,16))l([[g.split("|")[0],190],[g.split("|")[1],262,"e"],[String(x),be-12,"e"]]);p.length>16&&l([[`et ${p.length-16} autres tailles`,190]])}let u=[...i.items.values()].filter(p=>p.k==="post").length,d=[...i.items.values()].filter(p=>p.k==="rail").reduce((p,g)=>p+Math.hypot(g.p[1][0]-g.p[0][0],g.p[1][1]-g.p[0][1]),0);return(u||d)&&(a+=5,c("Autres \xE9l\xE9ments"),u&&l([["Poteaux",190],[String(u),be-12,"e"]]),d&&l([["Garde-corps",190],[Le(d)+" m",be-12,"e"]])),cu(o,"Projet \xB7 vue d'ensemble","Surfaces calcul\xE9es avec des murs de "+Le(t)+" m, cloisons non d\xE9duites",e,`1/${r}`),[{title:"Vue d'ensemble",prims:o},...s.map((p,g)=>ix(p,e,`${g+2}/${r}`,t))]}var lu=i=>i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");function hu(i){let t=e=>+e.toFixed(3);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${be} ${Ie}" role="img" aria-label="${lu(i.title)}"><rect width="${be}" height="${Ie}" fill="#fff"/>`+i.prims.map(e=>e.t==="poly"?`<path d="M${e.p.map(n=>t(n[0])+" "+t(n[1])).join("L")}${e.close?"Z":""}" fill="${e.fill||"none"}" stroke="${e.stroke||"none"}" stroke-width="${e.w||0}" stroke-linejoin="round"${e.dash?` stroke-dasharray="${e.dash}"`:""}/>`:e.t==="text"?`<text x="${t(e.x)}" y="${t(e.y)}" font-family="Helvetica,Arial,sans-serif" font-size="${e.size}" fill="${e.c||Qt}"${e.bold?' font-weight="700"':""} text-anchor="${{s:"start",m:"middle",e:"end"}[e.al||"s"]}"${e.a?` transform="rotate(${t(e.a)} ${t(e.x)} ${t(e.y)})"`:""}>${lu(e.s)}</text>`:`<image x="${t(e.x)}" y="${t(e.y)}" width="${t(e.w)}" height="${t(e.h)}" href="${e.jpg.url}"/>`).join("")+"</svg>"}var Os=72/25.4,Se=i=>Math.abs(i)<5e-4?"0":String(+i.toFixed(3)),Xl=i=>[1,3,5].map(t=>Se(parseInt(i.slice(t,t+2),16)/255)).join(" "),sx={"\u2014":151,"\u2013":150,"\u2019":146,\u0153:156,\u0152:140,"\u20AC":128,"\u2026":133},uu=i=>[...i].map(t=>{let e=sx[t]??t.charCodeAt(0);return e>255?"?":t==="("||t===")"||t==="\\"?"\\"+t:e>126?"\\"+e.toString(8).padStart(3,"0"):t}).join("");function du(i,t){let e=[],n=[],s=0,r=x=>{let m=typeof x=="string"?Uint8Array.from(x,f=>f.charCodeAt(0)&255):x;e.push(m),s+=m.length},o=(x,m,f)=>{n[x]=s,r(`${x} 0 obj
${m}`),f&&(r(`
stream
`),r(f),r(`
endstream`)),r(`
endobj
`)},a=[];for(let x of i)for(let m of x.prims)m.t==="img"&&!a.includes(m.jpg)&&a.push(m.jpg);let l=i.length,c=x=>6+x*2,h=x=>6+l*2+x,u=6+l*2+a.length;r(`%PDF-1.4
%\xE2\xE3\xCF\xD3
`),o(1,"<</Type/Catalog/Pages 2 0 R>>"),o(2,`<</Type/Pages/Count ${l}/Kids[${i.map((x,m)=>c(m)+" 0 R").join(" ")}]>>`),o(3,"<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>"),o(4,"<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold/Encoding/WinAnsiEncoding>>"),o(5,`<</Title(${uu(t)})/Producer(ArchitMind)>>`),i.forEach((x,m)=>{let f=`${Se(Os)} 0 0 ${Se(-Os)} 0 ${Se(Ie*Os)} cm 1 j
`;for(let _ of x.prims)if(_.t==="poly")f+=(_.fill?Xl(_.fill)+" rg ":"")+(_.stroke?`${Xl(_.stroke)} RG ${Se(_.w||.2)} w [${_.dash?_.dash.join(" "):""}] 0 d `:"")+_.p.map((v,C)=>`${Se(v[0])} ${Se(v[1])} ${C?"l":"m"}`).join(" ")+(_.close?" h ":" ")+(_.fill&&_.stroke?"B":_.fill?"f":"S")+`
`;else if(_.t==="text"){let v=Eo(_.s,_.size,_.bold),C=_.al==="m"?v/2:_.al==="e"?v:0,E=(_.a||0)*Math.PI/180,R=Math.cos(E),N=Math.sin(E);f+=`BT /${_.bold?"F2":"F1"} ${Se(_.size)} Tf ${Xl(_.c||"#16181b")} rg ${Se(R)} ${Se(N)} ${Se(N)} ${Se(-R)} ${Se(_.x-C*R)} ${Se(_.y-C*N)} Tm (${uu(_.s)}) Tj ET
`}else f+=`q ${Se(_.w)} 0 0 ${Se(-_.h)} ${Se(_.x)} ${Se(_.y+_.h)} cm /I${a.indexOf(_.jpg)} Do Q
`;o(c(m),`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${Se(be*Os)} ${Se(Ie*Os)}]/Resources<</Font<</F1 3 0 R/F2 4 0 R>>/XObject<<${a.map((_,v)=>`/I${v} ${h(v)} 0 R`).join(" ")}>>>>/Contents ${c(m)+1} 0 R>>`);let b=Uint8Array.from(f,_=>_.charCodeAt(0)&255);o(c(m)+1,`<</Length ${b.length}>>`,b)}),a.forEach((x,m)=>o(h(m),`<</Type/XObject/Subtype/Image/Width ${x.w}/Height ${x.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${x.bytes.length}>>`,x.bytes));let d=s;r(`xref
0 ${u}
0000000000 65535 f 
`+Array.from({length:u-1},(x,m)=>String(n[m+1]).padStart(10,"0")+` 00000 n 
`).join("")+`trailer
<</Size ${u}/Root 1 0 R/Info 5 0 R>>
startxref
${d}
%%EOF
`);let p=new Uint8Array(s),g=0;for(let x of e)p.set(x,g),g+=x.length;return p}var wo=.2;async function fu(i,t=[0,0,1,1]){let e=await createImageBitmap(i),n=document.createElement("canvas"),s=t[0]*e.width,r=t[1]*e.height,o=(t[2]-t[0])*e.width,a=(t[3]-t[1])*e.height,l=Math.min(1,1800/o);n.width=Math.round(o*l),n.height=Math.round(a*l);let c=n.getContext("2d");c.fillStyle="#fff",c.fillRect(0,0,n.width,n.height),c.drawImage(e,s,r,o,a,0,0,n.width,n.height);let h=n.toDataURL("image/jpeg",.88),u=atob(h.slice(h.indexOf(",")+1));return{w:n.width,h:n.height,url:h,bytes:Uint8Array.from(u,d=>d.charCodeAt(0))}}function pu(i,t,e,n){let s=new Date().toLocaleDateString("fr-FR"),r=Wl(t,wo,s,e);if(!r.length)return!1;let o=document.createElement("div");o.className="amod-plan",o.setAttribute("role","dialog"),o.setAttribute("aria-label","Plan 2D"),o.tabIndex=-1;let a=document.createElement("div");a.className="pbar";let l=document.createElement("div");l.className="ptabs";let c=document.createElement("div");c.className="pact";let h=document.createElement("div");h.className="pbody";let u=document.createElement("div");u.className="ppage",h.append(u);let d=(C,E,R,N)=>{let w=document.createElement("button");return w.type="button",w.textContent=C,w.title=E,w.setAttribute("aria-label",E),w.addEventListener("click",R),N.append(w),w},p=1,g=1,x=()=>{p=Math.min(p,r.length-1),u.innerHTML=hu(r[p]),[...l.children].forEach((C,E)=>C.setAttribute("aria-pressed",String(E===p)))},m=C=>{let E=(h.scrollLeft+h.clientWidth/2)/h.scrollWidth,R=(h.scrollTop+h.clientHeight/2)/h.scrollHeight;g=Math.max(1,Math.min(6,C)),u.style.width=g*100+"%",h.scrollLeft=E*h.scrollWidth-h.clientWidth/2,h.scrollTop=R*h.scrollHeight-h.clientHeight/2},f=()=>{l.textContent="",r.forEach((C,E)=>d(C.title,C.title,()=>{p=E,x()},l)),x()},b=document.createElement("label");b.textContent="Murs ";let _=document.createElement("select");_.setAttribute("aria-label","\xC9paisseur des murs");for(let C of[.1,.15,.2,.25,.3,.4])_.add(new Option(Math.round(C*100)+" cm",String(C),!1,C===wo));_.addEventListener("change",()=>{wo=+_.value,r=Wl(t,wo,s,e),f()}),b.append(_),c.append(b),d("\u2212","R\xE9duire",()=>m(g/1.5),c).className="ic",d("+","Agrandir",()=>m(g*1.5),c).className="ic",d("PDF","T\xE9l\xE9charger le PDF",()=>ls("architmind-plan.pdf",new Blob([du(r,"ArchitMind - plan")],{type:"application/pdf"})),c).className="main";let v=()=>{o.remove(),n()};return d("\xD7","Fermer le plan",v,c).className="ic",o.addEventListener("keydown",C=>{C.key==="Escape"&&v(),C.stopPropagation()}),a.append(l,c),o.append(a,h),i.append(o),f(),o.focus({preventScroll:!0}),!0}var rx="0.7.0 (\xE9tapes 1 \xE0 4 et 6 ; \xE9l\xE9ments \xE0 poser et \xE0 d\xE9placer, mat\xE9riaux, plan 2D et PDF)";function mu(i){let t=a=>a.forEach((l,c)=>i.drawSegment(l,a[(c+1)%a.length]));t([[0,0,0],[12,0,0],[12,8,0],[0,8,0]]);let e=[...i.faces.values()][0];i.pushPull(e.id,3),i.drawSegment([7,0,3],[7,8,3]);let n=[...i.faces.values()].find(a=>i.normal(a)[2]>.99&&a.loop.every(l=>i.p(l)[0]>=7-1e-6));n&&i.pushPull(n.id,2.8);let s=(a,l,c,h,u)=>{let d=[...i.faces.values()].filter(g=>!g.g&&i.normal(g)[1]<-.99).sort((g,x)=>i.area(x)-i.area(g))[0],p=i.fitOpening(d.id,[l,0,c],a,h,u);typeof p!="string"&&i.placeOpening(p)};s("window",2.2,1.6,2,1.2),s("window",5,1.6,1.2,1.2),s("door",8.6,1,.9,2.15),s("window",10.6,1.6,1.2,1.2),s("window",9.5,4.5,2.4,1.2),t([[7.4,0,2.6],[9.8,0,2.6],[9.8,0,2.8],[7.4,0,2.8]]);let r=[...i.faces.values()].find(a=>i.normal(a)[1]<-.99&&Math.abs(i.area(a)-.48)<1e-6);r&&i.pushPull(r.id,1.5);for(let a of[7.6,9.6]){let l=i.fitPost([a,-1.3,0],.2,null);typeof l!="string"&&i.placeItem(l)}let o=[...i.faces.values()].find(a=>i.normal(a)[2]>.99&&a.loop.every(l=>Math.abs(i.p(l)[2]-3)<1e-6));if(o)for(let a of[[3,0,3],[0,4,3],[3,8,3]]){let l=i.railEdge(o.id,a);if(typeof l=="string")continue;let c=i.fitRail(l.a,l.b,1);typeof c!="string"&&i.placeItem(c)}for(let a of[...i.faces.values()]){if(a.g)continue;let l=i.normal(a),c=Math.max(...a.loop.map(d=>i.p(d)[0])),h=Math.min(...a.loop.map(d=>i.p(d)[1])),u=Math.max(...a.loop.map(d=>i.p(d)[2]));h<-1.4?i.setColor(a.id,"mat:bois"):Math.abs(l[2])<.01?i.setColor(a.id,l[0]>.99&&c>11.9?"mat:pierre":l[0]<-.99&&c>6.9?"mat:bois":"mat:crepi"):l[2]>.99&&i.setColor(a.id,u<3.1?"mat:carrelage":"mat:beton")}i.version++}function ox(i,t={}){let e=document.createElement("div");e.className="amod",e.tabIndex=0,e.setAttribute("role","application"),e.setAttribute("aria-label","Modeleur 3D ArchitMind");let n=document.createElement("div");n.className="amod-stage";let s=document.createElement("div");s.className="amod-layer",e.append(n,s),i.appendChild(e);let r=kh();t.units&&r.getState().set({units:t.units});let o=new ei,a=new $r(o),l=new Zr(n,r),c=new Kr(l,a,o),h=new to(l,s);l.content.add(a.group),l.bbox=()=>a.bounds(),l.pickPoint=(T,O)=>a.pickFace(l.rayAt(T,O))?.point||null,l.onChange=()=>h.update();let u=0,d=()=>{if(a.sync()){let T=r.getState().selection,O=(q,W)=>q.filter(nt=>W.has(nt)),P=O(T.faces,o.faces),k=O(T.edges,o.edges);r.getState().set({selection:{faces:P,edges:k}}),a.setSelection(P,k)}r.getState().set({canUndo:p.canUndo,canRedo:p.canRedo,undoLabel:p.undoLabel,redoLabel:p.redoLabel,stats:{faces:o.faces.size,edges:o.edges.size}}),l.requestRender(),clearTimeout(u),u=window.setTimeout(()=>eu(o),400)},p=new jr(o,d),g={vp:l,model:o,view:a,snap:c,store:r,history:p,ov:h,commit:(T,O)=>p.exec(T,O),refresh:d,select:(T,O)=>{r.getState().set({selection:{faces:T,edges:O}}),a.setSelection(T,O),l.requestRender()},pickEdge:(T,O,P=6)=>{let k=l.size(),q=T-k.left,W=O-k.top,nt=null,V=P,J=a.pickFace(l.rayAt(T,O)),et=l.camera.position,at=J?J.point.distanceTo(et):1/0;for(let[gt,[L,I]]of o.edges){let H=l.toScreen(o.p(L)),K=l.toScreen(o.p(I));if(H[2]>1||K[2]>1)continue;let Z=K[0]-H[0],rt=K[1]-H[1],lt=Z*Z+rt*rt,xt=lt?Math.max(0,Math.min(1,((q-H[0])*Z+(W-H[1])*rt)/lt)):0,Wt=Math.hypot(H[0]+Z*xt-q,H[1]+rt*xt-W);if(Wt<V){let At=o.p(L),Ft=o.p(I);new D(At[0]+(Ft[0]-At[0])*xt,At[1]+(Ft[1]-At[1])*xt,At[2]+(Ft[2]-At[2])*xt).distanceTo(et)<=at+.05&&(V=Wt,nt=gt)}}return nt},fmt:T=>Be(T,r.getState().units)},x=[new eo,new no,new io,new so,new ao,new lo,new ho,new uo,new ro,new fo,new yo,new bo,new mo,new po,new go,new xo,new vo],m=x[0],f=T=>{let O=x.find(P=>P.id===T);if(!O||O.disabled){O?.disabled&&v.toast(O.label+" : "+O.disabled.toLowerCase()+".");return}m.deactivate(),m=O,l.leftNav=O.nav||null,l.touchOrbitAllowed=()=>!!O.nav||O.id==="select",O.activate(g),r.getState().set({activeTool:T}),e.focus({preventScroll:!0})},b=T=>{m.onVCB&&T.trim()&&m.onVCB(T.trim())?r.getState().set({vcbValue:""}):T.trim()&&v.toast("Valeur non comprise : \xAB "+T+" \xBB"),e.focus({preventScroll:!0})},_={newModel:()=>{o.faces.size&&!confirm("Effacer le mod\xE8le et repartir de z\xE9ro ? (Ctrl + Z permet de revenir en arri\xE8re)")||p.exec("Nouveau mod\xE8le",()=>{o.clear(),o.version++})},open:async()=>{let T=await Qh(".json,application/json");if(T)try{let O=Hl(await T.text());p.exec("Ouvrir "+T.name,()=>{o.load(O)}),l.applyView("persp"),v.toast("Mod\xE8le ouvert.")}catch(O){v.toast(String(O.message||O))}},save:()=>{ls("architmind-modele.json",Vl(o)),v.toast("Mod\xE8le enregistr\xE9.")},png:async()=>{let T=await l.snapshot(!1);T&&ls("architmind-vue.png",T,"image/png")},plan:async()=>{if(e.querySelector(".amod-plan"))return;m.deactivate(),m.activate(g),g.select([],[]);let T;try{let O=await l.snapshot(!1);if(O){let P=l.size(),k=[...o.verts.values()].map(J=>l.toScreen(J)).filter(J=>J[2]<1),q=k.map(J=>J[0]/P.w),W=k.map(J=>J[1]/P.h),nt=J=>Math.max(0,Math.min(1,J)),V=[nt(Math.min(...q)-.05),nt(Math.min(...W)-.07),nt(Math.max(...q)+.05),nt(Math.max(...W)+.07)];T=await fu(O,k.length&&V[2]-V[0]>.1&&V[3]-V[1]>.1?V:void 0)}}catch{}pu(e,o,T,()=>e.focus({preventScroll:!0}))||v.toast("Dessinez d'abord un volume avec des murs.")},obj:()=>ls("architmind-modele.obj",tu(o,a),"text/plain")},v=new Mo(e,r,x,{activate:f,view:T=>l.applyView(T),projection:T=>l.setProjection(T),frameAll:()=>l.frameAll(),undo:()=>p.undo(),redo:()=>p.redo(),..._,vcb:b},T=>{let O=T.selection.faces,P=T.selection.edges;if(!O.length&&!P.length)return`<b>${T.stats.faces}</b> faces \xB7 <b>${T.stats.edges}</b> ar\xEAtes`;let k=O.length&&!P.length?o.faces.get(O[0])?.g:void 0,q=k&&O.every(et=>o.faces.get(et)?.g===k)?o.openings.get(k):void 0,W=k&&O.every(et=>o.faces.get(et)?.g===k)?o.items.get(k):void 0;if(W)return W.k==="post"?`<b>Poteau</b><br>${Be(W.w,T.units)} \xD7 ${Be(W.w,T.units)}<br>Hauteur ${Be(W.h,T.units)}`:`<b>Garde-corps</b><br>Longueur ${Be(Math.hypot(...mt(W.p[1],W.p[0])),T.units)}<br>Hauteur ${Be(W.h,T.units)}`;if(q)return`<b>${q.k==="door"?"Porte":"Fen\xEAtre"}</b><br>${Be(q.w,T.units)} \xD7 ${Be(q.h,T.units)}`+(q.k==="window"?`<br>All\xE8ge ${Be(q.sill,T.units)}`:"");let nt=O.reduce((et,at)=>et+(o.faces.has(at)?o.area(o.faces.get(at)):0),0),V=P.reduce((et,at)=>{let gt=o.edges.get(at);return et+(gt?Math.hypot(...mt(o.p(gt[0]),o.p(gt[1]))):0)},0),J=[];if(O.length&&J.push(`<b>${O.length}</b> face${O.length>1?"s":""} \xB7 ${zl(nt)}`),P.length&&J.push(`<b>${P.length}</b> ar\xEAte${P.length>1?"s":""} \xB7 ${Be(V,T.units)}`),O.length===1){let et=o.normal(o.faces.get(O[0]));J.push(Math.abs(et[2])>.99?"Face horizontale":Math.abs(et[2])<.01?"Face verticale":"Face inclin\xE9e")}return"<b>S\xE9lection</b><br>"+J.join("<br>")}),C=T=>({x:T.clientX,y:T.clientY,button:T.button,shift:T.shiftKey,ctrl:T.ctrlKey||T.metaKey,alt:T.altKey}),E=l.renderer.domElement,R=!1;E.addEventListener("pointerdown",T=>{e.focus({preventScroll:!0}),!(T.button!==0||m.nav||T.pointerType==="touch"&&l.navigating)&&(R=!0,m.onPointerDown(C(T)))}),E.addEventListener("pointermove",T=>{l.navigating||m.nav||T.pointerType==="touch"&&!R&&m.id==="select"||m.onPointerMove(C(T))}),window.addEventListener("pointerup",N);function N(T){!R||T.button!==0||(R=!1,m.onPointerUp(C(T)))}E.addEventListener("dblclick",T=>m.onDoubleClick?.(C(T))),E.addEventListener("pointerleave",()=>{h.showSnap(null),r.getState().set({cursor:null})});let w={" ":"select",l:"line",r:"rect",c:"circle",f:"window",d:"door",k:"post",g:"rail",p:"pushpull",m:"move",q:"rotate",s:"scale",t:"tape",e:"eraser",b:"paint",o:"orbit",h:"pan"};e.addEventListener("keydown",T=>{let O=r.getState(),P=T.key,k=T.ctrlKey||T.metaKey;if(k&&P.toLowerCase()==="z"){T.preventDefault(),T.shiftKey?p.redo():p.undo();return}if(k&&P.toLowerCase()==="y"){T.preventDefault(),p.redo();return}if(k&&P.toLowerCase()==="s"){T.preventDefault(),_.save();return}if(k&&P.toLowerCase()==="o"){T.preventDefault(),_.open();return}if(k&&P.toLowerCase()==="a"){T.preventDefault(),g.select([...o.faces.keys()],[...o.edges.keys()]);return}if(k||T.altKey)return;if(O.vcbLabel){let W=O.vcbValue.length>0;if(/^[0-9.,]$/.test(P)||P==="-"&&!W||W&&/^[;xX*cmsCMS ]$/.test(P)){T.preventDefault(),O.set({vcbValue:O.vcbValue+P});return}if(W&&P==="Backspace"){T.preventDefault(),O.set({vcbValue:O.vcbValue.slice(0,-1)});return}if(W&&P==="Enter"){T.preventDefault(),b(O.vcbValue);return}if(W&&P==="Escape"){T.preventDefault(),O.set({vcbValue:""});return}}if(m.onKeyDown(T)){T.preventDefault();return}if(P==="Z"&&T.shiftKey){T.preventDefault(),l.frameAll();return}let q=w[P.toLowerCase()];q&&!T.shiftKey&&(T.preventDefault(),f(q))});let M=nu();return M&&M.f.length?o.load(M):t.demo!==!1&&mu(o),a.sync(!0),d(),p.clear(),l.applyView("persp",!0),f("select"),{store:r,model:o,history:p,scene:l,tools:x,setView:T=>l.applyView(T),setProjection:T=>l.setProjection(T),frameAll:()=>l.frameAll(),setActive:T=>l.setActive(T),activate:f,reset:()=>{iu(),o.clear(),t.demo!==!1&&mu(o),a.sync(!0),p.clear(),d()},dispose:()=>{window.removeEventListener("pointerup",N),v.dispose(),l.dispose(),e.remove()}}}globalThis.ArchitMindModeler={mountModeler:ox,VERSION:rx};export{rx as VERSION,ox as mountModeler};
