/* ArchitMind Modeler — three.js (MIT) inclus. Source : modeler/src */
var Dl="170";var Vu=0,gc=1,Hu=2;var Rh=1,Ul=2,Fn=3,xn=0,Ve=1,qe=2,ni=0,qi=1,xc=2,vc=3,_c=4,Gu=5,_i=100,Wu=101,Xu=102,Yu=103,$u=104,qu=200,Zu=201,Ju=202,Ku=203,xa=204,va=205,ju=206,Qu=207,td=208,ed=209,nd=210,id=211,sd=212,rd=213,od=214,_a=0,ya=1,ba=2,ji=3,Ma=4,Sa=5,wa=6,Ea=7,Ch=0,ad=1,ld=2,ii=0,cd=1,hd=2,ud=3,dd=4,fd=5,pd=6,Nl=7;var Ph=300,Qi=301,ts=302,Ta=303,Aa=304,Kr=306,Ps=1e3,Mi=1001,Ra=1002,gn=1003,md=1004;var Ks=1005;var Sn=1006,Vo=1007;var Si=1008;var kn=1009,Ih=1010,Lh=1011,Is=1012,Fl=1013,wi=1014,On=1015,Hs=1016,Ol=1017,Bl=1018,es=1020,Dh=35902,Uh=1021,Nh=1022,pn=1023,Fh=1024,Oh=1025,Zi=1026,ns=1027,Bh=1028,zl=1029,zh=1030,kl=1031;var Vl=1033,Sr=33776,wr=33777,Er=33778,Tr=33779,Ca=35840,Pa=35841,Ia=35842,La=35843,Da=36196,Ua=37492,Na=37496,Fa=37808,Oa=37809,Ba=37810,za=37811,ka=37812,Va=37813,Ha=37814,Ga=37815,Wa=37816,Xa=37817,Ya=37818,$a=37819,qa=37820,Za=37821,Ar=36492,Ja=36494,Ka=36495,kh=36283,ja=36284,Qa=36285,tl=36286;var Rr=2300,el=2301,Ho=2302,yc=2400,bc=2401,Mc=2402;var gd=3200,xd=3201;var Vh=0,vd=1,ei="",ke="srgb",ls="srgb-linear",jr="linear",se="srgb";var Ii=7680;var Sc=519,_d=512,yd=513,bd=514,Hh=515,Md=516,Sd=517,wd=518,Ed=519,wc=35044;var Ec="300 es",Bn=2e3,Cr=2001,si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tc=1234567,As=Math.PI/180,Ls=180/Math.PI;function cs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function We(i,t,e){return Math.max(t,Math.min(e,i))}function Hl(i,t){return(i%t+t)%t}function Td(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ad(i,t,e){return i!==t?(e-i)/(t-i):0}function Rs(i,t,e){return(1-e)*i+e*t}function Rd(i,t,e,n){return Rs(i,t,1-Math.exp(-e*n))}function Cd(i,t=1){return t-Math.abs(Hl(i,t*2)-t)}function Pd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Id(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ld(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Dd(i,t){return i+Math.random()*(t-i)}function Ud(i){return i*(.5-Math.random())}function Nd(i){i!==void 0&&(Tc=i);let t=Tc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Fd(i){return i*As}function Od(i){return i*Ls}function Bd(i){return(i&i-1)===0&&i!==0}function zd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function kd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Vd(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*x,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*x,a*c);break;case"ZYZ":i.set(l*x,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function He(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var hs={DEG2RAD:As,RAD2DEG:Ls,generateUUID:cs,clamp:We,euclideanModulo:Hl,mapLinear:Td,inverseLerp:Ad,lerp:Rs,damp:Rd,pingpong:Cd,smoothstep:Pd,smootherstep:Id,randInt:Ld,randFloat:Dd,randFloatSpread:Ud,seededRandom:Nd,degToRad:Fd,radToDeg:Od,isPowerOfTwo:Bd,ceilPowerOfTwo:zd,floorPowerOfTwo:kd,setQuaternionFromProperEuler:Vd,normalize:He,denormalize:Xi},Yt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],x=n[8],g=s[0],m=s[3],p=s[6],y=s[1],v=s[4],_=s[7],I=s[2],T=s[5],A=s[8];return r[0]=o*g+a*y+l*I,r[3]=o*m+a*v+l*T,r[6]=o*p+a*_+l*A,r[1]=c*g+u*y+h*I,r[4]=c*m+u*v+h*T,r[7]=c*p+u*_+h*A,r[2]=d*g+f*y+x*I,r[5]=d*m+f*v+x*T,r[8]=d*p+f*_+x*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,x=e*h+n*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=h*g,t[1]=(s*c-u*n)*g,t[2]=(a*n-s*o)*g,t[3]=d*g,t[4]=(u*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=f*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Go.makeScale(t,e)),this}rotate(t){return this.premultiply(Go.makeRotation(-t)),this}translate(t,e){return this.premultiply(Go.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Go=new Ht;function Gh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hd(){let i=Pr("canvas");return i.style.display="block",i}var Ac={};function Es(i){i in Ac||(Ac[i]=!0,console.warn(i))}function Gd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Wd(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Xd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Zt={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===se&&(i.r=zn(i.r),i.g=zn(i.g),i.b=zn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===se&&(i.r=Ji(i.r),i.g=Ji(i.g),i.b=Ji(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ei?jr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rc=[.64,.33,.3,.6,.15,.06],Cc=[.2126,.7152,.0722],Pc=[.3127,.329],Ic=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lc=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[ls]:{primaries:Rc,whitePoint:Pc,transfer:jr,toXYZ:Ic,fromXYZ:Lc,luminanceCoefficients:Cc,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:Rc,whitePoint:Pc,transfer:se,toXYZ:Ic,fromXYZ:Lc,luminanceCoefficients:Cc,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}});var Li,nl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Li===void 0&&(Li=Pr("canvas")),Li.width=t.width,Li.height=t.height;let n=Li.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Li}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Pr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zn(e[n]/255)*255):e[n]=zn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Yd=0,Ir=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=cs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wo(s[o].image)):r.push(Wo(s[o]))}else r=Wo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $d=0,tn=class i extends si{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Mi,s=Mi,r=Sn,o=Si,a=pn,l=kn,c=i.DEFAULT_ANISOTROPY,u=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=cs(),this.name="",this.source=new Ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ps:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case Ra:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ps:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case Ra:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Ph;tn.DEFAULT_ANISOTROPY=1;var ye=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],x=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+g)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,_=(f+1)/2,I=(p+1)/2,T=(u+d)/4,A=(h+g)/4,U=(x+m)/4;return v>_&&v>I?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=A/n):_>I?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=U/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=A/r,s=U/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-x)*(m-x)+(h-g)*(h-g)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-x)/y,this.y=(h-g)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},il=class extends si{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new tn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ir(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends il{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Lr=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sl=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],x=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=x,t[e+3]=g;return}if(h!==g||l!==d||c!==f||u!==x){let m=1-a,p=l*d+c*f+u*x+h*g,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let I=Math.sqrt(v),T=Math.atan2(I,p*y);m=Math.sin(m*T)/I,a=Math.sin(a*T)/I}let _=a*y;if(l=l*m+d*_,c=c*m+f*_,u=u*m+x*_,h=h*m+g*_,m===1-a){let I=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=I,c*=I,u*=I,h*=I}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],x=r[o+3];return t[e]=a*x+u*h+l*f-c*d,t[e+1]=l*x+u*d+c*h-a*f,t[e+2]=c*x+u*f+a*d-l*h,t[e+3]=u*x-a*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h-d*f*x;break;case"YXZ":this._x=d*u*h+c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h+d*f*x;break;case"ZXY":this._x=d*u*h-c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h-d*f*x;break;case"ZYX":this._x=d*u*h-c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h+d*f*x;break;case"YZX":this._x=d*u*h+c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h-d*f*x;break;case"XZY":this._x=d*u*h-c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h+d*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(We(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xo.copy(this).projectOnVector(t),this.sub(Xo)}reflect(t){return this.sub(Xo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xo=new O,Dc=new vn,Hn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,un):un.fromBufferAttribute(r,o),un.applyMatrix4(t.matrixWorld),this.expandByPoint(un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),js.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),js.copy(n.boundingBox)),js.applyMatrix4(t.matrixWorld),this.union(js)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ys),Qs.subVectors(this.max,ys),Di.subVectors(t.a,ys),Ui.subVectors(t.b,ys),Ni.subVectors(t.c,ys),Zn.subVectors(Ui,Di),Jn.subVectors(Ni,Ui),di.subVectors(Di,Ni);let e=[0,-Zn.z,Zn.y,0,-Jn.z,Jn.y,0,-di.z,di.y,Zn.z,0,-Zn.x,Jn.z,0,-Jn.x,di.z,0,-di.x,-Zn.y,Zn.x,0,-Jn.y,Jn.x,0,-di.y,di.x,0];return!Yo(e,Di,Ui,Ni,Qs)||(e=[1,0,0,0,1,0,0,0,1],!Yo(e,Di,Ui,Ni,Qs))?!1:(tr.crossVectors(Zn,Jn),e=[tr.x,tr.y,tr.z],Yo(e,Di,Ui,Ni,Qs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(In),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},In=[new O,new O,new O,new O,new O,new O,new O,new O],un=new O,js=new Hn,Di=new O,Ui=new O,Ni=new O,Zn=new O,Jn=new O,di=new O,ys=new O,Qs=new O,tr=new O,fi=new O;function Yo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){fi.fromArray(i,r);let a=s.x*Math.abs(fi.x)+s.y*Math.abs(fi.y)+s.z*Math.abs(fi.z),l=t.dot(fi),c=e.dot(fi),u=n.dot(fi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var qd=new Hn,bs=new O,$o=new O,ri=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):qd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bs.subVectors(t,this.center);let e=bs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(bs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($o.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bs.copy(t.center).add($o)),this.expandByPoint(bs.copy(t.center).sub($o))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ln=new O,qo=new O,er=new O,Kn=new O,Zo=new O,nr=new O,Jo=new O,Ds=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ln.copy(this.origin).addScaledVector(this.direction,e),Ln.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){qo.copy(t).add(e).multiplyScalar(.5),er.copy(e).sub(t).normalize(),Kn.copy(this.origin).sub(qo);let r=t.distanceTo(e)*.5,o=-this.direction.dot(er),a=Kn.dot(this.direction),l=-Kn.dot(er),c=Kn.lengthSq(),u=Math.abs(1-o*o),h,d,f,x;if(u>0)if(h=o*l-a,d=o*a-l,x=r*u,h>=0)if(d>=-x)if(d<=x){let g=1/u;h*=g,d*=g,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-x?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=x?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(qo).addScaledVector(er,d),f}intersectSphere(t,e){Ln.subVectors(t.center,this.origin);let n=Ln.dot(this.direction),s=Ln.dot(Ln)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ln)!==null}intersectTriangle(t,e,n,s,r){Zo.subVectors(e,t),nr.subVectors(n,t),Jo.crossVectors(Zo,nr);let o=this.direction.dot(Jo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Kn.subVectors(this.origin,t);let l=a*this.direction.dot(nr.crossVectors(Kn,nr));if(l<0)return null;let c=a*this.direction.dot(Zo.cross(Kn));if(c<0||l+c>o)return null;let u=-a*Kn.dot(Jo);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class i{constructor(t,e,n,s,r,o,a,l,c,u,h,d,f,x,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,d,f,x,g,m)}set(t,e,n,s,r,o,a,l,c,u,h,d,f,x,g,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Fi.setFromMatrixColumn(t,0).length(),r=1/Fi.setFromMatrixColumn(t,1).length(),o=1/Fi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*u,f=o*h,x=a*u,g=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+x*c,e[5]=d-g*c,e[9]=-a*l,e[2]=g-d*c,e[6]=x+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,x=c*u,g=c*h;e[0]=d+g*a,e[4]=x*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-x,e[6]=g+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,x=c*u,g=c*h;e[0]=d-g*a,e[4]=-o*h,e[8]=x+f*a,e[1]=f+x*a,e[5]=o*u,e[9]=g-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,f=o*h,x=a*u,g=a*h;e[0]=l*u,e[4]=x*c-f,e[8]=d*c+g,e[1]=l*h,e[5]=g*c+d,e[9]=f*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,x=a*l,g=a*c;e[0]=l*u,e[4]=g-d*h,e[8]=x*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*h+x,e[10]=d-g*h}else if(t.order==="XZY"){let d=o*l,f=o*c,x=a*l,g=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+g,e[5]=o*u,e[9]=f*h-x,e[2]=x*h-f,e[6]=a*u,e[10]=g*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zd,t,Jd)}lookAt(t,e,n){let s=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),jn.crossVectors(n,je),jn.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),jn.crossVectors(n,je)),jn.normalize(),ir.crossVectors(je,jn),s[0]=jn.x,s[4]=ir.x,s[8]=je.x,s[1]=jn.y,s[5]=ir.y,s[9]=je.y,s[2]=jn.z,s[6]=ir.z,s[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],x=n[2],g=n[6],m=n[10],p=n[14],y=n[3],v=n[7],_=n[11],I=n[15],T=s[0],A=s[4],U=s[8],w=s[12],M=s[1],L=s[5],$=s[9],E=s[13],D=s[2],P=s[6],F=s[10],Z=s[14],B=s[3],j=s[7],it=s[11],ot=s[15];return r[0]=o*T+a*M+l*D+c*B,r[4]=o*A+a*L+l*P+c*j,r[8]=o*U+a*$+l*F+c*it,r[12]=o*w+a*E+l*Z+c*ot,r[1]=u*T+h*M+d*D+f*B,r[5]=u*A+h*L+d*P+f*j,r[9]=u*U+h*$+d*F+f*it,r[13]=u*w+h*E+d*Z+f*ot,r[2]=x*T+g*M+m*D+p*B,r[6]=x*A+g*L+m*P+p*j,r[10]=x*U+g*$+m*F+p*it,r[14]=x*w+g*E+m*Z+p*ot,r[3]=y*T+v*M+_*D+I*B,r[7]=y*A+v*L+_*P+I*j,r[11]=y*U+v*$+_*F+I*it,r[15]=y*w+v*E+_*Z+I*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],x=t[3],g=t[7],m=t[11],p=t[15];return x*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*f-n*l*f)+g*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+m*(+e*c*h-e*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+p*(-s*a*u-e*l*h+e*a*d+s*o*h-n*o*d+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],x=t[12],g=t[13],m=t[14],p=t[15],y=h*m*c-g*d*c+g*l*f-a*m*f-h*l*p+a*d*p,v=x*d*c-u*m*c-x*l*f+o*m*f+u*l*p-o*d*p,_=u*g*c-x*h*c+x*a*f-o*g*f-u*a*p+o*h*p,I=x*h*l-u*g*l-x*a*d+o*g*d+u*a*m-o*h*m,T=e*y+n*v+s*_+r*I;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return t[0]=y*A,t[1]=(g*d*r-h*m*r-g*s*f+n*m*f+h*s*p-n*d*p)*A,t[2]=(a*m*r-g*l*r+g*s*c-n*m*c-a*s*p+n*l*p)*A,t[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*f-n*l*f)*A,t[4]=v*A,t[5]=(u*m*r-x*d*r+x*s*f-e*m*f-u*s*p+e*d*p)*A,t[6]=(x*l*r-o*m*r-x*s*c+e*m*c+o*s*p-e*l*p)*A,t[7]=(o*d*r-u*l*r+u*s*c-e*d*c-o*s*f+e*l*f)*A,t[8]=_*A,t[9]=(x*h*r-u*g*r-x*n*f+e*g*f+u*n*p-e*h*p)*A,t[10]=(o*g*r-x*a*r+x*n*c-e*g*c-o*n*p+e*a*p)*A,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*f-e*a*f)*A,t[12]=I*A,t[13]=(u*g*s-x*h*s+x*n*d-e*g*d-u*n*m+e*h*m)*A,t[14]=(x*a*s-o*g*s-x*n*l+e*g*l+o*n*m-e*a*m)*A,t[15]=(o*h*s-u*a*s+u*n*l-e*h*l-o*n*d+e*a*d)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,x=r*h,g=o*u,m=o*h,p=a*h,y=l*c,v=l*u,_=l*h,I=n.x,T=n.y,A=n.z;return s[0]=(1-(g+p))*I,s[1]=(f+_)*I,s[2]=(x-v)*I,s[3]=0,s[4]=(f-_)*T,s[5]=(1-(d+p))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(x+v)*A,s[9]=(m-y)*A,s[10]=(1-(d+g))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Fi.set(s[0],s[1],s[2]).length(),o=Fi.set(s[4],s[5],s[6]).length(),a=Fi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],dn.copy(this);let c=1/r,u=1/o,h=1/a;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=u,dn.elements[5]*=u,dn.elements[6]*=u,dn.elements[8]*=h,dn.elements[9]*=h,dn.elements[10]*=h,e.setFromRotationMatrix(dn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Bn){let l=this.elements,c=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s),f,x;if(a===Bn)f=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Cr)f=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Bn){let l=this.elements,c=1/(e-t),u=1/(n-s),h=1/(o-r),d=(e+t)*c,f=(n+s)*u,x,g;if(a===Bn)x=(o+r)*h,g=-2*h;else if(a===Cr)x=r*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Fi=new O,dn=new de,Zd=new O(0,0,0),Jd=new O(1,1,1),jn=new O,ir=new O,je=new O,Uc=new de,Nc=new vn,wn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Uc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nc.setFromEuler(this),this.setFromQuaternion(Nc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var Us=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kd=0,Fc=new O,Oi=new vn,Dn=new de,sr=new O,Ms=new O,jd=new O,Qd=new vn,Oc=new O(1,0,0),Bc=new O(0,1,0),zc=new O(0,0,1),kc={type:"added"},tf={type:"removed"},Bi={type:"childadded",child:null},Ko={type:"childremoved",child:null},De=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new wn,n=new vn,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new Ht}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Us,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.premultiply(Oi),this}rotateX(t){return this.rotateOnAxis(Oc,t)}rotateY(t){return this.rotateOnAxis(Bc,t)}rotateZ(t){return this.rotateOnAxis(zc,t)}translateOnAxis(t,e){return Fc.copy(t).applyQuaternion(this.quaternion),this.position.add(Fc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Oc,t)}translateY(t){return this.translateOnAxis(Bc,t)}translateZ(t){return this.translateOnAxis(zc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?sr.copy(t):sr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(Ms,sr,this.up):Dn.lookAt(sr,Ms,this.up),this.quaternion.setFromRotationMatrix(Dn),s&&(Dn.extractRotation(s.matrixWorld),Oi.setFromRotationMatrix(Dn),this.quaternion.premultiply(Oi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kc),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tf),Ko.child=t,this.dispatchEvent(Ko),Ko.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Dn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kc),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,t,jd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,Qd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};De.DEFAULT_UP=new O(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fn=new O,Un=new O,jo=new O,Nn=new O,zi=new O,ki=new O,Vc=new O,Qo=new O,ta=new O,ea=new O,na=new ye,ia=new ye,sa=new ye,yi=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),fn.subVectors(t,e),s.cross(fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){fn.subVectors(s,e),Un.subVectors(n,e),jo.subVectors(t,e);let o=fn.dot(fn),a=fn.dot(Un),l=fn.dot(jo),c=Un.dot(Un),u=Un.dot(jo),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,x=(o*u-a*l)*d;return r.set(1-f-x,x,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Nn.x),l.addScaledVector(o,Nn.y),l.addScaledVector(a,Nn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return na.setScalar(0),ia.setScalar(0),sa.setScalar(0),na.fromBufferAttribute(t,e),ia.fromBufferAttribute(t,n),sa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(na,r.x),o.addScaledVector(ia,r.y),o.addScaledVector(sa,r.z),o}static isFrontFacing(t,e,n,s){return fn.subVectors(n,e),Un.subVectors(t,e),fn.cross(Un).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),fn.cross(Un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;zi.subVectors(s,n),ki.subVectors(r,n),Qo.subVectors(t,n);let l=zi.dot(Qo),c=ki.dot(Qo);if(l<=0&&c<=0)return e.copy(n);ta.subVectors(t,s);let u=zi.dot(ta),h=ki.dot(ta);if(u>=0&&h<=u)return e.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(zi,o);ea.subVectors(t,r);let f=zi.dot(ea),x=ki.dot(ea);if(x>=0&&f<=x)return e.copy(r);let g=f*c-l*x;if(g<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(n).addScaledVector(ki,a);let m=u*x-f*h;if(m<=0&&h-u>=0&&f-x>=0)return Vc.subVectors(r,s),a=(h-u)/(h-u+(f-x)),e.copy(s).addScaledVector(Vc,a);let p=1/(m+g+d);return o=g*p,a=d*p,e.copy(n).addScaledVector(zi,o).addScaledVector(ki,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},rr={h:0,s:0,l:0};function ra(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Zt.workingColorSpace){if(t=Hl(t,1),e=We(e,0,1),n=We(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ra(o,r,t+1/3),this.g=ra(o,r,t),this.b=ra(o,r,t-1/3)}return Zt.toWorkingColorSpace(this,s),this}setStyle(t,e=ke){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let n=Wh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zn(t.r),this.g=zn(t.g),this.b=zn(t.b),this}copyLinearToSRGB(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return Zt.fromWorkingColorSpace(ze.copy(this),t),Math.round(We(ze.r*255,0,255))*65536+Math.round(We(ze.g*255,0,255))*256+Math.round(We(ze.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(ze.copy(this),e);let n=ze.r,s=ze.g,r=ze.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=ke){Zt.fromWorkingColorSpace(ze.copy(this),t);let e=ze.r,n=ze.g,s=ze.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(rr);let n=Rs(Qn.h,rr.h,e),s=Rs(Qn.s,rr.s,e),r=Rs(Qn.l,rr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ze=new zt;zt.NAMES=Wh;var ef=0,Gn=class extends si{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=cs(),this.name="",this.blending=qi,this.side=xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xa,this.blendDst=va,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ii,this.stencilZFail=Ii,this.stencilZPass=Ii,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(n.blending=this.blending),this.side!==xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xa&&(n.blendSrc=this.blendSrc),this.blendDst!==va&&(n.blendDst=this.blendDst),this.blendEquation!==_i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ii&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ii&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ii&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},En=class extends Gn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Se=new O,or=new Yt,sn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wc,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)or.fromBufferAttribute(this,e),or.applyMatrix3(t),this.setXY(e,or.x,or.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Xi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=He(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xi(e,this.array)),e}setX(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xi(e,this.array)),e}setY(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xi(e,this.array)),e}setW(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array),s=He(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array),s=He(s,this.array),r=He(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wc&&(t.usage=this.usage),t}};var Dr=class extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ur=class extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fe=class extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}},nf=0,nn=new de,oa=new De,Vi=new O,Qe=new Hn,Ss=new Hn,Le=new O,ae=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gh(t)?Ur:Dr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,n){return nn.makeTranslation(t,e,n),this.applyMatrix4(nn),this}scale(t,e,n){return nn.makeScale(t,e,n),this.applyMatrix4(nn),this}lookAt(t){return oa.lookAt(t),oa.updateMatrix(),this.applyMatrix4(oa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ss.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors(Qe.min,Ss.min),Qe.expandByPoint(Le),Le.addVectors(Qe.max,Ss.max),Qe.expandByPoint(Le)):(Qe.expandByPoint(Ss.min),Qe.expandByPoint(Ss.max))}Qe.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Le.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Le));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Le.fromBufferAttribute(a,c),l&&(Vi.fromBufferAttribute(t,c),Le.add(Vi)),s=Math.max(s,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let U=0;U<n.count;U++)a[U]=new O,l[U]=new O;let c=new O,u=new O,h=new O,d=new Yt,f=new Yt,x=new Yt,g=new O,m=new O;function p(U,w,M){c.fromBufferAttribute(n,U),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,M),d.fromBufferAttribute(r,U),f.fromBufferAttribute(r,w),x.fromBufferAttribute(r,M),u.sub(c),h.sub(c),f.sub(d),x.sub(d);let L=1/(f.x*x.y-x.x*f.y);isFinite(L)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(h,-f.y).multiplyScalar(L),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-x.x).multiplyScalar(L),a[U].add(g),a[w].add(g),a[M].add(g),l[U].add(m),l[w].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let U=0,w=y.length;U<w;++U){let M=y[U],L=M.start,$=M.count;for(let E=L,D=L+$;E<D;E+=3)p(t.getX(E+0),t.getX(E+1),t.getX(E+2))}let v=new O,_=new O,I=new O,T=new O;function A(U){I.fromBufferAttribute(s,U),T.copy(I);let w=a[U];v.copy(w),v.sub(I.multiplyScalar(I.dot(w))).normalize(),_.crossVectors(T,w);let L=_.dot(l[U])<0?-1:1;o.setXYZW(U,v.x,v.y,v.z,L)}for(let U=0,w=y.length;U<w;++U){let M=y[U],L=M.start,$=M.count;for(let E=L,D=L+$;E<D;E+=3)A(t.getX(E+0)),A(t.getX(E+1)),A(t.getX(E+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,u=new O,h=new O;if(t)for(let d=0,f=t.count;d<f;d+=3){let x=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,x=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*u;for(let p=0;p<u;p++)d[x++]=c[f++]}return new sn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hc=new de,pi=new Ds,ar=new ri,Gc=new O,lr=new O,cr=new O,hr=new O,aa=new O,ur=new O,Wc=new O,dr=new O,Re=class extends De{constructor(t=new ae,e=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ur.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(aa.fromBufferAttribute(h,t),o?ur.addScaledVector(aa,u):ur.addScaledVector(aa.sub(e),u))}e.add(ur)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ar.copy(n.boundingSphere),ar.applyMatrix4(r),pi.copy(t.ray).recast(t.near),!(ar.containsPoint(pi.origin)===!1&&(pi.intersectSphere(ar,Gc)===null||pi.origin.distanceToSquared(Gc)>(t.far-t.near)**2))&&(Hc.copy(r).invert(),pi.copy(t.ray).applyMatrix4(Hc),!(n.boundingBox!==null&&pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,pi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let m=d[x],p=o[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,I=v;_<I;_+=3){let T=a.getX(_),A=a.getX(_+1),U=a.getX(_+2);s=fr(this,p,t,n,c,u,h,T,A,U),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){let y=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);s=fr(this,o,t,n,c,u,h,y,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let m=d[x],p=o[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,I=v;_<I;_+=3){let T=_,A=_+1,U=_+2;s=fr(this,p,t,n,c,u,h,T,A,U),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){let y=m,v=m+1,_=m+2;s=fr(this,o,t,n,c,u,h,y,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function sf(i,t,e,n,s,r,o,a){let l;if(t.side===Ve?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===xn,a),l===null)return null;dr.copy(a),dr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(dr);return c<e.near||c>e.far?null:{distance:c,point:dr.clone(),object:i}}function fr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,lr),i.getVertexPosition(l,cr),i.getVertexPosition(c,hr);let u=sf(i,t,e,n,lr,cr,hr,Wc);if(u){let h=new O;yi.getBarycoord(Wc,lr,cr,hr,h),s&&(u.uv=yi.getInterpolatedAttribute(s,a,l,c,h,new Yt)),r&&(u.uv1=yi.getInterpolatedAttribute(r,a,l,c,h,new Yt)),o&&(u.normal=yi.getInterpolatedAttribute(o,a,l,c,h,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new O,materialIndex:0};yi.getNormal(lr,cr,hr,d.normal),u.face=d,u.barycoord=h}return u}var Ns=class i extends ae{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(h,2));function x(g,m,p,y,v,_,I,T,A,U,w){let M=_/A,L=I/U,$=_/2,E=I/2,D=T/2,P=A+1,F=U+1,Z=0,B=0,j=new O;for(let it=0;it<F;it++){let ot=it*L-E;for(let R=0;R<P;R++){let q=R*M-$;j[g]=q*y,j[m]=ot*v,j[p]=D,c.push(j.x,j.y,j.z),j[g]=0,j[m]=0,j[p]=T>0?1:-1,u.push(j.x,j.y,j.z),h.push(R/A),h.push(1-it/U),Z+=1}}for(let it=0;it<U;it++)for(let ot=0;ot<A;ot++){let R=d+ot+P*it,q=d+ot+P*(it+1),z=d+(ot+1)+P*(it+1),G=d+(ot+1)+P*it;l.push(R,q,G),l.push(q,z,G),B+=6}a.addGroup(f,B,w),f+=B,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function is(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ge(i){let t={};for(let e=0;e<i.length;e++){let n=is(i[e]);for(let s in n)t[s]=n[s]}return t}function rf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}var of={clone:is,merge:Ge},af=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends Gn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=af,this.fragmentShader=lf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=is(t.uniforms),this.uniformsGroups=rf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Nr=class extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Bn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ti=new O,Xc=new Yt,Yc=new Yt,Xe=class extends Nr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ls*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(As*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ls*2*Math.atan(Math.tan(As*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ti.x,ti.y).multiplyScalar(-t/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-t/ti.z)}getViewSize(t,e){return this.getViewBounds(t,Xc,Yc),e.subVectors(Yc,Xc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(As*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Hi=-90,Gi=1,rl=class extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xe(Hi,Gi,t,e);s.layers=this.layers,this.add(s);let r=new Xe(Hi,Gi,t,e);r.layers=this.layers,this.add(r);let o=new Xe(Hi,Gi,t,e);o.layers=this.layers,this.add(o);let a=new Xe(Hi,Gi,t,e);a.layers=this.layers,this.add(a);let l=new Xe(Hi,Gi,t,e);l.layers=this.layers,this.add(l);let c=new Xe(Hi,Gi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Fr=class extends tn{constructor(t,e,n,s,r,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Qi,super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ol=class extends Vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Fr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Sn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ns(5,5,5),r=new Tn({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:ni});r.uniforms.tEquirect.value=e;let o=new Re(s,r),a=e.minFilter;return e.minFilter===Si&&(e.minFilter=Sn),new rl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},la=new O,cf=new O,hf=new Ht,we=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=la.subVectors(n,e).cross(cf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(la),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||hf.getNormalMatrix(t),s=this.coplanarPoint(la).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},mi=new ri,pr=new O,Fs=class{constructor(t=new we,e=new we,n=new we,s=new we,r=new we,o=new we){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],f=s[8],x=s[9],g=s[10],m=s[11],p=s[12],y=s[13],v=s[14],_=s[15];if(n[0].setComponents(l-r,d-c,m-f,_-p).normalize(),n[1].setComponents(l+r,d+c,m+f,_+p).normalize(),n[2].setComponents(l+o,d+u,m+x,_+y).normalize(),n[3].setComponents(l-o,d-u,m-x,_-y).normalize(),n[4].setComponents(l-a,d-h,m-g,_-v).normalize(),e===Bn)n[5].setComponents(l+a,d+h,m+g,_+v).normalize();else if(e===Cr)n[5].setComponents(a,h,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(t){return mi.center.set(0,0,0),mi.radius=.7071067811865476,mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(pr.x=s.normal.x>0?t.max.x:t.min.x,pr.y=s.normal.y>0?t.max.y:t.min.y,pr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Yh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function uf(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<h.length;f++){let x=h[d],g=h[f];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,h[d]=g)}h.length=d+1;for(let f=0,x=h.length;f<x;f++){let g=h[f];i.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var ss=class i extends ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,d=e/l,f=[],x=[],g=[],m=[];for(let p=0;p<u;p++){let y=p*d-o;for(let v=0;v<c;v++){let _=v*h-r;x.push(_,-y,0),g.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let v=y+c*p,_=y+c*(p+1),I=y+1+c*(p+1),T=y+1+c*p;f.push(v,_,T),f.push(_,I,T)}this.setIndex(f),this.setAttribute("position",new fe(x,3)),this.setAttribute("normal",new fe(g,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},df=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ff=`#ifdef USE_ALPHAHASH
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
#endif`,pf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vf=`#ifdef USE_AOMAP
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
#endif`,_f=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yf=`#ifdef USE_BATCHING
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
#endif`,bf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ef=`#ifdef USE_IRIDESCENCE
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
#endif`,Tf=`#ifdef USE_BUMPMAP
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
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Nf=`#define PI 3.141592653589793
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
} // validated`,Ff=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Of=`vec3 transformedNormal = objectNormal;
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
#endif`,Bf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wf=`#ifdef USE_ENVMAP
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
#endif`,Xf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yf=`#ifdef USE_ENVMAP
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
#endif`,$f=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,Zf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qf=`#ifdef USE_GRADIENTMAP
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
}`,tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ep=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ip=`uniform bool receiveShadow;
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
#endif`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cp=`PhysicalMaterial material;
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
#endif`,hp=`struct PhysicalMaterial {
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
}`,up=`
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
#endif`,dp=`#if defined( RE_IndirectDiffuse )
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
#endif`,fp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bp=`#if defined( USE_POINTS_UV )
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
#endif`,Mp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ep=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ap=`#ifdef USE_MORPHTARGETS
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
#endif`,Rp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Up=`#ifdef USE_NORMALMAP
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
#endif`,Np=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Op=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jp=`float getShadowMask() {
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
}`,Kp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jp=`#ifdef USE_SKINNING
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
#endif`,Qp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tm=`#ifdef USE_SKINNING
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
#endif`,em=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,im=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rm=`#ifdef USE_TRANSMISSION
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
#endif`,om=`#ifdef USE_TRANSMISSION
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,um=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dm=`uniform sampler2D t2D;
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
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`#include <common>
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
}`,vm=`#if DEPTH_PACKING == 3200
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
}`,_m=`#define DISTANCE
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
}`,ym=`#define DISTANCE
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`uniform float scale;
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
}`,wm=`uniform vec3 diffuse;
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
}`,Em=`#include <common>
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Am=`#define LAMBERT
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
}`,Rm=`#define LAMBERT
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
}`,Cm=`#define MATCAP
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
}`,Pm=`#define MATCAP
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
}`,Im=`#define NORMAL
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
}`,Lm=`#define NORMAL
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
}`,Dm=`#define PHONG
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
}`,Um=`#define PHONG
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
}`,Nm=`#define STANDARD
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
}`,Fm=`#define STANDARD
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
}`,Om=`#define TOON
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
}`,Bm=`#define TOON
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
}`,zm=`uniform float size;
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
}`,km=`uniform vec3 diffuse;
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
}`,Vm=`#include <common>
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
}`,Hm=`uniform vec3 color;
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
}`,Gm=`uniform float rotation;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:df,alphahash_pars_fragment:ff,alphamap_fragment:pf,alphamap_pars_fragment:mf,alphatest_fragment:gf,alphatest_pars_fragment:xf,aomap_fragment:vf,aomap_pars_fragment:_f,batching_pars_vertex:yf,batching_vertex:bf,begin_vertex:Mf,beginnormal_vertex:Sf,bsdfs:wf,iridescence_fragment:Ef,bumpmap_pars_fragment:Tf,clipping_planes_fragment:Af,clipping_planes_pars_fragment:Rf,clipping_planes_pars_vertex:Cf,clipping_planes_vertex:Pf,color_fragment:If,color_pars_fragment:Lf,color_pars_vertex:Df,color_vertex:Uf,common:Nf,cube_uv_reflection_fragment:Ff,defaultnormal_vertex:Of,displacementmap_pars_vertex:Bf,displacementmap_vertex:zf,emissivemap_fragment:kf,emissivemap_pars_fragment:Vf,colorspace_fragment:Hf,colorspace_pars_fragment:Gf,envmap_fragment:Wf,envmap_common_pars_fragment:Xf,envmap_pars_fragment:Yf,envmap_pars_vertex:$f,envmap_physical_pars_fragment:sp,envmap_vertex:qf,fog_vertex:Zf,fog_pars_vertex:Jf,fog_fragment:Kf,fog_pars_fragment:jf,gradientmap_pars_fragment:Qf,lightmap_pars_fragment:tp,lights_lambert_fragment:ep,lights_lambert_pars_fragment:np,lights_pars_begin:ip,lights_toon_fragment:rp,lights_toon_pars_fragment:op,lights_phong_fragment:ap,lights_phong_pars_fragment:lp,lights_physical_fragment:cp,lights_physical_pars_fragment:hp,lights_fragment_begin:up,lights_fragment_maps:dp,lights_fragment_end:fp,logdepthbuf_fragment:pp,logdepthbuf_pars_fragment:mp,logdepthbuf_pars_vertex:gp,logdepthbuf_vertex:xp,map_fragment:vp,map_pars_fragment:_p,map_particle_fragment:yp,map_particle_pars_fragment:bp,metalnessmap_fragment:Mp,metalnessmap_pars_fragment:Sp,morphinstance_vertex:wp,morphcolor_vertex:Ep,morphnormal_vertex:Tp,morphtarget_pars_vertex:Ap,morphtarget_vertex:Rp,normal_fragment_begin:Cp,normal_fragment_maps:Pp,normal_pars_fragment:Ip,normal_pars_vertex:Lp,normal_vertex:Dp,normalmap_pars_fragment:Up,clearcoat_normal_fragment_begin:Np,clearcoat_normal_fragment_maps:Fp,clearcoat_pars_fragment:Op,iridescence_pars_fragment:Bp,opaque_fragment:zp,packing:kp,premultiplied_alpha_fragment:Vp,project_vertex:Hp,dithering_fragment:Gp,dithering_pars_fragment:Wp,roughnessmap_fragment:Xp,roughnessmap_pars_fragment:Yp,shadowmap_pars_fragment:$p,shadowmap_pars_vertex:qp,shadowmap_vertex:Zp,shadowmask_pars_fragment:Jp,skinbase_vertex:Kp,skinning_pars_vertex:jp,skinning_vertex:Qp,skinnormal_vertex:tm,specularmap_fragment:em,specularmap_pars_fragment:nm,tonemapping_fragment:im,tonemapping_pars_fragment:sm,transmission_fragment:rm,transmission_pars_fragment:om,uv_pars_fragment:am,uv_pars_vertex:lm,uv_vertex:cm,worldpos_vertex:hm,background_vert:um,background_frag:dm,backgroundCube_vert:fm,backgroundCube_frag:pm,cube_vert:mm,cube_frag:gm,depth_vert:xm,depth_frag:vm,distanceRGBA_vert:_m,distanceRGBA_frag:ym,equirect_vert:bm,equirect_frag:Mm,linedashed_vert:Sm,linedashed_frag:wm,meshbasic_vert:Em,meshbasic_frag:Tm,meshlambert_vert:Am,meshlambert_frag:Rm,meshmatcap_vert:Cm,meshmatcap_frag:Pm,meshnormal_vert:Im,meshnormal_frag:Lm,meshphong_vert:Dm,meshphong_frag:Um,meshphysical_vert:Nm,meshphysical_frag:Fm,meshtoon_vert:Om,meshtoon_frag:Bm,points_vert:zm,points_frag:km,shadow_vert:Vm,shadow_frag:Hm,sprite_vert:Gm,sprite_frag:Wm},ht={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Mn={basic:{uniforms:Ge([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Ge([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new zt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Ge([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Ge([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Ge([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new zt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Ge([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Ge([ht.points,ht.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Ge([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Ge([ht.common,ht.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Ge([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Ge([ht.sprite,ht.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Ge([ht.common,ht.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Ge([ht.lights,ht.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};Mn.physical={uniforms:Ge([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var mr={r:0,b:0,g:0},gi=new wn,Xm=new de;function Ym(i,t,e,n,s,r,o){let a=new zt(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function x(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function g(y){let v=!1,_=x(y);_===null?p(a,l):_&&_.isColor&&(p(_,1),v=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,v){let _=x(v);_&&(_.isCubeTexture||_.mapping===Kr)?(u===void 0&&(u=new Re(new Ns(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:is(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(I,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),gi.copy(v.backgroundRotation),gi.x*=-1,gi.y*=-1,gi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Xm.makeRotationFromEuler(gi)),u.material.toneMapped=Zt.getTransfer(_.colorSpace)!==se,(h!==_||d!==_.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Re(new ss(2,2),new Tn({name:"BackgroundMaterial",uniforms:is(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Zt.getTransfer(_.colorSpace)!==se,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(mr,Xh(i)),n.buffers.color.setClear(mr.r,mr.g,mr.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:g,addToRenderList:m}}function $m(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(M,L,$,E,D){let P=!1,F=h(E,$,L);r!==F&&(r=F,c(r.object)),P=f(M,E,$,D),P&&x(M,E,$,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,_(M,L,$,E),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,L,$){let E=$.wireframe===!0,D=n[M.id];D===void 0&&(D={},n[M.id]=D);let P=D[L.id];P===void 0&&(P={},D[L.id]=P);let F=P[E];return F===void 0&&(F=d(l()),P[E]=F),F}function d(M){let L=[],$=[],E=[];for(let D=0;D<e;D++)L[D]=0,$[D]=0,E[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:$,attributeDivisors:E,object:M,attributes:{},index:null}}function f(M,L,$,E){let D=r.attributes,P=L.attributes,F=0,Z=$.getAttributes();for(let B in Z)if(Z[B].location>=0){let it=D[B],ot=P[B];if(ot===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor)),it===void 0||it.attribute!==ot||ot&&it.data!==ot.data)return!0;F++}return r.attributesNum!==F||r.index!==E}function x(M,L,$,E){let D={},P=L.attributes,F=0,Z=$.getAttributes();for(let B in Z)if(Z[B].location>=0){let it=P[B];it===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(it=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(it=M.instanceColor));let ot={};ot.attribute=it,it&&it.data&&(ot.data=it.data),D[B]=ot,F++}r.attributes=D,r.attributesNum=F,r.index=E}function g(){let M=r.newAttributes;for(let L=0,$=M.length;L<$;L++)M[L]=0}function m(M){p(M,0)}function p(M,L){let $=r.newAttributes,E=r.enabledAttributes,D=r.attributeDivisors;$[M]=1,E[M]===0&&(i.enableVertexAttribArray(M),E[M]=1),D[M]!==L&&(i.vertexAttribDivisor(M,L),D[M]=L)}function y(){let M=r.newAttributes,L=r.enabledAttributes;for(let $=0,E=L.length;$<E;$++)L[$]!==M[$]&&(i.disableVertexAttribArray($),L[$]=0)}function v(M,L,$,E,D,P,F){F===!0?i.vertexAttribIPointer(M,L,$,D,P):i.vertexAttribPointer(M,L,$,E,D,P)}function _(M,L,$,E){g();let D=E.attributes,P=$.getAttributes(),F=L.defaultAttributeValues;for(let Z in P){let B=P[Z];if(B.location>=0){let j=D[Z];if(j===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(j=M.instanceColor)),j!==void 0){let it=j.normalized,ot=j.itemSize,R=t.get(j);if(R===void 0)continue;let q=R.buffer,z=R.type,G=R.bytesPerElement,Q=z===i.INT||z===i.UNSIGNED_INT||j.gpuType===Fl;if(j.isInterleavedBufferAttribute){let K=j.data,st=K.stride,ct=j.offset;if(K.isInstancedInterleavedBuffer){for(let xt=0;xt<B.locationSize;xt++)p(B.location+xt,K.meshPerAttribute);M.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let xt=0;xt<B.locationSize;xt++)m(B.location+xt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let xt=0;xt<B.locationSize;xt++)v(B.location+xt,ot/B.locationSize,z,it,st*G,(ct+ot/B.locationSize*xt)*G,Q)}else{if(j.isInstancedBufferAttribute){for(let K=0;K<B.locationSize;K++)p(B.location+K,j.meshPerAttribute);M.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let K=0;K<B.locationSize;K++)m(B.location+K);i.bindBuffer(i.ARRAY_BUFFER,q);for(let K=0;K<B.locationSize;K++)v(B.location+K,ot/B.locationSize,z,it,ot*G,ot/B.locationSize*K*G,Q)}}else if(F!==void 0){let it=F[Z];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(B.location,it);break;case 3:i.vertexAttrib3fv(B.location,it);break;case 4:i.vertexAttrib4fv(B.location,it);break;default:i.vertexAttrib1fv(B.location,it)}}}}y()}function I(){U();for(let M in n){let L=n[M];for(let $ in L){let E=L[$];for(let D in E)u(E[D].object),delete E[D];delete L[$]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let L=n[M.id];for(let $ in L){let E=L[$];for(let D in E)u(E[D].object),delete E[D];delete L[$]}delete n[M.id]}function A(M){for(let L in n){let $=n[L];if($[M.id]===void 0)continue;let E=$[M.id];for(let D in E)u(E[D].object),delete E[D];delete $[M.id]}}function U(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:w,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function qm(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let x=0;x<h;x++)f+=u[x];e.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<c.length;x++)o(c[x],u[x],d[x]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let x=0;for(let g=0;g<h;g++)x+=u[g]*d[g];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Zm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==pn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let U=A===Hs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==kn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==On&&!U)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=x>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:I,maxSamples:T}}function Jm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new we,a=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let x=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||x===null||x.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,v=y*4,_=p.clippingState||null;l.value=_,_=u(x,d,v,f);for(let I=0;I!==v;++I)_[I]=e[I];p.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,x){let g=h!==null?h.length:0,m=null;if(g!==0){if(m=l.value,x!==!0||m===null){let p=f+g*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=f;v!==g;++v,_+=4)o.copy(h[v]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Km(i){let t=new WeakMap;function e(o,a){return a===Ta?o.mapping=Qi:a===Aa&&(o.mapping=ts),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ta||a===Aa)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ol(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var rs=class extends Nr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yi=4,$c=[.125,.215,.35,.446,.526,.582],bi=20,ca=new rs,qc=new zt,ha=null,ua=0,da=0,fa=!1,vi=(1+Math.sqrt(5))/2,Wi=1/vi,Zc=[new O(-vi,Wi,0),new O(vi,Wi,0),new O(-Wi,0,vi),new O(Wi,0,vi),new O(0,vi,-Wi),new O(0,vi,Wi),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Or=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ha=this._renderer.getRenderTarget(),ua=this._renderer.getActiveCubeFace(),da=this._renderer.getActiveMipmapLevel(),fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ha,ua,da),this._renderer.xr.enabled=fa,t.scissorTest=!1,gr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qi||t.mapping===ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ha=this._renderer.getRenderTarget(),ua=this._renderer.getActiveCubeFace(),da=this._renderer.getActiveMipmapLevel(),fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:Hs,format:pn,colorSpace:ls,depthBuffer:!1},s=Jc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jm(r)),this._blurMaterial=Qm(r,t,e)}return s}_compileMaterial(t){let e=new Re(this._lodPlanes[0],t);this._renderer.compile(e,ca)}_sceneToCubeUV(t,e,n,s){let a=new Xe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(qc),u.toneMapping=ii,u.autoClear=!1;let f=new En({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1}),x=new Re(new Ns,f),g=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,g=!0):(f.color.copy(qc),g=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;gr(s,y*v,p>2?v:0,v,v),u.setRenderTarget(s),g&&u.render(x,a),u.render(t,a)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Qi||t.mapping===ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Re(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;gr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ca)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Zc[(s-r-1)%Zc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Re(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*bi-1),g=r/x,m=isFinite(r)?1+Math.floor(u*g):bi;m>bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bi}`);let p=[],y=0;for(let A=0;A<bi;++A){let U=A/g,w=Math.exp(-U*U/2);p.push(w),A===0?y+=w:A<m&&(y+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=x,d.mipInt.value=v-n;let _=this._sizeLods[s],I=3*_*(s>v-Yi?s-v+Yi:0),T=4*(this._cubeSize-_);gr(e,I,T,3*_,2*_),l.setRenderTarget(e),l.render(h,ca)}};function jm(i){let t=[],e=[],n=[],s=i,r=i-Yi+1+$c.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Yi?l=$c[o-i+Yi-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,x=6,g=3,m=2,p=1,y=new Float32Array(g*x*f),v=new Float32Array(m*x*f),_=new Float32Array(p*x*f);for(let T=0;T<f;T++){let A=T%3*2/3-1,U=T>2?0:-1,w=[A,U,0,A+2/3,U,0,A+2/3,U+1,0,A,U,0,A+2/3,U+1,0,A,U+1,0];y.set(w,g*x*T),v.set(d,m*x*T);let M=[T,T,T,T,T,T];_.set(M,p*x*T)}let I=new ae;I.setAttribute("position",new sn(y,g)),I.setAttribute("uv",new sn(v,m)),I.setAttribute("faceIndex",new sn(_,p)),t.push(I),s>Yi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Jc(i,t,e){let n=new Vn(i,t,e);return n.texture.mapping=Kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Qm(i,t,e){let n=new Float32Array(bi),s=new O(0,1,0);return new Tn({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Gl(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Kc(){return new Tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gl(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function jc(){return new Tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Gl(){return`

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
	`}function tg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ta||l===Aa,u=l===Qi||l===ts;if(c||u){let h=t.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Or(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new Or(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function eg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Es("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ng(i,t,e,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);for(let x in d.morphAttributes){let g=d.morphAttributes[x];for(let m=0,p=g.length;m<p;m++)t.remove(g[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(h){let d=h.attributes;for(let x in d)t.update(d[x],i.ARRAY_BUFFER);let f=h.morphAttributes;for(let x in f){let g=f[x];for(let m=0,p=g.length;m<p;m++)t.update(g[m],i.ARRAY_BUFFER)}}function c(h){let d=[],f=h.index,x=h.attributes.position,g=0;if(f!==null){let y=f.array;g=f.version;for(let v=0,_=y.length;v<_;v+=3){let I=y[v+0],T=y[v+1],A=y[v+2];d.push(I,T,T,A,A,I)}}else if(x!==void 0){let y=x.array;g=x.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let I=v+0,T=v+1,A=v+2;d.push(I,T,T,A,A,I)}}else return;let m=new(Gh(d)?Ur:Dr)(d,1);m.version=g;let p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function ig(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,x){x!==0&&(i.drawElementsInstanced(n,f,r,d*o,x),e.update(f,n,x))}function u(d,f,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,x);let m=0;for(let p=0;p<x;p++)m+=f[p];e.update(m,n,1)}function h(d,f,x,g){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,g,0,x);let p=0;for(let y=0;y<x;y++)p+=f[y]*g[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function sg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function rg(i,t,e){let n=new WeakMap,s=new ye;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let w=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;f===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let _=a.attributes.position.count*v,I=1;_>t.maxTextureSize&&(I=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*I*4*h),A=new Lr(T,_,I,h);A.type=On,A.needsUpdate=!0;let U=v*4;for(let M=0;M<h;M++){let L=m[M],$=p[M],E=y[M],D=_*I*4*M;for(let P=0;P<L.count;P++){let F=P*U;f===!0&&(s.fromBufferAttribute(L,P),T[D+F+0]=s.x,T[D+F+1]=s.y,T[D+F+2]=s.z,T[D+F+3]=0),x===!0&&(s.fromBufferAttribute($,P),T[D+F+4]=s.x,T[D+F+5]=s.y,T[D+F+6]=s.z,T[D+F+7]=0),g===!0&&(s.fromBufferAttribute(E,P),T[D+F+8]=s.x,T[D+F+9]=s.y,T[D+F+10]=s.z,T[D+F+11]=E.itemSize===4?s.w:1)}}d={count:h,texture:A,size:new Yt(_,I)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let x=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function og(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Br=class extends tn{constructor(t,e,n,s,r,o,a,l,c,u=Zi){if(u!==Zi&&u!==ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Zi&&(n=wi),n===void 0&&u===ns&&(n=es),super(null,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:gn,this.minFilter=l!==void 0?l:gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},$h=new tn,Qc=new Br(1,1),qh=new Lr,Zh=new sl,Jh=new Fr,th=[],eh=[],nh=new Float32Array(16),ih=new Float32Array(9),sh=new Float32Array(4);function us(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=th[s];if(r===void 0&&(r=new Float32Array(s),th[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Qr(i,t){let e=eh[t];e===void 0&&(e=new Int32Array(t),eh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ag(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2fv(this.addr,t),Pe(e,t)}}function cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;i.uniform3fv(this.addr,t),Pe(e,t)}}function hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4fv(this.addr,t),Pe(e,t)}}function ug(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;sh.set(n),i.uniformMatrix2fv(this.addr,!1,sh),Pe(e,n)}}function dg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;ih.set(n),i.uniformMatrix3fv(this.addr,!1,ih),Pe(e,n)}}function fg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;nh.set(n),i.uniformMatrix4fv(this.addr,!1,nh),Pe(e,n)}}function pg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2iv(this.addr,t),Pe(e,t)}}function gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3iv(this.addr,t),Pe(e,t)}}function xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4iv(this.addr,t),Pe(e,t)}}function vg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2uiv(this.addr,t),Pe(e,t)}}function yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3uiv(this.addr,t),Pe(e,t)}}function bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4uiv(this.addr,t),Pe(e,t)}}function Mg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Qc.compareFunction=Hh,r=Qc):r=$h,e.setTexture2D(t||r,s)}function Sg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zh,s)}function wg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Jh,s)}function Eg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||qh,s)}function Tg(i){switch(i){case 5126:return ag;case 35664:return lg;case 35665:return cg;case 35666:return hg;case 35674:return ug;case 35675:return dg;case 35676:return fg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return xg;case 5125:return vg;case 36294:return _g;case 36295:return yg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Mg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Eg}}function Ag(i,t){i.uniform1fv(this.addr,t)}function Rg(i,t){let e=us(t,this.size,2);i.uniform2fv(this.addr,e)}function Cg(i,t){let e=us(t,this.size,3);i.uniform3fv(this.addr,e)}function Pg(i,t){let e=us(t,this.size,4);i.uniform4fv(this.addr,e)}function Ig(i,t){let e=us(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Lg(i,t){let e=us(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Dg(i,t){let e=us(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ug(i,t){i.uniform1iv(this.addr,t)}function Ng(i,t){i.uniform2iv(this.addr,t)}function Fg(i,t){i.uniform3iv(this.addr,t)}function Og(i,t){i.uniform4iv(this.addr,t)}function Bg(i,t){i.uniform1uiv(this.addr,t)}function zg(i,t){i.uniform2uiv(this.addr,t)}function kg(i,t){i.uniform3uiv(this.addr,t)}function Vg(i,t){i.uniform4uiv(this.addr,t)}function Hg(i,t,e){let n=this.cache,s=t.length,r=Qr(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||$h,r[o])}function Gg(i,t,e){let n=this.cache,s=t.length,r=Qr(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Zh,r[o])}function Wg(i,t,e){let n=this.cache,s=t.length,r=Qr(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Jh,r[o])}function Xg(i,t,e){let n=this.cache,s=t.length,r=Qr(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||qh,r[o])}function Yg(i){switch(i){case 5126:return Ag;case 35664:return Rg;case 35665:return Cg;case 35666:return Pg;case 35674:return Ig;case 35675:return Lg;case 35676:return Dg;case 5124:case 35670:return Ug;case 35667:case 35671:return Ng;case 35668:case 35672:return Fg;case 35669:case 35673:return Og;case 5125:return Bg;case 36294:return zg;case 36295:return kg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return Xg}}var al=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Tg(e.type)}},ll=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Yg(e.type)}},cl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},pa=/(\w+)(\])?(\[|\.)?/g;function rh(i,t){i.seq.push(t),i.map[t.id]=t}function $g(i,t,e){let n=i.name,s=n.length;for(pa.lastIndex=0;;){let r=pa.exec(n),o=pa.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){rh(e,c===void 0?new al(a,i,t):new ll(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new cl(a),rh(e,h)),e=h}}}var Ki=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);$g(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function oh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var qg=37297,Zg=0;function Jg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var ah=new Ht;function Kg(i){Zt._getMatrix(ah,Zt.workingColorSpace,i);let t=`mat3( ${ah.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(i)){case jr:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function lh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Jg(i.getShaderSource(t),o)}else return s}function jg(i,t){let e=Kg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Qg(i,t){let e;switch(t){case cd:e="Linear";break;case hd:e="Reinhard";break;case ud:e="Cineon";break;case dd:e="ACESFilmic";break;case pd:e="AgX";break;case Nl:e="Neutral";break;case fd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xr=new O;function t0(){Zt.getLuminanceCoefficients(xr);let i=xr.x.toFixed(4),t=xr.y.toFixed(4),e=xr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ts).join(`
`)}function n0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function i0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ts(i){return i!==""}function ch(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var s0=/^[ \t]*#include +<([\w\d./]+)>/gm;function hl(i){return i.replace(s0,o0)}var r0=new Map;function o0(i,t){let e=Wt[t];if(e===void 0){let n=r0.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return hl(e)}var a0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uh(i){return i.replace(a0,l0)}function l0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function c0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Rh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ul?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Fn&&(t="SHADOWMAP_TYPE_VSM"),t}function h0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qi:case ts:t="ENVMAP_TYPE_CUBE";break;case Kr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function u0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ts:t="ENVMAP_MODE_REFRACTION";break}return t}function d0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ch:t="ENVMAP_BLENDING_MULTIPLY";break;case ad:t="ENVMAP_BLENDING_MIX";break;case ld:t="ENVMAP_BLENDING_ADD";break}return t}function f0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function p0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=c0(e),c=h0(e),u=u0(e),h=d0(e),d=f0(e),f=e0(e),x=n0(r),g=s.createProgram(),m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ts).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ts).join(`
`),p.length>0&&(p+=`
`)):(m=[dh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ts).join(`
`),p=[dh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?Wt.tonemapping_pars_fragment:"",e.toneMapping!==ii?Qg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,jg("linearToOutputTexel",e.outputColorSpace),t0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ts).join(`
`)),o=hl(o),o=ch(o,e),o=hh(o,e),a=hl(a),a=ch(a,e),a=hh(a,e),o=uh(o),a=uh(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+m+o,_=y+p+a,I=oh(s,s.VERTEX_SHADER,v),T=oh(s,s.FRAGMENT_SHADER,_);s.attachShader(g,I),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(L){if(i.debug.checkShaderErrors){let $=s.getProgramInfoLog(g).trim(),E=s.getShaderInfoLog(I).trim(),D=s.getShaderInfoLog(T).trim(),P=!0,F=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,I,T);else{let Z=lh(s,I,"vertex"),B=lh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+$+`
`+Z+`
`+B)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(E===""||D==="")&&(F=!1);F&&(L.diagnostics={runnable:P,programLog:$,vertexShader:{log:E,prefix:m},fragmentShader:{log:D,prefix:p}})}s.deleteShader(I),s.deleteShader(T),U=new Ki(s,g),w=i0(s,g)}let U;this.getUniforms=function(){return U===void 0&&A(this),U};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(g,qg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=I,this.fragmentShader=T,this}var m0=0,ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new dl(t),e.set(t,n)),n}},dl=class{constructor(t){this.id=m0++,this.code=t,this.usedTimes=0}};function g0(i,t,e,n,s,r,o){let a=new Us,l=new ul,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,M,L,$,E){let D=$.fog,P=E.geometry,F=w.isMeshStandardMaterial?$.environment:null,Z=(w.isMeshStandardMaterial?e:t).get(w.envMap||F),B=Z&&Z.mapping===Kr?Z.image.height:null,j=x[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let it=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ot=it!==void 0?it.length:0,R=0;P.morphAttributes.position!==void 0&&(R=1),P.morphAttributes.normal!==void 0&&(R=2),P.morphAttributes.color!==void 0&&(R=3);let q,z,G,Q;if(j){let ne=Mn[j];q=ne.vertexShader,z=ne.fragmentShader}else q=w.vertexShader,z=w.fragmentShader,l.update(w),G=l.getVertexShaderID(w),Q=l.getFragmentShaderID(w);let K=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),ct=E.isInstancedMesh===!0,xt=E.isBatchedMesh===!0,Lt=!!w.map,yt=!!w.matcap,Ut=!!Z,N=!!w.aoMap,Xt=!!w.lightMap,Nt=!!w.bumpMap,Ot=!!w.normalMap,vt=!!w.displacementMap,Kt=!!w.emissiveMap,It=!!w.metalnessMap,C=!!w.roughnessMap,b=w.anisotropy>0,W=w.clearcoat>0,et=w.dispersion>0,rt=w.iridescence>0,tt=w.sheen>0,Ct=w.transmission>0,dt=b&&!!w.anisotropyMap,_t=W&&!!w.clearcoatMap,qt=W&&!!w.clearcoatNormalMap,at=W&&!!w.clearcoatRoughnessMap,bt=rt&&!!w.iridescenceMap,Dt=rt&&!!w.iridescenceThicknessMap,Ft=tt&&!!w.sheenColorMap,Mt=tt&&!!w.sheenRoughnessMap,$t=!!w.specularMap,Gt=!!w.specularColorMap,re=!!w.specularIntensityMap,k=Ct&&!!w.transmissionMap,ut=Ct&&!!w.thicknessMap,J=!!w.gradientMap,nt=!!w.alphaMap,mt=w.alphaTest>0,ft=!!w.alphaHash,kt=!!w.extensions,_e=ii;w.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(_e=i.toneMapping);let Oe={shaderID:j,shaderType:w.type,shaderName:w.name,vertexShader:q,fragmentShader:z,defines:w.defines,customVertexShaderID:G,customFragmentShaderID:Q,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:xt,batchingColor:xt&&E._colorsTexture!==null,instancing:ct,instancingColor:ct&&E.instanceColor!==null,instancingMorph:ct&&E.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ls,alphaToCoverage:!!w.alphaToCoverage,map:Lt,matcap:yt,envMap:Ut,envMapMode:Ut&&Z.mapping,envMapCubeUVHeight:B,aoMap:N,lightMap:Xt,bumpMap:Nt,normalMap:Ot,displacementMap:d&&vt,emissiveMap:Kt,normalMapObjectSpace:Ot&&w.normalMapType===vd,normalMapTangentSpace:Ot&&w.normalMapType===Vh,metalnessMap:It,roughnessMap:C,anisotropy:b,anisotropyMap:dt,clearcoat:W,clearcoatMap:_t,clearcoatNormalMap:qt,clearcoatRoughnessMap:at,dispersion:et,iridescence:rt,iridescenceMap:bt,iridescenceThicknessMap:Dt,sheen:tt,sheenColorMap:Ft,sheenRoughnessMap:Mt,specularMap:$t,specularColorMap:Gt,specularIntensityMap:re,transmission:Ct,transmissionMap:k,thicknessMap:ut,gradientMap:J,opaque:w.transparent===!1&&w.blending===qi&&w.alphaToCoverage===!1,alphaMap:nt,alphaTest:mt,alphaHash:ft,combine:w.combine,mapUv:Lt&&g(w.map.channel),aoMapUv:N&&g(w.aoMap.channel),lightMapUv:Xt&&g(w.lightMap.channel),bumpMapUv:Nt&&g(w.bumpMap.channel),normalMapUv:Ot&&g(w.normalMap.channel),displacementMapUv:vt&&g(w.displacementMap.channel),emissiveMapUv:Kt&&g(w.emissiveMap.channel),metalnessMapUv:It&&g(w.metalnessMap.channel),roughnessMapUv:C&&g(w.roughnessMap.channel),anisotropyMapUv:dt&&g(w.anisotropyMap.channel),clearcoatMapUv:_t&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:qt&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&g(w.sheenRoughnessMap.channel),specularMapUv:$t&&g(w.specularMap.channel),specularColorMapUv:Gt&&g(w.specularColorMap.channel),specularIntensityMapUv:re&&g(w.specularIntensityMap.channel),transmissionMapUv:k&&g(w.transmissionMap.channel),thicknessMapUv:ut&&g(w.thicknessMap.channel),alphaMapUv:nt&&g(w.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Ot||b),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!P.attributes.uv&&(Lt||nt),fog:!!D,useFog:w.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:st,skinning:E.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:R,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:Lt&&w.map.isVideoTexture===!0&&Zt.getTransfer(w.map.colorSpace)===se,decodeVideoTextureEmissive:Kt&&w.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(w.emissiveMap.colorSpace)===se,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===qe,flipSided:w.side===Ve,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:kt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&w.extensions.multiDraw===!0||xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let L in w.defines)M.push(L),M.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(y(M,w),v(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function v(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){let M=x[w.type],L;if(M){let $=Mn[M];L=of.clone($.uniforms)}else L=w.uniforms;return L}function I(w,M){let L;for(let $=0,E=u.length;$<E;$++){let D=u[$];if(D.cacheKey===M){L=D,++L.usedTimes;break}}return L===void 0&&(L=new p0(i,M,w,r),u.push(L)),L}function T(w){if(--w.usedTimes===0){let M=u.indexOf(w);u[M]=u[u.length-1],u.pop(),w.destroy()}}function A(w){l.remove(w)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:I,releaseProgram:T,releaseShaderCache:A,programs:u,dispose:U}}function x0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function v0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function fh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ph(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,d,f,x,g,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:x,renderOrder:h.renderOrder,z:g,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=x,p.renderOrder=h.renderOrder,p.z=g,p.group=m),t++,p}function a(h,d,f,x,g,m){let p=o(h,d,f,x,g,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(h,d,f,x,g,m){let p=o(h,d,f,x,g,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,d){e.length>1&&e.sort(h||v0),n.length>1&&n.sort(d||fh),s.length>1&&s.sort(d||fh)}function u(){for(let h=t,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function _0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new ph,i.set(n,[o])):s>=r.length?(o=new ph,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function y0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new zt};break;case"SpotLight":e={position:new O,direction:new O,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function b0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var M0=0;function S0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function w0(i){let t=new y0,e=b0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new de,o=new de;function a(c){let u=0,h=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,x=0,g=0,m=0,p=0,y=0,v=0,_=0,I=0,T=0,A=0;c.sort(S0);for(let w=0,M=c.length;w<M;w++){let L=c[w],$=L.color,E=L.intensity,D=L.distance,P=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=$.r*E,h+=$.g*E,d+=$.b*E;else if(L.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(L.sh.coefficients[F],E);A++}else if(L.isDirectionalLight){let F=t.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Z=L.shadow,B=e.get(L);B.shadowIntensity=Z.intensity,B.shadowBias=Z.bias,B.shadowNormalBias=Z.normalBias,B.shadowRadius=Z.radius,B.shadowMapSize=Z.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=P,n.directionalShadowMatrix[f]=L.shadow.matrix,y++}n.directional[f]=F,f++}else if(L.isSpotLight){let F=t.get(L);F.position.setFromMatrixPosition(L.matrixWorld),F.color.copy($).multiplyScalar(E),F.distance=D,F.coneCos=Math.cos(L.angle),F.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),F.decay=L.decay,n.spot[g]=F;let Z=L.shadow;if(L.map&&(n.spotLightMap[I]=L.map,I++,Z.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[g]=Z.matrix,L.castShadow){let B=e.get(L);B.shadowIntensity=Z.intensity,B.shadowBias=Z.bias,B.shadowNormalBias=Z.normalBias,B.shadowRadius=Z.radius,B.shadowMapSize=Z.mapSize,n.spotShadow[g]=B,n.spotShadowMap[g]=P,_++}g++}else if(L.isRectAreaLight){let F=t.get(L);F.color.copy($).multiplyScalar(E),F.halfWidth.set(L.width*.5,0,0),F.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=F,m++}else if(L.isPointLight){let F=t.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),F.distance=L.distance,F.decay=L.decay,L.castShadow){let Z=L.shadow,B=e.get(L);B.shadowIntensity=Z.intensity,B.shadowBias=Z.bias,B.shadowNormalBias=Z.normalBias,B.shadowRadius=Z.radius,B.shadowMapSize=Z.mapSize,B.shadowCameraNear=Z.camera.near,B.shadowCameraFar=Z.camera.far,n.pointShadow[x]=B,n.pointShadowMap[x]=P,n.pointShadowMatrix[x]=L.shadow.matrix,v++}n.point[x]=F,x++}else if(L.isHemisphereLight){let F=t.get(L);F.skyColor.copy(L.color).multiplyScalar(E),F.groundColor.copy(L.groundColor).multiplyScalar(E),n.hemi[p]=F,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let U=n.hash;(U.directionalLength!==f||U.pointLength!==x||U.spotLength!==g||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==y||U.numPointShadows!==v||U.numSpotShadows!==_||U.numSpotMaps!==I||U.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+I-T,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,U.directionalLength=f,U.pointLength=x,U.spotLength=g,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=y,U.numPointShadows=v,U.numSpotShadows=_,U.numSpotMaps=I,U.numLightProbes=A,n.version=M0++)}function l(c,u){let h=0,d=0,f=0,x=0,g=0,m=u.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let v=c[p];if(v.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(v.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let _=n.rectArea[x];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let _=n.hemi[g];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function mh(i){let t=new w0(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function E0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new mh(i),t.set(s,[a])):r>=o.length?(a=new mh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var fl=class extends Gn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pl=class extends Gn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},T0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A0=`uniform sampler2D shadow_pass;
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
}`;function R0(i,t,e){let n=new Fs,s=new Yt,r=new Yt,o=new ye,a=new fl({depthPacking:xd}),l=new pl,c={},u=e.maxTextureSize,h={[xn]:Ve,[Ve]:xn,[qe]:qe},d=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:T0,fragmentShader:A0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new ae;x.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Re(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rh;let p=this.type;this.render=function(T,A,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let w=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),$=i.state;$.setBlending(ni),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let E=p!==Fn&&this.type===Fn,D=p===Fn&&this.type!==Fn;for(let P=0,F=T.length;P<F;P++){let Z=T[P],B=Z.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let j=B.getFrameExtents();if(s.multiply(j),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,B.mapSize.y=r.y)),B.map===null||E===!0||D===!0){let ot=this.type!==Fn?{minFilter:gn,magFilter:gn}:{};B.map!==null&&B.map.dispose(),B.map=new Vn(s.x,s.y,ot),B.map.texture.name=Z.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let it=B.getViewportCount();for(let ot=0;ot<it;ot++){let R=B.getViewport(ot);o.set(r.x*R.x,r.y*R.y,r.x*R.z,r.y*R.w),$.viewport(o),B.updateMatrices(Z,ot),n=B.getFrustum(),_(A,U,B.camera,Z,this.type)}B.isPointLightShadow!==!0&&this.type===Fn&&y(B,U),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,M,L)};function y(T,A){let U=t.update(g);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Vn(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,U,d,g,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,U,f,g,null)}function v(T,A,U,w){let M=null,L=U.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)M=L;else if(M=U.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let $=M.uuid,E=A.uuid,D=c[$];D===void 0&&(D={},c[$]=D);let P=D[E];P===void 0&&(P=M.clone(),D[E]=P,A.addEventListener("dispose",I)),M=P}if(M.visible=A.visible,M.wireframe=A.wireframe,w===Fn?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:h[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,U.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let $=i.properties.get(M);$.light=U}return M}function _(T,A,U,w,M){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Fn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,T.matrixWorld);let E=t.update(T),D=T.material;if(Array.isArray(D)){let P=E.groups;for(let F=0,Z=P.length;F<Z;F++){let B=P[F],j=D[B.materialIndex];if(j&&j.visible){let it=v(T,j,w,M);T.onBeforeShadow(i,T,A,U,E,it,B),i.renderBufferDirect(U,null,E,it,T,B),T.onAfterShadow(i,T,A,U,E,it,B)}}}else if(D.visible){let P=v(T,D,w,M);T.onBeforeShadow(i,T,A,U,E,P,null),i.renderBufferDirect(U,null,E,P,T,null),T.onAfterShadow(i,T,A,U,E,P,null)}}let $=T.children;for(let E=0,D=$.length;E<D;E++)_($[E],A,U,w,M)}function I(T){T.target.removeEventListener("dispose",I);for(let U in c){let w=c[U],M=T.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var C0={[_a]:ya,[ba]:wa,[Ma]:Ea,[ji]:Sa,[ya]:_a,[wa]:ba,[Ea]:Ma,[Sa]:ji};function P0(i,t){function e(){let k=!1,ut=new ye,J=null,nt=new ye(0,0,0,0);return{setMask:function(mt){J!==mt&&!k&&(i.colorMask(mt,mt,mt,mt),J=mt)},setLocked:function(mt){k=mt},setClear:function(mt,ft,kt,_e,Oe){Oe===!0&&(mt*=_e,ft*=_e,kt*=_e),ut.set(mt,ft,kt,_e),nt.equals(ut)===!1&&(i.clearColor(mt,ft,kt,_e),nt.copy(ut))},reset:function(){k=!1,J=null,nt.set(-1,0,0,0)}}}function n(){let k=!1,ut=!1,J=null,nt=null,mt=null;return{setReversed:function(ft){if(ut!==ft){let kt=t.get("EXT_clip_control");ut?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT);let _e=mt;mt=null,this.setClear(_e)}ut=ft},getReversed:function(){return ut},setTest:function(ft){ft?K(i.DEPTH_TEST):st(i.DEPTH_TEST)},setMask:function(ft){J!==ft&&!k&&(i.depthMask(ft),J=ft)},setFunc:function(ft){if(ut&&(ft=C0[ft]),nt!==ft){switch(ft){case _a:i.depthFunc(i.NEVER);break;case ya:i.depthFunc(i.ALWAYS);break;case ba:i.depthFunc(i.LESS);break;case ji:i.depthFunc(i.LEQUAL);break;case Ma:i.depthFunc(i.EQUAL);break;case Sa:i.depthFunc(i.GEQUAL);break;case wa:i.depthFunc(i.GREATER);break;case Ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=ft}},setLocked:function(ft){k=ft},setClear:function(ft){mt!==ft&&(ut&&(ft=1-ft),i.clearDepth(ft),mt=ft)},reset:function(){k=!1,J=null,nt=null,mt=null,ut=!1}}}function s(){let k=!1,ut=null,J=null,nt=null,mt=null,ft=null,kt=null,_e=null,Oe=null;return{setTest:function(ne){k||(ne?K(i.STENCIL_TEST):st(i.STENCIL_TEST))},setMask:function(ne){ut!==ne&&!k&&(i.stencilMask(ne),ut=ne)},setFunc:function(ne,cn,Cn){(J!==ne||nt!==cn||mt!==Cn)&&(i.stencilFunc(ne,cn,Cn),J=ne,nt=cn,mt=Cn)},setOp:function(ne,cn,Cn){(ft!==ne||kt!==cn||_e!==Cn)&&(i.stencilOp(ne,cn,Cn),ft=ne,kt=cn,_e=Cn)},setLocked:function(ne){k=ne},setClear:function(ne){Oe!==ne&&(i.clearStencil(ne),Oe=ne)},reset:function(){k=!1,ut=null,J=null,nt=null,mt=null,ft=null,kt=null,_e=null,Oe=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],x=null,g=!1,m=null,p=null,y=null,v=null,_=null,I=null,T=null,A=new zt(0,0,0),U=0,w=!1,M=null,L=null,$=null,E=null,D=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,Z=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(B)[1]),F=Z>=1):B.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),F=Z>=2);let j=null,it={},ot=i.getParameter(i.SCISSOR_BOX),R=i.getParameter(i.VIEWPORT),q=new ye().fromArray(ot),z=new ye().fromArray(R);function G(k,ut,J,nt){let mt=new Uint8Array(4),ft=i.createTexture();i.bindTexture(k,ft),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<J;kt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(ut+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return ft}let Q={};Q[i.TEXTURE_2D]=G(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=G(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=G(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=G(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(ji),Nt(!1),Ot(gc),K(i.CULL_FACE),N(ni);function K(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function st(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function ct(k,ut){return h[k]!==ut?(i.bindFramebuffer(k,ut),h[k]=ut,k===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ut),k===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function xt(k,ut){let J=f,nt=!1;if(k){J=d.get(ut),J===void 0&&(J=[],d.set(ut,J));let mt=k.textures;if(J.length!==mt.length||J[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,kt=mt.length;ft<kt;ft++)J[ft]=i.COLOR_ATTACHMENT0+ft;J.length=mt.length,nt=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,nt=!0);nt&&i.drawBuffers(J)}function Lt(k){return x!==k?(i.useProgram(k),x=k,!0):!1}let yt={[_i]:i.FUNC_ADD,[Wu]:i.FUNC_SUBTRACT,[Xu]:i.FUNC_REVERSE_SUBTRACT};yt[Yu]=i.MIN,yt[$u]=i.MAX;let Ut={[qu]:i.ZERO,[Zu]:i.ONE,[Ju]:i.SRC_COLOR,[xa]:i.SRC_ALPHA,[nd]:i.SRC_ALPHA_SATURATE,[td]:i.DST_COLOR,[ju]:i.DST_ALPHA,[Ku]:i.ONE_MINUS_SRC_COLOR,[va]:i.ONE_MINUS_SRC_ALPHA,[ed]:i.ONE_MINUS_DST_COLOR,[Qu]:i.ONE_MINUS_DST_ALPHA,[id]:i.CONSTANT_COLOR,[sd]:i.ONE_MINUS_CONSTANT_COLOR,[rd]:i.CONSTANT_ALPHA,[od]:i.ONE_MINUS_CONSTANT_ALPHA};function N(k,ut,J,nt,mt,ft,kt,_e,Oe,ne){if(k===ni){g===!0&&(st(i.BLEND),g=!1);return}if(g===!1&&(K(i.BLEND),g=!0),k!==Gu){if(k!==m||ne!==w){if((p!==_i||_!==_i)&&(i.blendEquation(i.FUNC_ADD),p=_i,_=_i),ne)switch(k){case qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xc:i.blendFunc(i.ONE,i.ONE);break;case vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _c:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _c:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}y=null,v=null,I=null,T=null,A.set(0,0,0),U=0,m=k,w=ne}return}mt=mt||ut,ft=ft||J,kt=kt||nt,(ut!==p||mt!==_)&&(i.blendEquationSeparate(yt[ut],yt[mt]),p=ut,_=mt),(J!==y||nt!==v||ft!==I||kt!==T)&&(i.blendFuncSeparate(Ut[J],Ut[nt],Ut[ft],Ut[kt]),y=J,v=nt,I=ft,T=kt),(_e.equals(A)===!1||Oe!==U)&&(i.blendColor(_e.r,_e.g,_e.b,Oe),A.copy(_e),U=Oe),m=k,w=!1}function Xt(k,ut){k.side===qe?st(i.CULL_FACE):K(i.CULL_FACE);let J=k.side===Ve;ut&&(J=!J),Nt(J),k.blending===qi&&k.transparent===!1?N(ni):N(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let nt=k.stencilWrite;a.setTest(nt),nt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Kt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):st(i.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(k){M!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),M=k)}function Ot(k){k!==Vu?(K(i.CULL_FACE),k!==L&&(k===gc?i.cullFace(i.BACK):k===Hu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):st(i.CULL_FACE),L=k}function vt(k){k!==$&&(F&&i.lineWidth(k),$=k)}function Kt(k,ut,J){k?(K(i.POLYGON_OFFSET_FILL),(E!==ut||D!==J)&&(i.polygonOffset(ut,J),E=ut,D=J)):st(i.POLYGON_OFFSET_FILL)}function It(k){k?K(i.SCISSOR_TEST):st(i.SCISSOR_TEST)}function C(k){k===void 0&&(k=i.TEXTURE0+P-1),j!==k&&(i.activeTexture(k),j=k)}function b(k,ut,J){J===void 0&&(j===null?J=i.TEXTURE0+P-1:J=j);let nt=it[J];nt===void 0&&(nt={type:void 0,texture:void 0},it[J]=nt),(nt.type!==k||nt.texture!==ut)&&(j!==J&&(i.activeTexture(J),j=J),i.bindTexture(k,ut||Q[k]),nt.type=k,nt.texture=ut)}function W(){let k=it[j];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function et(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function rt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function tt(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ct(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function dt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _t(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function qt(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function at(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function bt(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Dt(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ft(k){q.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),q.copy(k))}function Mt(k){z.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),z.copy(k))}function $t(k,ut){let J=c.get(ut);J===void 0&&(J=new WeakMap,c.set(ut,J));let nt=J.get(k);nt===void 0&&(nt=i.getUniformBlockIndex(ut,k.name),J.set(k,nt))}function Gt(k,ut){let nt=c.get(ut).get(k);l.get(ut)!==nt&&(i.uniformBlockBinding(ut,nt,k.__bindingPointIndex),l.set(ut,nt))}function re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},j=null,it={},h={},d=new WeakMap,f=[],x=null,g=!1,m=null,p=null,y=null,v=null,_=null,I=null,T=null,A=new zt(0,0,0),U=0,w=!1,M=null,L=null,$=null,E=null,D=null,q.set(0,0,i.canvas.width,i.canvas.height),z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:st,bindFramebuffer:ct,drawBuffers:xt,useProgram:Lt,setBlending:N,setMaterial:Xt,setFlipSided:Nt,setCullFace:Ot,setLineWidth:vt,setPolygonOffset:Kt,setScissorTest:It,activeTexture:C,bindTexture:b,unbindTexture:W,compressedTexImage2D:et,compressedTexImage3D:rt,texImage2D:bt,texImage3D:Dt,updateUBOMapping:$t,uniformBlockBinding:Gt,texStorage2D:qt,texStorage3D:at,texSubImage2D:tt,texSubImage3D:Ct,compressedTexSubImage2D:dt,compressedTexSubImage3D:_t,scissor:Ft,viewport:Mt,reset:re}}function gh(i,t,e,n){let s=I0(n);switch(e){case Uh:return i*t;case Fh:return i*t;case Oh:return i*t*2;case Bh:return i*t/s.components*s.byteLength;case zl:return i*t/s.components*s.byteLength;case zh:return i*t*2/s.components*s.byteLength;case kl:return i*t*2/s.components*s.byteLength;case Nh:return i*t*3/s.components*s.byteLength;case pn:return i*t*4/s.components*s.byteLength;case Vl:return i*t*4/s.components*s.byteLength;case Sr:case wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Er:case Tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pa:case La:return Math.max(i,16)*Math.max(t,8)/4;case Ca:case Ia:return Math.max(i,8)*Math.max(t,8)/2;case Da:case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ba:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case za:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ka:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Va:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $a:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case qa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Za:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ar:case Ja:case Ka:return Math.ceil(i/4)*Math.ceil(t/4)*16;case kh:case ja:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Qa:case tl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function I0(i){switch(i){case kn:case Ih:return{byteLength:1,components:1};case Is:case Lh:case Hs:return{byteLength:2,components:1};case Ol:case Bl:return{byteLength:2,components:4};case wi:case Fl:case On:return{byteLength:4,components:1};case Dh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function L0(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Yt,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,b){return f?new OffscreenCanvas(C,b):Pr("canvas")}function g(C,b,W){let et=1,rt=It(C);if((rt.width>W||rt.height>W)&&(et=W/Math.max(rt.width,rt.height)),et<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let tt=Math.floor(et*rt.width),Ct=Math.floor(et*rt.height);h===void 0&&(h=x(tt,Ct));let dt=b?x(tt,Ct):h;return dt.width=tt,dt.height=Ct,dt.getContext("2d").drawImage(C,0,0,tt,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+tt+"x"+Ct+")."),dt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,b,W,et,rt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let tt=b;if(b===i.RED&&(W===i.FLOAT&&(tt=i.R32F),W===i.HALF_FLOAT&&(tt=i.R16F),W===i.UNSIGNED_BYTE&&(tt=i.R8)),b===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.R8UI),W===i.UNSIGNED_SHORT&&(tt=i.R16UI),W===i.UNSIGNED_INT&&(tt=i.R32UI),W===i.BYTE&&(tt=i.R8I),W===i.SHORT&&(tt=i.R16I),W===i.INT&&(tt=i.R32I)),b===i.RG&&(W===i.FLOAT&&(tt=i.RG32F),W===i.HALF_FLOAT&&(tt=i.RG16F),W===i.UNSIGNED_BYTE&&(tt=i.RG8)),b===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RG8UI),W===i.UNSIGNED_SHORT&&(tt=i.RG16UI),W===i.UNSIGNED_INT&&(tt=i.RG32UI),W===i.BYTE&&(tt=i.RG8I),W===i.SHORT&&(tt=i.RG16I),W===i.INT&&(tt=i.RG32I)),b===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),W===i.UNSIGNED_INT&&(tt=i.RGB32UI),W===i.BYTE&&(tt=i.RGB8I),W===i.SHORT&&(tt=i.RGB16I),W===i.INT&&(tt=i.RGB32I)),b===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),W===i.UNSIGNED_INT&&(tt=i.RGBA32UI),W===i.BYTE&&(tt=i.RGBA8I),W===i.SHORT&&(tt=i.RGBA16I),W===i.INT&&(tt=i.RGBA32I)),b===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),b===i.RGBA){let Ct=rt?jr:Zt.getTransfer(et);W===i.FLOAT&&(tt=i.RGBA32F),W===i.HALF_FLOAT&&(tt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(tt=Ct===se?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function _(C,b){let W;return C?b===null||b===wi||b===es?W=i.DEPTH24_STENCIL8:b===On?W=i.DEPTH32F_STENCIL8:b===Is&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===wi||b===es?W=i.DEPTH_COMPONENT24:b===On?W=i.DEPTH_COMPONENT32F:b===Is&&(W=i.DEPTH_COMPONENT16),W}function I(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==gn&&C.minFilter!==Sn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function T(C){let b=C.target;b.removeEventListener("dispose",T),U(b),b.isVideoTexture&&u.delete(b)}function A(C){let b=C.target;b.removeEventListener("dispose",A),M(b)}function U(C){let b=n.get(C);if(b.__webglInit===void 0)return;let W=C.source,et=d.get(W);if(et){let rt=et[b.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&w(C),Object.keys(et).length===0&&d.delete(W)}n.remove(C)}function w(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let W=C.source,et=d.get(W);delete et[b.__cacheKey],o.memory.textures--}function M(C){let b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(b.__webglFramebuffer[et]))for(let rt=0;rt<b.__webglFramebuffer[et].length;rt++)i.deleteFramebuffer(b.__webglFramebuffer[et][rt]);else i.deleteFramebuffer(b.__webglFramebuffer[et]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[et])}else{if(Array.isArray(b.__webglFramebuffer))for(let et=0;et<b.__webglFramebuffer.length;et++)i.deleteFramebuffer(b.__webglFramebuffer[et]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let et=0;et<b.__webglColorRenderbuffer.length;et++)b.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[et]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let W=C.textures;for(let et=0,rt=W.length;et<rt;et++){let tt=n.get(W[et]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),o.memory.textures--),n.remove(W[et])}n.remove(C)}let L=0;function $(){L=0}function E(){let C=L;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),L+=1,C}function D(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function P(C,b){let W=n.get(C);if(C.isVideoTexture&&vt(C),C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){let et=C.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(W,C,b);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+b)}function F(C,b){let W=n.get(C);if(C.version>0&&W.__version!==C.version){z(W,C,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+b)}function Z(C,b){let W=n.get(C);if(C.version>0&&W.__version!==C.version){z(W,C,b);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+b)}function B(C,b){let W=n.get(C);if(C.version>0&&W.__version!==C.version){G(W,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+b)}let j={[Ps]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[Ra]:i.MIRRORED_REPEAT},it={[gn]:i.NEAREST,[md]:i.NEAREST_MIPMAP_NEAREST,[Ks]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[Vo]:i.LINEAR_MIPMAP_NEAREST,[Si]:i.LINEAR_MIPMAP_LINEAR},ot={[_d]:i.NEVER,[Ed]:i.ALWAYS,[yd]:i.LESS,[Hh]:i.LEQUAL,[bd]:i.EQUAL,[wd]:i.GEQUAL,[Md]:i.GREATER,[Sd]:i.NOTEQUAL};function R(C,b){if(b.type===On&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Sn||b.magFilter===Vo||b.magFilter===Ks||b.magFilter===Si||b.minFilter===Sn||b.minFilter===Vo||b.minFilter===Ks||b.minFilter===Si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,j[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,j[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,j[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,it[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,it[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ot[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===gn||b.minFilter!==Ks&&b.minFilter!==Si||b.type===On&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function q(C,b){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",T));let et=b.source,rt=d.get(et);rt===void 0&&(rt={},d.set(et,rt));let tt=D(b);if(tt!==C.__cacheKey){rt[tt]===void 0&&(rt[tt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),rt[tt].usedTimes++;let Ct=rt[C.__cacheKey];Ct!==void 0&&(rt[C.__cacheKey].usedTimes--,Ct.usedTimes===0&&w(b)),C.__cacheKey=tt,C.__webglTexture=rt[tt].texture}return W}function z(C,b,W){let et=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(et=i.TEXTURE_3D);let rt=q(C,b),tt=b.source;e.bindTexture(et,C.__webglTexture,i.TEXTURE0+W);let Ct=n.get(tt);if(tt.version!==Ct.__version||rt===!0){e.activeTexture(i.TEXTURE0+W);let dt=Zt.getPrimaries(Zt.workingColorSpace),_t=b.colorSpace===ei?null:Zt.getPrimaries(b.colorSpace),qt=b.colorSpace===ei||dt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let at=g(b.image,!1,s.maxTextureSize);at=Kt(b,at);let bt=r.convert(b.format,b.colorSpace),Dt=r.convert(b.type),Ft=v(b.internalFormat,bt,Dt,b.colorSpace,b.isVideoTexture);R(et,b);let Mt,$t=b.mipmaps,Gt=b.isVideoTexture!==!0,re=Ct.__version===void 0||rt===!0,k=tt.dataReady,ut=I(b,at);if(b.isDepthTexture)Ft=_(b.format===ns,b.type),re&&(Gt?e.texStorage2D(i.TEXTURE_2D,1,Ft,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Ft,at.width,at.height,0,bt,Dt,null));else if(b.isDataTexture)if($t.length>0){Gt&&re&&e.texStorage2D(i.TEXTURE_2D,ut,Ft,$t[0].width,$t[0].height);for(let J=0,nt=$t.length;J<nt;J++)Mt=$t[J],Gt?k&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Mt.width,Mt.height,bt,Dt,Mt.data):e.texImage2D(i.TEXTURE_2D,J,Ft,Mt.width,Mt.height,0,bt,Dt,Mt.data);b.generateMipmaps=!1}else Gt?(re&&e.texStorage2D(i.TEXTURE_2D,ut,Ft,at.width,at.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,bt,Dt,at.data)):e.texImage2D(i.TEXTURE_2D,0,Ft,at.width,at.height,0,bt,Dt,at.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Gt&&re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,Ft,$t[0].width,$t[0].height,at.depth);for(let J=0,nt=$t.length;J<nt;J++)if(Mt=$t[J],b.format!==pn)if(bt!==null)if(Gt){if(k)if(b.layerUpdates.size>0){let mt=gh(Mt.width,Mt.height,b.format,b.type);for(let ft of b.layerUpdates){let kt=Mt.data.subarray(ft*mt/Mt.data.BYTES_PER_ELEMENT,(ft+1)*mt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,ft,Mt.width,Mt.height,1,bt,kt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Mt.width,Mt.height,at.depth,bt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,Ft,Mt.width,Mt.height,at.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Mt.width,Mt.height,at.depth,bt,Dt,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,Ft,Mt.width,Mt.height,at.depth,0,bt,Dt,Mt.data)}else{Gt&&re&&e.texStorage2D(i.TEXTURE_2D,ut,Ft,$t[0].width,$t[0].height);for(let J=0,nt=$t.length;J<nt;J++)Mt=$t[J],b.format!==pn?bt!==null?Gt?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,Mt.width,Mt.height,bt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,J,Ft,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?k&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Mt.width,Mt.height,bt,Dt,Mt.data):e.texImage2D(i.TEXTURE_2D,J,Ft,Mt.width,Mt.height,0,bt,Dt,Mt.data)}else if(b.isDataArrayTexture)if(Gt){if(re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,Ft,at.width,at.height,at.depth),k)if(b.layerUpdates.size>0){let J=gh(at.width,at.height,b.format,b.type);for(let nt of b.layerUpdates){let mt=at.data.subarray(nt*J/at.data.BYTES_PER_ELEMENT,(nt+1)*J/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,at.width,at.height,1,bt,Dt,mt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,bt,Dt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,at.width,at.height,at.depth,0,bt,Dt,at.data);else if(b.isData3DTexture)Gt?(re&&e.texStorage3D(i.TEXTURE_3D,ut,Ft,at.width,at.height,at.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,bt,Dt,at.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,at.width,at.height,at.depth,0,bt,Dt,at.data);else if(b.isFramebufferTexture){if(re)if(Gt)e.texStorage2D(i.TEXTURE_2D,ut,Ft,at.width,at.height);else{let J=at.width,nt=at.height;for(let mt=0;mt<ut;mt++)e.texImage2D(i.TEXTURE_2D,mt,Ft,J,nt,0,bt,Dt,null),J>>=1,nt>>=1}}else if($t.length>0){if(Gt&&re){let J=It($t[0]);e.texStorage2D(i.TEXTURE_2D,ut,Ft,J.width,J.height)}for(let J=0,nt=$t.length;J<nt;J++)Mt=$t[J],Gt?k&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,bt,Dt,Mt):e.texImage2D(i.TEXTURE_2D,J,Ft,bt,Dt,Mt);b.generateMipmaps=!1}else if(Gt){if(re){let J=It(at);e.texStorage2D(i.TEXTURE_2D,ut,Ft,J.width,J.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Dt,at)}else e.texImage2D(i.TEXTURE_2D,0,Ft,bt,Dt,at);m(b)&&p(et),Ct.__version=tt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function G(C,b,W){if(b.image.length!==6)return;let et=q(C,b),rt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);let tt=n.get(rt);if(rt.version!==tt.__version||et===!0){e.activeTexture(i.TEXTURE0+W);let Ct=Zt.getPrimaries(Zt.workingColorSpace),dt=b.colorSpace===ei?null:Zt.getPrimaries(b.colorSpace),_t=b.colorSpace===ei||Ct===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let qt=b.isCompressedTexture||b.image[0].isCompressedTexture,at=b.image[0]&&b.image[0].isDataTexture,bt=[];for(let nt=0;nt<6;nt++)!qt&&!at?bt[nt]=g(b.image[nt],!0,s.maxCubemapSize):bt[nt]=at?b.image[nt].image:b.image[nt],bt[nt]=Kt(b,bt[nt]);let Dt=bt[0],Ft=r.convert(b.format,b.colorSpace),Mt=r.convert(b.type),$t=v(b.internalFormat,Ft,Mt,b.colorSpace),Gt=b.isVideoTexture!==!0,re=tt.__version===void 0||et===!0,k=rt.dataReady,ut=I(b,Dt);R(i.TEXTURE_CUBE_MAP,b);let J;if(qt){Gt&&re&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,$t,Dt.width,Dt.height);for(let nt=0;nt<6;nt++){J=bt[nt].mipmaps;for(let mt=0;mt<J.length;mt++){let ft=J[mt];b.format!==pn?Ft!==null?Gt?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,mt,0,0,ft.width,ft.height,Ft,ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,mt,$t,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,mt,0,0,ft.width,ft.height,Ft,Mt,ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,mt,$t,ft.width,ft.height,0,Ft,Mt,ft.data)}}}else{if(J=b.mipmaps,Gt&&re){J.length>0&&ut++;let nt=It(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,$t,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(at){Gt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,bt[nt].width,bt[nt].height,Ft,Mt,bt[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,$t,bt[nt].width,bt[nt].height,0,Ft,Mt,bt[nt].data);for(let mt=0;mt<J.length;mt++){let kt=J[mt].image[nt].image;Gt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,mt+1,0,0,kt.width,kt.height,Ft,Mt,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,mt+1,$t,kt.width,kt.height,0,Ft,Mt,kt.data)}}else{Gt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ft,Mt,bt[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,$t,Ft,Mt,bt[nt]);for(let mt=0;mt<J.length;mt++){let ft=J[mt];Gt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,mt+1,0,0,Ft,Mt,ft.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,mt+1,$t,Ft,Mt,ft.image[nt])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),tt.__version=rt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Q(C,b,W,et,rt,tt){let Ct=r.convert(W.format,W.colorSpace),dt=r.convert(W.type),_t=v(W.internalFormat,Ct,dt,W.colorSpace),qt=n.get(b),at=n.get(W);if(at.__renderTarget=b,!qt.__hasExternalTextures){let bt=Math.max(1,b.width>>tt),Dt=Math.max(1,b.height>>tt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,tt,_t,bt,Dt,b.depth,0,Ct,dt,null):e.texImage2D(rt,tt,_t,bt,Dt,0,Ct,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Ot(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,rt,at.__webglTexture,0,Nt(b)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,rt,at.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function K(C,b,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let et=b.depthTexture,rt=et&&et.isDepthTexture?et.type:null,tt=_(b.stencilBuffer,rt),Ct=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=Nt(b);Ot(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,tt,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,tt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,tt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,C)}else{let et=b.textures;for(let rt=0;rt<et.length;rt++){let tt=et[rt],Ct=r.convert(tt.format,tt.colorSpace),dt=r.convert(tt.type),_t=v(tt.internalFormat,Ct,dt,tt.colorSpace),qt=Nt(b);W&&Ot(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,_t,b.width,b.height):Ot(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt,_t,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,_t,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function st(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let et=n.get(b.depthTexture);et.__renderTarget=b,(!et.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),P(b.depthTexture,0);let rt=et.__webglTexture,tt=Nt(b);if(b.depthTexture.format===Zi)Ot(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(b.depthTexture.format===ns)Ot(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function ct(C){let b=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let et=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),et){let rt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,et.removeEventListener("dispose",rt)};et.addEventListener("dispose",rt),b.__depthDisposeCallback=rt}b.__boundDepthTexture=et}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");st(b.__webglFramebuffer,C)}else if(W){b.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[et]),b.__webglDepthbuffer[et]===void 0)b.__webglDepthbuffer[et]=i.createRenderbuffer(),K(b.__webglDepthbuffer[et],C,!1);else{let rt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=b.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),K(b.__webglDepthbuffer,C,!1);else{let et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(C,b,W){let et=n.get(C);b!==void 0&&Q(et.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&ct(C)}function Lt(C){let b=C.texture,W=n.get(C),et=n.get(b);C.addEventListener("dispose",A);let rt=C.textures,tt=C.isWebGLCubeRenderTarget===!0,Ct=rt.length>1;if(Ct||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=b.version,o.memory.textures++),tt){W.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer[dt]=[];for(let _t=0;_t<b.mipmaps.length;_t++)W.__webglFramebuffer[dt][_t]=i.createFramebuffer()}else W.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer=[];for(let dt=0;dt<b.mipmaps.length;dt++)W.__webglFramebuffer[dt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let dt=0,_t=rt.length;dt<_t;dt++){let qt=n.get(rt[dt]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Ot(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let dt=0;dt<rt.length;dt++){let _t=rt[dt];W.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[dt]);let qt=r.convert(_t.format,_t.colorSpace),at=r.convert(_t.type),bt=v(_t.internalFormat,qt,at,_t.colorSpace,C.isXRRenderTarget===!0),Dt=Nt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,bt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,W.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),K(W.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),R(i.TEXTURE_CUBE_MAP,b);for(let dt=0;dt<6;dt++)if(b.mipmaps&&b.mipmaps.length>0)for(let _t=0;_t<b.mipmaps.length;_t++)Q(W.__webglFramebuffer[dt][_t],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,_t);else Q(W.__webglFramebuffer[dt],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let dt=0,_t=rt.length;dt<_t;dt++){let qt=rt[dt],at=n.get(qt);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),R(i.TEXTURE_2D,qt),Q(W.__webglFramebuffer,C,qt,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,0),m(qt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(dt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,et.__webglTexture),R(dt,b),b.mipmaps&&b.mipmaps.length>0)for(let _t=0;_t<b.mipmaps.length;_t++)Q(W.__webglFramebuffer[_t],C,b,i.COLOR_ATTACHMENT0,dt,_t);else Q(W.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,dt,0);m(b)&&p(dt),e.unbindTexture()}C.depthBuffer&&ct(C)}function yt(C){let b=C.textures;for(let W=0,et=b.length;W<et;W++){let rt=b[W];if(m(rt)){let tt=y(C),Ct=n.get(rt).__webglTexture;e.bindTexture(tt,Ct),p(tt),e.unbindTexture()}}}let Ut=[],N=[];function Xt(C){if(C.samples>0){if(Ot(C)===!1){let b=C.textures,W=C.width,et=C.height,rt=i.COLOR_BUFFER_BIT,tt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(C),dt=b.length>1;if(dt)for(let _t=0;_t<b.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let _t=0;_t<b.length;_t++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[_t]);let qt=n.get(b[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qt,0)}i.blitFramebuffer(0,0,W,et,0,0,W,et,rt,i.NEAREST),l===!0&&(Ut.length=0,N.length=0,Ut.push(i.COLOR_ATTACHMENT0+_t),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ut.push(tt),N.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ut))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let _t=0;_t<b.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[_t]);let qt=n.get(b[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Nt(C){return Math.min(s.maxSamples,C.samples)}function Ot(C){let b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function vt(C){let b=o.render.frame;u.get(C)!==b&&(u.set(C,b),C.update())}function Kt(C,b){let W=C.colorSpace,et=C.format,rt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==ls&&W!==ei&&(Zt.getTransfer(W)===se?(et!==pn||rt!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),b}function It(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=E,this.resetTextureUnits=$,this.setTexture2D=P,this.setTexture2DArray=F,this.setTexture3D=Z,this.setTextureCube=B,this.rebindTextures=xt,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=yt,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=Ot}function D0(i,t){function e(n,s=ei){let r,o=Zt.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===Ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ih)return i.BYTE;if(n===Lh)return i.SHORT;if(n===Is)return i.UNSIGNED_SHORT;if(n===Fl)return i.INT;if(n===wi)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===Hs)return i.HALF_FLOAT;if(n===Uh)return i.ALPHA;if(n===Nh)return i.RGB;if(n===pn)return i.RGBA;if(n===Fh)return i.LUMINANCE;if(n===Oh)return i.LUMINANCE_ALPHA;if(n===Zi)return i.DEPTH_COMPONENT;if(n===ns)return i.DEPTH_STENCIL;if(n===Bh)return i.RED;if(n===zl)return i.RED_INTEGER;if(n===zh)return i.RG;if(n===kl)return i.RG_INTEGER;if(n===Vl)return i.RGBA_INTEGER;if(n===Sr||n===wr||n===Er||n===Tr)if(o===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ca||n===Pa||n===Ia||n===La)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ca)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===La)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Da||n===Ua||n===Na)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Da||n===Ua)return o===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Na)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Va||n===Ha||n===Ga||n===Wa||n===Xa||n===Ya||n===$a||n===qa||n===Za)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ba)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===za)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ka)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Va)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ha)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ga)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ya)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$a)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Za)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ar||n===Ja||n===Ka)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ar)return o===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ja)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ka)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kh||n===ja||n===Qa||n===tl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ar)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ja)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ml=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},mn=class extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}},U0={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(U0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},N0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F0=`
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

}`,gl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new tn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Tn({vertexShader:N0,fragmentShader:F0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Re(new ss(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xl=class extends si{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,x=null,g=new gl,m=e.getContextAttributes(),p=null,y=null,v=[],_=[],I=new Yt,T=null,A=new Xe;A.viewport=new ye;let U=new Xe;U.viewport=new ye;let w=[A,U],M=new ml,L=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let G=v[z];return G===void 0&&(G=new Cs,v[z]=G),G.getTargetRaySpace()},this.getControllerGrip=function(z){let G=v[z];return G===void 0&&(G=new Cs,v[z]=G),G.getGripSpace()},this.getHand=function(z){let G=v[z];return G===void 0&&(G=new Cs,v[z]=G),G.getHandSpace()};function E(z){let G=_.indexOf(z.inputSource);if(G===-1)return;let Q=v[G];Q!==void 0&&(Q.update(z.inputSource,z.frame,c||o),Q.dispatchEvent({type:z.type,data:z.inputSource}))}function D(){s.removeEventListener("select",E),s.removeEventListener("selectstart",E),s.removeEventListener("selectend",E),s.removeEventListener("squeeze",E),s.removeEventListener("squeezestart",E),s.removeEventListener("squeezeend",E),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",P);for(let z=0;z<v.length;z++){let G=_[z];G!==null&&(_[z]=null,v[z].disconnect(G))}L=null,$=null,g.reset(),t.setRenderTarget(p),f=null,d=null,h=null,s=null,y=null,q.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",E),s.addEventListener("selectstart",E),s.addEventListener("selectend",E),s.addEventListener("squeeze",E),s.addEventListener("squeezestart",E),s.addEventListener("squeezeend",E),s.addEventListener("end",D),s.addEventListener("inputsourceschange",P),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let G={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,G),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Vn(f.framebufferWidth,f.framebufferHeight,{format:pn,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let G=null,Q=null,K=null;m.depth&&(K=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,G=m.stencil?ns:Zi,Q=m.stencil?es:wi);let st={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};h=new XRWebGLBinding(s,e),d=h.createProjectionLayer(st),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Vn(d.textureWidth,d.textureHeight,{format:pn,type:kn,depthTexture:new Br(d.textureWidth,d.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),q.setContext(s),q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function P(z){for(let G=0;G<z.removed.length;G++){let Q=z.removed[G],K=_.indexOf(Q);K>=0&&(_[K]=null,v[K].disconnect(Q))}for(let G=0;G<z.added.length;G++){let Q=z.added[G],K=_.indexOf(Q);if(K===-1){for(let ct=0;ct<v.length;ct++)if(ct>=_.length){_.push(Q),K=ct;break}else if(_[ct]===null){_[ct]=Q,K=ct;break}if(K===-1)break}let st=v[K];st&&st.connect(Q)}}let F=new O,Z=new O;function B(z,G,Q){F.setFromMatrixPosition(G.matrixWorld),Z.setFromMatrixPosition(Q.matrixWorld);let K=F.distanceTo(Z),st=G.projectionMatrix.elements,ct=Q.projectionMatrix.elements,xt=st[14]/(st[10]-1),Lt=st[14]/(st[10]+1),yt=(st[9]+1)/st[5],Ut=(st[9]-1)/st[5],N=(st[8]-1)/st[0],Xt=(ct[8]+1)/ct[0],Nt=xt*N,Ot=xt*Xt,vt=K/(-N+Xt),Kt=vt*-N;if(G.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Kt),z.translateZ(vt),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),st[10]===-1)z.projectionMatrix.copy(G.projectionMatrix),z.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let It=xt+vt,C=Lt+vt,b=Nt-Kt,W=Ot+(K-Kt),et=yt*Lt/C*It,rt=Ut*Lt/C*It;z.projectionMatrix.makePerspective(b,W,et,rt,It,C),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function j(z,G){G===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(G.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let G=z.near,Q=z.far;g.texture!==null&&(g.depthNear>0&&(G=g.depthNear),g.depthFar>0&&(Q=g.depthFar)),M.near=U.near=A.near=G,M.far=U.far=A.far=Q,(L!==M.near||$!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,$=M.far),A.layers.mask=z.layers.mask|2,U.layers.mask=z.layers.mask|4,M.layers.mask=A.layers.mask|U.layers.mask;let K=z.parent,st=M.cameras;j(M,K);for(let ct=0;ct<st.length;ct++)j(st[ct],K);st.length===2?B(M,A,U):M.projectionMatrix.copy(A.projectionMatrix),it(z,M,K)};function it(z,G,Q){Q===null?z.matrix.copy(G.matrixWorld):(z.matrix.copy(Q.matrixWorld),z.matrix.invert(),z.matrix.multiply(G.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(G.projectionMatrix),z.projectionMatrixInverse.copy(G.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Ls*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(z){l=z,d!==null&&(d.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)};let ot=null;function R(z,G){if(u=G.getViewerPose(c||o),x=G,u!==null){let Q=u.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let K=!1;Q.length!==M.cameras.length&&(M.cameras.length=0,K=!0);for(let ct=0;ct<Q.length;ct++){let xt=Q[ct],Lt=null;if(f!==null)Lt=f.getViewport(xt);else{let Ut=h.getViewSubImage(d,xt);Lt=Ut.viewport,ct===0&&(t.setRenderTargetTextures(y,Ut.colorTexture,d.ignoreDepthValues?void 0:Ut.depthStencilTexture),t.setRenderTarget(y))}let yt=w[ct];yt===void 0&&(yt=new Xe,yt.layers.enable(ct),yt.viewport=new ye,w[ct]=yt),yt.matrix.fromArray(xt.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(xt.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),ct===0&&(M.matrix.copy(yt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),K===!0&&M.cameras.push(yt)}let st=s.enabledFeatures;if(st&&st.includes("depth-sensing")){let ct=h.getDepthInformation(Q[0]);ct&&ct.isValid&&ct.texture&&g.init(t,ct,s.renderState)}}for(let Q=0;Q<v.length;Q++){let K=_[Q],st=v[Q];K!==null&&st!==void 0&&st.update(K,G,c||o)}ot&&ot(z,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),x=null}let q=new Yh;q.setAnimationLoop(R),this.setAnimationLoop=function(z){ot=z},this.dispose=function(){}}},xi=new wn,O0=new de;function B0(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Xh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ve&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ve&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,xi.copy(_),xi.x*=-1,xi.y*=-1,xi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),m.envMapRotation.value.setFromMatrix4(O0.makeRotationFromEuler(xi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ve&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function z0(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let _=v.program;n.uniformBlockBinding(y,_)}function c(y,v){let _=s[y.id];_===void 0&&(x(y),_=u(y),s[y.id]=_,y.addEventListener("dispose",m));let I=v.program;n.updateUBOMapping(y,I);let T=t.render.frame;r[y.id]!==T&&(d(y),r[y.id]=T)}function u(y){let v=h();y.__bindingPointIndex=v;let _=i.createBuffer(),I=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,I,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let v=s[y.id],_=y.uniforms,I=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,A=_.length;T<A;T++){let U=Array.isArray(_[T])?_[T]:[_[T]];for(let w=0,M=U.length;w<M;w++){let L=U[w];if(f(L,T,w,I)===!0){let $=L.__offset,E=Array.isArray(L.value)?L.value:[L.value],D=0;for(let P=0;P<E.length;P++){let F=E[P],Z=g(F);typeof F=="number"||typeof F=="boolean"?(L.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,$+D,L.__data)):F.isMatrix3?(L.__data[0]=F.elements[0],L.__data[1]=F.elements[1],L.__data[2]=F.elements[2],L.__data[3]=0,L.__data[4]=F.elements[3],L.__data[5]=F.elements[4],L.__data[6]=F.elements[5],L.__data[7]=0,L.__data[8]=F.elements[6],L.__data[9]=F.elements[7],L.__data[10]=F.elements[8],L.__data[11]=0):(F.toArray(L.__data,D),D+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,$,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,v,_,I){let T=y.value,A=v+"_"+_;if(I[A]===void 0)return typeof T=="number"||typeof T=="boolean"?I[A]=T:I[A]=T.clone(),!0;{let U=I[A];if(typeof T=="number"||typeof T=="boolean"){if(U!==T)return I[A]=T,!0}else if(U.equals(T)===!1)return U.copy(T),!0}return!1}function x(y){let v=y.uniforms,_=0,I=16;for(let A=0,U=v.length;A<U;A++){let w=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,L=w.length;M<L;M++){let $=w[M],E=Array.isArray($.value)?$.value:[$.value];for(let D=0,P=E.length;D<P;D++){let F=E[D],Z=g(F),B=_%I,j=B%Z.boundary,it=B+j;_+=j,it!==0&&I-it<Z.storage&&(_+=I-it),$.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=_,_+=Z.storage}}}let T=_%I;return T>0&&(_+=I-T),y.__size=_,y.__cache={},this}function g(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var zr=class{constructor(t={}){let{canvas:e=Hd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let x=new Uint32Array(4),g=new Int32Array(4),m=null,p=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ke,this.toneMapping=ii,this.toneMappingExposure=1;let _=this,I=!1,T=0,A=0,U=null,w=-1,M=null,L=new ye,$=new ye,E=null,D=new zt(0),P=0,F=e.width,Z=e.height,B=1,j=null,it=null,ot=new ye(0,0,F,Z),R=new ye(0,0,F,Z),q=!1,z=new Fs,G=!1,Q=!1,K=new de,st=new de,ct=new O,xt=new ye,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yt=!1;function Ut(){return U===null?B:1}let N=n;function Xt(S,V){return e.getContext(S,V)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Dl}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),N===null){let V="webgl2";if(N=Xt(V,S),N===null)throw Xt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Nt,Ot,vt,Kt,It,C,b,W,et,rt,tt,Ct,dt,_t,qt,at,bt,Dt,Ft,Mt,$t,Gt,re,k;function ut(){Nt=new eg(N),Nt.init(),Gt=new D0(N,Nt),Ot=new Zm(N,Nt,t,Gt),vt=new P0(N,Nt),Ot.reverseDepthBuffer&&d&&vt.buffers.depth.setReversed(!0),Kt=new sg(N),It=new x0,C=new L0(N,Nt,vt,It,Ot,Gt,Kt),b=new Km(_),W=new tg(_),et=new uf(N),re=new $m(N,et),rt=new ng(N,et,Kt,re),tt=new og(N,rt,et,Kt),Ft=new rg(N,Ot,C),at=new Jm(It),Ct=new g0(_,b,W,Nt,Ot,re,at),dt=new B0(_,It),_t=new _0,qt=new E0(Nt),Dt=new Ym(_,b,W,vt,tt,f,l),bt=new R0(_,tt,Ot),k=new z0(N,Kt,Ot,vt),Mt=new qm(N,Nt,Kt),$t=new ig(N,Nt,Kt),Kt.programs=Ct.programs,_.capabilities=Ot,_.extensions=Nt,_.properties=It,_.renderLists=_t,_.shadowMap=bt,_.state=vt,_.info=Kt}ut();let J=new xl(_,N);this.xr=J,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let S=Nt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Nt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(S){S!==void 0&&(B=S,this.setSize(F,Z,!1))},this.getSize=function(S){return S.set(F,Z)},this.setSize=function(S,V,X=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=S,Z=V,e.width=Math.floor(S*B),e.height=Math.floor(V*B),X===!0&&(e.style.width=S+"px",e.style.height=V+"px"),this.setViewport(0,0,S,V)},this.getDrawingBufferSize=function(S){return S.set(F*B,Z*B).floor()},this.setDrawingBufferSize=function(S,V,X){F=S,Z=V,B=X,e.width=Math.floor(S*X),e.height=Math.floor(V*X),this.setViewport(0,0,S,V)},this.getCurrentViewport=function(S){return S.copy(L)},this.getViewport=function(S){return S.copy(ot)},this.setViewport=function(S,V,X,Y){S.isVector4?ot.set(S.x,S.y,S.z,S.w):ot.set(S,V,X,Y),vt.viewport(L.copy(ot).multiplyScalar(B).round())},this.getScissor=function(S){return S.copy(R)},this.setScissor=function(S,V,X,Y){S.isVector4?R.set(S.x,S.y,S.z,S.w):R.set(S,V,X,Y),vt.scissor($.copy(R).multiplyScalar(B).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(S){vt.setScissorTest(q=S)},this.setOpaqueSort=function(S){j=S},this.setTransparentSort=function(S){it=S},this.getClearColor=function(S){return S.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(S=!0,V=!0,X=!0){let Y=0;if(S){let H=!1;if(U!==null){let lt=U.texture.format;H=lt===Vl||lt===kl||lt===zl}if(H){let lt=U.texture.type,pt=lt===kn||lt===wi||lt===Is||lt===es||lt===Ol||lt===Bl,Tt=Dt.getClearColor(),At=Dt.getClearAlpha(),Bt=Tt.r,Vt=Tt.g,Rt=Tt.b;pt?(x[0]=Bt,x[1]=Vt,x[2]=Rt,x[3]=At,N.clearBufferuiv(N.COLOR,0,x)):(g[0]=Bt,g[1]=Vt,g[2]=Rt,g[3]=At,N.clearBufferiv(N.COLOR,0,g))}else Y|=N.COLOR_BUFFER_BIT}V&&(Y|=N.DEPTH_BUFFER_BIT),X&&(Y|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),_t.dispose(),qt.dispose(),It.dispose(),b.dispose(),W.dispose(),tt.dispose(),re.dispose(),k.dispose(),Ct.dispose(),J.dispose(),J.removeEventListener("sessionstart",lc),J.removeEventListener("sessionend",cc),ui.stop()};function nt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let S=Kt.autoReset,V=bt.enabled,X=bt.autoUpdate,Y=bt.needsUpdate,H=bt.type;ut(),Kt.autoReset=S,bt.enabled=V,bt.autoUpdate=X,bt.needsUpdate=Y,bt.type=H}function ft(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function kt(S){let V=S.target;V.removeEventListener("dispose",kt),_e(V)}function _e(S){Oe(S),It.remove(S)}function Oe(S){let V=It.get(S).programs;V!==void 0&&(V.forEach(function(X){Ct.releaseProgram(X)}),S.isShaderMaterial&&Ct.releaseShaderCache(S))}this.renderBufferDirect=function(S,V,X,Y,H,lt){V===null&&(V=Lt);let pt=H.isMesh&&H.matrixWorld.determinant()<0,Tt=Bu(S,V,X,Y,H);vt.setMaterial(Y,pt);let At=X.index,Bt=1;if(Y.wireframe===!0){if(At=rt.getWireframeAttribute(X),At===void 0)return;Bt=2}let Vt=X.drawRange,Rt=X.attributes.position,jt=Vt.start*Bt,oe=(Vt.start+Vt.count)*Bt;lt!==null&&(jt=Math.max(jt,lt.start*Bt),oe=Math.min(oe,(lt.start+lt.count)*Bt)),At!==null?(jt=Math.max(jt,0),oe=Math.min(oe,At.count)):Rt!=null&&(jt=Math.max(jt,0),oe=Math.min(oe,Rt.count));let he=oe-jt;if(he<0||he===1/0)return;re.setup(H,Y,Tt,X,At);let $e,Qt=Mt;if(At!==null&&($e=et.get(At),Qt=$t,Qt.setIndex($e)),H.isMesh)Y.wireframe===!0?(vt.setLineWidth(Y.wireframeLinewidth*Ut()),Qt.setMode(N.LINES)):Qt.setMode(N.TRIANGLES);else if(H.isLine){let Pt=Y.linewidth;Pt===void 0&&(Pt=1),vt.setLineWidth(Pt*Ut()),H.isLineSegments?Qt.setMode(N.LINES):H.isLineLoop?Qt.setMode(N.LINE_LOOP):Qt.setMode(N.LINE_STRIP)}else H.isPoints?Qt.setMode(N.POINTS):H.isSprite&&Qt.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Qt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Nt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Pt=H._multiDrawStarts,Pn=H._multiDrawCounts,te=H._multiDrawCount,hn=At?et.get(At).bytesPerElement:1,Pi=It.get(Y).currentProgram.getUniforms();for(let Ke=0;Ke<te;Ke++)Pi.setValue(N,"_gl_DrawID",Ke),Qt.render(Pt[Ke]/hn,Pn[Ke])}else if(H.isInstancedMesh)Qt.renderInstances(jt,he,H.count);else if(X.isInstancedBufferGeometry){let Pt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Pn=Math.min(X.instanceCount,Pt);Qt.renderInstances(jt,he,Pn)}else Qt.render(jt,he)};function ne(S,V,X){S.transparent===!0&&S.side===qe&&S.forceSinglePass===!1?(S.side=Ve,S.needsUpdate=!0,Js(S,V,X),S.side=xn,S.needsUpdate=!0,Js(S,V,X),S.side=qe):Js(S,V,X)}this.compile=function(S,V,X=null){X===null&&(X=S),p=qt.get(X),p.init(V),v.push(p),X.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),S!==X&&S.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let Y=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let lt=H.material;if(lt)if(Array.isArray(lt))for(let pt=0;pt<lt.length;pt++){let Tt=lt[pt];ne(Tt,X,H),Y.add(Tt)}else ne(lt,X,H),Y.add(lt)}),v.pop(),p=null,Y},this.compileAsync=function(S,V,X=null){let Y=this.compile(S,V,X);return new Promise(H=>{function lt(){if(Y.forEach(function(pt){It.get(pt).currentProgram.isReady()&&Y.delete(pt)}),Y.size===0){H(S);return}setTimeout(lt,10)}Nt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let cn=null;function Cn(S){cn&&cn(S)}function lc(){ui.stop()}function cc(){ui.start()}let ui=new Yh;ui.setAnimationLoop(Cn),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(S){cn=S,J.setAnimationLoop(S),S===null?ui.stop():ui.start()},J.addEventListener("sessionstart",lc),J.addEventListener("sessionend",cc),this.render=function(S,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(V),V=J.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,V,U),p=qt.get(S,v.length),p.init(V),v.push(p),st.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),z.setFromProjectionMatrix(st),Q=this.localClippingEnabled,G=at.init(this.clippingPlanes,Q),m=_t.get(S,y.length),m.init(),y.push(m),J.enabled===!0&&J.isPresenting===!0){let lt=_.xr.getDepthSensingMesh();lt!==null&&ko(lt,V,-1/0,_.sortObjects)}ko(S,V,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(j,it),yt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,yt&&Dt.addToRenderList(m,S),this.info.render.frame++,G===!0&&at.beginShadows();let X=p.state.shadowsArray;bt.render(X,S,V),G===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,H=m.transmissive;if(p.setupLights(),V.isArrayCamera){let lt=V.cameras;if(H.length>0)for(let pt=0,Tt=lt.length;pt<Tt;pt++){let At=lt[pt];uc(Y,H,S,At)}yt&&Dt.render(S);for(let pt=0,Tt=lt.length;pt<Tt;pt++){let At=lt[pt];hc(m,S,At,At.viewport)}}else H.length>0&&uc(Y,H,S,V),yt&&Dt.render(S),hc(m,S,V);U!==null&&(C.updateMultisampleRenderTarget(U),C.updateRenderTargetMipmap(U)),S.isScene===!0&&S.onAfterRender(_,S,V),re.resetDefaultState(),w=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],G===!0&&at.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function ko(S,V,X,Y){if(S.visible===!1)return;if(S.layers.test(V.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(V);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||z.intersectsSprite(S)){Y&&xt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(st);let pt=tt.update(S),Tt=S.material;Tt.visible&&m.push(S,pt,Tt,X,xt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||z.intersectsObject(S))){let pt=tt.update(S),Tt=S.material;if(Y&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),xt.copy(S.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),xt.copy(pt.boundingSphere.center)),xt.applyMatrix4(S.matrixWorld).applyMatrix4(st)),Array.isArray(Tt)){let At=pt.groups;for(let Bt=0,Vt=At.length;Bt<Vt;Bt++){let Rt=At[Bt],jt=Tt[Rt.materialIndex];jt&&jt.visible&&m.push(S,pt,jt,X,xt.z,Rt)}}else Tt.visible&&m.push(S,pt,Tt,X,xt.z,null)}}let lt=S.children;for(let pt=0,Tt=lt.length;pt<Tt;pt++)ko(lt[pt],V,X,Y)}function hc(S,V,X,Y){let H=S.opaque,lt=S.transmissive,pt=S.transparent;p.setupLightsView(X),G===!0&&at.setGlobalState(_.clippingPlanes,X),Y&&vt.viewport(L.copy(Y)),H.length>0&&Zs(H,V,X),lt.length>0&&Zs(lt,V,X),pt.length>0&&Zs(pt,V,X),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function uc(S,V,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Vn(1,1,{generateMipmaps:!0,type:Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float")?Hs:kn,minFilter:Si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));let lt=p.state.transmissionRenderTarget[Y.id],pt=Y.viewport||L;lt.setSize(pt.z,pt.w);let Tt=_.getRenderTarget();_.setRenderTarget(lt),_.getClearColor(D),P=_.getClearAlpha(),P<1&&_.setClearColor(16777215,.5),_.clear(),yt&&Dt.render(X);let At=_.toneMapping;_.toneMapping=ii;let Bt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),G===!0&&at.setGlobalState(_.clippingPlanes,Y),Zs(S,X,Y),C.updateMultisampleRenderTarget(lt),C.updateRenderTargetMipmap(lt),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let Rt=0,jt=V.length;Rt<jt;Rt++){let oe=V[Rt],he=oe.object,$e=oe.geometry,Qt=oe.material,Pt=oe.group;if(Qt.side===qe&&he.layers.test(Y.layers)){let Pn=Qt.side;Qt.side=Ve,Qt.needsUpdate=!0,dc(he,X,Y,$e,Qt,Pt),Qt.side=Pn,Qt.needsUpdate=!0,Vt=!0}}Vt===!0&&(C.updateMultisampleRenderTarget(lt),C.updateRenderTargetMipmap(lt))}_.setRenderTarget(Tt),_.setClearColor(D,P),Bt!==void 0&&(Y.viewport=Bt),_.toneMapping=At}function Zs(S,V,X){let Y=V.isScene===!0?V.overrideMaterial:null;for(let H=0,lt=S.length;H<lt;H++){let pt=S[H],Tt=pt.object,At=pt.geometry,Bt=Y===null?pt.material:Y,Vt=pt.group;Tt.layers.test(X.layers)&&dc(Tt,V,X,At,Bt,Vt)}}function dc(S,V,X,Y,H,lt){S.onBeforeRender(_,V,X,Y,H,lt),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(_,V,X,Y,S,lt),H.transparent===!0&&H.side===qe&&H.forceSinglePass===!1?(H.side=Ve,H.needsUpdate=!0,_.renderBufferDirect(X,V,Y,H,S,lt),H.side=xn,H.needsUpdate=!0,_.renderBufferDirect(X,V,Y,H,S,lt),H.side=qe):_.renderBufferDirect(X,V,Y,H,S,lt),S.onAfterRender(_,V,X,Y,H,lt)}function Js(S,V,X){V.isScene!==!0&&(V=Lt);let Y=It.get(S),H=p.state.lights,lt=p.state.shadowsArray,pt=H.state.version,Tt=Ct.getParameters(S,H.state,lt,V,X),At=Ct.getProgramCacheKey(Tt),Bt=Y.programs;Y.environment=S.isMeshStandardMaterial?V.environment:null,Y.fog=V.fog,Y.envMap=(S.isMeshStandardMaterial?W:b).get(S.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&S.envMap===null?V.environmentRotation:S.envMapRotation,Bt===void 0&&(S.addEventListener("dispose",kt),Bt=new Map,Y.programs=Bt);let Vt=Bt.get(At);if(Vt!==void 0){if(Y.currentProgram===Vt&&Y.lightsStateVersion===pt)return pc(S,Tt),Vt}else Tt.uniforms=Ct.getUniforms(S),S.onBeforeCompile(Tt,_),Vt=Ct.acquireProgram(Tt,At),Bt.set(At,Vt),Y.uniforms=Tt.uniforms;let Rt=Y.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Rt.clippingPlanes=at.uniform),pc(S,Tt),Y.needsLights=ku(S),Y.lightsStateVersion=pt,Y.needsLights&&(Rt.ambientLightColor.value=H.state.ambient,Rt.lightProbe.value=H.state.probe,Rt.directionalLights.value=H.state.directional,Rt.directionalLightShadows.value=H.state.directionalShadow,Rt.spotLights.value=H.state.spot,Rt.spotLightShadows.value=H.state.spotShadow,Rt.rectAreaLights.value=H.state.rectArea,Rt.ltc_1.value=H.state.rectAreaLTC1,Rt.ltc_2.value=H.state.rectAreaLTC2,Rt.pointLights.value=H.state.point,Rt.pointLightShadows.value=H.state.pointShadow,Rt.hemisphereLights.value=H.state.hemi,Rt.directionalShadowMap.value=H.state.directionalShadowMap,Rt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Rt.spotShadowMap.value=H.state.spotShadowMap,Rt.spotLightMatrix.value=H.state.spotLightMatrix,Rt.spotLightMap.value=H.state.spotLightMap,Rt.pointShadowMap.value=H.state.pointShadowMap,Rt.pointShadowMatrix.value=H.state.pointShadowMatrix),Y.currentProgram=Vt,Y.uniformsList=null,Vt}function fc(S){if(S.uniformsList===null){let V=S.currentProgram.getUniforms();S.uniformsList=Ki.seqWithValue(V.seq,S.uniforms)}return S.uniformsList}function pc(S,V){let X=It.get(S);X.outputColorSpace=V.outputColorSpace,X.batching=V.batching,X.batchingColor=V.batchingColor,X.instancing=V.instancing,X.instancingColor=V.instancingColor,X.instancingMorph=V.instancingMorph,X.skinning=V.skinning,X.morphTargets=V.morphTargets,X.morphNormals=V.morphNormals,X.morphColors=V.morphColors,X.morphTargetsCount=V.morphTargetsCount,X.numClippingPlanes=V.numClippingPlanes,X.numIntersection=V.numClipIntersection,X.vertexAlphas=V.vertexAlphas,X.vertexTangents=V.vertexTangents,X.toneMapping=V.toneMapping}function Bu(S,V,X,Y,H){V.isScene!==!0&&(V=Lt),C.resetTextureUnits();let lt=V.fog,pt=Y.isMeshStandardMaterial?V.environment:null,Tt=U===null?_.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ls,At=(Y.isMeshStandardMaterial?W:b).get(Y.envMap||pt),Bt=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Vt=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Rt=!!X.morphAttributes.position,jt=!!X.morphAttributes.normal,oe=!!X.morphAttributes.color,he=ii;Y.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(he=_.toneMapping);let $e=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Qt=$e!==void 0?$e.length:0,Pt=It.get(Y),Pn=p.state.lights;if(G===!0&&(Q===!0||S!==M)){let en=S===M&&Y.id===w;at.setState(Y,S,en)}let te=!1;Y.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==Pn.state.version||Pt.outputColorSpace!==Tt||H.isBatchedMesh&&Pt.batching===!1||!H.isBatchedMesh&&Pt.batching===!0||H.isBatchedMesh&&Pt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Pt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Pt.instancing===!1||!H.isInstancedMesh&&Pt.instancing===!0||H.isSkinnedMesh&&Pt.skinning===!1||!H.isSkinnedMesh&&Pt.skinning===!0||H.isInstancedMesh&&Pt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Pt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Pt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Pt.instancingMorph===!1&&H.morphTexture!==null||Pt.envMap!==At||Y.fog===!0&&Pt.fog!==lt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==at.numPlanes||Pt.numIntersection!==at.numIntersection)||Pt.vertexAlphas!==Bt||Pt.vertexTangents!==Vt||Pt.morphTargets!==Rt||Pt.morphNormals!==jt||Pt.morphColors!==oe||Pt.toneMapping!==he||Pt.morphTargetsCount!==Qt)&&(te=!0):(te=!0,Pt.__version=Y.version);let hn=Pt.currentProgram;te===!0&&(hn=Js(Y,V,H));let Pi=!1,Ke=!1,vs=!1,ue=hn.getUniforms(),bn=Pt.uniforms;if(vt.useProgram(hn.program)&&(Pi=!0,Ke=!0,vs=!0),Y.id!==w&&(w=Y.id,Ke=!0),Pi||M!==S){vt.buffers.depth.getReversed()?(K.copy(S.projectionMatrix),Wd(K),Xd(K),ue.setValue(N,"projectionMatrix",K)):ue.setValue(N,"projectionMatrix",S.projectionMatrix),ue.setValue(N,"viewMatrix",S.matrixWorldInverse);let $n=ue.map.cameraPosition;$n!==void 0&&$n.setValue(N,ct.setFromMatrixPosition(S.matrixWorld)),Ot.logarithmicDepthBuffer&&ue.setValue(N,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ue.setValue(N,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,Ke=!0,vs=!0)}if(H.isSkinnedMesh){ue.setOptional(N,H,"bindMatrix"),ue.setOptional(N,H,"bindMatrixInverse");let en=H.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),ue.setValue(N,"boneTexture",en.boneTexture,C))}H.isBatchedMesh&&(ue.setOptional(N,H,"batchingTexture"),ue.setValue(N,"batchingTexture",H._matricesTexture,C),ue.setOptional(N,H,"batchingIdTexture"),ue.setValue(N,"batchingIdTexture",H._indirectTexture,C),ue.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null&&ue.setValue(N,"batchingColorTexture",H._colorsTexture,C));let _s=X.morphAttributes;if((_s.position!==void 0||_s.normal!==void 0||_s.color!==void 0)&&Ft.update(H,X,hn),(Ke||Pt.receiveShadow!==H.receiveShadow)&&(Pt.receiveShadow=H.receiveShadow,ue.setValue(N,"receiveShadow",H.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(bn.envMap.value=At,bn.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&V.environment!==null&&(bn.envMapIntensity.value=V.environmentIntensity),Ke&&(ue.setValue(N,"toneMappingExposure",_.toneMappingExposure),Pt.needsLights&&zu(bn,vs),lt&&Y.fog===!0&&dt.refreshFogUniforms(bn,lt),dt.refreshMaterialUniforms(bn,Y,B,Z,p.state.transmissionRenderTarget[S.id]),Ki.upload(N,fc(Pt),bn,C)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ki.upload(N,fc(Pt),bn,C),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ue.setValue(N,"center",H.center),ue.setValue(N,"modelViewMatrix",H.modelViewMatrix),ue.setValue(N,"normalMatrix",H.normalMatrix),ue.setValue(N,"modelMatrix",H.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let en=Y.uniformsGroups;for(let $n=0,qn=en.length;$n<qn;$n++){let mc=en[$n];k.update(mc,hn),k.bind(mc,hn)}}return hn}function zu(S,V){S.ambientLightColor.needsUpdate=V,S.lightProbe.needsUpdate=V,S.directionalLights.needsUpdate=V,S.directionalLightShadows.needsUpdate=V,S.pointLights.needsUpdate=V,S.pointLightShadows.needsUpdate=V,S.spotLights.needsUpdate=V,S.spotLightShadows.needsUpdate=V,S.rectAreaLights.needsUpdate=V,S.hemisphereLights.needsUpdate=V}function ku(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(S,V,X){It.get(S.texture).__webglTexture=V,It.get(S.depthTexture).__webglTexture=X;let Y=It.get(S);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=X===void 0,Y.__autoAllocateDepthBuffer||Nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,V){let X=It.get(S);X.__webglFramebuffer=V,X.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(S,V=0,X=0){U=S,T=V,A=X;let Y=!0,H=null,lt=!1,pt=!1;if(S){let At=It.get(S);if(At.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(N.FRAMEBUFFER,null),Y=!1;else if(At.__webglFramebuffer===void 0)C.setupRenderTarget(S);else if(At.__hasExternalTextures)C.rebindTextures(S,It.get(S.texture).__webglTexture,It.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Rt=S.depthTexture;if(At.__boundDepthTexture!==Rt){if(Rt!==null&&It.has(Rt)&&(S.width!==Rt.image.width||S.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(S)}}let Bt=S.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(pt=!0);let Vt=It.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Vt[V])?H=Vt[V][X]:H=Vt[V],lt=!0):S.samples>0&&C.useMultisampledRTT(S)===!1?H=It.get(S).__webglMultisampledFramebuffer:Array.isArray(Vt)?H=Vt[X]:H=Vt,L.copy(S.viewport),$.copy(S.scissor),E=S.scissorTest}else L.copy(ot).multiplyScalar(B).floor(),$.copy(R).multiplyScalar(B).floor(),E=q;if(vt.bindFramebuffer(N.FRAMEBUFFER,H)&&Y&&vt.drawBuffers(S,H),vt.viewport(L),vt.scissor($),vt.setScissorTest(E),lt){let At=It.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+V,At.__webglTexture,X)}else if(pt){let At=It.get(S.texture),Bt=V||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,At.__webglTexture,X||0,Bt)}w=-1},this.readRenderTargetPixels=function(S,V,X,Y,H,lt,pt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=It.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&pt!==void 0&&(Tt=Tt[pt]),Tt){vt.bindFramebuffer(N.FRAMEBUFFER,Tt);try{let At=S.texture,Bt=At.format,Vt=At.type;if(!Ot.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ot.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=S.width-Y&&X>=0&&X<=S.height-H&&N.readPixels(V,X,Y,H,Gt.convert(Bt),Gt.convert(Vt),lt)}finally{let At=U!==null?It.get(U).__webglFramebuffer:null;vt.bindFramebuffer(N.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(S,V,X,Y,H,lt,pt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=It.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&pt!==void 0&&(Tt=Tt[pt]),Tt){let At=S.texture,Bt=At.format,Vt=At.type;if(!Ot.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ot.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=S.width-Y&&X>=0&&X<=S.height-H){vt.bindFramebuffer(N.FRAMEBUFFER,Tt);let Rt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Rt),N.bufferData(N.PIXEL_PACK_BUFFER,lt.byteLength,N.STREAM_READ),N.readPixels(V,X,Y,H,Gt.convert(Bt),Gt.convert(Vt),0);let jt=U!==null?It.get(U).__webglFramebuffer:null;vt.bindFramebuffer(N.FRAMEBUFFER,jt);let oe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Gd(N,oe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Rt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,lt),N.deleteBuffer(Rt),N.deleteSync(oe),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,V=null,X=0){S.isTexture!==!0&&(Es("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,S=arguments[1]);let Y=Math.pow(2,-X),H=Math.floor(S.image.width*Y),lt=Math.floor(S.image.height*Y),pt=V!==null?V.x:0,Tt=V!==null?V.y:0;C.setTexture2D(S,0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,pt,Tt,H,lt),vt.unbindTexture()},this.copyTextureToTexture=function(S,V,X=null,Y=null,H=0){S.isTexture!==!0&&(Es("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,S=arguments[1],V=arguments[2],H=arguments[3]||0,X=null);let lt,pt,Tt,At,Bt,Vt,Rt,jt,oe,he=S.isCompressedTexture?S.mipmaps[H]:S.image;X!==null?(lt=X.max.x-X.min.x,pt=X.max.y-X.min.y,Tt=X.isBox3?X.max.z-X.min.z:1,At=X.min.x,Bt=X.min.y,Vt=X.isBox3?X.min.z:0):(lt=he.width,pt=he.height,Tt=he.depth||1,At=0,Bt=0,Vt=0),Y!==null?(Rt=Y.x,jt=Y.y,oe=Y.z):(Rt=0,jt=0,oe=0);let $e=Gt.convert(V.format),Qt=Gt.convert(V.type),Pt;V.isData3DTexture?(C.setTexture3D(V,0),Pt=N.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(C.setTexture2DArray(V,0),Pt=N.TEXTURE_2D_ARRAY):(C.setTexture2D(V,0),Pt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,V.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,V.unpackAlignment);let Pn=N.getParameter(N.UNPACK_ROW_LENGTH),te=N.getParameter(N.UNPACK_IMAGE_HEIGHT),hn=N.getParameter(N.UNPACK_SKIP_PIXELS),Pi=N.getParameter(N.UNPACK_SKIP_ROWS),Ke=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,he.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,he.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,At),N.pixelStorei(N.UNPACK_SKIP_ROWS,Bt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Vt);let vs=S.isDataArrayTexture||S.isData3DTexture,ue=V.isDataArrayTexture||V.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let bn=It.get(S),_s=It.get(V),en=It.get(bn.__renderTarget),$n=It.get(_s.__renderTarget);vt.bindFramebuffer(N.READ_FRAMEBUFFER,en.__webglFramebuffer),vt.bindFramebuffer(N.DRAW_FRAMEBUFFER,$n.__webglFramebuffer);for(let qn=0;qn<Tt;qn++)vs&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,It.get(S).__webglTexture,H,Vt+qn),S.isDepthTexture?(ue&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,It.get(V).__webglTexture,H,oe+qn),N.blitFramebuffer(At,Bt,lt,pt,Rt,jt,lt,pt,N.DEPTH_BUFFER_BIT,N.NEAREST)):ue?N.copyTexSubImage3D(Pt,H,Rt,jt,oe+qn,At,Bt,lt,pt):N.copyTexSubImage2D(Pt,H,Rt,jt,oe+qn,At,Bt,lt,pt);vt.bindFramebuffer(N.READ_FRAMEBUFFER,null),vt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ue?S.isDataTexture||S.isData3DTexture?N.texSubImage3D(Pt,H,Rt,jt,oe,lt,pt,Tt,$e,Qt,he.data):V.isCompressedArrayTexture?N.compressedTexSubImage3D(Pt,H,Rt,jt,oe,lt,pt,Tt,$e,he.data):N.texSubImage3D(Pt,H,Rt,jt,oe,lt,pt,Tt,$e,Qt,he):S.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,H,Rt,jt,lt,pt,$e,Qt,he.data):S.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,H,Rt,jt,he.width,he.height,$e,he.data):N.texSubImage2D(N.TEXTURE_2D,H,Rt,jt,lt,pt,$e,Qt,he);N.pixelStorei(N.UNPACK_ROW_LENGTH,Pn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,te),N.pixelStorei(N.UNPACK_SKIP_PIXELS,hn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Pi),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ke),H===0&&V.generateMipmaps&&N.generateMipmap(Pt),vt.unbindTexture()},this.copyTextureToTexture3D=function(S,V,X=null,Y=null,H=0){return S.isTexture!==!0&&(Es("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Y=arguments[1]||null,S=arguments[2],V=arguments[3],H=arguments[4]||0),Es('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,V,X,Y,H)},this.initRenderTarget=function(S){It.get(S).__webglFramebuffer===void 0&&C.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?C.setTextureCube(S,0):S.isData3DTexture?C.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?C.setTexture2DArray(S,0):C.setTexture2D(S,0),vt.unbindTexture()},this.resetState=function(){T=0,A=0,U=null,vt.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}};var kr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new zt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vr=class extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var rn=class extends Gn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Hr=new O,Gr=new O,xh=new de,ws=new Ds,vr=new ri,ma=new O,vh=new O,Os=class extends De{constructor(t=new ae,e=new rn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Hr.fromBufferAttribute(e,s-1),Gr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Hr.distanceTo(Gr);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(s),vr.radius+=r,t.ray.intersectsSphere(vr)===!1)return;xh.copy(s).invert(),ws.copy(t.ray).applyMatrix4(xh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let g=f,m=x-1;g<m;g+=c){let p=u.getX(g),y=u.getX(g+1),v=_r(this,t,ws,l,p,y);v&&e.push(v)}if(this.isLineLoop){let g=u.getX(x-1),m=u.getX(f),p=_r(this,t,ws,l,g,m);p&&e.push(p)}}else{let f=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let g=f,m=x-1;g<m;g+=c){let p=_r(this,t,ws,l,g,g+1);p&&e.push(p)}if(this.isLineLoop){let g=_r(this,t,ws,l,x-1,f);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _r(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(Hr.fromBufferAttribute(o,s),Gr.fromBufferAttribute(o,r),e.distanceSqToSegment(Hr,Gr,ma,vh)>n)return;ma.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ma);if(!(l<t.near||l>t.far))return{distance:l,point:vh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var _h=new O,yh=new O,Wn=class extends Os{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)_h.fromBufferAttribute(e,s),yh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+_h.distanceTo(yh);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Wr=class extends tn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var k0={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Kh(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,h,d,f;if(n&&(r=X0(i,t,r,e)),i.length>80*e){a=c=i[0],l=u=i[1];for(let x=e;x<s;x+=e)h=i[x],d=i[x+1],h<a&&(a=h),d<l&&(l=d),h>c&&(c=h),d>u&&(u=d);f=Math.max(c-a,u-l),f=f!==0?32767/f:0}return Bs(r,o,e,a,l,f,0),o}};function Kh(i,t,e,n,s){let r,o;if(s===nx(i,t,e,n)>0)for(r=t;r<e;r+=n)o=bh(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=bh(r,i[r],i[r+1],o);return o&&to(o,o.next)&&(ks(o),o=o.next),o}function Ei(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(to(e,e.next)||xe(e.prev,e,e.next)===0)){if(ks(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Bs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&J0(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?H0(i,n,s,r):V0(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),ks(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=G0(Ei(i),t,e),Bs(i,t,e,n,s,r,2)):o===2&&W0(i,t,e,n,s,r):Bs(Ei(i),t,e,n,s,r,1);break}}}function V0(i){let t=i.prev,e=i,n=i.next;if(xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=s<r?s<o?s:o:r<o?r:o,h=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,x=n.next;for(;x!==t;){if(x.x>=u&&x.x<=d&&x.y>=h&&x.y<=f&&$i(s,a,r,l,o,c,x.x,x.y)&&xe(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function H0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(xe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,x=u<h?u<d?u:d:h<d?h:d,g=a>l?a>c?a:c:l>c?l:c,m=u>h?u>d?u:d:h>d?h:d,p=vl(f,x,t,e,n),y=vl(g,m,t,e,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=p&&_&&_.z<=y;){if(v.x>=f&&v.x<=g&&v.y>=x&&v.y<=m&&v!==s&&v!==o&&$i(a,u,l,h,c,d,v.x,v.y)&&xe(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=g&&_.y>=x&&_.y<=m&&_!==s&&_!==o&&$i(a,u,l,h,c,d,_.x,_.y)&&xe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=g&&v.y>=x&&v.y<=m&&v!==s&&v!==o&&$i(a,u,l,h,c,d,v.x,v.y)&&xe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=g&&_.y>=x&&_.y<=m&&_!==s&&_!==o&&$i(a,u,l,h,c,d,_.x,_.y)&&xe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function G0(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!to(s,r)&&jh(s,n,n.next,r)&&zs(s,r)&&zs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ks(n),ks(n.next),n=i=r),n=n.next}while(n!==i);return Ei(n)}function W0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Q0(o,a)){let l=Qh(o,a);o=Ei(o,o.next),l=Ei(l,l.next),Bs(o,t,e,n,s,r,0),Bs(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function X0(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Kh(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(j0(c));for(s.sort(Y0),r=0;r<s.length;r++)e=$0(s[r],e);return e}function Y0(i,t){return i.x-t.x}function $0(i,t){let e=q0(i,t);if(!e)return t;let n=Qh(e,i);return Ei(n,n.next),Ei(e,e.next)}function q0(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,u=1/0,h;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&$i(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),zs(e,i)&&(h<u||h===u&&(e.x>s.x||e.x===s.x&&Z0(s,e)))&&(s=e,u=h)),e=e.next;while(e!==a);return s}function Z0(i,t){return xe(i.prev,i,t.prev)<0&&xe(t.next,i,i.next)<0}function J0(i,t,e,n){let s=i;do s.z===0&&(s.z=vl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,K0(s)}function K0(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function vl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function j0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function $i(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Q0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!tx(i,t)&&(zs(i,t)&&zs(t,i)&&ex(i,t)&&(xe(i.prev,i,t.prev)||xe(i,t.prev,t))||to(i,t)&&xe(i.prev,i,i.next)>0&&xe(t.prev,t,t.next)>0)}function xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function to(i,t){return i.x===t.x&&i.y===t.y}function jh(i,t,e,n){let s=br(xe(i,t,e)),r=br(xe(i,t,n)),o=br(xe(e,n,i)),a=br(xe(e,n,t));return!!(s!==r&&o!==a||s===0&&yr(i,e,t)||r===0&&yr(i,n,t)||o===0&&yr(e,i,n)||a===0&&yr(e,t,n))}function yr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function br(i){return i>0?1:i<0?-1:0}function tx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&jh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function zs(i,t){return xe(i.prev,i,i.next)<0?xe(i,t,i.next)>=0&&xe(i,i.prev,t)>=0:xe(i,t,i.prev)<0||xe(i,i.next,t)<0}function ex(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Qh(i,t){let e=new _l(i.i,i.x,i.y),n=new _l(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function bh(i,t,e,n){let s=new _l(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ks(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function _l(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function nx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Vs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Mh(t),Sh(n,t);let o=t.length;e.forEach(Mh);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Sh(n,e[l]);let a=k0.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Mh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Sh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Xr=class extends Gn{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new zt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var Ti=class extends Gn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vh,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Yr=class extends rn{static get type(){return"LineDashedMaterial"}constructor(t){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Mr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ix(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var os=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yl=class extends os{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yc,endingEnd:yc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case bc:r=t,a=2*e-n;break;case Mc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case bc:o=t,l=2*n-e;break;case Mc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-e)/(s-e),g=x*x,m=g*x,p=-d*m+2*d*g-d*x,y=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*x+1,v=(-1-f)*m+(1.5+f)*g+.5*x,_=f*m-f*g;for(let I=0;I!==a;++I)r[I]=p*o[u+I]+y*o[c+I]+v*o[l+I]+_*o[h+I];return r}},bl=class extends os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},Ml=class extends os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_n=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Mr(e,this.TimeBufferType),this.values=Mr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Mr(t.times,Array),values:Mr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Rr:e=this.InterpolantFactoryMethodDiscrete;break;case el:e=this.InterpolantFactoryMethodLinear;break;case Ho:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return el;case this.InterpolantFactoryMethodSmooth:return Ho}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&ix(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ho,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let x=0;x!==n;++x){let g=e[h+x];if(g!==e[d+x]||g!==e[f+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=el;var Ai=class extends _n{constructor(t,e,n){super(t,e,n)}};Ai.prototype.ValueTypeName="bool";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=Rr;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends _n{};Sl.prototype.ValueTypeName="color";var wl=class extends _n{};wl.prototype.ValueTypeName="number";var El=class extends os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)vn.slerpFlat(r,0,o,c-a,o,c,l);return r}},$r=class extends _n{InterpolantFactoryMethodLinear(t){return new El(this.times,this.values,this.getValueSize(),t)}};$r.prototype.ValueTypeName="quaternion";$r.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends _n{constructor(t,e,n){super(t,e,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Rr;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends _n{};Tl.prototype.ValueTypeName="vector";var Al=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],x=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return x}return null}}},sx=new Al,Rl=class{constructor(t){this.manager=t!==void 0?t:sx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Rl.DEFAULT_MATERIAL_NAME="__DEFAULT";var qr=class extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Zr=class extends qr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ga=new de,wh=new O,Eh=new O,Cl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Yt(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fs,this._frameExtents=new Yt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;wh.setFromMatrixPosition(t.matrixWorld),e.position.copy(wh),Eh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Eh),e.updateMatrixWorld(),ga.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ga),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ga)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Pl=class extends Cl{constructor(){super(new rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jr=class extends qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new Pl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Wl="\\[\\]\\.:\\/",rx=new RegExp("["+Wl+"]","g"),Xl="[^"+Wl+"]",ox="[^"+Wl.replace("\\.","")+"]",ax=/((?:WC+[\/:])*)/.source.replace("WC",Xl),lx=/(WCOD+)?/.source.replace("WCOD",ox),cx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xl),hx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xl),ux=new RegExp("^"+ax+lx+cx+hx+"$"),dx=["material","materials","bones","map"],Il=class{constructor(t,e,n){let s=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(rx,"")}static parseTrackName(t){let e=ux.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);dx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=Il;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ux=new Float32Array(1);var Th=new de,as=class{constructor(t,e,n=0,s=1/0){this.ray=new Ds(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Us,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Th.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Th),this}intersectObject(t,e=!0,n=[]){return Ll(t,this,n,e),n.sort(Ah),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ll(t[s],this,n,e);return n.sort(Ah),n}};function Ah(i,t){return i.distance-t.distance}function Ll(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ll(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Dl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Dl);var tu=i=>{let t,e=new Set,n=(c,u)=>{let h=typeof c=="function"?c(t):c;if(!Object.is(h,t)){let d=t;t=u??(typeof h!="object"||h===null)?h:Object.assign({},t,h),e.forEach(f=>f(t,d))}},s=()=>t,a={setState:n,getState:s,getInitialState:()=>l,subscribe:c=>(e.add(c),()=>e.delete(c))},l=t=i(n,s,a);return a},eu=i=>i?tu(i):tu;var nu=()=>eu()(i=>({projection:"perspective",view:"persp",activeTool:"select",units:"m",cursor:null,message:"",vcbLabel:"",vcbValue:"",selection:{faces:[],edges:[]},canUndo:!1,canRedo:!1,undoLabel:"",redoLabel:"",stats:{faces:0,edges:0},paintColor:"#c9a27a",set:t=>i(t)}));var wt=(i,t)=>[i[0]+t[0],i[1]+t[1],i[2]+t[2]],gt=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],Et=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],St=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],on=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],an=i=>Math.hypot(i[0],i[1],i[2]),ee=(i,t)=>an(gt(i,t)),pe=i=>{let t=an(i)||1;return[i[0]/t,i[1]/t,i[2]/t]},Xn=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e];function yn(i){let t=0,e=0,n=0;for(let s=0;s<i.length;s++){let r=i[s],o=i[(s+1)%i.length];t+=(r[1]-o[1])*(r[2]+o[2]),e+=(r[2]-o[2])*(r[0]+o[0]),n+=(r[0]-o[0])*(r[1]+o[1])}return[t,e,n]}function Ie(i){let t=pe(i),e=Math.abs(t[2])>.999?[1,0,0]:pe(on([0,0,1],t));Math.abs(t[2])>.999&&t[2]<0&&(e=[1,0,0]);let n=pe(on(t,e));return[e,n]}var Ze=(i,t,e,n)=>{let s=gt(i,t);return[St(s,e),St(s,n)]};function Ee(i,t){let e=!1;for(let n=0,s=t.length-1;n<t.length;s=n++){let r=t[n],o=t[s];r[1]>i[1]!=o[1]>i[1]&&i[0]<(o[0]-r[0])*(i[1]-r[1])/(o[1]-r[1])+r[0]&&(e=!e)}return e}function Yl(i,t,e,n){let s=(u,h,d)=>(h[0]-u[0])*(d[1]-u[1])-(h[1]-u[1])*(d[0]-u[0]),r=s(i,t,e),o=s(i,t,n),a=s(e,n,i),l=s(e,n,t),c=1e-9;return(r>c&&o<-c||r<-c&&o>c)&&(a>c&&l<-c||a<-c&&l>c)}function ln(i,t,e,n){let s=gt(i,e),r=St(t,t),o=St(t,n),a=St(n,n),l=St(t,s),c=St(n,s),u=r*a-o*o;return u<1e-12?[NaN,NaN]:[(o*c-a*l)/u,(r*c-o*l)/u]}var eo=1e-4,fx=.1,iu=.04,Gs=.12,su=.02,$l="#fdfcfa",ru="#3a3d42",px="#8fb4cc",mx="#7a4a2b",no="#8f5a36",gx="#d9d4cb",xx="#dcd7cc",vx="#f6f3ec",ou=.06,ql="#a9cfe3",be=(i,t)=>i[(t+i.length)%i.length],oi=class{constructor(){this.verts=new Map;this.edges=new Map;this.faces=new Map;this.openings=new Map;this.items=new Map;this.solo=new Set;this.adj=new Map;this.grid=new Map;this.nextId=1;this.version=0}key(t){let e=n=>Math.round(n/eo);return e(t[0])+","+e(t[1])+","+e(t[2])}p(t){return this.verts.get(t)}findVertex(t){return this.grid.get(this.key(t))}addVertex(t){let e=this.key(t),n=this.grid.get(e);if(n!==void 0)return n;let s=this.nextId++;return this.verts.set(s,[t[0],t[1],t[2]]),this.grid.set(e,s),this.adj.set(s,new Set),s}moveVertex(t,e){let n=this.verts.get(t);this.grid.get(this.key(n))===t&&this.grid.delete(this.key(n)),this.verts.set(t,[e[0],e[1],e[2]]),this.solo.has(t)||this.grid.set(this.key(e),t)}edgeBetween(t,e){for(let n of this.adj.get(t)||[]){let[s,r]=this.edges.get(n);if(s===t&&r===e||s===e&&r===t)return n}}addEdge(t,e){if(t===e)return-1;let n=this.edgeBetween(t,e);if(n!==void 0)return n;let s=this.nextId++;return this.edges.set(s,[t,e]),this.adj.get(t).add(s),this.adj.get(e).add(s),s}dropEdge(t){let e=this.edges.get(t);e&&(this.edges.delete(t),this.adj.get(e[0])?.delete(t),this.adj.get(e[1])?.delete(t))}neighbors(t){return[...this.adj.get(t)||[]].map(e=>{let[n,s]=this.edges.get(e);return n===t?s:n})}degree(t){return this.adj.get(t)?.size||0}usedByFace(t){for(let e of this.faces.values())for(let n of this.rings(e))if(n.includes(t))return!0;return!1}dropVertexIfOrphan(t){if(this.degree(t)===0&&!this.usedByFace(t)){let e=this.verts.get(t);e&&this.grid.get(this.key(e))===t&&this.grid.delete(this.key(e)),this.verts.delete(t),this.adj.delete(t),this.solo.delete(t)}}rings(t){return[t.loop,...t.holes]}ringHas(t,e,n){for(let s=0;s<t.length;s++){let r=t[s],o=be(t,s+1);if(r===e&&o===n||r===n&&o===e)return!0}return!1}facesOfEdge(t){let[e,n]=this.edges.get(t);return[...this.faces.values()].filter(s=>this.rings(s).some(r=>this.ringHas(r,e,n)))}normal(t){return pe(yn(t.loop.map(e=>this.p(e))))}area(t){let e=an(yn(t.loop.map(n=>this.p(n))))/2;for(let n of t.holes)e-=an(yn(n.map(s=>this.p(s))))/2;return e}addFace(t,e=[],n){let s={id:this.nextId++,loop:t,holes:e,color:n};for(let r of this.rings(s))for(let o=0;o<r.length;o++)this.addEdge(r[o],be(r,o+1));return this.faces.set(s.id,s),s}poly2(t,e){let n=this.normal(t),[s,r]=Ie(n),o=this.p(t.loop[0]);return e.map(a=>Ze(this.p(a),o,s,r))}insideFace(t,e){let n=this.normal(t),s=this.p(t.loop[0]);if(Math.abs(St(gt(e,s),n))>.001)return!1;let[r,o]=Ie(n),a=Ze(e,s,r,o);return Ee(a,t.loop.map(l=>Ze(this.p(l),s,r,o)))?!t.holes.some(l=>Ee(a,l.map(c=>Ze(this.p(c),s,r,o)))):!1}coplanar(t,e){let n=this.normal(t),s=this.normal(e);return Math.abs(Math.abs(St(n,s))-1)<1e-4&&Math.abs(St(gt(this.p(e.loop[0]),this.p(t.loop[0])),n))<.001}insertPoint(t){let e=this.findVertex(t);if(e!==void 0)return e;for(let[n,[s,r]]of this.edges){if(this.solo.has(s))continue;let o=this.p(s),a=this.p(r),l=gt(a,o),c=St(l,l);if(c<1e-12)continue;let u=St(gt(t,o),l)/c;if(!(u<=1e-6||u>=1-1e-6)&&ee(wt(o,Et(l,u)),t)<eo)return this.splitEdge(n,t)}return this.addVertex(t)}splitEdge(t,e){let[n,s]=this.edges.get(t),r=this.addVertex(e);if(r===n||r===s)return r;for(let o of this.faces.values())for(let a of this.rings(o))for(let l=0;l<a.length;l++){let c=a[l],u=be(a,l+1);if(c===n&&u===s||c===s&&u===n){a.splice(l+1,0,r);break}}return this.dropEdge(t),this.addEdge(n,r),this.addEdge(r,s),r}drawSegment(t,e){let n=this.insertPoint(t),s=this.insertPoint(e);if(n===s)return[];let r=this.p(n),o=this.p(s),a=gt(o,r),l=St(a,a),c=[];for(let[f,x]of this.verts){if(f===n||f===s||this.solo.has(f))continue;let g=St(gt(x,r),a)/l;g>1e-6&&g<1-1e-6&&ee(wt(r,Et(a,g)),x)<eo&&c.push({t:g,v:f})}for(let[f,[x,g]]of this.edges){if(x===n||x===s||g===n||g===s||this.solo.has(x))continue;let m=this.p(x),p=gt(this.p(g),m),[y,v]=ln(r,a,m,p);if(!(y>1e-6&&y<1-1e-6&&v>1e-6&&v<1-1e-6))continue;let _=wt(r,Et(a,y)),I=wt(m,Et(p,v));ee(_,I)<eo&&c.push({t:y,e:f,p:_})}c.sort((f,x)=>f.t-x.t);let u=[],h=n;for(let f of c){let x=f.v??(this.edges.has(f.e)?this.splitEdge(f.e,f.p):this.insertPoint(f.p)),g=this.link(h,x);g>=0&&u.push(g),h=x}let d=this.link(h,s);return d>=0&&u.push(d),this.version++,u}link(t,e){if(t===e)return-1;let n=this.edgeBetween(t,e);if(n!==void 0)return n;if(this.inOpening(Xn(this.p(t),this.p(e),.5)))return-1;let s=this.addEdge(t,e);return this.afterEdge(t,e),s}inOpening(t){for(let e of this.openings.values()){let n=e.ring.map(a=>this.p(a)),s=pe(yn(n));if(Math.abs(St(gt(t,n[0]),s))>.001)continue;let[r,o]=Ie(s);if(Ee(Ze(t,n[0],r,o),n.map(a=>Ze(a,n[0],r,o))))return!0}return!1}afterEdge(t,e){let n=this.p(t),s=this.p(e),r=Xn(n,s,.5);for(let l of[...this.faces.values()]){let c=l.loop.indexOf(t),u=l.loop.indexOf(e);if(c<0||u<0||!this.insideFace(l,r))continue;let h=l.loop,d=[],f=[];for(let m=c;d.push(h[m]),m!==u;m=(m+1)%h.length);for(let m=u;f.push(h[m]),m!==c;m=(m+1)%h.length);if(d.length<3||f.length<3)continue;this.faces.delete(l.id);let x=this.addFace(d,[],l.color),g=this.addFace(f,[],l.color);for(let m of l.holes){let p=this.p(m[0]);(this.insideFace(x,p)||!this.insideFace(g,p)?x:g).holes.push(m)}return}let o=[],a=gt(s,n);for(let l of[...this.neighbors(t),...this.neighbors(e)]){if(l===t||l===e)continue;let c=on(a,gt(this.p(l),n));if(an(c)<1e-9*Math.max(1,St(a,a)))continue;let u=pe(c);o.some(h=>Math.abs(Math.abs(St(h.n,u))-1)<1e-6)||o.push({n:u,o:n})}for(let l of o){let c=this.planePath(e,t,l.n,l.o);if(!c||c.length<3||!this.simple(c,l.n))continue;let u=[...c].sort((h,d)=>h-d).join(",");[...this.faces.values()].some(h=>[...h.loop].sort((d,f)=>d-f).join(",")===u)||[...this.openings.values()].some(h=>h.ring.some(d=>c.includes(d))&&this.openingHost(h.id)&&c.every(d=>Math.abs(St(gt(this.p(d),this.p(h.ring[0])),this.normal(this.openingHost(h.id))))<.001))||this.newFace(c)}}planePath(t,e,n,s){let r=l=>Math.abs(St(gt(this.p(l),s),n))<.001,o=new Map([[t,-1]]),a=[t];for(;a.length;){let l=a.shift();for(let c of this.neighbors(l))if(!(l===t&&c===e)&&!(o.has(c)||!r(c))){if(o.set(c,l),c===e){let u=[e],h=l;for(;h!==-1;)u.push(h),h=o.get(h);return u.reverse().reverse()}a.push(c)}}return null}simple(t,e){let[n,s]=Ie(e),r=this.p(t[0]),o=t.map(l=>Ze(this.p(l),r,n,s)),a=o.length;if(Math.abs(an(yn(t.map(l=>this.p(l)))))<1e-8)return!1;for(let l=0;l<a;l++)for(let c=l+2;c<a;c++)if(!(l===0&&c===a-1)&&Yl(o[l],o[(l+1)%a],o[c],o[(c+1)%a]))return!1;return!0}centroid(t){let e=[0,0,0],n=0;for(let[s,r]of this.verts)t?.has(s)||this.solo.has(s)||(e=wt(e,r),n++);return n?Et(e,1/n):null}newFace(t){let e=t.map(a=>this.p(a)),n=pe(yn(e)),s=this.addFace(t),r=[...this.faces.values()].filter(a=>a!==s&&!this.items.has(a.g)&&this.coplanar(s,a)&&!a.loop.some(l=>t.includes(l))&&t.every(l=>this.insideFace(a,this.p(l)))).sort((a,l)=>this.area(a)-this.area(l))[0],o;if(r)o=this.normal(r);else if(Math.abs(n[2])>.999)o=[0,0,1];else{let a=this.centroid(new Set(t));o=a&&Math.abs(St(gt(e[0],a),n))>.001?St(gt(e[0],a),n)>0?n:Et(n,-1):n}St(n,o)<0&&(s.loop.reverse(),n=Et(n,-1)),r&&r.holes.push([...s.loop].reverse());for(let a of[...this.faces.values()]){if(a===s||this.items.has(a.g)||!this.coplanar(s,a)||a.loop.some(c=>t.includes(c))||!a.loop.every(c=>this.insideFace(s,this.p(c))))continue;let l=this.normal(a);s.holes.push(St(l,n)>0?[...a.loop].reverse():[...a.loop])}}deleteFace(t){let e=this.faces.get(t);if(!e)return;if(e.g){this.removeOpening(e.g);return}let n=this.openingsIn(e);this.faces.delete(t),n.forEach(s=>this.removeOpening(s.id)),this.version++}deleteEdge(t){if(!this.edges.has(t))return;let e=this.facesOfEdge(t),[n,s]=this.edges.get(t),r=e.find(o=>o.g);if(r){this.removeOpening(r.g);return}if(e.length===2&&this.coplanar(e[0],e[1])&&e[0].loop.includes(n)&&e[1].loop.includes(n)&&e[0].loop.includes(s)&&e[1].loop.includes(s)&&e[0].holes.length+e[1].holes.length===0)this.merge(e[0],e[1],n,s);else{let o=e.flatMap(a=>this.openingsIn(a));e.forEach(a=>this.faces.delete(a.id)),o.forEach(a=>this.removeOpening(a.id)),this.dropEdge(t)}this.dropVertexIfOrphan(n),this.dropVertexIfOrphan(s),this.version++}merge(t,e,n,s){St(this.normal(t),this.normal(e))<0&&e.loop.reverse();let r=(x,g,m)=>{let p=x.indexOf(g),y=[];for(let v=0;v<x.length&&(y.push(be(x,p+v)),be(x,p+v)!==m);v++);return y},o=t.loop.indexOf(n),a=be(t.loop,o+1),[l,c]=a===s?[s,n]:[n,s],u=r(t.loop,l,c),h=r(e.loop,c,l),d=[...u,...h.slice(1,-1)];this.faces.delete(t.id),this.faces.delete(e.id),this.dropEdge(this.edgeBetween(n,s)),d=this.cleanRing(d);let f=this.addFace(d,[...t.holes,...e.holes],t.color);for(let x of[...f.loop])this.heal(x)}cleanRing(t){let e=!0;for(;e&&t.length>3;){e=!1;for(let n=0;n<t.length;n++)if(be(t,n-1)===be(t,n+1)){let s=t[n],r=be(t,n+1),o=this.edgeBetween(s,r);t.splice(n,1);let a=t.indexOf(r);t.splice(a,1),o!==void 0&&!this.facesOfEdge(o).length&&(this.dropEdge(o),this.dropVertexIfOrphan(s)),e=!0;break}}return t}heal(t){if(this.degree(t)!==2)return;let[e,n]=this.neighbors(t),s=this.p(t),r=pe(gt(this.p(e),s)),o=pe(gt(this.p(n),s));if(!(an(on(r,o))>1e-6||St(r,o)>0)){for(let a of this.faces.values())for(let l of this.rings(a)){let c=l.indexOf(t);c>=0&&l.splice(c,1)}this.dropEdge(this.edgeBetween(t,e)),this.dropEdge(this.edgeBetween(t,n)),this.addEdge(e,n),this.dropVertexIfOrphan(t)}}pushPull(t,e){let n=this.faces.get(t);if(!n)return!1;let s=this.normal(n),r=n.loop[0],o=[...this.p(r)],a=n.loop.map(h=>this.p(h)),l=s[2]>.99?[...this.items.values()].filter(h=>this.insideFace(n,Xn(h.p[0],h.p[h.p.length-1],.5))):[],c=[];if(Math.abs(s[2])<.01){let h=Ie(s)[0],d=a.map(g=>St(g,h)),f=Math.min(...d)-.1,x=Math.max(...d)+.1;for(let g of this.items.values())(g.k==="rail"||g.k==="wall")&&g.p.forEach((m,p)=>{let y=St(gt(m,o),s);y>-.2&&y<.02&&St(m,h)>f&&St(m,h)<x&&a.some(v=>Math.abs(v[2]-m[2])<.001)&&c.push([g,p])})}if(!this.push(t,e))return!1;let u=new Set(l);for(let h of l)h.p=h.p.map(d=>wt(d,Et(s,e)));if(this.verts.has(r)&&Math.abs(St(gt(this.p(r),o),s)-e)<1e-6)for(let[h,d]of c){if(!d&&h.doors){let f=St(Et(s,e),pe(gt(h.p[1],h.p[0])));h.doors=h.doors.map(x=>({...x,t:x.t-f}))}h.p[d]=wt(h.p[d],Et(s,e)),u.add(h)}for(let h of u)h.p.length>1&&ee(h.p[0],h.p[1])<.2?this.removeItem(h.id):this.build(h);return!0}push(t,e){let n=this.faces.get(t);if(!n||n.g||Math.abs(e)<1e-6)return!1;let s=this.normal(n),r=this.rings(n),o=this.p(n.loop[0]),a=[];r.forEach(g=>g.forEach((m,p)=>a.push([m,be(g,p+1)])));let l=a.map(([g,m])=>this.facesOfEdge(this.edgeBetween(g,m)).filter(p=>p!==n)),c=this.openingsIn(n);for(let g of this.openings.values())if(!c.includes(g)&&(g.ring.some(m=>n.loop.includes(m))||l.some(m=>m.some(p=>this.holdsRing(p,g.ring)))&&g.ring.some(m=>St(gt(this.p(m),o),s)>e-.02)))return!1;let u=l.every(g=>g.length>0);if(u&&l.every(g=>g.length>0&&g.every(m=>Math.abs(St(this.normal(m),s))<1e-4))){if(e<0){let m=0;for(let p of l)for(let y of p)for(let v of y.loop)m=Math.min(m,St(gt(this.p(v),o),s));if(e<=m+.001)return!1}let g=new Set(r.flat());c.forEach(m=>this.openingFaces(m.id).forEach(p=>this.rings(p).flat().forEach(y=>g.add(y))));for(let m of g)this.moveVertex(m,wt(this.p(m),Et(s,e)));return this.version++,!0}if(c.length)return!1;let h=new Map;for(let g of new Set(r.flat()))h.set(g,this.addVertex(wt(this.p(g),Et(s,e))));let d=Math.sign(e),f=[];for(let g of r)for(let m=0;m<g.length;m++){let p=g[m],y=be(g,m+1),v=h.get(p),_=h.get(y),I=[p,y,_,v],T=Et(on(gt(this.p(y),this.p(p)),s),d);St(yn(I.map(A=>this.p(A))),T)<0&&(I=I.reverse()),f.push(this.addFace(I,[],n.color))}let x=this.addFace(n.loop.map(g=>h.get(g)),n.holes.map(g=>g.map(m=>h.get(m))),n.color);u?this.faces.delete(n.id):e<0?(x.loop.reverse(),x.holes.forEach(g=>g.reverse())):(n.loop.reverse(),n.holes.forEach(g=>g.reverse()));for(let g of f)if(this.faces.has(g.id))for(let m=0;m<g.loop.length;m++){let p=g.loop[m],y=be(g.loop,m+1);if(h.has(p)===!1||h.has(y)===!1)continue;let v=this.edgeBetween(p,y);if(v===void 0)continue;let _=this.facesOfEdge(v).filter(I=>I!==g&&I!==n&&this.faces.has(I.id));if(_.length===1&&this.coplanar(g,_[0])&&St(this.normal(g),this.normal(_[0]))>0&&!_[0].holes.length){this.merge(_[0],g,p,y);break}}return this.version++,!0}translate(t,e){for(let n of new Set(t))this.moveVertex(n,wt(this.p(n),e));this.version++}setColor(t,e){let n=this.faces.get(t),s=n&&this.items.get(n.g);s?(s.c=e,this.build(s),this.version++):n&&(n.color=e,this.version++)}openingFaces(t){return[...this.faces.values()].filter(e=>e.g===t)}holdsRing(t,e){return!t.g&&(t.holes.some(n=>n.includes(e[2])&&n.includes(e[3]))||t.loop.includes(e[2])&&t.loop.includes(e[3]))}openingsIn(t){return t.g?[]:[...this.openings.values()].filter(e=>this.holdsRing(t,e.ring))}openingHost(t){let e=this.openings.get(t);return e&&[...this.faces.values()].find(n=>this.holdsRing(n,e.ring))}fitOpening(t,e,n,s,r,o=!1){let a=this.faces.get(t);if(!a||a.g)return"Touchez un mur.";let l=this.normal(a);if(Math.abs(l[2])>.01)return"Une fen\xEAtre ou une porte se pose sur un mur vertical.";let[c,u]=Ie(l),h=this.p(a.loop[0]),d=B=>B.map(j=>Ze(this.p(j),h,c,u)),f=d(a.loop),x=a.holes.map(d),[g,m]=Ze(e,h,c,u),p=fx,y=.02,v=f.map(B=>B[0]),_=f.map(B=>B[1]),I=Math.min(...v),T=Math.max(...v),A=Math.min(..._),U=Math.max(..._),w=(B,j,it)=>j>it?(j+it)/2:Math.max(j,Math.min(it,B)),M=w(o?g-s/2:I+Math.round((g-s/2-I)/.05)*.05,I+p+y,T-s-p-y),L,$=A;if(n==="door"){let B=new Set([...this.openings.values()].flatMap(R=>[R.ring[2],R.ring[3]])),j=M+s/2,it=-1/0,ot=(R,q,z)=>{let G=R;for(let Q=0;Q<60;Q++){let K=f.findIndex((st,ct)=>{let xt=be(f,ct+1);return Math.abs(st[1]-z)<1e-6&&Math.abs(xt[1]-z)<1e-6&&st[0]<=G+1e-6&&xt[0]>G+1e-6});if(K<0)return!1;if(G=be(f,K+1)[0],G>=q-1e-6)return!0}return!1};if(f.forEach((R,q)=>{let z=be(f,q+1);Math.abs(R[1]-z[1])>1e-6||B.has(a.loop[q])||z[0]<=R[0]||R[0]<=j&&z[0]>=j&&R[1]<=m+1e-6&&R[1]>it&&(it=R[1])}),it===-1/0||($=it,L=$+su,!ot(M-p,M+s+p,$)))return"Pas la place pour une porte ici : visez le bas d'un mur libre."}else{let B=[...this.openingsIn(a).filter(ot=>ot.k==="window").map(ot=>Ze(this.p(ot.ring[0]),h,c,u)[1]+p),A+1],j=m-r/2,it=B.filter(ot=>Math.abs(ot-j)<.3).sort((ot,R)=>Math.abs(ot-j)-Math.abs(R-j))[0];L=w(o?j:it??A+Math.round((j-A)/.05)*.05,A+p+y,U-r-p-y)}let E=(B,j,it,ot)=>[[B,j],[it,j],[it,ot],[B,ot]],D=n==="door"?$:L-p,P=E(M-p-y+1e-4,n==="door"?$+.001:D-y+1e-4,M+s+p+y-1e-4,L+r+p+y-1e-4),F=P.every(B=>Ee(B,f)&&!x.some(j=>Ee(B,j)))&&![f,...x].some(B=>B.some((j,it)=>Ee(j,P)||P.some((ot,R)=>Yl(j,be(B,it+1),ot,P[(R+1)%4])))),Z=B=>B.map(([j,it])=>wt(h,wt(Et(c,j),Et(u,it))));return{face:t,k:n,w:s,h:r,sill:L-$,left:M-I,x:M,y:L,ok:F,outer:Z(E(M-p,D,M+s+p,L+r+p)),inner:Z(E(M,L,M+s,L+r))}}placeOpening(t,e=this.nextId++){let n=this.faces.get(t.face);if(!n||!t.ok)return!1;let s=this.normal(n),[r,o]=Ie(s),a=[...this.p(n.loop[0])],{x:l,y:c,w:u,h}=t,d=(E,D,P)=>this.addVertex(wt(a,wt(wt(Et(r,E),Et(o,D)),Et(s,P)))),f=(E,D)=>E.map(P=>this.addVertex(wt(P,Et(s,D)))),x=t.outer.map((E,D)=>t.k==="door"&&D<2?this.insertPoint(E):this.addVertex(E)),g=[];if(t.k==="door"){let E=n.loop.indexOf(x[0]);if(E<0||!n.loop.includes(x[1]))return!1;let D=[...n.loop.slice(E),...n.loop.slice(0,E)];g=D.slice(1,D.indexOf(x[1])),n.loop=[x[0],x[3],x[2],...D.slice(D.indexOf(x[1]))],this.addEdge(x[0],x[3]),this.addEdge(x[1],x[2])}else n.holes.push([...x].reverse());let m=(E,D,P=[])=>{this.addFace(E,P,D).g=e},p=f(t.outer,iu),y=f(t.inner,iu),v=f(t.inner,-Gs),_=[0,1,2,3],I=E=>(E+1)%4;_.forEach(E=>m([x[E],...E?[]:g,x[I(E)],p[I(E)],p[E]],$l)),m(p,$l,[[...y].reverse()]),_.forEach(E=>m([y[E],y[I(E)],v[I(E)],v[E]],$l));let T=[],A=(E,D,P,F,Z)=>T.push({r:[d(E,D,-Gs),d(P,D,-Gs),d(P,F,-Gs),d(E,F,-Gs)],c:Z}),U=.06,w=t.k==="window",M=w?u<.8?1:u<1.9?2:Math.min(6,Math.round(u/.9)):u<1.3?1:2,L=w?U:.11,$=(u-L*(M+1))/M;for(let E=0;E<M;E++){let D=l+L+E*($+L);w?A(D,c+U,D+$,c+h-U,px):h>1.5?(A(D,c+.14,D+$,c+h*.42,no),A(D,c+h*.42+.2,D+$,c+h-.12,no)):A(D,c+.14,D+$,c+h-.12,no)}if(!w&&h>1.5){let E=c+h*.42+.03,D=M===1?l+u-.085:l+u/2-.02;A(D,E,D+.04,E+.14,gx)}return m(v,w?ru:mx,T.map(E=>[...E.r].reverse())),T.forEach(E=>m(E.r,E.c)),this.openings.set(e,{id:e,k:t.k,w:u,h,sill:t.sill,ring:x}),this.version++,!0}openingCenter(t){let e=t.ring.map(n=>this.p(n));return t.k==="window"?Xn(e[0],e[2],.5):wt(Xn(e[0],e[1],.5),[0,0,su+t.h/2])}moveOpening(t,e){if(!this.openings.has(t)||!e.ok)return!1;let n=this.openingFaces(t).map(r=>r.color);if(this.removeOpening(t),!this.placeOpening(e,t))throw new Error("place introuvable");let s=this.openingFaces(t);return s.length===n.length&&s.forEach((r,o)=>{r.color=n[o]}),!0}moveItem(t){let e=this.items.get(t.id);return!e||e.h===t.h&&e.p.every((n,s)=>ee(n,t.p[s])<1e-6)?!1:(e.p=t.p.map(n=>[...n]),e.h=t.h,this.build(e),this.version++,!0)}standsAt(t){return Math.abs(t[2])<1e-6||[...this.faces.values()].some(e=>!e.g&&this.normal(e)[2]>.99&&this.insideFace(e,t))}removeOpening(t){if(this.items.has(t)){this.removeItem(t);return}let e=this.openings.get(t);if(!e)return;let n=e.ring,s=this.openingHost(t),r=new Set(n),o=u=>{let h=u.indexOf(n[0]),d=[...u.slice(h),...u.slice(0,h)];return{R:d,j:d.indexOf(n[1])}},a=this.openingFaces(t).find(u=>u.loop.includes(n[0])&&u.loop.includes(n[1])),l=a&&o(a.loop),c=l?l.R.slice(1,l.j):[];for(let u of this.openingFaces(t))this.rings(u).flat().forEach(h=>r.add(h)),this.faces.delete(u.id);if(this.openings.delete(t),s){let u=s.holes.findIndex(h=>h.includes(n[2])&&h.includes(n[3]));if(u>=0)s.holes.splice(u,1);else{let h=o(s.loop);s.loop=[n[0],...c,...h.R.slice(h.j)]}}for(let[u,[h,d]]of[...this.edges])r.has(h)&&r.has(d)&&!this.facesOfEdge(u).length&&this.dropEdge(u);for(let u of r)this.verts.has(u)&&this.dropVertexIfOrphan(u);if(e.k==="door")for(let u of[n[0],n[1]])this.verts.has(u)&&this.heal(u);this.version++}fitPost(t,e,n,s=!1){let r=h=>s?h:Math.round(h/.05)*.05,o=r(t[0]),a=r(t[1]),l=[...this.items.values()].filter(h=>h.k==="post");if(!s)for(let h of[0,1]){let d=l.map(f=>f.p[0][h]).filter(f=>Math.abs(f-t[h])<.2).sort((f,x)=>Math.abs(f-t[h])-Math.abs(x-t[h]))[0];d!==void 0&&(h?a=d:o=d)}let c=1/0;for(let h of this.faces.values()){if(h.g||Math.abs(this.normal(h)[2])<.99)continue;let d=this.p(h.loop[0])[2];d>t[2]+.2&&d<c&&this.insideFace(h,[o,a,d])&&(c=d)}let u=Math.min(c-t[2],n??(c<1/0?12:2.8));return l.some(h=>Math.abs(h.p[0][0]-o)<(h.w+e)/2-1e-6&&Math.abs(h.p[0][1]-a)<(h.w+e)/2-1e-6&&h.p[0][2]<t[2]+u-1e-6&&h.p[0][2]+h.h>t[2]+1e-6)?"Il y a d\xE9j\xE0 un poteau ici.":{id:0,k:"post",p:[[o,a,t[2]]],w:e,h:u}}railEdge(t,e){let n=this.faces.get(t);if(!n||this.normal(n)[2]<.99)return"Touchez le bord d'un toit ou d'une dalle.";let s=1/0,r=[],o=0;for(let v of this.rings(n)){let _=v.map(I=>this.p(I));_.forEach((I,T)=>{let A=gt(be(_,T+1),I),U=Math.max(0,Math.min(1,St(gt(e,I),A)/St(A,A))),w=ee(e,wt(I,Et(A,U)));w<s&&(s=w,r=_,o=T)})}let a=r.length,l=v=>pe(gt(be(r,v+1),be(r,v))),c=l(o),u=v=>St(l(v),c)>1-1e-6,h=o,d=o;for(let v=0;v<a&&u(h-1+a);v++)h=(h-1+a)%a;for(let v=0;v<a&&u((d+1)%a);v++)d=(d+1)%a;let f=v=>[.25,.5,.75].some(_=>{let I=wt(Xn(be(r,v),be(r,v+1),_),[0,0,.3]);return[...this.faces.values()].some(T=>!this.items.has(T.g)&&Math.abs(this.normal(T)[2])<.01&&this.insideFace(T,I))});if(f(o))return"Il y a d\xE9j\xE0 un mur le long de ce bord.";let x=(h-1+a)%a,g=(d+1)%a,m=(v,_)=>Math.atan2(v[0]*_[1]-v[1]*_[0],St(v,_)),p=(v,_)=>f(v)?.03:Math.max(-.5,Math.min(.5,ou*Math.tan(_/2))),y=Et(on([0,0,1],c),ou);return{a:wt(wt(r[h],y),Et(c,p(x,m(l(x),c)))),b:wt(wt(be(r,d+1),y),Et(c,-p(g,m(c,l(g)))))}}fitRail(t,e,n){let s=ee(t,e);if(s<.3)return"Trop court : au moins 0,30 m.";let r=Et(gt(e,t),1/s);for(let o of this.items.values()){if(o.k!=="rail")continue;let a=o.p.map(l=>{let c=gt(l,t),u=St(c,r);return{t:u,e:an(gt(c,Et(r,u)))}});if(a.every(l=>l.e<.05)&&Math.min(s,Math.max(a[0].t,a[1].t))-Math.max(0,Math.min(a[0].t,a[1].t))>.1)return"Il y a d\xE9j\xE0 un garde-corps ici."}return{id:0,k:"rail",p:[t,e],w:.04,h:n}}itemBoxes(t){let e=[],n=t.p[0],s=(h,d,f,x,g,m,p,y)=>{let v=on([0,0,1],d),_=I=>[[f,-g/2],[x,-g/2],[x,g/2],[f,g/2]].map(([T,A])=>wt(wt(h,[0,0,I]),wt(Et(d,T),Et(v,A))));e.push({p:[..._(m),..._(p)],c:y})};if(t.k==="room")return e;if(t.k==="post")return s(n,[1,0,0],-t.w/2,t.w/2,t.w,0,t.h,t.c||xx),e;if(t.k==="wall"){let h=ee(n,t.p[1]),d=Et(gt(t.p[1],n),1/h),f=t.c||vx,x=t.h-.12,g=0;for(let m of[...t.doors||[]].sort((p,y)=>p.t-y.t)){let p=Math.max(g,m.t-m.w/2),y=Math.min(h,m.t+m.w/2);y-p<.1||(p>g+1e-6&&s(n,d,g,p,t.w,0,x,f),x>m.h+.01&&s(n,d,p,y,t.w,m.h,x,f),s(n,d,p+.005,y-.005,.04,.01,m.h-.005,no),g=y)}return h>g+1e-6&&s(n,d,g,h,t.w,0,x,f),e}let r=ee(n,t.p[1]),o=Et(gt(t.p[1],n),1/r),a=Math.max(1,Math.ceil(r/1.3)),l=t.w/2,c=t.c||ru,u=h=>r*h/a;for(let h=0;h<=a;h++)s(n,o,u(h)-l,u(h)+l,t.w,0,t.h-.04,c);s(n,o,-.025,r+.025,.05,t.h-.04,t.h,c);for(let h=0;h<a;h++)u(h+1)-u(h)>.15&&s(n,o,u(h)+l+.02,u(h+1)-l-.02,.012,.08,t.h-.08,ql);return e}setItem(t){if(!this.items.has(t.id))return!1;let e=JSON.parse(JSON.stringify(t));return this.items.set(t.id,e),this.build(e),this.version++,!0}placeItem(t){let e={...t,p:t.p.map(n=>[...n]),id:this.nextId++};return this.items.set(e.id,e),this.build(e),this.version++,!0}build(t){this.clearItem(t.id);for(let e of this.itemBoxes(t)){let n=e.p.map(s=>{let r=this.nextId++;return this.verts.set(r,[...s]),this.adj.set(r,new Set),this.solo.add(r),r});for(let s of[[3,2,1,0],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])this.addFace(s.map(r=>n[r]),[],e.c).g=t.id}}clearItem(t){let e=new Set;for(let n of this.openingFaces(t))n.loop.forEach(s=>e.add(s)),this.faces.delete(n.id);for(let n of e)for(let s of[...this.adj.get(n)||[]])this.dropEdge(s);for(let n of e)this.dropVertexIfOrphan(n)}removeItem(t){this.clearItem(t),this.items.delete(t),this.version++}bounds(){if(!this.verts.size)return null;let t=[1/0,1/0,1/0],e=[-1/0,-1/0,-1/0];for(let n of this.verts.values())for(let s=0;s<3;s++)t[s]=Math.min(t[s],n[s]),e[s]=Math.max(e[s],n[s]);return{min:t,max:e}}toJSON(){return{...this.items.size?{i:[...this.items.values()].map(t=>({...t,p:t.p.map(e=>[...e])}))}:{},...this.openings.size?{o:[...this.openings.values()].map(t=>({...t,ring:[...t.ring]}))}:{},n:this.nextId,v:[...this.verts].map(([t,e])=>[t,...e]),e:[...this.edges].map(([t,[e,n]])=>[t,e,n]),f:[...this.faces.values()].map(t=>({id:t.id,l:[...t.loop],...t.holes.length?{h:t.holes.map(e=>[...e])}:{},...t.color?{c:t.color}:{},...t.g?{g:t.g}:{}}))}}load(t){this.verts.clear(),this.edges.clear(),this.faces.clear(),this.adj.clear(),this.grid.clear(),this.openings.clear(),this.items.clear(),this.solo.clear();for(let e of t.i||[])this.items.set(e.id,{...e,p:e.p.map(n=>[...n])});for(let e of t.f)e.g&&this.items.has(e.g)&&e.l.forEach(n=>this.solo.add(n));for(let[e,n,s,r]of t.v)this.verts.set(e,[n,s,r]),this.solo.has(e)||this.grid.set(this.key([n,s,r]),e),this.adj.set(e,new Set);for(let[e,n,s]of t.e)this.edges.set(e,[n,s]),this.adj.get(n).add(e),this.adj.get(s).add(e);for(let e of t.f)this.faces.set(e.id,{id:e.id,loop:[...e.l],holes:(e.h||[]).map(n=>[...n]),color:e.c,...e.g?{g:e.g}:{}});for(let e of t.o||[])this.openings.set(e.id,{...e,ring:[...e.ring]});this.nextId=t.n,this.version++}clear(){this.load({v:[],e:[],f:[],n:1})}};var ai=(i,t,e,n=1)=>`rgb(${Math.round(i*n)},${Math.round(t*n)},${Math.round(e*n)})`,ds=(i,t,e,n)=>{i.fillStyle=n,i.fillRect(0,0,t,e)},au=(i,t,e,n)=>{n(t),t+e>i&&n(t-i),t<0&&n(t+i)};function li(i,t,e,n,s,r,o,a){for(let l=0;l<s;l++){let c=n()*t,u=n()*e,h=r*(.4+n());i.fillStyle=n()<.5?`rgba(0,0,0,${o*n()})`:`rgba(255,255,255,${a*n()})`;for(let d of[0,-t])for(let f of[0,-e])c+d+h>0&&u+f+h>0&&i.fillRect(c+d,u+f,h,h)}}var Yn=[{id:"brique",name:"Brique",w:.92,h:.6,rough:.9,draw(i,t,e,n){ds(i,t,e,"#cfc5b8");let s=t/4,r=e/8,o=e*.017;for(let a=0;a<8;a++)for(let l=0;l<4;l++){let c=.82+n()*.32;i.fillStyle=ai(168,82,58,c),au(t,l*s+(a%2?s/2:0),s,u=>i.fillRect(u+o/2,a*r+o/2,s-o,r-o))}li(i,t,e,n,2600,3,.16,.1)}},{id:"pierre",name:"Pierre",w:1.6,h:1.2,rough:.95,draw(i,t,e,n){ds(i,t,e,"#8f877a");let s=6,r=e/s,o=t*.009;for(let a=0;a<s;a++){let l=[0,.2+n()*.1,.45+n()*.1,.72+n()*.1,1],c=n()*t;for(let u=0;u<4;u++){let h=.84+n()*.28,d=(l[u]*t+c)%t,f=(l[u+1]-l[u])*t,x=n()*18;i.fillStyle=ai(192+x,180+x*.6,160,h),au(t,d,f,g=>{i.beginPath(),i.roundRect(g+o,a*r+o,f-2*o,r-2*o,o*2.2),i.fill()})}}li(i,t,e,n,3800,5,.13,.13)}},{id:"bois",name:"Bois",w:2.4,h:1.2,rough:.75,draw(i,t,e,n){let r=e/8;for(let o=0;o<8;o++){let a=.84+n()*.28;i.fillStyle=ai(164,112,68,a),i.fillRect(0,o*r,t,r);for(let l=0;l<16;l++){let c=o*r+2+n()*(r-5),u=1+Math.floor(n()*2),h=n()*6.28,d=n()*2.2;i.strokeStyle=`rgba(66,36,14,${.08+n()*.2})`,i.lineWidth=.7+n(),i.beginPath();for(let f=0;f<=t;f+=t/32)i.lineTo(f,c+Math.sin(f/t*6.2832*u+h)*d);i.stroke()}i.fillStyle="rgba(34,18,8,.75)",i.fillRect(0,o*r,t,Math.max(2,r*.05)),i.fillStyle="rgba(255,230,200,.16)",i.fillRect(0,o*r+Math.max(2,r*.05),t,2)}}},{id:"crepi",name:"Cr\xE9pi",w:1,h:1,rough:1,draw(i,t,e,n){ds(i,t,e,"#f3ead9"),li(i,t,e,n,9e3,5,.1,.32)}},{id:"beton",name:"B\xE9ton",w:2.4,h:2.4,rough:.9,draw(i,t,e,n){ds(i,t,e,"#b3b2ad"),li(i,t,e,n,260,60,.03,.04),li(i,t,e,n,5200,3,.1,.1),i.fillStyle="rgba(40,40,40,.4)",i.fillRect(0,0,t,2),i.fillRect(0,e/2,t,2),i.fillRect(0,0,2,e);for(let s of[.12,.88])for(let r of[.12,.38,.62,.88])i.beginPath(),i.arc(s*t,r*e,t*.008,0,7),i.fill()}},{id:"carrelage",name:"Carrelage",w:1.2,h:1.2,rough:.45,draw(i,t,e,n){ds(i,t,e,"#a9a39a");let s=t*.006;for(let r=0;r<2;r++)for(let o=0;o<2;o++)i.fillStyle=ai(222,214,200,.95+n()*.08),i.fillRect(o*t/2+s/2,r*e/2+s/2,t/2-s,e/2-s);li(i,t,e,n,1600,5,.05,.1)}},{id:"tuile",name:"Tuile",w:1.2,h:1.4,rough:.85,draw(i,t,e,n){let o=t/6,a=e/4;for(let l=0;l<4;l++)for(let c=0;c<6;c++){let u=.86+n()*.24,h=i.createLinearGradient(c*o,0,(c+1)*o,0);h.addColorStop(0,ai(104,48,32,u)),h.addColorStop(.45,ai(198,100,68,u)),h.addColorStop(1,ai(116,54,36,u)),i.fillStyle=h,i.fillRect(c*o,l*a,o,a);let d=i.createLinearGradient(0,l*a,0,l*a+a*.22);d.addColorStop(0,"rgba(20,6,2,.6)"),d.addColorStop(1,"rgba(20,6,2,0)"),i.fillStyle=d,i.fillRect(c*o,l*a,o,a*.22)}li(i,t,e,n,1600,3,.12,.08)}},{id:"herbe",name:"Herbe",w:2,h:2,rough:1,draw(i,t,e,n){ds(i,t,e,"#6d8a45"),li(i,t,e,n,300,50,.05,.04);for(let s=0;s<9e3;s++){let r=n()*t,o=n()*e,a=.7+n()*.6;i.fillStyle=ai(108,142,66,a),i.fillRect(r,o,1.5,3+n()*6)}}}],Zl=i=>"mat:"+i.id,io=i=>i&&i.startsWith("mat:")?Yn.findIndex(t=>t.id===i.slice(4)):-1,lu=new Map;function so(i,t=512){let e=lu.get(i.id);if(e)return e;let n=document.createElement("canvas");n.width=t,n.height=t;let s=12345,r=()=>(s=(s*1103515245+12345)%2147483648)/2147483648;return i.draw(n.getContext("2d"),t,t,r),lu.set(i.id,n),n}var _x="#f2efe9",cu="#9fb0c8",Jl="#2f6fdf",ro=class{constructor(t){this.model=t;this.group=new mn;this.triFace=[];this.edgeIds=[];this.builtVersion=-1;this.mats=[];this.bbox=null;this.cut=null;this.plane=new we(new O(0,0,-1),0);this.caps=new Re(new ae,[new En({color:4869717,side:qe}),new En({color:14209992,side:qe})]);let e=new Ti({vertexColors:!0,roughness:.88,metalness:0,side:xn,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),n=new Ti({color:cu,roughness:.9,side:Ve,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1});this.bm=n;let s=new Ti({vertexColors:!0,roughness:.2,metalness:0,transparent:!0,opacity:.4,depthWrite:!1}),r=new En({visible:!1});this.mats=[e,s,...Yn.map(()=>e)],this.front=new Re(new ae,this.mats),this.back=new Re(this.front.geometry,[n,r,...Yn.map(()=>n)]),this.front.castShadow=this.front.receiveShadow=!0,this.back.castShadow=!0,this.back.receiveShadow=!0,this.lines=new Wn(new ae,new rn({color:1908514})),this.selFaces=new Re(new ae,new En({color:Jl,transparent:!0,opacity:.28,side:qe,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),this.selLines=new Wn(new ae,new rn({color:Jl,depthTest:!1,transparent:!0})),this.hover=new Re(new ae,new En({color:Jl,transparent:!0,opacity:.14,side:qe,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),this.selLines.renderOrder=5,this.group.add(this.front,this.back,this.lines,this.selFaces,this.selLines,this.hover,this.caps)}setCut(t,e=[],n=[],s=0){this.cut=t,t!==null&&(this.plane.constant=t),this.bm.color.set(t===null?cu:"#e9e4da"),this.clip();let r=[];if(t!==null)for(let[l,c,u,h]of e)for(let d of[l,c,u,l,u,h])r.push(d[0],d[1],t-.002);let o=r.length/3,a=l=>new Yt(...l);if(t!==null)for(let l of n){let c=[...l.p,...l.holes.flat()];for(let u of Vs.triangulateShape(l.p.map(a),l.holes.map(h=>h.map(a))))for(let h of u)r.push(c[h][0],c[h][1],s+.02)}this.caps.geometry.dispose(),this.caps.geometry=new ae,this.caps.geometry.setAttribute("position",new fe(r,3)),this.caps.geometry.addGroup(0,o,0),this.caps.geometry.addGroup(o,r.length/3-o,1),this.caps.visible=r.length>0}clip(){for(let t of[this.front,this.back,this.lines,this.selFaces,this.selLines,this.hover])for(let e of Array.isArray(t.material)?t.material:[t.material])!!e.clippingPlanes?.length!==(this.cut!==null)&&(e.clippingPlanes=this.cut===null?null:[this.plane],e.clipShadows=!0,e.needsUpdate=!0)}useMat(t){if(this.mats[t+2]!==this.mats[0])return;let e=Yn[t],n=new Wr(so(e));n.colorSpace=ke,n.wrapS=n.wrapT=Ps,n.repeat.set(1/e.w,1/e.h),n.anisotropy=8,this.mats[t+2]=new Ti({map:n,roughness:e.rough,metalness:0,side:xn,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})}triangulate(t){let e=this.model,n=t.loop.map(x=>e.p(x)),s=pe(yn(n)),[r,o]=Ie(s),a=n[0],l=n.map(x=>new Yt(...Ze(x,a,r,o))),c=t.holes.map(x=>x.map(g=>e.p(g))),u=c.map(x=>x.map(g=>new Yt(...Ze(g,a,r,o)))),h=[...n,...c.flat()],d=Vs.triangulateShape(l,u),f=[];for(let[x,g,m]of d){let p=h[x],y=h[g],v=h[m];St(on(gt(y,p),gt(v,p)),s)<0&&([y,v]=[v,y]),f.push(p,y,v)}return f}sync(t=!1){let e=this.model;if(!t&&e.version===this.builtVersion)return!1;this.builtVersion=e.version;let n=[],s=[],r=[],o=[],a=[],l=new zt,c=v=>{let _=io(v.color);return _>=0?_+2:v.color===ql&&e.items.has(v.g)?1:0},u=new Map([[0,[]]]);for(let v of e.faces.values()){let _=c(v);(u.get(_)||u.set(_,[]).get(_)).push(v)}let h=[];for(let[v,_]of[...u].sort((I,T)=>I[0]===1?1:T[0]===1?-1:I[0]-T[0])){let I=n.length/3;v>1&&this.useMat(v-2);for(let T of _){let A;try{A=this.triangulate(T)}catch{continue}let U=pe(yn(T.loop.map(L=>e.p(L)))),[w,M]=Ie(U);l.set(v>1?"#ffffff":T.color?.startsWith("#")?T.color:_x);for(let L=0;L<A.length;L++)n.push(...A[L]),s.push(...U),r.push(l.r,l.g,l.b),o.push(St(A[L],w),St(A[L],M)),L%3===0&&a.push(T.id)}h.push([I,n.length/3-I,v])}let d=new ae;d.setAttribute("position",new fe(n,3)),d.setAttribute("normal",new fe(s,3)),d.setAttribute("color",new fe(r,3)),d.setAttribute("uv",new fe(o,2));for(let v of h)v[1]&&d.addGroup(...v);d.computeBoundingSphere(),d.computeBoundingBox(),this.clip(),this.front.geometry.dispose(),this.front.geometry=d,this.back.geometry=d,this.triFace=a;let f=[],x=[],g=new Set,m=(v,_,I)=>{let T=e.p(v);return Math.hypot(T[0]-_[0],T[1]-_[1])<I/2+.01};if([...e.items.values()].some(v=>v.k==="wall"))for(let v of e.faces.values()){let _=v.g?e.items.get(v.g):void 0;_?.k==="wall"&&v.loop.forEach((I,T)=>{let A=v.loop[(T+1)%v.loop.length];if(_.p.some(U=>m(I,U,_.w)&&m(A,U,_.w))){let U=e.edgeBetween(I,A);U!==void 0&&g.add(U)}})}for(let[v,[_,I]]of e.edges)g.has(v)||(f.push(...e.p(_),...e.p(I)),x.push(v));let p=new ae;p.setAttribute("position",new fe(f,3)),this.lines.geometry.dispose(),this.lines.geometry=p,this.edgeIds=x;let y=e.bounds();return this.bbox=y?new Hn(new O(...y.min),new O(...y.max)):null,!0}bounds(){return this.bbox}pickFace(t){let e=new as(t.origin,t.direction),s=e.intersectObject(this.front,!1).concat(e.intersectObject(this.back,!1)).sort((a,l)=>a.distance-l.distance).find(a=>this.cut===null||a.point.z<=this.cut);if(!s||s.faceIndex==null)return null;let r=this.triFace[s.faceIndex],o=this.model.faces.get(r);return o?{face:r,point:s.point,normal:new O(...this.model.normal(o))}:null}facesGeom(t){let e=[];for(let s of t){let r=this.model.faces.get(s);if(r)try{for(let o of this.triangulate(r))e.push(...o)}catch{}}let n=new ae;return n.setAttribute("position",new fe(e,3)),n}setSelection(t,e){this.selFaces.geometry.dispose(),this.selFaces.geometry=this.facesGeom(t);let n=[],s=new Set(e);for(let o of t){let a=this.model.faces.get(o);if(a)for(let l of this.model.rings(a))l.forEach((c,u)=>{let h=this.model.edgeBetween(c,l[(u+1)%l.length]);h!==void 0&&s.add(h)})}for(let o of s){let a=this.model.edges.get(o);a&&n.push(...this.model.p(a[0]),...this.model.p(a[1]))}let r=new ae;r.setAttribute("position",new fe(n,3)),this.selLines.geometry.dispose(),this.selLines.geometry=r}setHover(t){this.hover.geometry.dispose(),this.hover.geometry=this.facesGeom(t==null?[]:[t])}};De.DEFAULT_UP.set(0,0,1);var Kl={top:{label:"Dessus",dir:[0,-1e-4,1]},front:{label:"Face",dir:[0,-1,0]},right:{label:"C\xF4t\xE9 droit",dir:[1,0,0]},iso:{label:"Isom\xE9trique",dir:[1,-1,.82]},persp:{label:"Vue 3D",dir:[1.15,-1.55,.95]}},oo=class{constructor(t,e){this.host=t;this.store=e;this.scene=new Vr;this.content=new mn;this.overlay=new mn;this.target=new O(0,0,0);this.raycaster=new as;this.dirty=!0;this.raf=0;this.active=!0;this.anim=null;this.nav={mode:null,x:0,y:0,pivot:new O};this.touches=new Map;this.pinch=0;this.leftNav=null;this.onChange=null;this.bbox=()=>null;this.loop=()=>{this.active&&(this.raf=requestAnimationFrame(this.loop),this.anim&&!this.anim(performance.now())&&(this.anim=null),this.anim&&(this.dirty=!0),this.dirty&&(this.dirty=!1,this.render()))};this.pickPoint=null;this.onDown=t=>{if(t.pointerType==="touch"){this.touches.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.touches.size===2&&(this.pinch=this.touchDist(),this.startNav("pan",...this.touchMid()));return}let e=t.button===0&&this.leftNav;(t.button===1||e)&&(t.preventDefault(),this.renderer.domElement.setPointerCapture?.(t.pointerId),this.startNav(t.button===1?t.shiftKey?"pan":"orbit":this.leftNav==="pan"||t.shiftKey?"pan":"orbit",t.clientX,t.clientY))};this.touchOrbitAllowed=()=>!0;this.onMove=t=>{if(t.pointerType==="touch"&&this.touches.has(t.pointerId)){let s=this.touches.get(t.pointerId);if(this.touches.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.touches.size===2){let[r,o]=this.touchMid();this.pan(r-this.nav.x,o-this.nav.y),this.nav.x=r,this.nav.y=o;let a=this.touchDist();this.pinch>0&&this.zoomAt(r,o,this.pinch/a),this.pinch=a}else this.touches.size===1&&this.touchOrbitAllowed()&&(this.nav.mode||this.startNav("orbit",s.x,s.y),this.orbit(t.clientX-s.x,t.clientY-s.y));return}if(!this.nav.mode)return;let e=t.clientX-this.nav.x,n=t.clientY-this.nav.y;this.nav.x=t.clientX,this.nav.y=t.clientY,this.nav.mode==="orbit"?this.orbit(e,n):this.pan(e,n)};this.onUp=t=>{if(t.pointerType==="touch"){this.touches.delete(t.pointerId),this.touches.size<2&&(this.pinch=0),this.touches.size||(this.nav.mode=null);return}this.nav.mode&&(this.nav.mode=null)};this.onWheel=t=>{t.preventDefault();let e=Math.pow(1.0018,t.deltaMode===1?t.deltaY*33:t.deltaY);this.zoomAt(t.clientX,t.clientY,e)};this.renderer=new zr({antialias:!0,preserveDrawingBuffer:!1}),this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.renderer.localClippingEnabled=!0,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ul,this.renderer.outputColorSpace=ke,this.renderer.toneMapping=Nl,this.renderer.domElement.className="amod-canvas",t.appendChild(this.renderer.domElement),this.scene.background=new zt(15659508),this.scene.fog=new kr(15659508,180,520),this.persp=new Xe(35,1,.05,2e3),this.ortho=new rs(-10,10,10,-10,-1e3,2e3),this.camera=this.persp,this.persp.position.set(18,-24,14),this.scene.add(new Zr(16777215,12169636,1.35)),this.sun=new Jr(16777215,1.9),this.sun.position.set(30,-20,45),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.02,this.scene.add(this.sun,this.sun.target),this.shadowPlane=new Re(new ss(400,400),new Xr({opacity:.18})),this.shadowPlane.position.z=-.002,this.shadowPlane.receiveShadow=!0,this.scene.add(this.shadowPlane),this.buildGrid(),this.buildAxes(),this.scene.add(this.content,this.overlay),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(t),this.resize();let n=this.renderer.domElement;n.addEventListener("pointerdown",this.onDown),window.addEventListener("pointermove",this.onMove),window.addEventListener("pointerup",this.onUp),n.addEventListener("wheel",this.onWheel,{passive:!1}),n.addEventListener("contextmenu",s=>s.preventDefault()),n.addEventListener("auxclick",s=>s.preventDefault()),this.loop()}buildGrid(){let t=(e,n,s,r)=>{let o=[];for(let c=-n;c<=n;c+=e)o.push(c,-n,0,c,n,0,-n,c,0,n,c,0);let a=new ae;a.setAttribute("position",new fe(o,3));let l=new Wn(a,new rn({color:s,transparent:!0,opacity:r,depthWrite:!1}));return l.renderOrder=-2,l};this.gridMinor=t(1,60,10134445,.22),this.gridMajor=t(5,60,8226706,.32),this.scene.add(this.gridMinor,this.gridMajor)}buildAxes(){let e=(n,s)=>{for(let r of[1,-1]){let o=new ae().setFromPoints([new O,new O(n[0]*120*r,n[1]*120*r,n[2]*120*r)]),a=r>0?new rn({color:s}):new Yr({color:s,dashSize:.6,gapSize:.4,transparent:!0,opacity:.7}),l=new Os(o,a);r<0&&l.computeLineDistances(),l.renderOrder=-1,this.scene.add(l)}};e([1,0,0],13777980),e([0,1,0],3120708),e([0,0,1],2843337)}requestRender(){this.dirty=!0}setActive(t){this.active=t,t?(this.dirty=!0,this.loop()):cancelAnimationFrame(this.raf)}render(){this.renderer.render(this.scene,this.camera)}resize(){let t=Math.max(1,this.host.clientWidth),e=Math.max(1,this.host.clientHeight);this.renderer.setSize(t,e,!1),this.persp.aspect=t/e,this.persp.updateProjectionMatrix(),this.syncOrtho(),this.requestRender()}size(){let t=this.renderer.domElement.getBoundingClientRect();return{w:t.width,h:t.height,left:t.left,top:t.top}}syncOrtho(){let{w:t,h:e}=this.size(),n=this.persp.position.distanceTo(this.target),s=Math.tan(hs.degToRad(this.persp.fov/2))*n;this.ortho.left=-s*(t/e),this.ortho.right=s*(t/e),this.ortho.top=s,this.ortho.bottom=-s,this.ortho.position.copy(this.persp.position),this.ortho.quaternion.copy(this.persp.quaternion),this.ortho.zoom=1,this.ortho.updateProjectionMatrix()}sync(){this.persp.lookAt(this.target),this.persp.updateMatrixWorld(),this.syncOrtho(),this.ortho.updateMatrixWorld(),this.fitShadow(),this.requestRender(),this.onChange?.()}setProjection(t){this.camera=t==="orthographic"?this.ortho:this.persp,this.store.getState().set({projection:t}),this.sync()}fitShadow(){let t=this.bbox(),e=t?t.getCenter(new O):new O,n=t?Math.max(8,t.getSize(new O).length()*.75):20;this.sun.target.position.copy(e),this.sun.position.copy(e).add(new O(.55,-.35,.76).multiplyScalar(n*3));let s=this.sun.shadow.camera;s.left=-n,s.right=n,s.top=n,s.bottom=-n,s.near=.1,s.far=n*7,s.updateProjectionMatrix();let r=Math.max(1,Math.pow(10,Math.floor(Math.log10(Math.max(1,this.persp.position.distanceTo(this.target)/8)))));this.gridMinor.scale.setScalar(r),this.gridMajor.scale.setScalar(r)}animateTo(t,e,n=320){let s=this.persp.position.clone(),r=this.target.clone(),o=performance.now(),a=s.clone().sub(r),l=t.clone().sub(e),c=a.length(),u=l.length();a.normalize(),l.normalize(),this.anim=h=>{let d=Math.min(1,(h-o)/n),f=1-Math.pow(1-d,3);this.target.lerpVectors(r,e,f);let x=a.clone().lerp(l,f);return x.lengthSq()<1e-6&&x.copy(l),x.normalize(),this.persp.position.copy(this.target).addScaledVector(x,c+(u-c)*f),this.sync(),d<1},this.requestRender()}fitDistance(t){let e=t?Math.max(2,t.getBoundingSphere(new ri).radius):10,{w:n,h:s}=this.size(),r=hs.degToRad(this.persp.fov),o=Math.min(r,2*Math.atan(Math.tan(r/2)*n/s));return e*1.15/Math.sin(o/2)}applyView(t,e=!1){let n=this.bbox(),s=n?n.getCenter(new O):new O,r=new O(...Kl[t].dir).normalize(),o=s.clone().addScaledVector(r,this.fitDistance(n));this.store.getState().set({view:t}),e?(this.target.copy(s),this.persp.position.copy(o),this.sync()):this.animateTo(o,s)}frameAll(){let t=this.bbox(),e=t?t.getCenter(new O):new O,n=this.persp.position.clone().sub(this.target).normalize();this.animateTo(e.clone().addScaledVector(n,this.fitDistance(t)),e)}ndc(t,e){let n=this.size();return new Yt((t-n.left)/n.w*2-1,-((e-n.top)/n.h)*2+1)}rayAt(t,e){return this.raycaster.setFromCamera(this.ndc(t,e),this.camera),this.raycaster.ray.clone()}toScreen(t){let e=Array.isArray(t)?new O(t[0],t[1],t[2]):t.clone();e.project(this.camera);let n=this.size();return[(e.x+1)/2*n.w,(1-e.y)/2*n.h,e.z]}groundAt(t,e){let n=this.rayAt(t,e),s=new O;return n.intersectPlane(new we(new O(0,0,1),0),s)?s:null}startNav(t,e,n){this.nav={mode:t,x:e,y:n,pivot:this.pickPoint&&this.pickPoint(e,n)||this.target.clone()},this.store.getState().set({view:null})}touchDist(){let t=[...this.touches.values()];return Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y)}touchMid(){let t=[...this.touches.values()];return[(t[0].x+t[1].x)/2,(t[0].y+t[1].y)/2]}get navigating(){return!!this.nav.mode||this.touches.size>1}orbit(t,e){let n=this.nav.pivot,s=this.persp,r=.0065,o=new vn().setFromAxisAngle(new O(0,0,1),-t*r),a=s.position.clone().sub(n),l=this.target.clone().sub(n);a.applyQuaternion(o),l.applyQuaternion(o);let c=new O().crossVectors(this.target.clone().sub(s.position),new O(0,0,1)).normalize().applyQuaternion(o),u=this.target.clone().sub(s.position).applyQuaternion(o).normalize(),h=Math.asin(hs.clamp(u.z,-1,1)),d=hs.clamp(-e*r,-1.55-h,1.55-h),f=new vn().setFromAxisAngle(c,d);a.applyQuaternion(f),l.applyQuaternion(f),s.position.copy(n).add(a),this.target.copy(n).add(l),this.sync()}pan(t,e){let{h:n}=this.size(),r=(this.camera===this.ortho?(this.ortho.top-this.ortho.bottom)/this.ortho.zoom:2*Math.tan(hs.degToRad(this.persp.fov/2))*this.persp.position.distanceTo(this.nav.pivot))/n,o=new de().extractRotation(this.persp.matrixWorld),a=new O(1,0,0).applyMatrix4(o),l=new O(0,1,0).applyMatrix4(o),c=a.multiplyScalar(-t*r).add(l.multiplyScalar(e*r));this.persp.position.add(c),this.target.add(c),this.sync()}zoomAt(t,e,n){let s=this.pickPoint&&this.pickPoint(t,e)||this.groundAt(t,e)||this.target.clone(),r=this.persp,o=r.position.distanceTo(s);n<1&&o*n<.3&&(n=.3/Math.max(o,.3)),r.position.sub(s).multiplyScalar(n).add(s),this.target.sub(s).multiplyScalar(n).add(s),this.target.distanceTo(r.position)<.5&&this.target.copy(r.position).add(r.getWorldDirection(new O).multiplyScalar(.5)),this.store.getState().set({view:null}),this.sync()}snapshot(t=!1){let e=[this.gridMinor.visible,this.gridMajor.visible];this.gridMinor.visible=this.gridMajor.visible=t,this.overlay.visible=!1,this.render();let n=this.renderer.domElement;return new Promise(s=>n.toBlob(r=>{this.gridMinor.visible=e[0],this.gridMajor.visible=e[1],this.overlay.visible=!0,this.requestRender(),s(r)},"image/png"))}dispose(){cancelAnimationFrame(this.raf),this.ro.disconnect(),window.removeEventListener("pointermove",this.onMove),window.removeEventListener("pointerup",this.onUp),this.renderer.dispose(),this.renderer.domElement.remove()}};var hu=[[1,0,0],[0,1,0],[0,0,1]],ao=["#d23c3c","#2f9e44","#2b62c9"],uu=["rouge","vert","bleu"],du=11,lo=class{constructor(t,e,n){this.vp=t;this.view=e;this.model=n;this.enabled=!0}closestOnLine(t,e,n){let[,s]=ln([t.origin.x,t.origin.y,t.origin.z],[t.direction.x*1e4,t.direction.y*1e4,t.direction.z*1e4],e,n);return Number.isFinite(s)?wt(e,Et(n,s)):null}sd(t,e,n){let s=this.vp.toScreen(n),r=this.vp.size();return{d:Math.hypot(s[0]-(t-r.left),s[1]-(e-r.top)),z:s[2]}}snap(t,e,n={}){let s=this.vp.rayAt(t,e),r=this.model,o=n.noFace?null:this.view.pickFace(s),a=this.vp.camera.position,l=o?o.point.distanceTo(a):1/0,c=x=>new O(...x).distanceTo(a)<=l+.02+l*.002,u=null,h=du;if(this.enabled){for(let[x,g]of r.verts){let m=this.sd(t,e,g);m.z<1&&m.d<h&&c(g)&&(h=m.d,u={p:g,kind:"endpoint",label:"Extr\xE9mit\xE9",color:"#2f9e44"})}if(!u){h=du;for(let[x,[g,m]]of r.edges){let p=Xn(r.p(g),r.p(m),.5),y=this.sd(t,e,p);y.z<1&&y.d<h&&c(p)&&(h=y.d,u={p,kind:"midpoint",label:"Milieu",color:"#0fa3b1",edge:x})}}}if(n.from&&n.lock!=null){let x=hu[n.lock],g=u?wt(n.from,Et(x,St(gt(u.p,n.from),x))):this.closestOnLine(s,n.from,x);if(g)return{p:g,kind:"lock",label:"Axe "+uu[n.lock]+" verrouill\xE9",color:ao[n.lock],axis:n.lock}}if(u)return u;if(n.from&&this.enabled){let x=null,g=8;if(hu.forEach((m,p)=>{let y=this.closestOnLine(s,n.from,m);if(!y)return;let v=this.sd(t,e,y);v.z<1&&v.d<g&&Math.abs(St(gt(y,n.from),m))>.001&&(g=v.d,x={p:y,kind:"axis",label:"Sur l'axe "+uu[p],color:ao[p],axis:p})}),x)return x}if(this.enabled){let x=null,g=7,m=[s.origin.x,s.origin.y,s.origin.z],p=[s.direction.x*1e4,s.direction.y*1e4,s.direction.z*1e4];for(let[y,[v,_]]of r.edges){let I=r.p(v),T=r.p(_),[,A]=ln(m,p,I,gt(T,I));if(!(A>0&&A<1))continue;let U=wt(I,Et(gt(T,I),A)),w=this.sd(t,e,U);w.z<1&&w.d<g&&c(U)&&(g=w.d,x={p:U,kind:"edge",label:"Sur l'ar\xEAte",color:"#d23c3c",edge:y})}if(x)return x}if(n.plane){let x=new O;if(s.intersectPlane(new we().setFromNormalAndCoplanarPoint(new O(...n.plane.n),new O(...n.plane.o)),x))return{p:[x.x,x.y,x.z],kind:"free",label:"",color:"#6b7280",normal:n.plane.n}}if(o)return{p:[o.point.x,o.point.y,o.point.z],kind:"face",label:"Sur la face",color:"#2b62c9",face:o.face,normal:[o.normal.x,o.normal.y,o.normal.z]};let d=new O;if(s.intersectPlane(new we(new O(0,0,1),0),d))return{p:[d.x,d.y,0],kind:"ground",label:"",color:"#6b7280",normal:[0,0,1]};let f=s.at(20,new O);return{p:[f.x,f.y,f.z],kind:"free",label:"",color:"#6b7280"}}};var co=class{constructor(t,e){this.model=t;this.onChange=e;this.undoS=[];this.redoS=[]}exec(t,e){let n=JSON.stringify(this.model.toJSON()),s=this.model.version,r;try{r=e()}catch(a){return this.model.load(JSON.parse(n)),this.onChange(),console.error(a),!1}if(r===!1||this.model.version===s)return!1;let o=JSON.stringify(this.model.toJSON());return o===n?!1:(this.undoS.push({label:t,before:n,after:o}),this.redoS=[],this.undoS.length>500&&this.undoS.shift(),this.onChange(),!0)}undo(){let t=this.undoS.pop();t&&(this.model.load(JSON.parse(t.before)),this.redoS.push(t),this.onChange())}redo(){let t=this.redoS.pop();t&&(this.model.load(JSON.parse(t.after)),this.undoS.push(t),this.onChange())}get canUndo(){return this.undoS.length>0}get canRedo(){return this.redoS.length>0}get undoLabel(){return this.undoS[this.undoS.length-1]?.label||""}get redoLabel(){return this.redoS[this.redoS.length-1]?.label||""}clear(){this.undoS=[],this.redoS=[],this.onChange()}};var ho=(i,t)=>i.toLocaleString("fr-FR",{minimumFractionDigits:t,maximumFractionDigits:t});function Ne(i,t){return t==="cm"?ho(Math.round(i*1e3)/10,1)+" cm":t==="mm"?ho(Math.round(i*1e3),0)+" mm":ho(Math.round(i*100)/100,2)+" m"}function jl(i){return ho(Math.round(i*100)/100,2)+" m\xB2"}function An(i,t){let e=/^\s*(-?\d+(?:[.,]\d+)?|-?[.,]\d+)\s*(mm|cm|m)?\s*$/i.exec(i);if(!e)return null;let n=parseFloat(e[1].replace(",",".")),s=(e[2]||t).toLowerCase();return s==="mm"?n/1e3:s==="cm"?n/100:n}function fs(i,t){let e=i.split(/\s*[;x×*]\s*|\s+/i).filter(Boolean),n=[];for(let s of e){let r=An(s,t);if(r===null)return null;n.push(r)}return n.length?n:null}var ve=class{activate(t){this.c=t,this.reset()}deactivate(){this.c&&(this.reset(),this.c.ov.clear())}reset(){this.c&&(this.c.ov.clear(),this.c.store.getState().set({message:this.hint,vcbLabel:this.vcb||"",vcbValue:""}))}onPointerDown(t){}onPointerMove(t){}onPointerUp(t){}onKeyDown(t){return t.key==="Escape"?(this.reset(),!0):!1}msg(t){this.c.store.getState().set({message:t})}units(){return this.c.store.getState().units}},uo=class{constructor(t,e){this.vp=t;this.snapP=null;this.dimP=null;this.lines=new Wn(new ae,new rn({vertexColors:!0,depthTest:!1,transparent:!0})),this.lines.renderOrder=10,this.lines.frustumCulled=!1,t.overlay.add(this.lines);let n=s=>{let r=document.createElement("div");return r.className=s,r.hidden=!0,e.appendChild(r),r};this.marker=n("amod-mark"),this.tip=n("amod-tip"),this.dim=n("amod-dim"),this.box=n("amod-box")}showSnap(t){this.snapP=t&&t.kind!=="free"&&t.kind!=="ground"?t.p:null,this.marker.hidden=!this.snapP,this.tip.hidden=!t||!t.label,t&&(this.marker.style.setProperty("--c",t.color),this.marker.dataset.k=t.kind,this.tip.textContent=t.label,this.tip.style.setProperty("--c",t.color)),this.update()}setLines(t){let e=[],n=[],s=new zt;for(let o of t)e.push(...o.a,...o.b),s.set(o.color||"#1d1f22"),n.push(s.r,s.g,s.b,s.r,s.g,s.b);let r=new ae;r.setAttribute("position",new fe(e,3)),r.setAttribute("color",new fe(n,3)),this.lines.geometry.dispose(),this.lines.geometry=r,this.vp.requestRender()}setDim(t,e=""){this.dimP=t,this.dim.hidden=!t,this.dim.textContent=e,this.update()}setBox(t,e=!1){if(this.box.hidden=!t,!t)return;let n=this.vp.size();Object.assign(this.box.style,{left:Math.min(t.x0,t.x1)-n.left+"px",top:Math.min(t.y0,t.y1)-n.top+"px",width:Math.abs(t.x1-t.x0)+"px",height:Math.abs(t.y1-t.y0)+"px"}),this.box.classList.toggle("cross",e)}update(){let t=(e,n,s=0,r=0)=>{if(!n)return;let[o,a,l]=this.vp.toScreen(n);e.style.transform=`translate(${o+s}px,${a+r}px)`,e.style.visibility=l<1?"visible":"hidden"};t(this.marker,this.snapP),t(this.tip,this.snapP||this.dimP,14,12),t(this.dim,this.dimP)}clear(){this.showSnap(null),this.setLines([]),this.setDim(null),this.setBox(null)}};var ge=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i}</svg>`,le={select:ge('<path d="M5 3.5l13 8.2-6 1.4-2.9 5.6z"/>'),line:ge('<path d="M5 19L19 5"/><circle cx="5" cy="19" r="1.6"/><circle cx="19" cy="5" r="1.6"/>'),rect:ge('<rect x="4" y="6" width="16" height="12" rx="0.5"/>'),circle:ge('<circle cx="12" cy="12" r="7.5"/><path d="M12 12h7.5"/>'),pushpull:ge('<path d="M4 15l8 4 8-4-8-4z"/><path d="M12 11V3m-3 3l3-3 3 3"/>'),window:ge('<rect x="4" y="4" width="16" height="16" rx="0.5"/><path d="M12 4v16M4 12h16"/>'),door:ge('<path d="M6 20.500V3.500h12v17M3.500 20.500h17"/><circle cx="14.800" cy="12.500" r="0.900"/>'),post:ge('<path d="M9.500 5v14M14.500 5v14M6 5h12M6 19h12"/>'),rail:ge('<path d="M3 7h18M5 7v12M12 7v12M19 7v12M3 19h18"/>'),move:ge('<path d="M12 3v18M3 12h18M12 3l-2.5 2.5M12 3l2.5 2.5M12 21l-2.5-2.5M12 21l2.5-2.5M3 12l2.5-2.5M3 12l2.5 2.5M21 12l-2.5-2.5M21 12l-2.5 2.5"/>'),rotate:ge('<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v4.5h-4.5"/>'),scale:ge('<rect x="4" y="10" width="10" height="10"/><path d="M10 4h10v10M14 10l6-6"/>'),tape:ge('<rect x="3" y="8" width="18" height="8" rx="1"/><path d="M7 8v3M11 8v4M15 8v3M19 8v3"/>'),eraser:ge('<path d="M8.5 19.5h11M4.6 15.4l8.8-8.8a2 2 0 0 1 2.8 0l2.2 2.2a2 2 0 0 1 0 2.8L12 18H7.2z"/>'),paint:ge('<path d="M5 11l6-6 7 7-6 6z"/><path d="M18.5 15.5s2 2.3 2 3.5a2 2 0 0 1-4 0c0-1.2 2-3.5 2-3.5z"/>'),orbit:ge('<ellipse cx="12" cy="12" rx="9" ry="4"/><path d="M15.5 6.8l1.7 1.3-1.9.9"/>'),pan:ge('<path d="M8 12V6.5a1.5 1.5 0 0 1 3 0V11m0-5.5V4.5a1.5 1.5 0 0 1 3 0V11m0-5a1.5 1.5 0 0 1 3 0v6c0 4-2.5 8-6.5 8-3 0-4.5-2-6-4.5L5 13a1.5 1.5 0 0 1 2.5-1.5L8 12"/>'),undo:ge('<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>'),redo:ge('<path d="M15 14l5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h3"/>'),file:ge('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>'),open:ge('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),save:ge('<path d="M12 4v11m-4-4l4 4 4-4"/><path d="M5 19h14"/>'),plan:ge('<path d="M4 4h16v16H4z"/><path d="M4 12h6M14 12h6M12 4v5M12 15v5"/>'),image:ge('<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-8 8"/>')};var fo=class extends ve{constructor(){super(...arguments);this.id="select";this.label="S\xE9lection";this.key="Espace";this.icon=le.select;this.hint="Cliquez une face ou une ar\xEAte (Maj : ajouter). Glissez pour un cadre. Double-clic : face et ses ar\xEAtes ; triple-clic : tout l'objet.";this.down=null;this.drag=!1;this.clicks=0;this.lastT=0}onPointerDown(e){e.button===0&&(this.down={x:e.x,y:e.y},this.drag=!1)}onPointerMove(e){let n=this.c.snap.snap(e.x,e.y);this.c.store.getState().set({cursor:n.p}),this.down&&(!this.drag&&Math.hypot(e.x-this.down.x,e.y-this.down.y)>5&&(this.drag=!0),this.drag&&this.c.ov.setBox({x0:this.down.x,y0:this.down.y,x1:e.x,y1:e.y},e.x<this.down.x))}onPointerUp(e){if(!this.down)return;let n=this.down;this.down=null,this.c.ov.setBox(null);let s=this.c.store.getState(),r=s.selection;if(this.drag){let h=this.inBox(n.x,n.y,e.x,e.y,e.x<n.x);this.apply(h.faces,h.edges,e.shift,r);return}let o=performance.now();this.clicks=o-this.lastT<380?this.clicks+1:1,this.lastT=o;let a=this.c.pickEdge(e.x,e.y,6),l=this.c.view.pickFace(this.c.vp.rayAt(e.x,e.y));if(this.clicks>=3&&l){let h=Ql(this.c.model,l.face);this.c.select(h,[]);return}if(this.clicks===2&&l){this.c.select([l.face],[]);return}let c=this.c.model,u=(a!=null?c.facesOfEdge(a).find(h=>h.g)?.g:void 0)??(l&&a==null?c.faces.get(l.face)?.g:void 0);if(u){this.apply(c.openingFaces(u).map(h=>h.id),[],e.shift,r);return}a!=null?this.apply([],[a],e.shift,r):l?this.apply([l.face],[],e.shift,r):e.shift||this.c.select([],[])}apply(e,n,s,r){if(!s){this.c.select(e,n);return}let o=(a,l)=>{let c=new Set(a);return l.forEach(u=>c.has(u)?c.delete(u):c.add(u)),[...c]};this.c.select(o(r.faces,e),o(r.edges,n))}inBox(e,n,s,r,o){let a=this.c.vp.size(),l=Math.min(e,s)-a.left,c=Math.max(e,s)-a.left,u=Math.min(n,r)-a.top,h=Math.max(n,r)-a.top,d=this.c.model,f=p=>{let[y,v,_]=this.c.vp.toScreen(d.p(p));return _<1&&y>=l&&y<=c&&v>=u&&v<=h},x=p=>o?p.some(f):p.every(f),g=[...d.faces.values()].filter(p=>x(p.loop)).map(p=>p.id),m=[...d.edges].filter(([,p])=>x(p)).map(([p])=>p);return{faces:g,edges:m}}onKeyDown(e){if(e.key==="Delete"||e.key==="Backspace"){let n=this.c.store.getState().selection;return!n.faces.length&&!n.edges.length?!1:(this.c.commit("Effacer",()=>{n.faces.forEach(s=>this.c.model.deleteFace(s)),n.edges.forEach(s=>this.c.model.deleteEdge(s))}),this.c.select([],[]),!0)}return e.key==="Escape"?(this.c.select([],[]),!0):!1}};function Ql(i,t){let e=new Set([t]),n=[t];for(;n.length;){let s=i.faces.get(n.pop());for(let r of i.rings(s))r.forEach((o,a)=>{let l=i.edgeBetween(o,r[(a+1)%r.length]);if(l!==void 0)for(let c of i.facesOfEdge(l))e.has(c.id)||(e.add(c.id),n.push(c.id))})}return[...e]}var yx=i=>({ArrowRight:0,ArrowLeft:1,ArrowUp:2,ArrowDown:2,x:0,X:0,y:1,Y:1,z:2,Z:2})[i],po=class extends ve{constructor(){super(...arguments);this.id="line";this.label="Ligne";this.key="L";this.icon=le.line;this.vcb="Longueur";this.hint="Cliquez le point de d\xE9part. Fl\xE8ches ou X / Y / Z : verrouiller un axe.";this.pts=[];this.cur=null;this.lock=null}reset(){this.pts=[],this.cur=null,this.lock=null,super.reset()}last(){return this.pts[this.pts.length-1]}onPointerMove(e){let n=this.c.snap.snap(e.x,e.y,{from:this.last(),lock:this.lock});if(this.cur=n,this.c.ov.showSnap(n),this.c.store.getState().set({cursor:n.p}),this.last()){let s=this.last(),r=n.axis!=null?ao[n.axis]:"#1d1f22";this.c.ov.setLines([{a:s,b:n.p,color:r}]),this.c.ov.setDim(Et(wt(s,n.p),.5),this.c.fmt(ee(s,n.p))),this.c.store.getState().set({vcbValue:""})}}onPointerDown(e){if(e.button!==0)return;let n=this.cur||this.c.snap.snap(e.x,e.y,{from:this.last(),lock:this.lock});this.addPoint(n.p)}addPoint(e){if(!this.last()){this.pts=[e],this.msg("Cliquez le point suivant, ou tapez une longueur puis Entr\xE9e. \xC9chap : terminer.");return}let n=this.last();if(ee(n,e)<1e-4)return;let s=this.c.model.faces.size;if(this.c.commit("Ligne",()=>{this.c.model.drawSegment(n,e)}),this.c.model.faces.size>s||ee(e,this.pts[0])<1e-4){this.reset(),this.msg("Face cr\xE9\xE9e. Cliquez pour une nouvelle ligne.");return}this.pts.push(e),this.lock=null}onDoubleClick(){this.reset()}onVCB(e){let n=An(e,this.units());if(n===null||!this.last()||!this.cur)return!1;let s=gt(this.cur.p,this.last());return an(s)<1e-9?!1:(this.addPoint(wt(this.last(),Et(pe(s),n))),!0)}onKeyDown(e){let n=yx(e.key);return n!==void 0&&this.last()?(this.lock=this.lock===n?null:n,this.msg(this.lock==null?"Axe lib\xE9r\xE9.":"Axe verrouill\xE9 : appuyez \xE0 nouveau pour le lib\xE9rer."),!0):super.onKeyDown(e)}};function fu(i){return{o:i.p,n:i.normal&&i.kind==="face"?i.normal:[0,0,1]}}var mo=class extends ve{constructor(){super(...arguments);this.id="rect";this.label="Rectangle";this.key="R";this.icon=le.rect;this.vcb="Dimensions";this.hint="Cliquez un premier coin (au sol ou sur une face).";this.a=null;this.pl=null;this.uv=[[1,0,0],[0,1,0]];this.d=[0,0]}reset(){this.a=null,this.pl=null,this.d=[0,0],super.reset()}corners(e,n){let s=this.a,[r,o]=this.uv;return[s,wt(s,Et(r,e)),wt(wt(s,Et(r,e)),Et(o,n)),wt(s,Et(o,n))]}onPointerMove(e){if(!this.a){let l=this.c.snap.snap(e.x,e.y);this.c.ov.showSnap(l),this.c.store.getState().set({cursor:l.p});return}let n=this.c.snap.snap(e.x,e.y,{plane:this.pl}),s=gt(n.p,this.a),[r,o]=this.uv;this.d=[St(s,r),St(s,o)],this.c.ov.showSnap(n.kind==="free"?null:n);let a=this.corners(...this.d);this.c.ov.setLines(a.map((l,c)=>({a:l,b:a[(c+1)%4]}))),this.c.ov.setDim(a[2],this.c.fmt(Math.abs(this.d[0]))+" \xD7 "+this.c.fmt(Math.abs(this.d[1]))),this.c.store.getState().set({cursor:n.p})}onPointerDown(e){if(e.button===0){if(!this.a){let n=this.c.snap.snap(e.x,e.y);this.a=n.p,this.pl=fu(n),this.uv=Ie(this.pl.n),this.msg("Cliquez le coin oppos\xE9, ou tapez \xAB longueur;largeur \xBB puis Entr\xE9e.");return}this.finish(...this.d)}}finish(e,n){if(Math.abs(e)<1e-4||Math.abs(n)<1e-4)return;let s=this.corners(e,n);this.c.commit("Rectangle",()=>{for(let r=0;r<4;r++)this.c.model.drawSegment(s[r],s[(r+1)%4])}),this.reset()}onVCB(e){let n=fs(e,this.units());if(!n||!this.a)return!1;let[s,r]=n.length===1?[n[0],n[0]]:n;return this.finish(s*(Math.sign(this.d[0])||1),r*(Math.sign(this.d[1])||1)),!0}},go=class extends ve{constructor(){super(...arguments);this.id="circle";this.label="Cercle / polygone";this.key="C";this.icon=le.circle;this.vcb="Rayon";this.hint="Cliquez le centre. Tapez \xAB 12c \xBB pour 12 c\xF4t\xE9s (24 par d\xE9faut).";this.o=null;this.pl=null;this.sides=24;this.r=0;this.dir=[1,0,0]}reset(){this.o=null,this.pl=null,this.r=0,super.reset()}ring(e){let n=pe(this.pl.n),s=pe(this.dir),r=on(n,s),o=[];for(let a=0;a<this.sides;a++){let l=a/this.sides*Math.PI*2;o.push(wt(this.o,wt(Et(s,Math.cos(l)*e),Et(r,Math.sin(l)*e))))}return o}onPointerMove(e){if(!this.o){let l=this.c.snap.snap(e.x,e.y);this.c.ov.showSnap(l);return}let n=this.c.snap.snap(e.x,e.y,{plane:this.pl}),s=gt(n.p,this.o),r=this.pl.n,o=gt(s,Et(r,St(s,r)));this.r=an(o),this.r>1e-6&&(this.dir=o);let a=this.ring(this.r);this.c.ov.setLines([...a.map((l,c)=>({a:l,b:a[(c+1)%a.length]})),{a:this.o,b:a[0],color:"#6b7280"}]),this.c.ov.setDim(a[0],"R = "+this.c.fmt(this.r)+" \xB7 "+this.sides+" c\xF4t\xE9s")}onPointerDown(e){if(e.button===0){if(!this.o){let n=this.c.snap.snap(e.x,e.y);this.o=n.p,this.pl=fu(n),this.dir=Ie(this.pl.n)[0],this.msg("Cliquez pour le rayon, ou tapez-le puis Entr\xE9e.");return}this.finish(this.r)}}finish(e){if(e<.001)return;let n=this.ring(e);this.c.commit(this.sides>=12?"Cercle":"Polygone",()=>{for(let s=0;s<n.length;s++)this.c.model.drawSegment(n[s],n[(s+1)%n.length])}),this.reset()}onVCB(e){let n=/^\s*(\d+)\s*[cs]\s*$/i.exec(e);if(n)return this.sides=Math.max(3,Math.min(96,+n[1])),this.msg(this.sides+" c\xF4t\xE9s."),!0;let s=An(e,this.units());return s===null||!this.o?!1:(this.finish(s),!0)}};var xo=class extends ve{constructor(){super(...arguments);this.id="pushpull";this.label="Pousser / Tirer";this.key="P";this.icon=le.pushpull;this.vcb="Distance";this.hint="Cliquez une face, montez ou descendez, puis cliquez. Double-clic : r\xE9p\xE9ter la derni\xE8re distance.";this.f=null;this.n=[0,0,1];this.p0=[0,0,0];this.d=0;this.last=0;this.hover=null}reset(){this.f=null,this.d=0,this.setHover(null),super.reset()}setHover(e){e!==this.hover&&(this.hover=e,this.c?.view.setHover(e),this.c?.vp.requestRender())}preview(){let e=this.c.model,n=e.faces.get(this.f);if(!n)return;let s=Et(this.n,this.d),r=[];for(let o of e.rings(n))o.forEach((a,l)=>{let c=e.p(a),u=e.p(o[(l+1)%o.length]),h=wt(c,s),d=wt(u,s);r.push({a:h,b:d,color:"#2f6fdf"},{a:c,b:h,color:"#2f6fdf"})});this.c.ov.setLines(r),this.c.ov.setDim(wt(this.p0,s),this.c.fmt(this.d))}onPointerMove(e){if(this.f==null){let s=this.c.view.pickFace(this.c.vp.rayAt(e.x,e.y));this.setHover(s?s.face:null);return}let n=this.c.snap.snap(e.x,e.y,{noFace:!0});if(n.kind==="endpoint"||n.kind==="midpoint"||n.kind==="edge")this.d=St(gt(n.p,this.p0),this.n),this.c.ov.showSnap(n);else{let s=this.c.vp.rayAt(e.x,e.y),[,r]=ln([s.origin.x,s.origin.y,s.origin.z],[s.direction.x*1e4,s.direction.y*1e4,s.direction.z*1e4],this.p0,this.n);Number.isFinite(r)&&(this.d=r),this.c.ov.showSnap(null)}this.c.store.getState().set({vcbValue:""}),this.preview()}onPointerDown(e){if(e.button===0){if(this.f==null){let n=this.c.view.pickFace(this.c.vp.rayAt(e.x,e.y));if(!n)return;if(this.c.model.faces.get(n.face)?.g){this.msg("\xC9l\xE9ment pos\xE9 : pour le retirer, utilisez la Gomme. Pour pousser le mur ou la dalle, touchez-les \xE0 c\xF4t\xE9.");return}this.f=n.face,this.n=[n.normal.x,n.normal.y,n.normal.z],this.p0=[n.point.x,n.point.y,n.point.z],this.d=0,this.setHover(null),this.msg("D\xE9placez la souris puis cliquez, ou tapez la distance puis Entr\xE9e.");return}this.finish(this.d)}}onDoubleClick(e){if(!this.last)return;let n=this.c.view.pickFace(this.c.vp.rayAt(e.x,e.y));n&&(this.f=null,this.c.commit("Pousser / Tirer",()=>this.c.model.pushPull(n.face,this.last)),this.reset())}finish(e){if(this.f==null||Math.abs(e)<1e-4)return;let n=this.c.commit("Pousser / Tirer",()=>this.c.model.pushPull(this.f,e));n?this.last=e:this.msg("Impossible : le volume deviendrait plat ou retourn\xE9.");let s=n?this.hint:"Impossible : le volume deviendrait plat ou retourn\xE9.";this.reset(),this.msg(s)}onVCB(e){let n=An(e,this.units());return n===null||this.f==null?!1:(this.finish(n*(this.d<0?-1:1)),!0)}};var vo=class extends ve{constructor(){super(...arguments);this.vcb="Larg. ; haut.";this.fit=null;this.down=!1}reset(){this.fit=null,this.down=!1,super.reset()}aim(e){let n=this.c.model,s=this.c.view.pickFace(this.c.vp.rayAt(e.x,e.y));if(this.fit=null,!s){this.c.ov.setLines([]),this.c.ov.setDim(null);return}let r=n.faces.get(s.face)?.g,o=r?n.openingHost(r)?.id??s.face:s.face,a=n.fitOpening(o,[s.point.x,s.point.y,s.point.z],this.kind,this.w,this.h);if(typeof a=="string"){this.c.ov.setLines([]),this.c.ov.setDim(null),this.msg(a);return}this.fit=a;let l=a.ok?"#2f6fdf":"#d23c3c",c=[a.outer,a.inner].flatMap(u=>u.map((h,d)=>({a:h,b:u[(d+1)%4],color:l})));this.c.ov.setLines(c),this.c.ov.setDim(a.outer[3],`${this.c.fmt(this.w)} \xD7 ${this.c.fmt(this.h)} \xB7 \xE0 ${this.c.fmt(a.left)} du bord`+(this.kind==="window"?` \xB7 all\xE8ge ${this.c.fmt(a.sill)}`:"")),this.msg(a.ok?this.hint:"Pas la place ici : essayez un autre endroit ou une taille plus petite.")}onPointerMove(e){this.aim(e)}onPointerDown(e){e.button===0&&(this.down=!0,this.aim(e))}onPointerUp(e){if(!this.down)return;if(this.down=!1,this.c.vp.navigating){this.reset();return}this.aim(e);let n=this.fit;if(!n||!n.ok)return;let s=this.c.commit(this.label,()=>this.c.model.placeOpening(n));this.reset(),s&&this.msg(this.label+" pos\xE9e. Touchez un mur pour en poser une autre, ou tapez une autre taille.")}onVCB(e){let n=fs(e,this.units());if(!n||n.length>2)return!1;let[s,r]=n.length===1?[n[0],this.h]:n;return s>=.4&&s<=6&&r>=.4&&r<=5?(this.w=s,this.h=r,this.fit=null,this.c.ov.clear(),this.msg(`${this.label} de ${this.c.fmt(s)} \xD7 ${this.c.fmt(r)} : touchez un mur pour la poser.`),!0):(this.msg("Taille possible : de 0,40 \xE0 6 m de large et de 0,40 \xE0 5 m de haut."),!0)}},_o=class extends vo{constructor(){super(...arguments);this.id="window";this.label="Fen\xEAtre";this.key="F";this.icon=le.window;this.kind="window";this.w=1.2;this.h=1.2;this.hint="Touchez un mur pour poser la fen\xEAtre. Autre taille : tapez \xAB largeur;hauteur \xBB puis Entr\xE9e."}},yo=class extends vo{constructor(){super(...arguments);this.id="door";this.label="Porte";this.key="D";this.icon=le.door;this.kind="door";this.w=.9;this.h=2.15;this.hint="Touchez un mur pour poser la porte. Autre taille : tapez \xAB largeur;hauteur \xBB puis Entr\xE9e."}};var bo=class extends ve{constructor(){super(...arguments);this.fit=null;this.down=null}reset(){this.fit=null,this.down=null,super.reset()}none(e){this.fit=null,this.c.ov.setLines([]),this.c.ov.setDim(null),this.msg(e)}plane(e,n){let s=new O,r=this.c.vp.rayAt(e.x,e.y);return r.intersectPlane(new we(new O(0,0,1),-n),s)&&s.distanceTo(r.origin)<300?[s.x,s.y,n]:null}show(e,n){this.fit=e,this.c.ov.setLines(this.c.model.itemBoxes(e).flatMap(s=>{let r=s.p;return[0,1,2,3].flatMap(o=>[{a:r[o],b:r[(o+1)%4],color:"#2f6fdf"},{a:r[o+4],b:r[(o+1)%4+4],color:"#2f6fdf"},{a:r[o],b:r[o+4],color:"#2f6fdf"}])})),this.c.ov.setDim(wt(e.p[0],[0,0,e.h]),n),this.msg(this.hint)}onPointerMove(e){this.aim(e)}onPointerDown(e){e.button===0&&(this.down=null,this.aim(e),this.down=e)}onPointerUp(e){if(!this.down)return;if(this.c.vp.navigating){this.reset();return}this.aim(e);let n=this.fit;if(this.down=null,!n)return;let s=this.c.commit(this.label,()=>this.c.model.placeItem(n));this.reset(),s&&this.msg(this.label+" pos\xE9. "+this.hint)}},Mo=class extends bo{constructor(){super(...arguments);this.id="post";this.label="Poteau";this.key="K";this.icon=le.post;this.vcb="C\xF4t\xE9 ; haut.";this.w=.25;this.h=null;this.hint="Touchez le sol, une dalle ou un toit plat pour poser un poteau : il monte jusqu'\xE0 la dalle au-dessus. Autre taille : \xAB c\xF4t\xE9;hauteur \xBB."}aim(e){let n=this.c.view.pickFace(this.c.vp.rayAt(e.x,e.y)),s=this.c.model;if(n&&(n.normal.z<.99||s.faces.get(n.face)?.g)){this.none("Un poteau se pose sur le sol, une dalle ou un toit plat.");return}let r=n?[n.point.x,n.point.y,s.p(s.faces.get(n.face).loop[0])[2]]:this.plane(e,0);if(!r){this.none(this.hint);return}let o=s.fitPost(r,this.w,this.h);if(typeof o=="string"){this.none(o);return}this.show(o,`${this.c.fmt(o.w)} \xD7 ${this.c.fmt(o.w)} \xB7 hauteur ${this.c.fmt(o.h)}`)}onVCB(e){let n=fs(e,this.units());return!n||n.length>2?!1:!(n[0]>=.05&&n[0]<=2)||n.length>1&&!(n[1]>=.2&&n[1]<=12)?(this.msg("Taille possible : c\xF4t\xE9 de 0,05 \xE0 2 m, hauteur de 0,20 \xE0 12 m."),!0):(this.w=n[0],this.h=n.length>1?n[1]:null,this.fit=null,this.c.ov.clear(),this.msg(`Poteau de ${this.c.fmt(this.w)} de c\xF4t\xE9, ${this.h?"hauteur "+this.c.fmt(this.h):"hauteur automatique"} : touchez l'endroit o\xF9 le poser.`),!0)}},So=class extends bo{constructor(){super(...arguments);this.id="rail";this.label="Garde-corps";this.key="G";this.icon=le.rail;this.vcb="Hauteur";this.h=1;this.s=null;this.hint="Touchez le bord d'un toit ou d'une dalle pour prot\xE9ger tout le bord, ou glissez pour n'en faire qu'une partie."}reset(){this.s=null,super.reset()}along(e,n,s){let r=this.c.vp.rayAt(e.x,e.y),o=ee(n,s),[,a]=ln([r.origin.x,r.origin.y,r.origin.z],[r.direction.x*1e3,r.direction.y*1e3,r.direction.z*1e3],n,gt(s,n)),l=Math.max(0,Math.min(o,(Number.isFinite(a)?a:0)*o));return l<.2?0:o-l<.2?o:Math.round(l/.05)*.05}edgeAt(e){let n=this.c.model,s=this.c.vp.rayAt(e.x,e.y),r=[s.origin.x,s.origin.y,s.origin.z],o=[s.direction.x*1e3,s.direction.y*1e3,s.direction.z*1e3],a=this.c.view.pickFace(s),l=a?a.point.distanceTo(s.origin):1/0,c=this.c.vp.size(),u=null,h=22;for(let f of n.faces.values())if(!(f.g||n.normal(f)[2]<.99))for(let x of n.rings(f))x.forEach((g,m)=>{let p=n.p(g),y=gt(n.p(x[(m+1)%x.length]),p),[,v]=ln(r,o,p,y);if(!Number.isFinite(v))return;let _=wt(p,Et(y,Math.max(.001,Math.min(.999,v)))),I=this.c.vp.toScreen(_),T=Math.hypot(I[0]-(e.x-c.left),I[1]-(e.y-c.top));I[2]<1&&T<h&&ee(r,_)<=l+.5&&(h=T,u={f:f.id,p:_})});let d=u;return d&&n.railEdge(d.f,d.p)}aim(e){let n=this.c.model,s=this.down&&Math.hypot(e.x-this.down.x,e.y-this.down.y)>12,r,o;if(s){let l=this.s;if(!l){this.none("Partez du bord d'un toit, d'une dalle ou du sol.");return}if(l.edge){let{a:c,b:u}=l.edge,h=Et(gt(u,c),1/ee(c,u)),d=this.along(e,c,u);r=wt(c,Et(h,Math.min(l.t,d))),o=wt(c,Et(h,Math.max(l.t,d)))}else{let c=this.plane(e,l.p[2]);if(!c)return;let u=d=>Math.round(d/.05)*.05;r=[u(l.p[0]),u(l.p[1]),l.p[2]];let h=gt(c,r);if(Math.abs(h[1])<.12*Math.abs(h[0])?h[1]=0:Math.abs(h[0])<.12*Math.abs(h[1])&&(h[0]=0),o=[u(r[0]+h[0]),u(r[1]+h[1]),r[2]],l.face&&!(n.insideFace(n.faces.get(l.face),r)&&n.insideFace(n.faces.get(l.face),o))){this.none("Le garde-corps doit rester sur la dalle.");return}}}else{let l=this.edgeAt(e);if(this.s=null,typeof l=="string"){this.none(l);return}if(!l){let c=this.c.view.pickFace(this.c.vp.rayAt(e.x,e.y)),u=c&&c.normal.z>.99&&!n.faces.get(c.face)?.g,h=u?this.plane(e,n.p(n.faces.get(c.face).loop[0])[2]):c?null:this.plane(e,0);h&&(this.s={p:h,t:0,face:u?c.face:void 0}),this.none(this.hint);return}this.s={edge:l,t:this.along(e,l.a,l.b),p:l.a},r=l.a,o=l.b}let a=n.fitRail(r,o,this.h);if(typeof a=="string"){this.none(a);return}this.show(a,`${this.c.fmt(ee(r,o))} \xB7 hauteur ${this.c.fmt(this.h)}`)}onVCB(e){let n=An(e,this.units());return n===null?!1:n>=.3&&n<=3?(this.h=n,this.fit=null,this.c.ov.clear(),this.msg(`Garde-corps de ${this.c.fmt(n)} de haut : touchez un bord.`),!0):(this.msg("Hauteur possible : de 0,30 \xE0 3 m."),!0)}};var wo=class extends ve{constructor(){super(...arguments);this.id="move";this.label="D\xE9placer";this.key="M";this.icon=le.move;this.vcb="Distance";this.hint="Faites glisser une fen\xEAtre, une porte, un poteau ou un garde-corps. Tirez le bout d'un garde-corps pour changer sa longueur.";this.g=null;this.fit=null;this.item=null;this.last=null}activate(...e){this.last=null,super.activate(...e)}reset(){this.g=null,this.fit=null,this.item=null,super.reset()}none(e){this.fit=null,this.item=null,this.c.ov.setLines([]),this.c.ov.setDim(null),this.msg(e)}grab(e,n,s=0,r=0){let o=this.c.model,a=o.openings.get(e),l=o.items.get(e);if(!a&&!l)return null;let c=new oi;c.load(JSON.parse(JSON.stringify(o.toJSON()))),c.removeOpening(e);let u={id:e,ghost:c,at:n,from:a?o.openingCenter(a):l.p[0],off:[0,0],op:a,it:l,sx:s,sy:r};if(a){let[h,d]=Ie(o.normal(o.openingHost(e))),f=gt(u.from,n);u.off=[St(f,h),St(f,d)]}if(l?.k==="post"){let h=c.fitPost(l.p[0],l.w,null,!0);u.auto=typeof h!="string"&&Math.abs(h.h-l.h)<.001}if(l?.k==="rail"){let h=ee(l.p[0],l.p[1]),d=St(gt(n,l.p[0]),pe(gt(l.p[1],l.p[0]))),f=Math.min(.4,h*.25);d<f?u.end=0:d>h-f&&(u.end=1)}return u}onPointerDown(e){if(e.button!==0)return;let n=this.c.model,s=this.c.vp.rayAt(e.x,e.y),r=this.c.view.pickFace(s),o=r&&n.faces.get(r.face)?.g;if(this.last=null,!r||!o){this.c.select([],[]),this.msg("Touchez une fen\xEAtre, une porte, un poteau ou un garde-corps, puis faites-le glisser.");return}if(n.items.get(o)?.k==="wall"){this.msg("Une cloison se r\xE8gle dans le bouton Plan, en haut.");return}let a=[r.point.x,r.point.y,r.point.z],l=n.openings.has(o)?n.openingHost(o):void 0;l&&(a=this.onPlane(e,n.p(l.loop[0]),n.normal(l))||a),this.g=this.grab(o,a,e.x,e.y),this.c.select(n.openingFaces(o).map(c=>c.id),[])}onPlane(e,n,s){let r=new O,o=this.c.vp.rayAt(e.x,e.y);return o.intersectPlane(new we().setFromNormalAndCoplanarPoint(new O(...s),new O(...n)),r)&&r.distanceTo(o.origin)<500?[r.x,r.y,r.z]:null}onPointerMove(e){this.g&&(this.fit||this.item||Math.hypot(e.x-this.g.sx,e.y-this.g.sy)>6)&&this.aim(e)}aim(e){let n=this.g,s=this.c.model;if(n.op){let u=this.c.view.pickFace(this.c.vp.rayAt(e.x,e.y)),h=u?s.faces.get(u.face)?.g:void 0,d=h?s.openingHost(h):u?s.faces.get(u.face):void 0;if(!d||Math.abs(s.normal(d)[2])>.01){this.none("Restez sur un mur.");return}let f=s.normal(d),[x,g]=Ie(f),m=this.onPlane(e,s.p(d.loop[0]),f);if(!m)return;this.showOpening(n,d.id,wt(m,wt(Et(x,n.off[0]),Et(g,n.off[1]))),!1);return}let r=n.it;if(n.end!==void 0){let u=this.c.vp.rayAt(e.x,e.y),h=r.p[1-n.end],d=r.p[n.end],f=pe(gt(d,h)),x=[0,0,n.at[2]-h[2]],[,g]=ln([u.origin.x,u.origin.y,u.origin.z],[u.direction.x*1e3,u.direction.y*1e3,u.direction.z*1e3],wt(h,x),f);Number.isFinite(g)&&this.showItem(n,this.stretch(n,Math.max(.3,Math.round((g+ee(h,d)-St(gt(n.at,h),f))/.05)*.05)));return}let o=new O;this.c.vp.camera.getWorldDirection(o);let a=Math.abs(o.z)<.1,l=this.onPlane(e,n.at,a?pe([o.x,o.y,0]):[0,0,1]);if(!l)return;let c=gt(l,n.at);c[2]=0,r.k==="rail"&&(Math.abs(c[1])<.2*Math.abs(c[0])?c[1]=0:Math.abs(c[0])<.2*Math.abs(c[1])&&(c[0]=0),c[0]=Math.round(c[0]/.05)*.05,c[1]=Math.round(c[1]/.05)*.05),this.showItem(n,this.shift(n,c,!1))}stretch(e,n){let s=e.it,r=s.p[1-e.end],o=wt(r,Et(pe(gt(s.p[e.end],r)),n)),a=e.end?[r,o]:[o,r];if(!e.ghost.standsAt(o))return"Le garde-corps doit rester sur la dalle.";let l=e.ghost.fitRail(a[0],a[1],s.h);return typeof l=="string"?l:{...s,p:a}}shift(e,n,s){let r=e.it,o=r.p.map(l=>wt(l,n));if(r.k==="post"){let l=e.ghost.fitPost(o[0],r.w,e.auto?null:r.h,s);return typeof l=="string"?l:e.ghost.standsAt(l.p[0])?{...r,p:l.p,h:l.h}:"Le poteau doit rester sur la dalle."}if(!o.every(l=>e.ghost.standsAt(l)))return"Le garde-corps doit rester sur la dalle.";let a=e.ghost.fitRail(o[0],o[1],r.h);return typeof a=="string"?a:{...r,p:o}}showItem(e,n){if(typeof n=="string"){this.none(n);return}this.item=n,this.c.ov.setLines(this.c.model.itemBoxes(n).flatMap(s=>{let r=s.p;return[0,1,2,3].flatMap(o=>[{a:r[o],b:r[(o+1)%4],color:"#2f6fdf"},{a:r[o+4],b:r[(o+1)%4+4],color:"#2f6fdf"},{a:r[o],b:r[o+4],color:"#2f6fdf"}])})),this.c.ov.setDim(wt(n.p[0],[0,0,n.h]),e.end!==void 0?"Longueur "+this.c.fmt(ee(n.p[0],n.p[1])):"D\xE9plac\xE9 de "+this.c.fmt(ee(n.p[0],e.from))),this.msg("Rel\xE2chez pour poser ici.")}showOpening(e,n,s,r){let o=e.op,a=e.ghost.fitOpening(n,s,o.k,o.w,o.h,r);if(typeof a=="string"){this.none(a);return}this.fit=a;let l=a.ok?"#2f6fdf":"#d23c3c";this.c.ov.setLines([a.outer,a.inner].flatMap(c=>c.map((u,h)=>({a:u,b:c[(h+1)%4],color:l})))),this.c.ov.setDim(a.outer[3],`\xE0 ${this.c.fmt(a.left)} du bord`+(o.k==="window"?` \xB7 all\xE8ge ${this.c.fmt(a.sill)}`:"")),this.msg(a.ok?"Rel\xE2chez pour poser ici.":"Pas la place ici.")}onPointerUp(e){let n=this.g;if(n){if(this.c.vp.navigating){this.reset();return}if(!this.fit&&!this.item&&Math.hypot(e.x-n.sx,e.y-n.sy)<=6){this.reset(),this.msg("Gardez le doigt ou le bouton appuy\xE9 et faites glisser l'\xE9l\xE9ment.");return}this.aim(e),this.drop(n)||(this.reset(),this.msg("Pas la place \xE0 cet endroit : l'\xE9l\xE9ment n'a pas boug\xE9."))}}drop(e){let n=this.c.model,s=this.fit,r=this.item;if(!(s&&s.ok)&&!r)return!1;let o=this.c.commit("D\xE9placer",()=>s?n.moveOpening(e.id,s):n.moveItem(r)),a=n.openings.get(e.id),l=a?n.openingCenter(a):n.items.get(e.id)?.p[0];if(this.reset(),this.c.select(n.openingFaces(e.id).map(h=>h.id),[]),!o||!l)return this.msg("L'\xE9l\xE9ment est d\xE9j\xE0 \xE0 cette place."),!0;let c=gt(l,e.from),u=!a||Math.abs(St(c,n.normal(n.openingHost(e.id))))<1e-6;return this.last=e.end!==void 0?{id:e.id,from:e.from,dir:[0,0,0],end:e.end}:u&&ee(l,e.from)>1e-6?{id:e.id,from:e.from,dir:pe(c)}:null,this.msg(e.end!==void 0?"Longueur chang\xE9e. Pour une longueur exacte, tapez-la puis Entr\xE9e.":this.last?`D\xE9plac\xE9 de ${this.c.fmt(ee(l,e.from))}. Pour une distance exacte, tapez-la puis Entr\xE9e.`:"\xC9l\xE9ment d\xE9plac\xE9 sur un autre mur."),!0}onVCB(e){let n=An(e,this.units()),s=this.last;if(n===null)return!1;if(!s)return this.msg("Faites d'abord glisser l'\xE9l\xE9ment, puis tapez la distance exacte."),!0;let r=this.c.model,o=this.grab(s.id,[0,0,0]);if(!o)return this.last=null,!0;if(s.end!==void 0){if(n<.3)return this.msg("Au moins 0,30 m."),!0;o.end=s.end,this.showItem(o,this.stretch(o,n))}else{let a=wt(s.from,Et(s.dir,n));if(o.op){this.showOpening(o,r.openingHost(s.id).id,a,!0);let l=this.fit;l&&ee(Et(wt(l.inner[0],l.inner[2]),.5),a)>.001&&(this.fit=null)}else this.showItem(o,this.shift(o,gt(a,o.from),!0));o.from=s.from}return this.drop(o)?this.last||(this.last=s):(this.reset(),this.last=s,this.msg("Pas la place \xE0 cette distance : l'\xE9l\xE9ment n'a pas boug\xE9.")),!0}};var Eo=class extends ve{constructor(){super(...arguments);this.id="eraser";this.label="Gomme";this.key="E";this.icon=le.eraser;this.hint="Cliquez ou glissez sur des ar\xEAtes pour les effacer (les faces qu'elles bordent partent avec). Clic sur une face : effacer la face.";this.dragging=!1;this.marked=new Set}reset(){this.dragging=!1,this.marked.clear(),this.c?.select([],[]),super.reset()}onPointerDown(e){e.button===0&&(this.dragging=!0,this.marked.clear(),this.mark(e))}onPointerMove(e){if(this.dragging)this.mark(e);else{let n=this.c.pickEdge(e.x,e.y,7);this.c.select([],n!=null?[n]:[])}}mark(e){let n=this.c.pickEdge(e.x,e.y,7);n!=null&&(this.marked.add(n),this.c.select([],[...this.marked]))}onPointerUp(e){if(this.dragging){if(this.dragging=!1,this.marked.size){let n=[...this.marked];this.c.commit("Gomme",()=>n.forEach(s=>this.c.model.deleteEdge(s)))}else{let n=this.c.view.pickFace(this.c.vp.rayAt(e.x,e.y));n&&this.c.commit("Effacer la face",()=>this.c.model.deleteFace(n.face))}this.marked.clear(),this.c.select([],[])}}},To=class extends ve{constructor(){super(...arguments);this.id="tape";this.label="M\xE8tre";this.key="T";this.icon=le.tape;this.hint="Cliquez deux points pour mesurer la distance.";this.a=null;this.cur=null}reset(){this.a=null,super.reset()}onPointerMove(e){let n=this.c.snap.snap(e.x,e.y,{from:this.a||void 0});this.cur=n,this.c.ov.showSnap(n),this.c.store.getState().set({cursor:n.p}),this.a&&(this.c.ov.setLines([{a:this.a,b:n.p,color:"#b7791f"}]),this.c.ov.setDim(Et(wt(this.a,n.p),.5),this.c.fmt(ee(this.a,n.p))))}onPointerDown(e){if(e.button!==0)return;let n=(this.cur||this.c.snap.snap(e.x,e.y)).p;if(!this.a){this.a=n,this.msg("Cliquez le second point.");return}let s=ee(this.a,n);this.a=null,this.c.ov.setLines([]),this.c.ov.setDim(null),this.msg("Distance mesur\xE9e : "+this.c.fmt(s)+". Cliquez pour une nouvelle mesure.")}},Ao=class extends ve{constructor(){super(...arguments);this.id="paint";this.label="Peinture";this.key="B";this.icon=le.paint;this.hint="Touchez une face pour la peindre. Deux fois de suite : tous les murs. Alt + clic : prendre la couleur d'une face."}reset(){if(super.reset(),this.c){let e=Yn[io(this.c.store.getState().paintColor)];e&&this.msg(e.name+" : touchez une face. Deux fois de suite : tous les murs.")}}value(){let e=this.c.store.getState().paintColor;return e==="#f2efe9"?void 0:e}onDoubleClick(e){let n=this.c.model,s=this.c.view.pickFace(this.c.vp.rayAt(e.x,e.y));if(!s||e.alt||n.faces.get(s.face)?.g)return;let r=a=>{let l=n.normal(n.faces.get(a))[2];return l>.99?1:l<-.99?2:Math.abs(l)<.01?0:3},o=r(s.face);this.c.commit("Peinture",()=>Ql(n,s.face).filter(a=>!n.faces.get(a).g&&r(a)===o).forEach(a=>n.setColor(a,this.value())))}onPointerMove(e){let n=this.c.view.pickFace(this.c.vp.rayAt(e.x,e.y));this.c.view.setHover(n?n.face:null),this.c.vp.requestRender()}onPointerDown(e){if(e.button!==0)return;let n=this.c.view.pickFace(this.c.vp.rayAt(e.x,e.y));if(!n)return;let s=this.c.store.getState();if(e.alt){let o=this.c.model.faces.get(n.face);s.set({paintColor:o?.color||"#f2efe9"});return}let r=s.selection.faces.includes(n.face)?s.selection.faces:[n.face];this.c.commit("Peinture",()=>r.forEach(o=>this.c.model.setColor(o,this.value())))}deactivate(){this.c?.view.setHover(null),super.deactivate()}},Ro=class extends ve{constructor(){super(...arguments);this.id="orbit";this.label="Orbite";this.key="O";this.icon=le.orbit;this.hint="Glissez pour tourner autour du mod\xE8le (ou clic molette avec n'importe quel outil).";this.nav="orbit"}},Co=class extends ve{constructor(){super(...arguments);this.id="pan";this.label="Main";this.key="H";this.icon=le.pan;this.hint="Glissez pour d\xE9placer la vue (ou Maj + clic molette).";this.nav="pan"}},Po=class extends ve{constructor(){super(...arguments);this.id="";this.label="";this.key="";this.icon="";this.hint="";this.disabled="Arrive \xE0 l'\xE9tape 5"}},Io=class extends Po{constructor(){super(...arguments);this.id="rotate";this.label="Rotation";this.key="Q";this.icon=le.rotate}},Lo=class extends Po{constructor(){super(...arguments);this.id="scale";this.label="\xC9chelle";this.key="S";this.icon=le.scale}};var pu=`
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
@container (min-width:1410px){.amod .amod-file span{display:inline}}
@container (max-width:900px){.amod .amod-file{top:58px;left:78px;right:auto}.amod .amod-help{display:none}}
@container (max-height:960px){.amod .amod-tools button:disabled{display:none}}
@container (max-height:860px) and (min-width:601px){
/* ordinateur, tablette et t\xE9l\xE9phone en paysage : outils sur deux colonnes, tous visibles */
.amod .amod-tools{display:grid;grid-template-columns:38px 38px}.amod .amod-tools .sep,.amod .amod-tools button:disabled{display:none}
.amod .amod-tools button{height:38px}.amod .amod-sw{grid-column:1/-1;grid-template-columns:repeat(4,1fr);padding:4px 2px}.amod .amod-sw button{width:auto!important}
.amod .amod-views{left:106px;max-width:calc(100% - 116px)}.amod .amod-help{left:106px}
}
@container (max-height:860px) and (min-width:601px) and (max-width:1140px){.amod .amod-file{top:58px;left:106px;right:auto}.amod .amod-help{display:none}}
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
.amod .pedit,.amod .popt{display:flex;gap:4px 8px;align-items:center;padding:5px 8px;background:var(--card,#fff);border-bottom:1px solid var(--hair,#e3e0da);flex:none}.amod .pedit[hidden],.amod .popt[hidden]{display:none}
.amod .pedit{gap:2px;overflow-x:auto;scrollbar-width:none}.amod .popt{flex-wrap:wrap;min-height:46px;box-sizing:border-box;font-size:13px}
.amod .pedit button,.amod .popt button{flex:none;min-height:36px;min-width:36px;padding:0 11px;white-space:nowrap;font-size:13px}.amod .pedit button:hover,.amod .popt button:hover{background:rgba(0,0,0,.06)}.amod .pedit button.ic{font-size:20px;line-height:1;padding:0 8px}.amod .pedit button:disabled{opacity:.3}
.amod .pedit button[aria-pressed=true]{background:#2f6fdf;color:#fff}.amod .popt label{white-space:nowrap}.amod .popt select,.amod .popt input{height:34px;border:1px solid var(--hair,#d9d6d0);border-radius:9px;padding:0 6px;background:var(--card,#fff);color:inherit;font:inherit;font-size:16px;width:auto}.amod .popt input{width:130px}.amod .popt input.n{width:58px;text-align:right}
.amod .pnames{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;max-width:100%}.amod .pnames button{border:1px solid var(--hair,#d9d6d0)}.amod .pmsg{color:#555;line-height:1.3}
@container (max-width:600px){.amod .pbar{flex-direction:column;align-items:stretch;gap:6px}.amod .pact{justify-content:space-between}.amod .pbar select{font-size:16px}.amod .pbody{padding:8px}.amod .pedit{justify-content:space-between;gap:0}.amod .pedit button{padding:0 8px}.amod .pedit button.ic{padding:0 4px;min-width:32px}.amod .popt{min-height:86px;align-content:flex-start}.amod .amod-file button{min-width:0}}
@container (max-width:340px){.amod .pedit button{padding:0 5px}.amod .pedit button.ic{padding:0 2px;min-width:28px}}
@media (prefers-reduced-motion:reduce){.amod *{transition:none!important}}
`;var bx=["#f2efe9","#c9a27a","#b85042","#e7d8b8","#8a9a5b","#6b7f99","#3a3d42","#d9d4cb"],ie=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e&&(n.innerHTML=e),n},Do=class{constructor(t,e,n,s,r){this.root=t;this.store=e;this.act=s;this.describe=r;this.toolBtns=new Map;this.viewBtns=new Map;this.projBtns=new Map;this.swBtns=[];this.toastT=0;this.toastEl=null;if(!document.getElementById("amod-css")){let m=ie("style");m.id="amod-css",m.textContent=pu,document.head.appendChild(m)}let o=ie("div","amod-tools amod-panel");o.setAttribute("role","toolbar"),o.setAttribute("aria-label","Outils"),o.setAttribute("aria-orientation","vertical"),[["select"],["line","rect","circle"],["window","door","post","rail"],["pushpull","move","rotate","scale"],["tape","eraser","paint"],["orbit","pan"]].forEach((m,p)=>{p&&o.appendChild(ie("div","sep"));for(let y of m){let v=n.find(I=>I.id===y);if(!v)continue;let _=ie("button","",v.icon+`<i>${v.key==="Espace"?"\u2423":v.key}</i>`);_.type="button",_.title=`${v.label} (${v.key})${v.disabled?" \u2014 "+v.disabled:""}`,_.setAttribute("aria-label",v.label),_.setAttribute("aria-pressed","false"),v.disabled&&(_.disabled=!0),_.addEventListener("click",()=>s.activate(y)),o.appendChild(_),this.toolBtns.set(y,_)}if(m.includes("paint")){let y=ie("div","amod-sw");bx.forEach(v=>{let _=ie("button");_.type="button",_.style.background=v,_.title="Couleur de peinture",_.dataset.c=v,_.setAttribute("aria-label","Couleur "+v),_.addEventListener("click",()=>{e.getState().set({paintColor:v}),s.activate("paint")}),y.appendChild(_),this.swBtns.push(_)});for(let v of Yn){let _=ie("button");_.type="button",_.className="mat",_.title=v.name,_.dataset.c=Zl(v),_.setAttribute("aria-label","Mat\xE9riau "+v.name);let I=so(v),T=document.createElement("canvas");T.width=T.height=48,T.getContext("2d").drawImage(I,0,0,256,256,0,0,48,48),_.appendChild(T),_.addEventListener("click",()=>{e.getState().set({paintColor:Zl(v)}),s.activate("paint")}),y.appendChild(_),this.swBtns.push(_)}o.appendChild(y)}});let l=ie("div","amod-views amod-panel");l.setAttribute("role","toolbar"),l.setAttribute("aria-label","Vues"),["persp","top","front","right","iso"].forEach(m=>{let p=ie("button","",Kl[m].label);p.type="button",p.addEventListener("click",()=>s.view(m)),l.appendChild(p),this.viewBtns.set(m,p)}),l.appendChild(ie("span","sp")),this.inB=ie("button","","Int\xE9rieur"),this.inB.type="button",this.inB.setAttribute("aria-label","Int\xE9rieur"),this.inB.title="Voir l'int\xE9rieur, niveau par niveau",this.inB.setAttribute("aria-pressed","false"),this.inB.addEventListener("click",()=>s.interior()),l.append(this.inB,ie("span","sp")),[["perspective","Perspective"],["orthographic","Parall\xE8le"]].forEach(([m,p])=>{let y=ie("button","",p);y.type="button",y.title=m==="perspective"?"Projection en perspective":"Projection parall\xE8le (orthographique)",y.addEventListener("click",()=>s.projection(m)),l.appendChild(y),this.projBtns.set(m,y)}),l.appendChild(ie("span","sp"));let c=ie("button","","Tout voir");c.type="button",c.title="Cadrer tout le mod\xE8le (Maj + Z)",c.addEventListener("click",()=>s.frameAll()),l.appendChild(c);let u=ie("div","amod-file amod-panel");u.setAttribute("role","toolbar"),u.setAttribute("aria-label","Fichier");let h=(m,p,y,v)=>{let _=ie("button","",le[m]+`<span>${p}</span>`);return _.type="button",_.title=y,_.setAttribute("aria-label",p),_.addEventListener("click",v),u.appendChild(_),_};this.undoB=h("undo","","Annuler (Ctrl + Z)",s.undo),this.redoB=h("redo","","R\xE9tablir (Ctrl + Y)",s.redo),this.undoB.setAttribute("aria-label","Annuler"),this.redoB.setAttribute("aria-label","R\xE9tablir"),u.appendChild(ie("span","sp")),h("file","Nouveau","Nouveau mod\xE8le",s.newModel),h("open","Ouvrir","Ouvrir un mod\xE8le (.json) (Ctrl + O)",s.open),h("save","Enregistrer","Enregistrer le mod\xE8le (.json) (Ctrl + S)",s.save),h("plan","Plan","Plan 2D avec les cotes, et PDF",s.plan),h("image","Image","Image PNG de la vue",s.png),h("save","OBJ","Exporter en OBJ",s.obj);let d=ie("div","amod-status amod-panel");this.msg=ie("div","msg"),this.msg.setAttribute("aria-live","polite"),this.vcbBox=ie("label","vcb"),this.vcbLab=ie("span"),this.vcbInput=ie("input"),this.vcbInput.inputMode="decimal",this.vcbInput.autocomplete="off",this.vcbInput.enterKeyHint="done",matchMedia("(pointer: coarse)").matches&&(this.vcbInput.inputMode="text"),this.vcbInput.addEventListener("keydown",m=>{if(m.key==="Enter"){m.preventDefault();let p=this.vcbInput.value;this.vcbInput.value="",s.vcb(p),this.vcbInput.value="",e.getState().set({vcbValue:""})}m.stopPropagation()}),this.vcbInput.addEventListener("input",()=>e.getState().set({vcbValue:this.vcbInput.value})),this.vcbBox.append(this.vcbLab,this.vcbInput),this.xyz=ie("div","xyz");let f=ie("select");f.setAttribute("aria-label","Unit\xE9s"),["m","cm","mm"].forEach(m=>f.add(new Option(m,m))),f.addEventListener("change",()=>e.getState().set({units:f.value})),f.addEventListener("keydown",m=>m.stopPropagation()),d.append(this.msg,this.vcbBox,this.xyz,f),this.info=ie("div","amod-info amod-panel"),this.info.setAttribute("aria-live","polite");let x=ie("div","amod-help amod-panel","<b>Navigation</b><br>Molette : zoom vers le curseur \xB7 Clic molette + glisser : orbite \xB7 Maj + clic molette : d\xE9placer \xB7 Tactile : 1 doigt orbite, 2 doigts d\xE9placer et pincer.<br><b>Dessin</b> : tapez une cote puis Entr\xE9e pendant le trac\xE9."),g=ie("button","","\xD7");g.type="button",g.setAttribute("aria-label","Fermer l'aide"),g.addEventListener("click",()=>x.remove()),x.appendChild(g),t.append(o,l,u,this.info,x,d),this.unsub=e.subscribe(m=>this.update(m)),this.update(e.getState())}setInterior(t){this.inB.textContent=t||"Int\xE9rieur",this.inB.setAttribute("aria-label",t?"Int\xE9rieur : "+t:"Int\xE9rieur"),this.inB.setAttribute("aria-pressed",String(!!t))}update(t){this.root.dataset.tool=t.activeTool,this.toolBtns.forEach((s,r)=>s.setAttribute("aria-pressed",String(r===t.activeTool))),this.viewBtns.forEach((s,r)=>s.setAttribute("aria-pressed",String(r===t.view))),this.projBtns.forEach((s,r)=>s.setAttribute("aria-pressed",String(r===t.projection))),this.swBtns.forEach(s=>s.setAttribute("aria-pressed",String(s.dataset.c===t.paintColor))),this.msg.textContent=t.message,this.vcbBox.hidden=!t.vcbLabel,this.vcbLab.textContent=t.vcbLabel,this.vcbInput.placeholder=t.vcbLabel,this.vcbInput.setAttribute("aria-label",t.vcbLabel||"Cote"),document.activeElement!==this.vcbInput&&this.vcbInput.value!==t.vcbValue&&(this.vcbInput.value=t.vcbValue);let e=t.cursor;this.xyz.innerHTML=e?`<i class="x">X</i> ${Ne(e[0],t.units)} &nbsp;<i class="y">Y</i> ${Ne(e[1],t.units)} &nbsp;<i class="z">Z</i> ${Ne(e[2],t.units)}`:"",this.undoB.disabled=!t.canUndo,this.redoB.disabled=!t.canRedo,this.undoB.title=t.canUndo?`Annuler \xAB ${t.undoLabel} \xBB (Ctrl + Z)`:"Rien \xE0 annuler",this.redoB.title=t.canRedo?`R\xE9tablir \xAB ${t.redoLabel} \xBB (Ctrl + Y)`:"Rien \xE0 r\xE9tablir";let n=this.describe(t);this.info.hidden=!n,this.info.innerHTML=n}same(t,e){let n=document.createElement("div");return n.style.background=e,n.style.background===t}toast(t){this.toastEl?.remove();let e=ie("div","amod-toast","");e.textContent=t,this.root.appendChild(e),this.toastEl=e,clearTimeout(this.toastT),this.toastT=window.setTimeout(()=>e.remove(),2400)}dispose(){this.unsub()}};var mu="architmind-modeler";function tc(i){return JSON.stringify({format:mu,version:1,unit:"m",model:i.toJSON()})}function ec(i){let t=JSON.parse(i);if(t&&t.format===mu&&t.model&&Array.isArray(t.model.v))return t.model;throw new Error("Ce fichier n'est pas un mod\xE8le ArchitMind.")}function ps(i,t,e="application/json"){let n=typeof t=="string"?new Blob([t],{type:e}):t,s=document.createElement("a");s.href=URL.createObjectURL(n),s.download=i,s.rel="noopener",document.body.appendChild(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(s.href),4e3)}function gu(i){return new Promise(t=>{let e=document.createElement("input");e.type="file",e.accept=i,e.onchange=()=>t(e.files?.[0]||null),e.click()})}function xu(i,t){let e=["# ArchitMind \u2014 mod\xE8le export\xE9","o architmind"],n=0;for(let s of i.faces.values()){let r;try{r=t.triangulate(s)}catch{continue}for(let o=0;o<r.length;o+=3){for(let a=0;a<3;a++){let l=r[o+a];e.push(`v ${l[0].toFixed(4)} ${l[2].toFixed(4)} ${(-l[1]).toFixed(4)}`)}e.push(`f ${n+1} ${n+2} ${n+3}`),n+=3}}return e.join(`
`)+`
`}var nc="am_modeler_draft_v1";function vu(i){try{localStorage.setItem(nc,tc(i))}catch{}}function _u(){try{let i=localStorage.getItem(nc);return i?ec(i):null}catch{return null}}function yu(){try{localStorage.removeItem(nc)}catch{}}var Mx=.05,Ws=(i,t,e)=>{let n=e[0]-t[0],s=e[1]-t[1],r=Math.max(0,Math.min(1,((i[0]-t[0])*n+(i[1]-t[1])*s)/(n*n+s*s||1)));return Math.hypot(t[0]+n*r-i[0],t[1]+s*r-i[1])},bu=(i,t)=>{if(t[0]<i.x0||t[0]>i.x1)return!1;let e=(t[0]-i.x0)/(i.x1-i.x0||1);return t[1]>=i.a0+(i.a1-i.a0)*e&&t[1]<=i.b0+(i.b1-i.b0)*e},Je=(i,t)=>i.traps.some(e=>bu(e,t));function Mu(i,t,e=.3){let n=[];for(let f of[...i,...t])f.forEach((x,g)=>n.push([x,f[(g+1)%f.length]]));let s=n.map(f=>f[0][0]);for(let f=0;f<n.length;f++)for(let x=f+1;x<n.length;x++){let[g,m]=n[f],[p,y]=n[x],v=m[0]-g[0],_=m[1]-g[1],I=y[0]-p[0],T=y[1]-p[1],A=v*T-_*I;if(Math.abs(A)<1e-12)continue;let U=((p[0]-g[0])*T-(p[1]-g[1])*I)/A,w=((p[0]-g[0])*_-(p[1]-g[1])*v)/A;U>0&&U<1&&w>0&&w<1&&s.push(g[0]+v*U)}s=s.sort((f,x)=>f-x).filter((f,x,g)=>!x||f-g[x-1]>1e-7);let r=f=>i.some(x=>Ee(f,x))&&!t.some(x=>Ee(f,x)),o=[],a=[],l=f=>a[f]===f?f:a[f]=l(a[f]),c=(f,x)=>{a[l(f)]=l(x)},u=[];for(let f=0;f+1<s.length;f++){let x=s[f],g=s[f+1],m=(x+g)/2,p=n.filter(([v,_])=>Math.min(v[0],_[0])<m&&Math.max(v[0],_[0])>m).map(([v,_])=>{let I=T=>v[1]+(_[1]-v[1])*(T-v[0])/(_[0]-v[0]);return[I(x),I(m),I(g)]}).sort((v,_)=>v[1]-_[1]),y=[];for(let v=0;v+1<p.length;v++){let _=p[v],I=p[v+1];if(I[1]-_[1]<1e-7||!r([m,(_[1]+I[1])/2]))continue;let T=o.length;o.push({x0:x,x1:g,a0:_[0],a1:_[2],b0:I[0],b1:I[2]}),a.push(T);let A=y[y.length-1];A!==void 0&&Math.abs(o[A].b0-_[0])+Math.abs(o[A].b1-_[2])<1e-6&&c(T,A),y.push(T)}for(let v of u)for(let _ of y)Math.min(o[v].b1,o[_].b0)-Math.max(o[v].a1,o[_].a0)>Mx&&c(v,_);u=y}let h=new Map;o.forEach((f,x)=>{let g=l(x);(h.get(g)||h.set(g,[]).get(g)).push(f)});let d=[];for(let f of h.values()){let x=f.reduce((I,T)=>I+(T.b0-T.a0+T.b1-T.a1)/2*(T.x1-T.x0),0);if(x<e)continue;let g=[Math.min(...f.map(I=>I.x0)),Math.min(...f.map(I=>Math.min(I.a0,I.a1))),Math.max(...f.map(I=>I.x1)),Math.max(...f.map(I=>Math.max(I.b0,I.b1)))],m=[(g[0]+g[2])/2,(g[1]+g[3])/2],p=m,y=-1,v=0,_=n.filter(([I,T])=>Math.max(I[0],T[0])>g[0]-.1&&Math.min(I[0],T[0])<g[2]+.1&&Math.max(I[1],T[1])>g[1]-.1&&Math.min(I[1],T[1])<g[3]+.1);for(let I=1;I<20;I++)for(let T=1;T<20;T++){let A=[g[0]+(g[2]-g[0])*I/20,g[1]+(g[3]-g[1])*T/20];if(!f.some(M=>bu(M,A)))continue;let U=Math.min(..._.map(M=>Ws(A,M[0],M[1]))),w=U-.03*Math.hypot(A[0]-m[0],A[1]-m[1]);w>y&&(y=w,p=A,v=U)}d.push({traps:f,area:x,box:g,at:p,r:v})}return d.sort((f,x)=>Math.abs(f.at[1]-x.at[1])>1?x.at[1]-f.at[1]:f.at[0]-x.at[0])}var Fe=(i,t)=>[i[0]-t[0],i[1]-t[1]],Ye=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e],ci=(i,t)=>i[0]*t[0]+i[1]*t[1],Xs=i=>[-i[1],i[0]],Su=i=>Math.round(i/.05)*.05,Ue=(i,t)=>[i.p[t][0],i.p[t][1]],Rn=i=>{let t=Ue(i,0),e=Ue(i,1),n=Math.hypot(...Fe(e,t))||1,s=[(e[0]-t[0])/n,(e[1]-t[1])/n],r=Xs(s),o=i.w/2;return[Ye(t,r,-o),Ye(e,r,-o),Ye(e,r,o),Ye(t,r,o)]};function Uo(i,t,e,n){let s=null,r=(o,a)=>o.forEach((l,c)=>{let u=o[(c+1)%o.length],h=Fe(u,l),d=e[0]*h[1]-e[1]*h[0];if(Math.abs(d)<1e-9)return;let f=Fe(l,t),x=(f[0]*h[1]-f[1]*h[0])/d,g=(f[0]*e[1]-f[1]*e[0])/d;x>1e-6&&g>=-1e-6&&g<=1+1e-6&&(!s||x<s.t)&&(s={t:x,wall:a,cos:Math.abs(d)/Math.hypot(...h)})});for(let o of i.loops)o.closed&&!o.solid?r(o.inner,!0):o.solid&&r(o.p,!1);for(let o of i.walls)o.id!==n&&r(Rn(o),!1);return s}function Sx(i){let t=0,e=[1,0];for(let n of i.loops)n.outer&&n.p.forEach((s,r)=>{let o=Fe(n.p[(r+1)%n.p.length],s),a=Math.hypot(...o);a>t+1e-6&&(t=a,e=[o[0]/a,o[1]/a])});return e}function ic(i,t,e,n,s,r=.1){let o=Fe(e,t),a=Math.hypot(...o);if(a<.4)return"Faites glisser d'un mur \xE0 l'autre.";let l=[o[0]/a,o[1]/a],c=Sx(i);for(let m of[c,Xs(c)])if(Math.abs(ci(l,m))>.966){let p=ci(l,m)>0?1:-1,y=Ye(t,o,.5);l=[m[0]*p,m[1]*p],t=Ye(y,l,-a/2),e=Ye(y,l,a/2)}let u=Xs(l),h=Ye(t,l,a/2);if(!i.rooms.some(m=>Je(m,h))&&!i.rooms.some(m=>Je(m,Ye(h,u,.15))||Je(m,Ye(h,u,-.15))))return"Tracez la cloison \xE0 l'int\xE9rieur de la maison.";let d=null;for(let m of i.walls){let p=Ue(m,0),y=Fe(Ue(m,1),p),v=ci(Fe(p,h),u);Math.abs(y[0]*l[1]-y[1]*l[0])<.02*Math.hypot(...y)&&Math.abs(v)<n*.35&&(d===null||Math.abs(v)<Math.abs(d))&&(d=v)}if(d===null){let m=Uo(i,h,u),p=Uo(i,h,[-u[0],-u[1]]),y=m&&(!p||m.t<p.t)?m:p;if(y){let v=Math.max(0,Su(y.t-r/2));d=(y===m?1:-1)*(y.t-r/2-v)}}d&&(t=Ye(t,u,d),e=Ye(e,u,d));let f=(m,p)=>{let y=Math.min(n,a*.45),v=Uo(i,Ye(m,p,-y),p);return v&&v.t<y+Math.max(y,.75)?Ye(m,p,-y+v.t+(v.wall?s/Math.max(.3,v.cos)-.02:.05)):m},x=f(t,[-l[0],-l[1]]),g=f(e,l);return Math.hypot(...Fe(g,x))<.4?"Trop court : au moins 0,40 m.":i.walls.some(m=>{let p=[Ue(m,0),Ue(m,1)],y=p.map(_=>ci(Fe(_,x),l)),v=p.map(_=>Math.abs(ci(Fe(_,x),u)));return Math.max(...v)<.09&&Math.min(Math.max(...y),Math.hypot(...Fe(g,x)))-Math.max(Math.min(...y),0)>.15})?"Il y a d\xE9j\xE0 une cloison ici.":{id:0,k:"wall",p:[[x[0],x[1],i.z],[g[0],g[1],i.z]],w:r,h:i.height}}function No(i,t){let e=Ue(t,0),n=Ue(t,1),s=Math.hypot(...Fe(n,e)),r=[(n[0]-e[0])/s,(n[1]-e[1])/s],o=Xs(r),a=Math.abs(o[0])>Math.abs(o[1]);return(a?o[0]>0:o[1]>0)&&(o=[-o[0],-o[1]]),[o,[-o[0],-o[1]]].map((l,c)=>{let u=Uo(i,Ye(e,r,s/2),l,t.id);return{n:l,d:u?u.t-t.w/2:NaN,name:a?c?"droite":"gauche":c?"haut":"bas"}})}function wu(i,t,e){let[n,s]=No(i,t);return!(e>=0&&Number.isFinite(n.d))||Number.isFinite(s.d)&&e>n.d+s.d?"Cette distance ne tient pas dans la pi\xE8ce.":{...t,p:t.p.map(r=>[r[0]+n.n[0]*(n.d-e),r[1]+n.n[1]*(n.d-e),r[2]])}}function sc(i,t,e){let n=null;for(let s of i.walls){let r=Ue(s,0),o=Ue(s,1),a=Math.max(0,Ws(t,r,o)-s.w/2),l=Math.hypot(...Fe(o,r)),c=[(o[0]-r[0])/l,(o[1]-r[1])/l];if(a>e||n&&a>=n.d)continue;let u=ci(Fe(t,r),c);n={q:s,t:u,d:a,side:ci(Fe(t,r),Xs(c))>=0?1:-1,door:(s.doors||[]).findIndex(h=>Math.abs(h.t-u)<h.w/2)}}return n}function Eu(i,t,e,n){let s=t.q,r=s.doors||[];if(t.door>=0){let f=r[t.door],x=f.s===1?{...f,s:-1}:{...f,s:1,r:f.r?0:1};return{...s,doors:r.map((g,m)=>m===t.door?x:g)}}let o=Math.hypot(...Fe(Ue(s,1),Ue(s,0))),a=Ue(s,0),l=[(Ue(s,1)[0]-a[0])/o,(Ue(s,1)[1]-a[1])/o],c=f=>i.loops.some(x=>x.outer&&x.p.some((g,m)=>Ws(f,g,x.p[(m+1)%x.p.length])<.05))?n:.05,u=c(a)+.05+e/2,h=o-c(Ue(s,1))-.05-e/2;if(h<u-1e-6)return"Cette cloison est trop courte pour cette porte.";let d=Math.max(u,Math.min(h,Su(t.t)));return r.some(f=>Math.abs(f.t-d)<(f.w+e)/2+.05)?"Pas la place : il y a d\xE9j\xE0 une porte \xE0 c\xF4t\xE9.":i.walls.some(f=>f.id!==s.id&&[0,1].some(x=>{let g=Ue(f,x),m=ci(Fe(g,a),l);return Ws(g,a,Ue(s,1))<.15&&Math.abs(m-d)<(e+f.w)/2}))?"Pas la place : une autre cloison arrive ici.":{...s,doors:[...r,{t:d,w:e,h:Math.min(2.04,s.h-.05),s:t.side,r:0}]}}function Tu(i,t,e){let n=new Set([...i.items.values()].filter(s=>s.k==="room"&&s.id!==e).map(s=>s.name));if(!n.has(t))return t;for(let s=2;;s++)if(!n.has(t+" "+s))return t+" "+s}var Au=1.2,hi=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1]),Ru=i=>i.reduce((t,e,n)=>{let s=i[(n+1)%i.length];return t+e[0]*s[1]-s[0]*e[1]},0)/2;function Cu(i,t){let e=[];t+=.00137;for(let n of i.faces.values()){let s=i.normal(n),r=Math.hypot(s[0],s[1]);if(r<.05)continue;let o=[-s[1]/r,s[0]/r],a=[];for(let l of i.rings(n))l.forEach((c,u)=>{let h=i.p(c),d=i.p(l[(u+1)%l.length]);if(h[2]>t!=d[2]>t){let f=(t-h[2])/(d[2]-h[2]);a.push([h[0]+(d[0]-h[0])*f,h[1]+(d[1]-h[1])*f])}});a.sort((l,c)=>(l[0]-c[0])*o[0]+(l[1]-c[1])*o[1]);for(let l=0;l+1<a.length;l+=2)hi(a[l],a[l+1])>1e-4&&e.push({a:a[l],b:a[l+1]})}return e}function wx(i){let t=new Set(i),e=[];for(;t.size;){let n=[...t].find(o=>![...t].some(a=>a!==o&&hi(a.b,o.a)<.002))||[...t][0];t.delete(n);let s=[n.a,n.b],r=!1;for(;;){let o=s[s.length-1];if(s.length>2&&hi(o,s[0])<.002){s.pop(),r=!0;break}let a=[...t].find(l=>hi(l.a,o)<.002);if(!a)break;t.delete(a),s.push(a.b)}for(let o=s.length-1;o>=0&&s.length>2;o--){if(!r&&(o===0||o===s.length-1))continue;let a=s[(o-1+s.length)%s.length],l=s[o],c=s[(o+1)%s.length];Math.abs((l[0]-a[0])*(c[1]-l[1])-(l[1]-a[1])*(c[0]-l[0]))<1e-6*Math.max(1,hi(a,c))&&s.splice(o,1)}e.push({p:s,closed:r})}return e}function Ex(i,t,e=!0){let n=i.length,s=r=>{let o=i[(r+n)%n],a=i[(r+1+n)%n],l=hi(o,a)||1;return[(a[0]-o[0])/l,(a[1]-o[1])/l]};return i.map((r,o)=>{let a=s(!e&&o===n-1?o-1:o),l=s(!e&&o===0?0:o-1),c=1+a[0]*l[0]+a[1]*l[1],u=t/Math.max(.2,c);return[r[0]-(a[1]+l[1])*u,r[1]+(a[0]+l[0])*u]})}function ms(i,t=[]){let e=i.map(h=>h[0]),n=i.map(h=>h[1]),s=Math.min(...e),r=Math.max(...e),o=Math.min(...n),a=Math.max(...n),l=[(s+r)/2,(o+a)/2],c=-1,u=(h,d)=>Math.min(...d.map((f,x)=>{let g=d[(x+1)%d.length],m=g[0]-f[0],p=g[1]-f[1],y=Math.max(0,Math.min(1,((h[0]-f[0])*m+(h[1]-f[1])*p)/(m*m+p*p||1)));return Math.hypot(f[0]+m*y-h[0],f[1]+p*y-h[1])}));for(let h=1;h<24;h++)for(let d=1;d<24;d++){let f=[s+(r-s)*h/24,o+(a-o)*d/24];if(!Ee(f,i)||t.some(g=>Ee(f,g)))continue;let x=Math.min(u(f,i),...t.map(g=>u(f,g)))-.02*hi(f,[(s+r)/2,(o+a)/2]);x>c&&(c=x,l=f)}return l}function Fo(i,t=.2){if(!i.bounds()||!i.faces.size)return[];let n=new oi;n.load(JSON.parse(JSON.stringify(i.toJSON())));for(let u of[...i.items.keys(),...i.openings.keys()])n.removeOpening(u);let s=[...n.faces.values()].filter(u=>Math.abs(n.normal(u)[2])>.99).map(u=>({z:n.p(u.loop[0])[2],up:n.normal(u)[2]>0,area:n.area(u),p:u.loop.map(h=>n.p(h).slice(0,2))})),r=[...n.faces.values()].flatMap(u=>u.loop.map(h=>n.p(h)[2]));if(!r.length)return[];let o=Math.min(...r),a=u=>{let h=i.openingCenter(u)[2];return{lo:h-u.h/2,mid:h}},l=[o],c=[...s.filter(u=>u.up&&u.area>4).map(u=>({z:u.z,a:u.area})),...[...i.openings.values()].filter(u=>u.k==="door").map(u=>({z:a(u).lo-.02,a:1e3}))].sort((u,h)=>h.a-u.a);for(let u of c)l.every(h=>Math.abs(h-u.z)>1.99)&&Cu(n,u.z+Au).length&&l.push(u.z);for(let u of[...i.openings.values()].sort((h,d)=>a(h).mid-a(d).mid)){let h=a(u),d=Math.max(...l.filter(f=>f<=h.mid));if(h.mid-d>3.3){let f=Math.max(d+2.2,Math.round((h.lo-1)/.05)*.05);l.every(x=>Math.abs(x-f)>1.99)&&l.push(f)}}return l.sort((u,h)=>u-h),l.map((u,h)=>{let d=l[h+1]??1/0,f=u+Au,g=wx(Cu(n,f)).map(({p:P,closed:F})=>{let Z=F?Ru(P):0,B=P.reduce((it,ot,R)=>it+(F||R<P.length-1?hi(ot,P[(R+1)%P.length]):0),0),j=Ex(P,F?t:.1,F);return{p:P,closed:F,area:Z,inner:j,outer:!1,solid:F&&Z>0&&(2*Z/B<.45||Ru(j)<.05)}});for(let P of g)P.outer=P.closed&&P.area>0&&!P.solid&&!g.some(F=>F!==P&&F.closed&&!F.solid&&F.area>P.area&&Ee(ms(P.p),F.p));let m=g.filter(P=>P.outer),p=g.filter(P=>P.closed&&P.area<0),y=P=>m.some(F=>Ee(P,F.p))&&!p.some(F=>Ee(P,F.p)),v=[...i.openings.values()].filter(P=>{let F=a(P).mid;return F>=u&&F<d}).map(P=>{let F=i.normal(i.openingHost(P.id)),Z=i.openingCenter(P),B=Ie(F)[0];return{k:P.k,c:[Z[0],Z[1]],n:[F[0],F[1]],u:[B[0],B[1]],w:P.w,h:P.h,sill:Z[2]-P.h/2-u}}),_=[...i.items.values()].filter(P=>P.p[0][2]>u-.3&&P.p[0][2]<Math.min(d-.3,u+2)),I=h?s.filter(P=>P.up&&Math.abs(P.z-u)<.05&&P.area>1&&!y(ms(P.p))).map(P=>({p:P.p,area:P.area})):[],T=[...i.items.values()].filter(P=>Math.abs(P.p[0][2]-u)<.3),A=T.filter(P=>P.k==="wall"),U=T.filter(P=>P.k==="room"),w=s.filter(P=>P.z>u+1.8&&m.some(F=>Ee(ms(F.p),P.p)||Ee(ms(P.p),F.p))).map(P=>P.z),M=Math.min(d,...w)-u,L=Number.isFinite(M)?M:2.8,$=Mu(m.map(P=>P.inner),[...p.map(P=>P.inner),...g.filter(P=>P.solid).map(P=>P.p),...A.map(Rn)]),E=0,D=$.map(P=>{let F=U.find(Z=>Je(P,[Z.p[0][0],Z.p[0][1]]));return{...P,name:F?.name&&String(F.name).slice(0,28)||($.length>1?"Pi\xE8ce "+ ++E:""),id:F?.id}});return{z:u,height:L,walls:A,rooms:D,name:h?"\xC9tage "+h:"Rez-de-chauss\xE9e",loops:g,openings:v,terraces:I,posts:_.filter(P=>P.k==="post").map(P=>({c:[P.p[0][0],P.p[0][1]],w:P.w})),rails:_.filter(P=>P.k==="rail").map(P=>P.p.map(F=>[F[0],F[1]])),below:s.filter(P=>P.up&&P.z<=f&&(h>0||P.z>o+.001)).map(P=>P.p),above:s.filter(P=>P.up&&P.z>f).map(P=>P.p),net:D.reduce((P,F)=>P+F.area,0),gross:m.reduce((P,F)=>P+F.area,0)+p.reduce((P,F)=>P+F.area,0)}})}var Me=297,Te=210,Jt="#16181b",gs="#8a9099",Ys="#3b5b8c",Tx=[20,25,50,75,100,125,150,200,250,300,400,500,750,1e3,2e3],ce=(i,t=2)=>i.toFixed(t).replace(".",","),Pu=[278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584],Oo=(i,t,e=!1)=>{let n=0,s=e?1.06:1;for(let r of i.normalize("NFD").replace(/[\u0300-\u036f]/g,"")){let o=r.charCodeAt(0)-32;n+=r==="\xB2"?333:r==="\xD7"?584:r==="\xB7"?278:o<32?Pu[o]??556:(Pu[o]??556)*s}return n/1e3*t};function rc(i,t,e,n,s){i.push({t:"poly",p:[[8,8],[Me-8,8],[Me-8,Te-8],[8,Te-8]],close:!0,stroke:Jt,w:.35},{t:"poly",p:[[8,Te-26],[Me-8,Te-26]],stroke:Jt,w:.25}),i.push({t:"text",x:12,y:Te-18.5,s:t,size:5,bold:!0,c:Jt},{t:"text",x:12,y:Te-12,s:e,size:3,c:Jt},{t:"text",x:Me-12,y:Te-18.5,s:"ArchitMind",size:4.2,bold:!0,al:"e",c:Jt},{t:"text",x:Me-12,y:Te-12,s:n+" \xB7 page "+s,size:3,al:"e",c:Jt}),i.push({t:"text",x:Me/2+28,y:Te-18.5,s:"Document indicatif tir\xE9 du dessin 3D.",size:2.6,al:"m",c:gs},{t:"text",x:Me/2+28,y:Te-14,s:"\xC0 faire v\xE9rifier par un professionnel avant travaux.",size:2.6,al:"m",c:gs})}function Ax(i,t,e,n){let s=[],r=[...i.loops.flatMap(R=>R.p),...i.posts.flatMap(R=>[[R.c[0]-R.w/2,R.c[1]-R.w/2],[R.c[0]+R.w/2,R.c[1]+R.w/2]]),...i.rails.flat(),...i.terraces.flatMap(R=>R.p),...i.above.flat(),...i.below.flat()],o=r.map(R=>R[0]),a=r.map(R=>R[1]),l=Math.min(...o),c=Math.max(...o),u=Math.min(...a),h=Math.max(...a),d=Me-16-44,f=Te-34-44,x=Tx.find(R=>(c-l)*1e3/R<=d&&(h-u)*1e3/R<=f)??Math.ceil(Math.max((c-l)*1e3/d,(h-u)*1e3/f)/500)*500,g=1e3/x,m=Me/2-(l+c)/2*g,p=8+(Te-34)/2+(u+h)/2*g,y=R=>[m+R[0]*g,p-R[1]*g],v=(R,q)=>s.push({t:"poly",p:R.map(y),...q}),_=(R,q,z)=>[R[0]+q[0]*z,R[1]+q[1]*z];for(let R of i.below)v(R,{close:!0,stroke:"#b9bec5",w:.13});for(let R of i.terraces)v(R.p,{close:!0,fill:"#f3f1ec",stroke:gs,w:.18});let I=i.loops.filter(R=>R.closed&&!R.solid&&R.area>0),T=i.loops.filter(R=>R.closed&&R.area<0);for(let R of I)v(R.inner,{close:!0,fill:"#ffffff"});for(let R of i.walls)v(Rn(R),{close:!0,fill:"#7c828b",stroke:Jt,w:.18});for(let R of i.walls)v(Rn(R),{close:!0,fill:"#7c828b"});for(let R of i.walls){let q=[R.p[0][0],R.p[0][1]],z=Math.hypot(R.p[1][0]-q[0],R.p[1][1]-q[1]),G=[(R.p[1][0]-q[0])/z,(R.p[1][1]-q[1])/z],Q=[-G[1],G[0]],K=R.w/2;for(let st of R.doors||[]){let ct=_(q,G,st.t-st.w/2),xt=_(q,G,st.t+st.w/2),[Lt,yt]=st.r?[xt,[-G[0],-G[1]]]:[ct,G],Ut=[Q[0]*st.s,Q[1]*st.s],N=_(Lt,Ut,K);v([_(ct,Q,K+.012),_(xt,Q,K+.012),_(xt,Q,-K-.012),_(ct,Q,-K-.012)],{close:!0,fill:"#ffffff"});for(let Xt of[ct,xt])v([_(Xt,Q,K),_(Xt,Q,-K)],{stroke:Jt,w:.25});v([N,_(N,Ut,st.w)],{stroke:Jt,w:.3}),v(Array.from({length:17},(Xt,Nt)=>{let Ot=Nt/16*(Math.PI/2);return _(_(N,Ut,Math.cos(Ot)*st.w),yt,Math.sin(Ot)*st.w)}),{stroke:gs,w:.15})}}for(let R of[...I,...T])R.p.forEach((q,z)=>{let G=(z+1)%R.p.length;v([q,R.p[G],R.inner[G],R.inner[z]],{close:!0,fill:"#4a4e55",stroke:"#4a4e55",w:.1})}),v(R.p,{close:!0,stroke:Jt,w:.3}),v(R.inner,{close:!0,stroke:Jt,w:.3});let A=R=>i.loops.some(q=>q.p.some((z,G)=>{let Q=q.p[(G+1)%q.p.length],K=Q[0]-z[0],st=Q[1]-z[1],ct=Math.max(0,Math.min(1,((R[0]-z[0])*K+(R[1]-z[1])*st)/(K*K+st*st||1)));return Math.hypot(z[0]+K*ct-R[0],z[1]+st*ct-R[1])<.02})),U=new Set;for(let R of i.above)R.forEach((q,z)=>{let G=R[(z+1)%R.length],Q=[q,G].map(K=>K.map(st=>st.toFixed(3)).join()).sort().join("|");U.has(Q)||(U.add(Q),![.1,.5,.9].every(K=>A([q[0]+(G[0]-q[0])*K,q[1]+(G[1]-q[1])*K]))&&v([q,G],{stroke:gs,w:.18,dash:[2,1.2]}))});for(let R of i.loops)R.solid?v(R.p,{close:!0,fill:"#4a4e55",stroke:Jt,w:.3}):R.closed||v([...R.p,...[...R.inner].reverse()],{close:!0,fill:"#4a4e55",stroke:Jt,w:.3});for(let R of i.posts){let q=R.w/2,[z,G]=R.c;v([[z-q,G-q],[z+q,G-q],[z+q,G+q],[z-q,G+q]],{close:!0,fill:Jt,stroke:Jt,w:.2})}for(let[R,q]of i.rails){let z=Math.hypot(q[0]-R[0],q[1]-R[1])||1,G=[-(q[1]-R[1])/z,(q[0]-R[0])/z];for(let Q of[-.025,.025])v([_(R,G,Q),_(q,G,Q)],{stroke:Ys,w:.18})}let w=(R,q,z,G={})=>{let[Q,K]=y(R);s.push({t:"text",x:Q,y:K,s:q,size:z,c:Jt,al:"m",...G})};for(let R of i.openings){let q=_(R.c,R.u,-R.w/2),z=_(R.c,R.u,R.w/2),G=[-R.n[0],-R.n[1]],Q=_(q,G,n),K=_(z,G,n),st=Math.abs(R.u[0])>.7?0:-90;v([_(q,R.n,.02),_(z,R.n,.02),_(K,G,.02),_(Q,G,.02)],{close:!0,fill:"#ffffff"}),v([q,Q],{stroke:Jt,w:.3}),v([z,K],{stroke:Jt,w:.3});let ct=n;if(R.k==="window"){v([q,z],{stroke:Jt,w:.18}),v([Q,K],{stroke:Jt,w:.18});for(let yt of[.42,.58])v([_(q,G,n*yt),_(z,G,n*yt)],{stroke:"#2f7fb5",w:.18})}else{let yt=R.w>=1.3,Ut=yt?R.w/2:R.w;ct+=Ut;for(let[N,Xt]of yt?[[Q,R.u],[K,[-R.u[0],-R.u[1]]]]:[[Q,R.u]])v([N,_(N,G,Ut)],{stroke:Jt,w:.35}),v(Array.from({length:17},(Nt,Ot)=>{let vt=Ot/16*(Math.PI/2);return _(_(N,G,Math.cos(vt)*Ut),Xt,Math.sin(vt)*Ut)}),{stroke:gs,w:.15})}let xt=[`${R.k==="door"?"P":"F"} ${ce(R.w)} \xD7 ${ce(R.h)}`,...R.k==="window"?[`all\xE8ge ${ce(R.sill)}`]:[]];st&&R.n[0]>0&&xt.reverse();let Lt=st?R.n[0]<0:R.n[1]>0;xt.forEach((yt,Ut)=>{let[N,Xt]=y(_(R.c,G,ct)),Nt=Lt?2.8+(xt[0]===yt||st,Ut*2.6):1.2+(xt.length-1-Ut)*2.6;s.push(st?{t:"text",x:R.n[0]<0?N+2.8+Ut*2.6:N-1.2-Ut*2.6,y:Xt,s:yt,size:2.1,a:-90,al:"m",c:Jt}:{t:"text",x:N,y:Lt?Xt+Nt:Xt-Nt,s:yt,size:2.1,al:"m",c:Jt})})}let[M,L]=y([l,u]),[$,E]=y([c,h]),D=(R,q,z,G,Q)=>{let K=Math.hypot(q[0]-R[0],q[1]-R[1])||1,st=[(q[0]-R[0])/K,(q[1]-R[1])/K],ct=Lt=>_(R,st,(Lt-Q)*g);s.push({t:"poly",p:[_(R,st,-1.5),_(q,st,1.5)],stroke:Ys,w:.15}),G.forEach(Lt=>{let yt=ct(Lt);s.push({t:"poly",p:[_(yt,z,-1.5),_(yt,z,1.5)],stroke:Ys,w:.12},{t:"poly",p:[_(_(yt,st,-.9),z,-.9),_(_(yt,st,.9),z,.9)],stroke:Ys,w:.35})});let xt=!1;for(let Lt=0;Lt+1<G.length;Lt++){let yt=ce(G[Lt+1]-G[Lt]),Ut=ct((G[Lt]+G[Lt+1])/2);xt=Oo(yt,2.4)+.8>(G[Lt+1]-G[Lt])*g&&!xt;let Xt=Math.atan2(st[1],st[0])*180/Math.PI;Xt>90-1e-6&&(Xt-=180),Xt<-90-1e-6&&(Xt+=180);let Nt=Xt*Math.PI/180,Ot=[Math.sin(Nt),-Math.cos(Nt)],[vt,Kt]=_(Ut,Ot,xt?3.2:.8);s.push({t:"text",x:vt,y:Kt,s:yt,size:2.4,a:Xt,al:"m",c:Ys})}},P=R=>[...R].sort((q,z)=>q-z).filter((q,z,G)=>!z||q-G[z-1]>.015),F=[],Z=[{n:[0,-1],v:[]},{n:[0,1],v:[]},{n:[-1,0],v:[]},{n:[1,0],v:[]}],B=R=>Z.find(q=>q.n[0]*R[0]+q.n[1]*R[1]>.9998);for(let R of[...i.loops.filter(q=>q.outer).map(q=>q.p),...i.terraces.map(q=>q.p)])R.forEach((q,z)=>{let G=R[(z+1)%R.length],Q=Math.hypot(G[0]-q[0],G[1]-q[1]),K=[(G[1]-q[1])/Q,-(G[0]-q[0])/Q],st=B(K),ct=K[0]?1:0;st?st.v.push(q[ct],G[ct]):i.terraces.some(xt=>xt.p===R)||F.push([q,G,K])});for(let R of i.openings){let q=B(R.n);if(q){let z=R.n[0]?1:0;q.v.push(R.c[z]-R.w/2,R.c[z]+R.w/2)}}for(let R of Z){let q=P(R.v);if(q.length<2)continue;let z=[q[0],q[q.length-1]];(q.length>2?[q,z]:[z]).forEach((Q,K)=>{let st=9+K*7;if(R.n[1]){let ct=R.n[1]<0?L+st:E-st+2;D([m+Q[0]*g,ct],[m+Q[Q.length-1]*g,ct],[0,1],Q,Q[0])}else{let ct=R.n[0]<0?M-st+2:$+st;D([ct,p-Q[0]*g],[ct,p-Q[Q.length-1]*g],[1,0],Q,Q[0])}})}for(let[R,q,z]of F){let G=y(R),Q=y(q),K=[z[0],-z[1]],st=Math.hypot(q[0]-R[0],q[1]-R[1]);D(_(G,K,6),_(Q,K,6),K,[0,st],0)}for(let R of i.rooms){let[q,z]=y(R.at),G=R.box[2]-R.box[0],Q=R.box[3]-R.box[1],K=Math.abs(G*Q-R.area)<.01*R.area+.02,st=i.rooms.length===1&&!R.name,ct=[[st?i.name:R.name,3.4,!0],[(st?"Surface int\xE9rieure : ":"")+ce(R.area)+" m\xB2",2.7,!1],...K&&!st?[[`${ce(G)} \xD7 ${ce(Q)}`,2.3,!1]]:[]],xt=Math.max(...ct.map(vt=>Oo(vt[0],vt[1],vt[2]))),Lt=(K?G:Math.min(G,R.r*3))*g-2,yt=(K?Q:Math.min(Q,R.r*3))*g-2,Ut=xt>Lt&&yt>Lt,N=Math.max(.45,Math.min(1,(Ut?yt:Lt)/xt,(Ut?Lt:yt)/10.5)),Xt=(xt/2+.8)*N,Nt=[[-Xt,-4.6*N],[Xt,-4.6*N],[Xt,(ct.length>2?6.9:3.8)*N],[-Xt,(ct.length>2?6.9:3.8)*N]],Ot=(vt,Kt)=>Ut?[q+Kt,z-vt]:[q+vt,z+Kt];s.push({t:"poly",p:Nt.map(vt=>Ot(...vt)),close:!0,fill:"#ffffff"}),[-1.2,2.6,5.9].forEach((vt,Kt)=>{let It=ct[Kt];if(!It)return;let[C,b]=Ot(0,vt*N);s.push({t:"text",x:C,y:b,s:It[0],size:It[1]*N,bold:It[2],a:Ut?-90:0,al:"m",c:Jt})})}for(let R of i.terraces){let q=ms(R.p);w(q,`Terrasse / toit : ${ce(R.area)} m\xB2`,2.8)}let j=[.5,1,2,5,10,20,50].find(R=>R*g*4>=32)??100,it=14,ot=Te-30;for(let R=0;R<4;R++)s.push({t:"poly",p:[[it+R*j*g,ot],[it+(R+1)*j*g,ot],[it+(R+1)*j*g,ot+1.4],[it+R*j*g,ot+1.4]],close:!0,fill:R%2?"#ffffff":Jt,stroke:Jt,w:.15});for(let R of[0,2,4])s.push({t:"text",x:it+R*j*g,y:ot-1,s:ce(R*j,(j<1&&R,0))+(R===4?" m":""),size:2.2,al:"m",c:Jt});return rc(s,`Plan \xB7 ${i.name}`,`\xC9chelle 1:${x} sur A4 \xB7 niveau ${i.z>=0?"+":""}${ce(i.z)} m \xB7 murs dessin\xE9s \xE0 ${ce(n)} m d'\xE9paisseur`,t,e),{title:i.name,prims:s,scale:x,level:i,ox:m,oy:p,k:g}}function Rx(i,t,e){let n=[],s=0,r=22,o=()=>14+s*92,a=l=>{r+=l,r>Te-34&&(s++,r=22)};for(let l of i){if(r>Te-50&&(s++,r=22),s>2)break;n.push({t:"text",x:o(),y:r,s:l.name,size:3.8,bold:!0,c:Jt}),a(6.4);for(let c of[...l.rooms,null]){if(s>2)break;let u=c?[c.name||l.name,ce(c.area)+" m\xB2"]:["Total",ce(l.net)+" m\xB2"];n.push({t:"text",x:o(),y:r,s:u[0],size:2.9,bold:!c,c:Jt},{t:"text",x:o()+82,y:r,s:u[1],size:2.9,al:"e",bold:!c,c:Jt},{t:"poly",p:[[o(),r+1.8],[o()+82,r+1.8]],stroke:"#d5d8dc",w:.12}),a(5.6)}a(5)}return rc(n,"Surfaces des pi\xE8ces","Surfaces au sol entre les murs et les cloisons",t,e),{title:"Pi\xE8ces",prims:n}}function Bo(i,t,e,n){let s=Fo(i,t).filter(x=>x.loops.length);if(!s.length)return[];let r=s.some(x=>x.rooms.length>1||x.rooms.some(g=>g.name)),o=s.length+(r?2:1),a=[];if(n){let x=Math.min(168/n.w,150/n.h),g=n.w*x,m=n.h*x;a.push({t:"img",x:14+(168-g)/2,y:20+(150-m)/2,w:g,h:m,jpg:n})}let l=22,c=(x,g=!1)=>{x.forEach(([m,p,y])=>a.push({t:"text",x:p,y:l,s:m,size:2.9,al:y||"s",bold:g,c:Jt})),a.push({t:"poly",p:[[190,l+1.8],[Me-12,l+1.8]],stroke:"#d5d8dc",w:.12}),l+=5.6},u=x=>{a.push({t:"text",x:190,y:l,s:x,size:3.8,bold:!0,c:Jt}),l+=6.4};u("Surfaces"),c([["Niveau",190],["Int\xE9rieure",252,"e"],["Avec murs",Me-12,"e"]],!0);for(let x of s)c([[x.name,190],[ce(x.net)+" m\xB2",252,"e"],[ce(x.gross)+" m\xB2",Me-12,"e"]]);s.length>1&&c([["Total",190],[ce(s.reduce((x,g)=>x+g.net,0))+" m\xB2",252,"e"],[ce(s.reduce((x,g)=>x+g.gross,0))+" m\xB2",Me-12,"e"]],!0);let h=new Map;for(let x of i.openings.values()){let g=`${x.k==="door"?"Porte":"Fen\xEAtre"}|${ce(x.w)} \xD7 ${ce(x.h)} m`;h.set(g,(h.get(g)||0)+1)}for(let x of i.items.values())for(let g of x.doors||[]){let m=`Porte int\xE9rieure|${ce(g.w)} \xD7 ${ce(g.h)} m`;h.set(m,(h.get(m)||0)+1)}if(h.size){l+=5,u("Fen\xEAtres et portes"),c([["Type",190],["Largeur \xD7 hauteur",262,"e"],["Nombre",Me-12,"e"]],!0);let x=[...h].sort();for(let[g,m]of x.slice(0,16))c([[g.split("|")[0],190],[g.split("|")[1],262,"e"],[String(m),Me-12,"e"]]);x.length>16&&c([[`et ${x.length-16} autres tailles`,190]])}let d=[...i.items.values()].filter(x=>x.k==="post").length,f=[...i.items.values()].filter(x=>x.k==="rail").reduce((x,g)=>x+Math.hypot(g.p[1][0]-g.p[0][0],g.p[1][1]-g.p[0][1]),0);return(d||f)&&(l+=5,u("Autres \xE9l\xE9ments"),d&&c([["Poteaux",190],[String(d),Me-12,"e"]]),f&&c([["Garde-corps",190],[ce(f)+" m",Me-12,"e"]])),rc(a,"Projet \xB7 vue d'ensemble","Surfaces calcul\xE9es avec des murs de "+ce(t)+" m, cloisons d\xE9duites",e,`1/${o}`),[{title:"Vue d'ensemble",prims:a},...s.map((x,g)=>Ax(x,e,`${g+2}/${o}`,t)),...r?[Rx(s,e,`${o}/${o}`)]:[]]}var Iu=i=>i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");function Lu(i){let t=e=>+e.toFixed(3);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Me} ${Te}" role="img" aria-label="${Iu(i.title)}"><rect width="${Me}" height="${Te}" fill="#fff"/>`+i.prims.map(e=>e.t==="poly"?`<path d="M${e.p.map(n=>t(n[0])+" "+t(n[1])).join("L")}${e.close?"Z":""}" fill="${e.fill||"none"}" stroke="${e.stroke||"none"}" stroke-width="${e.w||0}" stroke-linejoin="round"${e.dash?` stroke-dasharray="${e.dash}"`:""}/>`:e.t==="text"?`<text x="${t(e.x)}" y="${t(e.y)}" font-family="Helvetica,Arial,sans-serif" font-size="${e.size}" fill="${e.c||Jt}"${e.bold?' font-weight="700"':""} text-anchor="${{s:"start",m:"middle",e:"end"}[e.al||"s"]}"${e.a?` transform="rotate(${t(e.a)} ${t(e.x)} ${t(e.y)})"`:""}>${Iu(e.s)}</text>`:`<image x="${t(e.x)}" y="${t(e.y)}" width="${t(e.w)}" height="${t(e.h)}" href="${e.jpg.url}"/>`).join("")+"</svg>"}var $s=72/25.4,Ae=i=>Math.abs(i)<5e-4?"0":String(+i.toFixed(3)),oc=i=>[1,3,5].map(t=>Ae(parseInt(i.slice(t,t+2),16)/255)).join(" "),Cx={"\u2014":151,"\u2013":150,"\u2019":146,\u0153:156,\u0152:140,"\u20AC":128,"\u2026":133},Du=i=>[...i].map(t=>{let e=Cx[t]??t.charCodeAt(0);return e>255?"?":t==="("||t===")"||t==="\\"?"\\"+t:e>126?"\\"+e.toString(8).padStart(3,"0"):t}).join("");function Uu(i,t){let e=[],n=[],s=0,r=g=>{let m=typeof g=="string"?Uint8Array.from(g,p=>p.charCodeAt(0)&255):g;e.push(m),s+=m.length},o=(g,m,p)=>{n[g]=s,r(`${g} 0 obj
${m}`),p&&(r(`
stream
`),r(p),r(`
endstream`)),r(`
endobj
`)},a=[];for(let g of i)for(let m of g.prims)m.t==="img"&&!a.includes(m.jpg)&&a.push(m.jpg);let l=i.length,c=g=>6+g*2,u=g=>6+l*2+g,h=6+l*2+a.length;r(`%PDF-1.4
%\xE2\xE3\xCF\xD3
`),o(1,"<</Type/Catalog/Pages 2 0 R>>"),o(2,`<</Type/Pages/Count ${l}/Kids[${i.map((g,m)=>c(m)+" 0 R").join(" ")}]>>`),o(3,"<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>"),o(4,"<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold/Encoding/WinAnsiEncoding>>"),o(5,`<</Title(${Du(t)})/Producer(ArchitMind)>>`),i.forEach((g,m)=>{let p=`${Ae($s)} 0 0 ${Ae(-$s)} 0 ${Ae(Te*$s)} cm 1 j
`;for(let v of g.prims)if(v.t==="poly")p+=(v.fill?oc(v.fill)+" rg ":"")+(v.stroke?`${oc(v.stroke)} RG ${Ae(v.w||.2)} w [${v.dash?v.dash.join(" "):""}] 0 d `:"")+v.p.map((_,I)=>`${Ae(_[0])} ${Ae(_[1])} ${I?"l":"m"}`).join(" ")+(v.close?" h ":" ")+(v.fill&&v.stroke?"B":v.fill?"f":"S")+`
`;else if(v.t==="text"){let _=Oo(v.s,v.size,v.bold),I=v.al==="m"?_/2:v.al==="e"?_:0,T=(v.a||0)*Math.PI/180,A=Math.cos(T),U=Math.sin(T);p+=`BT /${v.bold?"F2":"F1"} ${Ae(v.size)} Tf ${oc(v.c||"#16181b")} rg ${Ae(A)} ${Ae(U)} ${Ae(U)} ${Ae(-A)} ${Ae(v.x-I*A)} ${Ae(v.y-I*U)} Tm (${Du(v.s)}) Tj ET
`}else p+=`q ${Ae(v.w)} 0 0 ${Ae(-v.h)} ${Ae(v.x)} ${Ae(v.y+v.h)} cm /I${a.indexOf(v.jpg)} Do Q
`;o(c(m),`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${Ae(Me*$s)} ${Ae(Te*$s)}]/Resources<</Font<</F1 3 0 R/F2 4 0 R>>/XObject<<${a.map((v,_)=>`/I${_} ${u(_)} 0 R`).join(" ")}>>>>/Contents ${c(m)+1} 0 R>>`);let y=Uint8Array.from(p,v=>v.charCodeAt(0)&255);o(c(m)+1,`<</Length ${y.length}>>`,y)}),a.forEach((g,m)=>o(u(m),`<</Type/XObject/Subtype/Image/Width ${g.w}/Height ${g.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${g.bytes.length}>>`,g.bytes));let d=s;r(`xref
0 ${h}
0000000000 65535 f 
`+Array.from({length:h-1},(g,m)=>String(n[m+1]).padStart(10,"0")+` 00000 n 
`).join("")+`trailer
<</Size ${h}/Root 1 0 R/Info 5 0 R>>
startxref
${d}
%%EOF
`);let f=new Uint8Array(s),x=0;for(let g of e)f.set(g,x),x+=g.length;return f}var Px=["Salon","S\xE9jour","Salle \xE0 manger","Cuisine","Chambre","Salle de bain","WC","Couloir","Entr\xE9e","Bureau","D\xE9barras","Buanderie","Garage"],Ix={view:"Choisissez Cloison pour tracer les murs int\xE9rieurs.",wall:"Glissez d'un mur \xE0 l'autre. Touchez une cloison pour la r\xE9gler.",door:"Touchez une cloison. Touchez une porte pour changer son sens.",room:"Touchez une pi\xE8ce, puis choisissez son nom.",erase:"Touchez une cloison, une porte ou un nom."},ac=.8,qs=.1,zo=class{constructor(t){this.h=t;this.bar=document.createElement("div");this.opt=document.createElement("div");this.mode="view";this.btns=new Map;this.done=0;this.undone=0;this.sel=null;this.room=null;this.msg="";this.from=null;this.two=null;this.live=null;this.bar.className="pedit",this.bar.setAttribute("role","toolbar"),this.bar.setAttribute("aria-label","Dessiner sur le plan"),this.opt.className="popt";for(let[n,s]of[["view","Voir"],["wall","Cloison"],["door","Porte"],["room","Pi\xE8ce"],["erase","Effacer"]])this.btns.set(n,this.btn(this.bar,s,s,()=>this.set(n)));this.undoB=this.btn(this.bar,"\u21B6","Annuler sur le plan",()=>this.undo()),this.redoB=this.btn(this.bar,"\u21B7","R\xE9tablir sur le plan",()=>this.redo()),this.undoB.className=this.redoB.className="ic";let e=t.body;e.addEventListener("pointerdown",n=>this.down(n)),e.addEventListener("pointermove",n=>this.move(n)),e.addEventListener("pointerup",n=>this.up(n)),e.addEventListener("pointercancel",()=>this.stop()),e.addEventListener("click",n=>this.tap(n))}btn(t,e,n,s){let r=document.createElement("button");return r.type="button",r.textContent=e,r.title=n,r.setAttribute("aria-label",n),r.addEventListener("click",s),t.append(r),r}get level(){return this.h.sheet().level}set(t){this.mode=t,this.sel=this.room=null,this.msg="",this.stop(),this.h.redraw()}undo(){this.done&&(this.done--,this.undone++,this.sel=this.room=null,this.msg="Annul\xE9.",this.h.hist.undo(),this.h.redraw())}redo(){this.undone&&(this.undone--,this.done++,this.sel=this.room=null,this.msg="R\xE9tabli.",this.h.hist.redo(),this.h.redraw())}run(t,e,n){let s=this.h.hist.exec(t,e);return s&&(this.done++,this.undone=0,this.msg=n),this.h.redraw(),s}say(t){this.msg=t,this.options()}at(t){let e=this.h.sheet(),n=this.h.svg().getScreenCTM();if(!n||!e.k)return null;let s=new DOMPoint(t.clientX,t.clientY).matrixTransform(n.inverse());return{p:[(s.x-e.ox)/e.k,(e.oy-s.y)/e.k],px:1/(n.a*e.k)}}tol(t,e){let n=t.pointerType==="mouse"?14:24;return Math.max(.12,Math.min(.7,n*e))}down(t){if(this.mode!=="wall"||!this.level||t.button>0)return;if(this.from){this.two={id:t.pointerId,x:t.clientX,y:t.clientY},this.live=null,this.overlay();return}let e=this.at(t);if(!(!e||!t.target.closest?.("svg"))){t.preventDefault(),this.from={a:e.p,x:t.clientX,y:t.clientY,id:t.pointerId};try{this.h.body.setPointerCapture(t.pointerId)}catch{}}}move(t){if(!this.from)return;if(this.two){t.pointerId===this.two.id&&(this.h.body.scrollLeft-=t.clientX-this.two.x,this.h.body.scrollTop-=t.clientY-this.two.y,this.two.x=t.clientX,this.two.y=t.clientY);return}let e=this.at(t);if(!e||Math.hypot(t.clientX-this.from.x,t.clientY-this.from.y)<8)return;let n=ic(this.level,this.from.a,e.p,this.tol(t,e.px),this.h.wall(),qs);this.live=typeof n=="string"?null:n,this.sel=null,this.overlay(typeof n=="string"?[this.from.a,e.p]:void 0)}up(t){let e=this.from;if(!e)return;if(this.two){this.stop();return}let n=Math.hypot(t.clientX-e.x,t.clientY-e.y)>=8,s=this.at(t),r=this.level;if(this.stop(),!s)return;if(!n){let a=sc(r,s.p,this.tol(t,s.px));this.sel=a?a.q.id:null,this.msg=a?"":"Glissez d'un mur \xE0 l'autre pour tracer une cloison.",this.h.redraw();return}let o=ic(r,e.a,s.p,this.tol(t,s.px),this.h.wall(),qs);if(typeof o=="string"){this.say(o);return}this.sel=this.h.model.nextId,this.run("Cloison",()=>this.h.model.placeItem(o),"Cloison pos\xE9e.")?this.h.model.items.has(this.sel)||(this.sel=[...this.h.model.items.keys()].pop()??null,this.h.redraw()):this.sel=null}stop(){this.from=this.two=this.live=null,this.overlay()}tap(t){let e=this.level;if(!e||this.mode==="view"||this.mode==="wall"||!t.target.closest?.("svg"))return;let n=this.at(t);if(!n)return;let s=sc(e,n.p,this.tol(t,n.px)),r=this.h.model;if(this.mode==="room"){let a=e.rooms.find(l=>Je(l,n.p));this.room=a?a.at:null,this.msg=a?"":"Touchez l'int\xE9rieur d'une pi\xE8ce.",this.h.redraw();return}if(this.mode==="door"){if(!s){this.say(e.walls.length?"Touchez une cloison.":"Tracez d'abord une cloison. Les portes des fa\xE7ades se posent en 3D.");return}let a=Eu(e,s,ac,this.h.wall());typeof a=="string"?this.say(a):this.run(s.door>=0?"Sens de la porte":"Porte int\xE9rieure",()=>r.setItem(a),s.door>=0?"Sens de la porte chang\xE9.":"Porte pos\xE9e. Touchez-la pour changer son sens.");return}if(s&&s.door>=0){this.run("Effacer la porte",()=>r.setItem({...s.q,doors:s.q.doors.filter((a,l)=>l!==s.door)}),"Porte effac\xE9e.");return}if(s){this.run("Effacer la cloison",()=>r.removeItem(s.q.id),"Cloison effac\xE9e.");return}let o=e.rooms.find(a=>a.id&&Je(a,n.p));o?this.name(o.at,""):this.say("Rien \xE0 effacer ici.")}name(t,e){let n=this.level,s=n.rooms.find(a=>Je(a,t)),r=this.h.model;if(!s)return;let o=[...r.items.values()].filter(a=>a.k==="room"&&Math.abs(a.p[0][2]-n.z)<.3&&Je(s,[a.p[0][0],a.p[0][1]]));e=e.trim().slice(0,28),this.run("Nom de la pi\xE8ce",()=>{o.forEach(a=>r.removeItem(a.id)),e&&r.placeItem({id:0,k:"room",p:[[s.at[0],s.at[1],n.z]],w:0,h:0,name:Tu(r,e)})},e?"Nom enregistr\xE9.":"Nom effac\xE9.")}sync(){let t=this.level;if(this.bar.hidden=this.opt.hidden=!t,!t)return;this.btns.forEach((s,r)=>s.setAttribute("aria-pressed",String(r===this.mode))),this.undoB.disabled=!this.done,this.redoB.disabled=!this.undone,this.sel!==null&&!t.walls.some(s=>s.id===this.sel)&&(this.sel=null),this.room&&!t.rooms.some(s=>Je(s,this.room))&&(this.room=null);let e=this.h.sheet(),n=this.h.svg();if(n.style.touchAction=this.mode==="wall"?"none":"",n.style.cursor=this.mode==="view"?"":this.mode==="wall"?"crosshair":"pointer",this.mode!=="view"){let s=t.loops.flatMap(f=>f.p),r=this.h.body.style.getPropertyValue("--z")==="1",o=s.map(f=>e.ox+f[0]*e.k),a=s.map(f=>e.oy-f[1]*e.k),l=6,c=Math.min(...o)-l,u=Math.min(...a)-l,h=Math.max(...o)+l-c,d=Math.max(...a)+l-u;n.setAttribute("viewBox",`${c} ${u} ${h} ${d}`),this.options(),n.style.margin="0 auto",n.style.width=r?Math.min(this.h.body.clientWidth-16,Math.max(150,this.h.body.clientHeight-24)*(h/d))+"px":""}else this.options();this.overlay()}options(){let t=this.opt,e=this.level;if(t.textContent="",!e)return;let n=this.h.model,s=document.createElement("span");s.className="pmsg",s.setAttribute("aria-live","polite"),s.textContent=this.msg||Ix[this.mode];let r=(l,c,u,h)=>{let d=document.createElement("label"),f=document.createElement("select");d.textContent=l+" ",f.setAttribute("aria-label",l);for(let x of c.includes(u)?c:[...c,u])f.add(new Option(Math.round(x*100)+" cm",String(x),!1,x===u));f.addEventListener("change",()=>h(+f.value)),d.append(f),t.append(d)},o=(l,c,u,h=!0)=>{let d=document.createElement("label"),f=document.createElement("input");return d.textContent=l+" ",f.value=c,f.setAttribute("aria-label",l),f.autocomplete="off",f.enterKeyHint="done",h?(f.inputMode="decimal",f.className="n"):f.maxLength=28,f.addEventListener("focus",()=>f.select()),f.addEventListener("keydown",x=>{x.key==="Enter"&&f.blur(),x.key!=="Escape"&&x.stopPropagation()}),f.addEventListener("change",()=>u(f.value)),d.append(f),t.append(d),f},a=this.sel!==null?e.walls.find(l=>l.id===this.sel):void 0;if(this.mode==="wall"&&a){let l=No(e,a);l.forEach((c,u)=>{Number.isFinite(c.d)&&o((c.name==="gauche"||c.name==="droite"?"\xC0 ":"En ")+c.name,ce(c.d),h=>{let d=parseFloat(h.replace(",","."));u&&(d=l[0].d+l[1].d-d);let f=Number.isFinite(d)?wu(e,a,d):"\xC9crivez une distance en m\xE8tres, par exemple 3,20.";typeof f=="string"?this.say(f):this.run("D\xE9placer la cloison",()=>n.setItem(f),"Cloison d\xE9plac\xE9e.")})}),r("\xC9paisseur",[.07,.1,.15,.2],a.w,c=>{qs=c,this.run("\xC9paisseur",()=>n.setItem({...a,w:c}),"\xC9paisseur chang\xE9e.")}),this.btn(t,"Supprimer","Supprimer la cloison",()=>this.run("Effacer la cloison",()=>n.removeItem(a.id),"Cloison effac\xE9e."))}else this.mode==="wall"&&r("\xC9paisseur",[.07,.1,.15,.2],qs,l=>{qs=l});if(this.mode==="door"&&r("Largeur",[.7,.8,.9,1.2],ac,l=>{ac=l}),this.mode==="room"&&this.room){let l=this.room,c=document.createElement("div");c.className="pnames",t.append(c);for(let h of Px)this.btn(c,h,h,()=>this.name(l,h));let u=e.rooms.find(h=>Je(h,l));o("Autre nom",u?.id?u.name:"",h=>this.name(l,h),!1)}(!(this.mode==="room"&&this.room)||this.msg)&&t.append(s)}overlay(t){let e=this.h.svg();if(!e)return;e.querySelector(".pov")?.remove();let n=this.level,s=this.h.sheet();if(!n||!s.k)return;let r=h=>`${(s.ox+h[0]*s.k).toFixed(2)} ${(s.oy-h[1]*s.k).toFixed(2)}`,o="http://www.w3.org/2000/svg",a=document.createElementNS(o,"g");a.setAttribute("class","pov"),a.setAttribute("pointer-events","none");let l=(h,d,f,x=.5)=>{let g=document.createElementNS(o,"path");g.setAttribute("d",h),g.setAttribute("fill",d),g.setAttribute("stroke",f),g.setAttribute("stroke-width",String(x)),a.append(g)},c=this.mode==="room"&&this.room?n.rooms.find(h=>Je(h,this.room)):void 0;c&&l(c.traps.map(h=>"M"+[[h.x0,h.a0],[h.x1,h.a1],[h.x1,h.b1],[h.x0,h.b0]].map(d=>r(d)).join("L")+"Z").join(""),"rgba(47,111,223,.18)","none"),t&&l(`M${r(t[0])}L${r(t[1])}`,"none","#c0392b",.8);let u=this.live||(this.mode==="wall"&&this.sel!==null?n.walls.find(h=>h.id===this.sel):void 0);if(u){l("M"+Rn(u).map(r).join("L")+"Z","rgba(47,111,223,.55)","#2f6fdf");let h=[(u.p[0][0]+u.p[1][0])/2,(u.p[0][1]+u.p[1][1])/2];for(let d of No(n,u)){if(!Number.isFinite(d.d)||d.d<.05)continue;let f=[h[0]+d.n[0]*u.w/2,h[1]+d.n[1]*u.w/2],x=[f[0]+d.n[0]*d.d,f[1]+d.n[1]*d.d];l(`M${r(f)}L${r(x)}`,"none","#2f6fdf",.3);let g=document.createElementNS(o,"text"),[m,p]=r([(f[0]+x[0])/2,(f[1]+x[1])/2]).split(" ");g.setAttribute("x",m),g.setAttribute("y",String(+p-1)),g.setAttribute("font-size","4.4"),g.setAttribute("font-weight","700"),g.setAttribute("font-family","Helvetica,Arial,sans-serif"),g.setAttribute("text-anchor","middle"),g.setAttribute("fill","#1f56b8"),g.setAttribute("stroke","#fff"),g.setAttribute("stroke-width","1.2"),g.setAttribute("paint-order","stroke"),g.textContent=ce(d.d)+" m",a.append(g)}}e.append(a)}};var xs=.2;async function Nu(i,t=[0,0,1,1]){let e=await createImageBitmap(i),n=document.createElement("canvas"),s=t[0]*e.width,r=t[1]*e.height,o=(t[2]-t[0])*e.width,a=(t[3]-t[1])*e.height,l=Math.min(1,1800/o);n.width=Math.round(o*l),n.height=Math.round(a*l);let c=n.getContext("2d");c.fillStyle="#fff",c.fillRect(0,0,n.width,n.height),c.drawImage(e,s,r,o,a,0,0,n.width,n.height);let u=n.toDataURL("image/jpeg",.88),h=atob(u.slice(u.indexOf(",")+1));return{w:n.width,h:n.height,url:u,bytes:Uint8Array.from(h,d=>d.charCodeAt(0))}}function Fu(i,t,e,n,s){let r=new Date().toLocaleDateString("fr-FR"),o=Bo(t,xs,r,e);if(!o.length)return!1;let a=document.createElement("div");a.className="amod-plan",a.setAttribute("role","dialog"),a.setAttribute("aria-label","Plan 2D"),a.tabIndex=-1;let l=document.createElement("div");l.className="pbar";let c=document.createElement("div");c.className="ptabs";let u=document.createElement("div");u.className="pact";let h=document.createElement("div");h.className="pbody";let d=document.createElement("div");d.className="ppage",h.append(d);let f=(A,U,w,M)=>{let L=document.createElement("button");return L.type="button",L.textContent=A,L.title=U,L.setAttribute("aria-label",U),L.addEventListener("click",w),M.append(L),L},x=1,g=1,m=()=>{x=Math.min(x,o.length-1),d.innerHTML=Lu(o[x]),y.sync(),[...c.children].forEach((A,U)=>A.setAttribute("aria-pressed",String(U===x)))},p=A=>{let U=(h.scrollLeft+h.clientWidth/2)/h.scrollWidth,w=(h.scrollTop+h.clientHeight/2)/h.scrollHeight;g=Math.max(1,Math.min(6,A)),d.style.width=g*100+"%",h.style.setProperty("--z",String(g)),y.sync(),h.scrollLeft=U*h.scrollWidth-h.clientWidth/2,h.scrollTop=w*h.scrollHeight-h.clientHeight/2},y=new zo({model:t,hist:n,wall:()=>xs,sheet:()=>o[x],svg:()=>d.firstElementChild,body:h,redraw:()=>{o=Bo(t,xs,r,e),v()}});h.style.setProperty("--z","1");let v=()=>{c.textContent="",o.forEach((A,U)=>f(A.title,A.title,()=>{x=U,m()},c)),m()},_=document.createElement("label");_.textContent="Murs ";let I=document.createElement("select");I.setAttribute("aria-label","\xC9paisseur des murs");for(let A of[.1,.15,.2,.25,.3,.4])I.add(new Option(Math.round(A*100)+" cm",String(A),!1,A===xs));I.addEventListener("change",()=>{xs=+I.value,o=Bo(t,xs,r,e),v()}),_.append(I),u.append(_),f("\u2212","R\xE9duire",()=>p(g/1.5),u).className="ic",f("+","Agrandir",()=>p(g*1.5),u).className="ic",f("PDF","T\xE9l\xE9charger le PDF",()=>ps("architmind-plan.pdf",new Blob([Uu(o,"ArchitMind - plan")],{type:"application/pdf"})),u).className="main";let T=()=>{a.remove(),s()};return f("\xD7","Fermer le plan",T,u).className="ic",a.addEventListener("keydown",A=>{let U=A.key.toLowerCase(),w=A.ctrlKey||A.metaKey;w&&U==="z"&&!(A.target instanceof HTMLInputElement)?(A.preventDefault(),A.shiftKey?y.redo():y.undo()):w&&U==="y"&&(A.preventDefault(),y.redo()),A.key==="Escape"&&T(),A.stopPropagation()}),l.append(c,u),a.append(l,y.bar,y.opt,h),i.append(a),v(),a.focus({preventScroll:!0}),!0}var Lx="0.8.0 (\xE9tapes 1 \xE0 4 et 6 ; \xE9l\xE9ments, mat\xE9riaux, plan 2D et PDF, cloisons et pi\xE8ces)";function Ou(i){let t=a=>a.forEach((l,c)=>i.drawSegment(l,a[(c+1)%a.length]));t([[0,0,0],[12,0,0],[12,8,0],[0,8,0]]);let e=[...i.faces.values()][0];i.pushPull(e.id,3),i.drawSegment([7,0,3],[7,8,3]);let n=[...i.faces.values()].find(a=>i.normal(a)[2]>.99&&a.loop.every(l=>i.p(l)[0]>=7-1e-6));n&&i.pushPull(n.id,2.8);let s=(a,l,c,u,h)=>{let d=[...i.faces.values()].filter(x=>!x.g&&i.normal(x)[1]<-.99).sort((x,g)=>i.area(g)-i.area(x))[0],f=i.fitOpening(d.id,[l,0,c],a,u,h);typeof f!="string"&&i.placeOpening(f)};s("window",2.2,1.6,2,1.2),s("window",5,1.6,1.2,1.2),s("door",8.6,1,.9,2.15),s("window",10.6,1.6,1.2,1.2),s("window",9.5,4.5,2.4,1.2),t([[7.4,0,2.6],[9.8,0,2.6],[9.8,0,2.8],[7.4,0,2.8]]);let r=[...i.faces.values()].find(a=>i.normal(a)[1]<-.99&&Math.abs(i.area(a)-.48)<1e-6);r&&i.pushPull(r.id,1.5);for(let a of[7.6,9.6]){let l=i.fitPost([a,-1.3,0],.2,null);typeof l!="string"&&i.placeItem(l)}let o=[...i.faces.values()].find(a=>i.normal(a)[2]>.99&&a.loop.every(l=>Math.abs(i.p(l)[2]-3)<1e-6));if(o)for(let a of[[3,0,3],[0,4,3],[3,8,3]]){let l=i.railEdge(o.id,a);if(typeof l=="string")continue;let c=i.fitRail(l.a,l.b,1);typeof c!="string"&&i.placeItem(c)}for(let a of[...i.faces.values()]){if(a.g)continue;let l=i.normal(a),c=Math.max(...a.loop.map(d=>i.p(d)[0])),u=Math.min(...a.loop.map(d=>i.p(d)[1])),h=Math.max(...a.loop.map(d=>i.p(d)[2]));u<-1.4?i.setColor(a.id,"mat:bois"):Math.abs(l[2])<.01?i.setColor(a.id,l[0]>.99&&c>11.9?"mat:pierre":l[0]<-.99&&c>6.9?"mat:bois":"mat:crepi"):l[2]>.99&&i.setColor(a.id,h<3.1?"mat:carrelage":"mat:beton")}i.version++}function Dx(i,t={}){let e=document.createElement("div");e.className="amod",e.tabIndex=0,e.setAttribute("role","application"),e.setAttribute("aria-label","Modeleur 3D ArchitMind");let n=document.createElement("div");n.className="amod-stage";let s=document.createElement("div");s.className="amod-layer",e.append(n,s),i.appendChild(e);let r=nu();t.units&&r.getState().set({units:t.units});let o=new oi,a=new ro(o),l=new oo(n,r),c=new lo(l,a,o),u=new uo(l,s);l.content.add(a.group),l.bbox=()=>a.bounds(),l.pickPoint=(E,D)=>a.pickFace(l.rayAt(E,D))?.point||null,l.onChange=()=>u.update();let h=0,d=-1,f=E=>{let D=E<0?[]:Fo(o,.2).filter(F=>F.loops.some(Z=>Z.outer&&Z.closed)),P=D[E];return d=P?E:-1,a.setCut(P?P.z+Math.min(2.2,P.height-.05):null,P?P.walls.map(Rn):[],P&&P.z>.1?P.loops.filter(F=>F.outer&&F.closed&&!F.solid).map(F=>({p:F.p,holes:P.loops.filter(Z=>!Z.outer&&Z.closed&&!Z.solid&&Ee(Z.p[0],F.p)).map(Z=>Z.p)})):[],P?P.z:0),T.setInterior(P?D.length>1?P.name.replace("Rez-de-chauss\xE9e","RDC"):"Int\xE9rieur":null),l.requestRender(),!!P},x=()=>{if(a.sync()){d>=0&&f(d);let E=r.getState().selection,D=(Z,B)=>Z.filter(j=>B.has(j)),P=D(E.faces,o.faces),F=D(E.edges,o.edges);r.getState().set({selection:{faces:P,edges:F}}),a.setSelection(P,F)}r.getState().set({canUndo:g.canUndo,canRedo:g.canRedo,undoLabel:g.undoLabel,redoLabel:g.redoLabel,stats:{faces:o.faces.size,edges:o.edges.size}}),l.requestRender(),clearTimeout(h),h=window.setTimeout(()=>vu(o),400)},g=new co(o,x),m={vp:l,model:o,view:a,snap:c,store:r,history:g,ov:u,commit:(E,D)=>g.exec(E,D),refresh:x,select:(E,D)=>{r.getState().set({selection:{faces:E,edges:D}}),a.setSelection(E,D),l.requestRender()},pickEdge:(E,D,P=6)=>{let F=l.size(),Z=E-F.left,B=D-F.top,j=null,it=P,ot=a.pickFace(l.rayAt(E,D)),R=l.camera.position,q=ot?ot.point.distanceTo(R):1/0;for(let[z,[G,Q]]of o.edges){let K=l.toScreen(o.p(G)),st=l.toScreen(o.p(Q));if(K[2]>1||st[2]>1||a.cut!==null&&Math.min(o.p(G)[2],o.p(Q)[2])>a.cut)continue;let ct=st[0]-K[0],xt=st[1]-K[1],Lt=ct*ct+xt*xt,yt=Lt?Math.max(0,Math.min(1,((Z-K[0])*ct+(B-K[1])*xt)/Lt)):0,Ut=Math.hypot(K[0]+ct*yt-Z,K[1]+xt*yt-B);if(Ut<it){let N=o.p(G),Xt=o.p(Q);new O(N[0]+(Xt[0]-N[0])*yt,N[1]+(Xt[1]-N[1])*yt,N[2]+(Xt[2]-N[2])*yt).distanceTo(R)<=q+.05&&(it=Ut,j=z)}}return j},fmt:E=>Ne(E,r.getState().units)},p=[new fo,new po,new mo,new go,new _o,new yo,new Mo,new So,new xo,new wo,new Io,new Lo,new To,new Eo,new Ao,new Ro,new Co],y=p[0],v=E=>{let D=p.find(P=>P.id===E);if(!D||D.disabled){D?.disabled&&T.toast(D.label+" : "+D.disabled.toLowerCase()+".");return}y.deactivate(),y=D,l.leftNav=D.nav||null,l.touchOrbitAllowed=()=>!!D.nav||D.id==="select",D.activate(m),r.getState().set({activeTool:E}),e.focus({preventScroll:!0})},_=E=>{y.onVCB&&E.trim()&&y.onVCB(E.trim())?r.getState().set({vcbValue:""}):E.trim()&&T.toast("Valeur non comprise : \xAB "+E+" \xBB"),e.focus({preventScroll:!0})},I={newModel:()=>{o.faces.size&&!confirm("Effacer le mod\xE8le et repartir de z\xE9ro ? (Ctrl + Z permet de revenir en arri\xE8re)")||g.exec("Nouveau mod\xE8le",()=>{o.clear(),o.version++})},open:async()=>{let E=await gu(".json,application/json");if(E)try{let D=ec(await E.text());g.exec("Ouvrir "+E.name,()=>{o.load(D)}),l.applyView("persp"),T.toast("Mod\xE8le ouvert.")}catch(D){T.toast(String(D.message||D))}},save:()=>{ps("architmind-modele.json",tc(o)),T.toast("Mod\xE8le enregistr\xE9.")},png:async()=>{let E=await l.snapshot(!1);E&&ps("architmind-vue.png",E,"image/png")},plan:async()=>{if(e.querySelector(".amod-plan"))return;y.deactivate(),y.activate(m),m.select([],[]);let E=d;E>=0&&f(-1);let D;try{let P=await l.snapshot(!1);if(P){let F=l.size(),Z=[...o.verts.values()].map(R=>l.toScreen(R)).filter(R=>R[2]<1),B=Z.map(R=>R[0]/F.w),j=Z.map(R=>R[1]/F.h),it=R=>Math.max(0,Math.min(1,R)),ot=[it(Math.min(...B)-.05),it(Math.min(...j)-.07),it(Math.max(...B)+.05),it(Math.max(...j)+.07)];D=await Nu(P,Z.length&&ot[2]-ot[0]>.1&&ot[3]-ot[1]>.1?ot:void 0)}}catch{}E>=0&&f(E),Fu(e,o,D,g,()=>e.focus({preventScroll:!0}))||T.toast("Dessinez d'abord un volume avec des murs.")},obj:()=>ps("architmind-modele.obj",xu(o,a),"text/plain")},T=new Do(e,r,p,{activate:v,view:E=>l.applyView(E),projection:E=>l.setProjection(E),frameAll:()=>l.frameAll(),interior:()=>{let E=d;f(d+1)?(E<0&&l.applyView("iso"),T.toast("Vue de l'int\xE9rieur. Touchez encore le bouton pour la suite.")):E<0&&T.toast("Dessinez d'abord un volume avec des murs.")},undo:()=>g.undo(),redo:()=>g.redo(),...I,vcb:_},E=>{let D=E.selection.faces,P=E.selection.edges;if(!D.length&&!P.length)return`<b>${E.stats.faces}</b> faces \xB7 <b>${E.stats.edges}</b> ar\xEAtes`;let F=D.length&&!P.length?o.faces.get(D[0])?.g:void 0,Z=F&&D.every(R=>o.faces.get(R)?.g===F)?o.openings.get(F):void 0,B=F&&D.every(R=>o.faces.get(R)?.g===F)?o.items.get(F):void 0;if(B?.k==="wall")return`<b>Cloison</b><br>Longueur ${Ne(Math.hypot(...gt(B.p[1],B.p[0])),E.units)}<br>Portes : ${B.doors?.length||0}`;if(B)return B.k==="post"?`<b>Poteau</b><br>${Ne(B.w,E.units)} \xD7 ${Ne(B.w,E.units)}<br>Hauteur ${Ne(B.h,E.units)}`:`<b>Garde-corps</b><br>Longueur ${Ne(Math.hypot(...gt(B.p[1],B.p[0])),E.units)}<br>Hauteur ${Ne(B.h,E.units)}`;if(Z)return`<b>${Z.k==="door"?"Porte":"Fen\xEAtre"}</b><br>${Ne(Z.w,E.units)} \xD7 ${Ne(Z.h,E.units)}`+(Z.k==="window"?`<br>All\xE8ge ${Ne(Z.sill,E.units)}`:"");let j=D.reduce((R,q)=>R+(o.faces.has(q)?o.area(o.faces.get(q)):0),0),it=P.reduce((R,q)=>{let z=o.edges.get(q);return R+(z?Math.hypot(...gt(o.p(z[0]),o.p(z[1]))):0)},0),ot=[];if(D.length&&ot.push(`<b>${D.length}</b> face${D.length>1?"s":""} \xB7 ${jl(j)}`),P.length&&ot.push(`<b>${P.length}</b> ar\xEAte${P.length>1?"s":""} \xB7 ${Ne(it,E.units)}`),D.length===1){let R=o.normal(o.faces.get(D[0]));ot.push(Math.abs(R[2])>.99?"Face horizontale":Math.abs(R[2])<.01?"Face verticale":"Face inclin\xE9e")}return"<b>S\xE9lection</b><br>"+ot.join("<br>")}),A=E=>({x:E.clientX,y:E.clientY,button:E.button,shift:E.shiftKey,ctrl:E.ctrlKey||E.metaKey,alt:E.altKey}),U=l.renderer.domElement,w=!1;U.addEventListener("pointerdown",E=>{e.focus({preventScroll:!0}),!(E.button!==0||y.nav||E.pointerType==="touch"&&l.navigating)&&(w=!0,y.onPointerDown(A(E)))}),U.addEventListener("pointermove",E=>{l.navigating||y.nav||E.pointerType==="touch"&&!w&&y.id==="select"||y.onPointerMove(A(E))}),window.addEventListener("pointerup",M);function M(E){!w||E.button!==0||(w=!1,y.onPointerUp(A(E)))}U.addEventListener("dblclick",E=>y.onDoubleClick?.(A(E))),U.addEventListener("pointerleave",()=>{u.showSnap(null),r.getState().set({cursor:null})});let L={" ":"select",l:"line",r:"rect",c:"circle",f:"window",d:"door",k:"post",g:"rail",p:"pushpull",m:"move",q:"rotate",s:"scale",t:"tape",e:"eraser",b:"paint",o:"orbit",h:"pan"};e.addEventListener("keydown",E=>{let D=r.getState(),P=E.key,F=E.ctrlKey||E.metaKey;if(F&&P.toLowerCase()==="z"){E.preventDefault(),E.shiftKey?g.redo():g.undo();return}if(F&&P.toLowerCase()==="y"){E.preventDefault(),g.redo();return}if(F&&P.toLowerCase()==="s"){E.preventDefault(),I.save();return}if(F&&P.toLowerCase()==="o"){E.preventDefault(),I.open();return}if(F&&P.toLowerCase()==="a"){E.preventDefault(),m.select([...o.faces.keys()],[...o.edges.keys()]);return}if(F||E.altKey)return;if(D.vcbLabel){let B=D.vcbValue.length>0;if(/^[0-9.,]$/.test(P)||P==="-"&&!B||B&&/^[;xX*cmsCMS ]$/.test(P)){E.preventDefault(),D.set({vcbValue:D.vcbValue+P});return}if(B&&P==="Backspace"){E.preventDefault(),D.set({vcbValue:D.vcbValue.slice(0,-1)});return}if(B&&P==="Enter"){E.preventDefault(),_(D.vcbValue);return}if(B&&P==="Escape"){E.preventDefault(),D.set({vcbValue:""});return}}if(y.onKeyDown(E)){E.preventDefault();return}if(P==="Z"&&E.shiftKey){E.preventDefault(),l.frameAll();return}let Z=L[P.toLowerCase()];Z&&!E.shiftKey&&(E.preventDefault(),v(Z))});let $=_u();return $&&$.f.length?o.load($):t.demo!==!1&&Ou(o),a.sync(!0),x(),g.clear(),l.applyView("persp",!0),v("select"),{store:r,model:o,history:g,scene:l,tools:p,setView:E=>l.applyView(E),setProjection:E=>l.setProjection(E),frameAll:()=>l.frameAll(),setActive:E=>l.setActive(E),activate:v,reset:()=>{yu(),o.clear(),t.demo!==!1&&Ou(o),a.sync(!0),g.clear(),x()},dispose:()=>{window.removeEventListener("pointerup",M),T.dispose(),l.dispose(),e.remove()}}}globalThis.ArchitMindModeler={mountModeler:Dx,VERSION:Lx};export{Lx as VERSION,Dx as mountModeler};
