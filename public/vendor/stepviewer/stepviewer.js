var StepViewerBundle=(()=>{var af=Object.create;var ra=Object.defineProperty;var of=Object.getOwnPropertyDescriptor;var lf=Object.getOwnPropertyNames;var cf=Object.getPrototypeOf,hf=Object.prototype.hasOwnProperty;var uf=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var Vc=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports),df=(i,e)=>{for(var t in e)ra(i,t,{get:e[t],enumerable:!0})},Hc=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of lf(e))!hf.call(i,r)&&r!==t&&ra(i,r,{get:()=>e[r],enumerable:!(n=of(e,r))||n.enumerable});return i};var ff=(i,e,t)=>(t=i!=null?af(cf(i)):{},Hc(e||!i||!i.__esModule?ra(t,"default",{value:i,enumerable:!0}):t,i)),pf=i=>Hc(ra({},"__esModule",{value:!0}),i);var Ec=Vc((Sb,Uu)=>{Uu.exports={}});var Bu=Vc((Ou,Tc)=>{var Nu=(()=>{var i=typeof document<"u"?document.currentScript?.src:void 0;return typeof __filename<"u"&&(i=i||__filename),function(e={}){var t,n=e,r,s,l=new Promise((a,o)=>{r=a,s=o}),c=typeof window=="object",u=typeof importScripts=="function",h=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string"&&process.type!="renderer",f=Object.assign({},n),m=[],x="./this.program",_=(a,o)=>{throw o},y="";function S(a){return n.locateFile?n.locateFile(a,y):y+a}var v,p;if(h){var D=Ec(),C=Ec();y=__dirname+"/",p=a=>{a=De(a)?new URL(a):C.normalize(a);var o=D.readFileSync(a);return o},v=(a,o=!0)=>(a=De(a)?new URL(a):C.normalize(a),new Promise((d,g)=>{D.readFile(a,o?void 0:"utf8",(M,R)=>{M?g(M):d(o?R.buffer:R)})})),!n.thisProgram&&process.argv.length>1&&(x=process.argv[1].replace(/\\/g,"/")),m=process.argv.slice(2),_=(a,o)=>{throw process.exitCode=a,o}}else(c||u)&&(u?y=self.location.href:typeof document<"u"&&document.currentScript&&(y=document.currentScript.src),i&&(y=i),y.startsWith("blob:")?y="":y=y.substr(0,y.replace(/[?#].*/,"").lastIndexOf("/")+1),u&&(p=a=>{var o=new XMLHttpRequest;return o.open("GET",a,!1),o.responseType="arraybuffer",o.send(null),new Uint8Array(o.response)}),v=a=>De(a)?new Promise((o,d)=>{var g=new XMLHttpRequest;g.open("GET",a,!0),g.responseType="arraybuffer",g.onload=()=>{if(g.status==200||g.status==0&&g.response){o(g.response);return}d(g.status)},g.onerror=d,g.send(null)}):fetch(a,{credentials:"same-origin"}).then(o=>o.ok?o.arrayBuffer():Promise.reject(new Error(o.status+" : "+o.url))));var F=n.print||console.log.bind(console),O=n.printErr||console.error.bind(console);Object.assign(n,f),f=null,n.arguments&&(m=n.arguments),n.thisProgram&&(x=n.thisProgram);var I=n.wasmBinary,V,j=!1,A;function T(a,o){a||Ve(o)}var z,H,W,ee,Z,Q,ce,re;function ve(){var a=V.buffer;n.HEAP8=z=new Int8Array(a),n.HEAP16=W=new Int16Array(a),n.HEAPU8=H=new Uint8Array(a),n.HEAPU16=ee=new Uint16Array(a),n.HEAP32=Z=new Int32Array(a),n.HEAPU32=Q=new Uint32Array(a),n.HEAPF32=ce=new Float32Array(a),n.HEAPF64=re=new Float64Array(a)}var ye=[],Je=[],gt=[],Ct=!1;function Dt(){var a=n.preRun;a&&(typeof a=="function"&&(a=[a]),a.forEach(ue)),et(ye)}function Lt(){Ct=!0,!n.noFSInit&&!b.initialized&&b.init(),b.ignorePermissions=!1,le.init(),et(Je)}function se(){var a=n.postRun;a&&(typeof a=="function"&&(a=[a]),a.forEach(ot)),et(gt)}function ue(a){ye.unshift(a)}function Pe(a){Je.unshift(a)}function ot(a){gt.unshift(a)}var He=0,ut=null,Ft=null;function ft(a){return a}function Ke(a){He++,n.monitorRunDependencies?.(He)}function N(a){if(He--,n.monitorRunDependencies?.(He),He==0&&(ut!==null&&(clearInterval(ut),ut=null),Ft)){var o=Ft;Ft=null,o()}}function Ve(a){n.onAbort?.(a),a="Aborted("+a+")",O(a),j=!0,a+=". Build with -sASSERTIONS for more info.",Ct&&Bc();var o=new WebAssembly.RuntimeError(a);throw s(o),o}var dt="data:application/octet-stream;base64,",bt=a=>a.startsWith(dt),De=a=>a.startsWith("file://");function St(){var a="occt-import-js.wasm";return bt(a)?a:S(a)}var Xe;function tt(a){if(a==Xe&&I)return new Uint8Array(I);if(p)return p(a);throw"both async and sync fetching of the wasm failed"}function P(a){return I?Promise.resolve().then(()=>tt(a)):v(a).then(o=>new Uint8Array(o),()=>tt(a))}function w(a,o,d){return P(a).then(g=>WebAssembly.instantiate(g,o)).then(d,g=>{O(`failed to asynchronously prepare wasm: ${g}`),Ve(g)})}function J(a,o,d,g){return!a&&typeof WebAssembly.instantiateStreaming=="function"&&!bt(o)&&!De(o)&&!h&&typeof fetch=="function"?fetch(o,{credentials:"same-origin"}).then(M=>{var R=WebAssembly.instantiateStreaming(M,d);return R.then(g,function(U){return O(`wasm streaming compile failed: ${U}`),O("falling back to ArrayBuffer instantiation"),w(o,d,g)})}):w(o,d,g)}function he(){return{a:Kd}}function fe(){var a=he();function o(g,M){return ln=g.exports,V=ln._,ve(),Ht=ln.ba,Pe(ln.$),N("wasm-instantiate"),ln}Ke("wasm-instantiate");function d(g){o(g.instance)}if(n.instantiateWasm)try{return n.instantiateWasm(a,o)}catch(g){O(`Module.instantiateWasm callback failed with error: ${g}`),s(g)}return Xe??(Xe=St()),J(I,Xe,a,d).catch(s),{}}var K,Le;function Ie(a){this.name="ExitStatus",this.message=`Program terminated with exit(${a})`,this.status=a}var et=a=>{a.forEach(o=>o(n))},Ze=n.noExitRuntime||!0,ae={isAbs:a=>a.charAt(0)==="/",splitPath:a=>{var o=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return o.exec(a).slice(1)},normalizeArray:(a,o)=>{for(var d=0,g=a.length-1;g>=0;g--){var M=a[g];M==="."?a.splice(g,1):M===".."?(a.splice(g,1),d++):d&&(a.splice(g,1),d--)}if(o)for(;d;d--)a.unshift("..");return a},normalize:a=>{var o=ae.isAbs(a),d=a.substr(-1)==="/";return a=ae.normalizeArray(a.split("/").filter(g=>!!g),!o).join("/"),!a&&!o&&(a="."),a&&d&&(a+="/"),(o?"/":"")+a},dirname:a=>{var o=ae.splitPath(a),d=o[0],g=o[1];return!d&&!g?".":(g&&(g=g.substr(0,g.length-1)),d+g)},basename:a=>{if(a==="/")return"/";a=ae.normalize(a),a=a.replace(/\/$/,"");var o=a.lastIndexOf("/");return o===-1?a:a.substr(o+1)},join:(...a)=>ae.normalize(a.join("/")),join2:(a,o)=>ae.normalize(a+"/"+o)},Se=()=>{if(typeof crypto=="object"&&typeof crypto.getRandomValues=="function")return g=>crypto.getRandomValues(g);if(h)try{var a=uf("crypto"),o=a.randomFillSync;if(o)return g=>a.randomFillSync(g);var d=a.randomBytes;return g=>(g.set(d(g.byteLength)),g)}catch{}Ve("initRandomDevice")},rt=a=>(rt=Se())(a),$e={resolve:(...a)=>{for(var o="",d=!1,g=a.length-1;g>=-1&&!d;g--){var M=g>=0?a[g]:b.cwd();if(typeof M!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!M)return"";o=M+"/"+o,d=ae.isAbs(M)}return o=ae.normalizeArray(o.split("/").filter(R=>!!R),!d).join("/"),(d?"/":"")+o||"."},relative:(a,o)=>{a=$e.resolve(a).substr(1),o=$e.resolve(o).substr(1);function d(ge){for(var Oe=0;Oe<ge.length&&ge[Oe]==="";Oe++);for(var Ge=ge.length-1;Ge>=0&&ge[Ge]==="";Ge--);return Oe>Ge?[]:ge.slice(Oe,Ge-Oe+1)}for(var g=d(a.split("/")),M=d(o.split("/")),R=Math.min(g.length,M.length),U=R,k=0;k<R;k++)if(g[k]!==M[k]){U=k;break}for(var ne=[],k=U;k<g.length;k++)ne.push("..");return ne=ne.concat(M.slice(U)),ne.join("/")}},ze=typeof TextDecoder<"u"?new TextDecoder:void 0,nt=(a,o=0,d=NaN)=>{for(var g=o+d,M=o;a[M]&&!(M>=g);)++M;if(M-o>16&&a.buffer&&ze)return ze.decode(a.subarray(o,M));for(var R="";o<M;){var U=a[o++];if(!(U&128)){R+=String.fromCharCode(U);continue}var k=a[o++]&63;if((U&224)==192){R+=String.fromCharCode((U&31)<<6|k);continue}var ne=a[o++]&63;if((U&240)==224?U=(U&15)<<12|k<<6|ne:U=(U&7)<<18|k<<12|ne<<6|a[o++]&63,U<65536)R+=String.fromCharCode(U);else{var ge=U-65536;R+=String.fromCharCode(55296|ge>>10,56320|ge&1023)}}return R},B=[],Ce=a=>{for(var o=0,d=0;d<a.length;++d){var g=a.charCodeAt(d);g<=127?o++:g<=2047?o+=2:g>=55296&&g<=57343?(o+=4,++d):o+=3}return o},we=(a,o,d,g)=>{if(!(g>0))return 0;for(var M=d,R=d+g-1,U=0;U<a.length;++U){var k=a.charCodeAt(U);if(k>=55296&&k<=57343){var ne=a.charCodeAt(++U);k=65536+((k&1023)<<10)|ne&1023}if(k<=127){if(d>=R)break;o[d++]=k}else if(k<=2047){if(d+1>=R)break;o[d++]=192|k>>6,o[d++]=128|k&63}else if(k<=65535){if(d+2>=R)break;o[d++]=224|k>>12,o[d++]=128|k>>6&63,o[d++]=128|k&63}else{if(d+3>=R)break;o[d++]=240|k>>18,o[d++]=128|k>>12&63,o[d++]=128|k>>6&63,o[d++]=128|k&63}}return o[d]=0,d-M};function Ee(a,o,d){var g=d>0?d:Ce(a)+1,M=new Array(g),R=we(a,M,0,M.length);return o&&(M.length=R),M}var _e=()=>{if(!B.length){var a=null;if(h){var o=256,d=Buffer.alloc(o),g=0,M=process.stdin.fd;try{g=D.readSync(M,d,0,o)}catch(R){if(R.toString().includes("EOF"))g=0;else throw R}g>0&&(a=d.slice(0,g).toString("utf-8"))}else typeof window<"u"&&typeof window.prompt=="function"&&(a=window.prompt("Input: "),a!==null&&(a+=`
`));if(!a)return null;B=Ee(a,!0)}return B.shift()},le={ttys:[],init(){},shutdown(){},register(a,o){le.ttys[a]={input:[],output:[],ops:o},b.registerDevice(a,le.stream_ops)},stream_ops:{open(a){var o=le.ttys[a.node.rdev];if(!o)throw new b.ErrnoError(43);a.tty=o,a.seekable=!1},close(a){a.tty.ops.fsync(a.tty)},fsync(a){a.tty.ops.fsync(a.tty)},read(a,o,d,g,M){if(!a.tty||!a.tty.ops.get_char)throw new b.ErrnoError(60);for(var R=0,U=0;U<g;U++){var k;try{k=a.tty.ops.get_char(a.tty)}catch{throw new b.ErrnoError(29)}if(k===void 0&&R===0)throw new b.ErrnoError(6);if(k==null)break;R++,o[d+U]=k}return R&&(a.node.timestamp=Date.now()),R},write(a,o,d,g,M){if(!a.tty||!a.tty.ops.put_char)throw new b.ErrnoError(60);try{for(var R=0;R<g;R++)a.tty.ops.put_char(a.tty,o[d+R])}catch{throw new b.ErrnoError(29)}return g&&(a.node.timestamp=Date.now()),R}},default_tty_ops:{get_char(a){return _e()},put_char(a,o){o===null||o===10?(F(nt(a.output)),a.output=[]):o!=0&&a.output.push(o)},fsync(a){a.output&&a.output.length>0&&(F(nt(a.output)),a.output=[])},ioctl_tcgets(a){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(a,o,d){return 0},ioctl_tiocgwinsz(a){return[24,80]}},default_tty1_ops:{put_char(a,o){o===null||o===10?(O(nt(a.output)),a.output=[]):o!=0&&a.output.push(o)},fsync(a){a.output&&a.output.length>0&&(O(nt(a.output)),a.output=[])}}},We=(a,o)=>{H.fill(0,a,a+o)},lt=(a,o)=>Math.ceil(a/o)*o,Bt=a=>{a=lt(a,65536);var o=Oc(65536,a);return o&&We(o,a),o},ke={ops_table:null,mount(a){return ke.createNode(null,"/",16895,0)},createNode(a,o,d,g){if(b.isBlkdev(d)||b.isFIFO(d))throw new b.ErrnoError(63);ke.ops_table||(ke.ops_table={dir:{node:{getattr:ke.node_ops.getattr,setattr:ke.node_ops.setattr,lookup:ke.node_ops.lookup,mknod:ke.node_ops.mknod,rename:ke.node_ops.rename,unlink:ke.node_ops.unlink,rmdir:ke.node_ops.rmdir,readdir:ke.node_ops.readdir,symlink:ke.node_ops.symlink},stream:{llseek:ke.stream_ops.llseek}},file:{node:{getattr:ke.node_ops.getattr,setattr:ke.node_ops.setattr},stream:{llseek:ke.stream_ops.llseek,read:ke.stream_ops.read,write:ke.stream_ops.write,allocate:ke.stream_ops.allocate,mmap:ke.stream_ops.mmap,msync:ke.stream_ops.msync}},link:{node:{getattr:ke.node_ops.getattr,setattr:ke.node_ops.setattr,readlink:ke.node_ops.readlink},stream:{}},chrdev:{node:{getattr:ke.node_ops.getattr,setattr:ke.node_ops.setattr},stream:b.chrdev_stream_ops}});var M=b.createNode(a,o,d,g);return b.isDir(M.mode)?(M.node_ops=ke.ops_table.dir.node,M.stream_ops=ke.ops_table.dir.stream,M.contents={}):b.isFile(M.mode)?(M.node_ops=ke.ops_table.file.node,M.stream_ops=ke.ops_table.file.stream,M.usedBytes=0,M.contents=null):b.isLink(M.mode)?(M.node_ops=ke.ops_table.link.node,M.stream_ops=ke.ops_table.link.stream):b.isChrdev(M.mode)&&(M.node_ops=ke.ops_table.chrdev.node,M.stream_ops=ke.ops_table.chrdev.stream),M.timestamp=Date.now(),a&&(a.contents[o]=M,a.timestamp=M.timestamp),M},getFileDataAsTypedArray(a){return a.contents?a.contents.subarray?a.contents.subarray(0,a.usedBytes):new Uint8Array(a.contents):new Uint8Array(0)},expandFileStorage(a,o){var d=a.contents?a.contents.length:0;if(!(d>=o)){var g=1024*1024;o=Math.max(o,d*(d<g?2:1.125)>>>0),d!=0&&(o=Math.max(o,256));var M=a.contents;a.contents=new Uint8Array(o),a.usedBytes>0&&a.contents.set(M.subarray(0,a.usedBytes),0)}},resizeFileStorage(a,o){if(a.usedBytes!=o)if(o==0)a.contents=null,a.usedBytes=0;else{var d=a.contents;a.contents=new Uint8Array(o),d&&a.contents.set(d.subarray(0,Math.min(o,a.usedBytes))),a.usedBytes=o}},node_ops:{getattr(a){var o={};return o.dev=b.isChrdev(a.mode)?a.id:1,o.ino=a.id,o.mode=a.mode,o.nlink=1,o.uid=0,o.gid=0,o.rdev=a.rdev,b.isDir(a.mode)?o.size=4096:b.isFile(a.mode)?o.size=a.usedBytes:b.isLink(a.mode)?o.size=a.link.length:o.size=0,o.atime=new Date(a.timestamp),o.mtime=new Date(a.timestamp),o.ctime=new Date(a.timestamp),o.blksize=4096,o.blocks=Math.ceil(o.size/o.blksize),o},setattr(a,o){o.mode!==void 0&&(a.mode=o.mode),o.timestamp!==void 0&&(a.timestamp=o.timestamp),o.size!==void 0&&ke.resizeFileStorage(a,o.size)},lookup(a,o){throw b.genericErrors[44]},mknod(a,o,d,g){return ke.createNode(a,o,d,g)},rename(a,o,d){if(b.isDir(a.mode)){var g;try{g=b.lookupNode(o,d)}catch{}if(g)for(var M in g.contents)throw new b.ErrnoError(55)}delete a.parent.contents[a.name],a.parent.timestamp=Date.now(),a.name=d,o.contents[d]=a,o.timestamp=a.parent.timestamp},unlink(a,o){delete a.contents[o],a.timestamp=Date.now()},rmdir(a,o){var d=b.lookupNode(a,o);for(var g in d.contents)throw new b.ErrnoError(55);delete a.contents[o],a.timestamp=Date.now()},readdir(a){var o=[".",".."];for(var d of Object.keys(a.contents))o.push(d);return o},symlink(a,o,d){var g=ke.createNode(a,o,41471,0);return g.link=d,g},readlink(a){if(!b.isLink(a.mode))throw new b.ErrnoError(28);return a.link}},stream_ops:{read(a,o,d,g,M){var R=a.node.contents;if(M>=a.node.usedBytes)return 0;var U=Math.min(a.node.usedBytes-M,g);if(U>8&&R.subarray)o.set(R.subarray(M,M+U),d);else for(var k=0;k<U;k++)o[d+k]=R[M+k];return U},write(a,o,d,g,M,R){if(o.buffer===z.buffer&&(R=!1),!g)return 0;var U=a.node;if(U.timestamp=Date.now(),o.subarray&&(!U.contents||U.contents.subarray)){if(R)return U.contents=o.subarray(d,d+g),U.usedBytes=g,g;if(U.usedBytes===0&&M===0)return U.contents=o.slice(d,d+g),U.usedBytes=g,g;if(M+g<=U.usedBytes)return U.contents.set(o.subarray(d,d+g),M),g}if(ke.expandFileStorage(U,M+g),U.contents.subarray&&o.subarray)U.contents.set(o.subarray(d,d+g),M);else for(var k=0;k<g;k++)U.contents[M+k]=o[d+k];return U.usedBytes=Math.max(U.usedBytes,M+g),g},llseek(a,o,d){var g=o;if(d===1?g+=a.position:d===2&&b.isFile(a.node.mode)&&(g+=a.node.usedBytes),g<0)throw new b.ErrnoError(28);return g},allocate(a,o,d){ke.expandFileStorage(a.node,o+d),a.node.usedBytes=Math.max(a.node.usedBytes,o+d)},mmap(a,o,d,g,M){if(!b.isFile(a.node.mode))throw new b.ErrnoError(43);var R,U,k=a.node.contents;if(!(M&2)&&k&&k.buffer===z.buffer)U=!1,R=k.byteOffset;else{if(U=!0,R=Bt(o),!R)throw new b.ErrnoError(48);k&&((d>0||d+o<k.length)&&(k.subarray?k=k.subarray(d,d+o):k=Array.prototype.slice.call(k,d,d+o)),z.set(k,R))}return{ptr:R,allocated:U}},msync(a,o,d,g,M){return ke.stream_ops.write(a,o,0,g,d,!1),0}}},wn=(a,o,d,g)=>{var M=g?"":`al ${a}`;v(a).then(R=>{o(new Uint8Array(R)),M&&N(M)},R=>{if(d)d();else throw`Loading data file "${a}" failed.`}),M&&Ke(M)},hn=(a,o,d,g,M,R)=>{b.createDataFile(a,o,d,g,M,R)},ei=n.preloadPlugins||[],hi=(a,o,d,g)=>{typeof Browser<"u"&&Browser.init();var M=!1;return ei.forEach(R=>{M||R.canHandle(o)&&(R.handle(a,o,d,g),M=!0)}),M},Ci=(a,o,d,g,M,R,U,k,ne,ge)=>{var Oe=o?$e.resolve(ae.join2(a,o)):a,Ge=`cp ${Oe}`;function ct(qe){function mt(Pt){ge?.(),k||hn(a,o,Pt,g,M,ne),R?.(),N(Ge)}hi(qe,Oe,mt,()=>{U?.(),N(Ge)})||mt(qe)}Ke(Ge),typeof d=="string"?wn(d,ct,U):ct(d)},zn=a=>{var o={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},d=o[a];if(typeof d>"u")throw new Error(`Unknown file open mode: ${a}`);return d},Wn=(a,o)=>{var d=0;return a&&(d|=365),o&&(d|=146),d},b={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:!1,ignorePermissions:!0,ErrnoError:class{constructor(a){this.name="ErrnoError",this.errno=a}},genericErrors:{},filesystems:null,syncFSRequests:0,readFiles:{},FSStream:class{constructor(){this.shared={}}get object(){return this.node}set object(a){this.node=a}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(a){this.shared.flags=a}get position(){return this.shared.position}set position(a){this.shared.position=a}},FSNode:class{constructor(a,o,d,g){a||(a=this),this.parent=a,this.mount=a.mount,this.mounted=null,this.id=b.nextInode++,this.name=o,this.mode=d,this.node_ops={},this.stream_ops={},this.rdev=g,this.readMode=365,this.writeMode=146}get read(){return(this.mode&this.readMode)===this.readMode}set read(a){a?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(a){a?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return b.isDir(this.mode)}get isDevice(){return b.isChrdev(this.mode)}},lookupPath(a,o={}){if(a=$e.resolve(a),!a)return{path:"",node:null};var d={follow_mount:!0,recurse_count:0};if(o=Object.assign(d,o),o.recurse_count>8)throw new b.ErrnoError(32);for(var g=a.split("/").filter(Ge=>!!Ge),M=b.root,R="/",U=0;U<g.length;U++){var k=U===g.length-1;if(k&&o.parent)break;if(M=b.lookupNode(M,g[U]),R=ae.join2(R,g[U]),b.isMountpoint(M)&&(!k||k&&o.follow_mount)&&(M=M.mounted.root),!k||o.follow)for(var ne=0;b.isLink(M.mode);){var ge=b.readlink(R);R=$e.resolve(ae.dirname(R),ge);var Oe=b.lookupPath(R,{recurse_count:o.recurse_count+1});if(M=Oe.node,ne++>40)throw new b.ErrnoError(32)}}return{path:R,node:M}},getPath(a){for(var o;;){if(b.isRoot(a)){var d=a.mount.mountpoint;return o?d[d.length-1]!=="/"?`${d}/${o}`:d+o:d}o=o?`${a.name}/${o}`:a.name,a=a.parent}},hashName(a,o){for(var d=0,g=0;g<o.length;g++)d=(d<<5)-d+o.charCodeAt(g)|0;return(a+d>>>0)%b.nameTable.length},hashAddNode(a){var o=b.hashName(a.parent.id,a.name);a.name_next=b.nameTable[o],b.nameTable[o]=a},hashRemoveNode(a){var o=b.hashName(a.parent.id,a.name);if(b.nameTable[o]===a)b.nameTable[o]=a.name_next;else for(var d=b.nameTable[o];d;){if(d.name_next===a){d.name_next=a.name_next;break}d=d.name_next}},lookupNode(a,o){var d=b.mayLookup(a);if(d)throw new b.ErrnoError(d);for(var g=b.hashName(a.id,o),M=b.nameTable[g];M;M=M.name_next){var R=M.name;if(M.parent.id===a.id&&R===o)return M}return b.lookup(a,o)},createNode(a,o,d,g){var M=new b.FSNode(a,o,d,g);return b.hashAddNode(M),M},destroyNode(a){b.hashRemoveNode(a)},isRoot(a){return a===a.parent},isMountpoint(a){return!!a.mounted},isFile(a){return(a&61440)===32768},isDir(a){return(a&61440)===16384},isLink(a){return(a&61440)===40960},isChrdev(a){return(a&61440)===8192},isBlkdev(a){return(a&61440)===24576},isFIFO(a){return(a&61440)===4096},isSocket(a){return(a&49152)===49152},flagsToPermissionString(a){var o=["r","w","rw"][a&3];return a&512&&(o+="w"),o},nodePermissions(a,o){return b.ignorePermissions?0:o.includes("r")&&!(a.mode&292)||o.includes("w")&&!(a.mode&146)||o.includes("x")&&!(a.mode&73)?2:0},mayLookup(a){if(!b.isDir(a.mode))return 54;var o=b.nodePermissions(a,"x");return o||(a.node_ops.lookup?0:2)},mayCreate(a,o){try{var d=b.lookupNode(a,o);return 20}catch{}return b.nodePermissions(a,"wx")},mayDelete(a,o,d){var g;try{g=b.lookupNode(a,o)}catch(R){return R.errno}var M=b.nodePermissions(a,"wx");if(M)return M;if(d){if(!b.isDir(g.mode))return 54;if(b.isRoot(g)||b.getPath(g)===b.cwd())return 10}else if(b.isDir(g.mode))return 31;return 0},mayOpen(a,o){return a?b.isLink(a.mode)?32:b.isDir(a.mode)&&(b.flagsToPermissionString(o)!=="r"||o&512)?31:b.nodePermissions(a,b.flagsToPermissionString(o)):44},MAX_OPEN_FDS:4096,nextfd(){for(var a=0;a<=b.MAX_OPEN_FDS;a++)if(!b.streams[a])return a;throw new b.ErrnoError(33)},getStreamChecked(a){var o=b.getStream(a);if(!o)throw new b.ErrnoError(8);return o},getStream:a=>b.streams[a],createStream(a,o=-1){return a=Object.assign(new b.FSStream,a),o==-1&&(o=b.nextfd()),a.fd=o,b.streams[o]=a,a},closeStream(a){b.streams[a]=null},dupStream(a,o=-1){var d=b.createStream(a,o);return d.stream_ops?.dup?.(d),d},chrdev_stream_ops:{open(a){var o=b.getDevice(a.node.rdev);a.stream_ops=o.stream_ops,a.stream_ops.open?.(a)},llseek(){throw new b.ErrnoError(70)}},major:a=>a>>8,minor:a=>a&255,makedev:(a,o)=>a<<8|o,registerDevice(a,o){b.devices[a]={stream_ops:o}},getDevice:a=>b.devices[a],getMounts(a){for(var o=[],d=[a];d.length;){var g=d.pop();o.push(g),d.push(...g.mounts)}return o},syncfs(a,o){typeof a=="function"&&(o=a,a=!1),b.syncFSRequests++,b.syncFSRequests>1&&O(`warning: ${b.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var d=b.getMounts(b.root.mount),g=0;function M(U){return b.syncFSRequests--,o(U)}function R(U){if(U)return R.errored?void 0:(R.errored=!0,M(U));++g>=d.length&&M(null)}d.forEach(U=>{if(!U.type.syncfs)return R(null);U.type.syncfs(U,a,R)})},mount(a,o,d){var g=d==="/",M=!d,R;if(g&&b.root)throw new b.ErrnoError(10);if(!g&&!M){var U=b.lookupPath(d,{follow_mount:!1});if(d=U.path,R=U.node,b.isMountpoint(R))throw new b.ErrnoError(10);if(!b.isDir(R.mode))throw new b.ErrnoError(54)}var k={type:a,opts:o,mountpoint:d,mounts:[]},ne=a.mount(k);return ne.mount=k,k.root=ne,g?b.root=ne:R&&(R.mounted=k,R.mount&&R.mount.mounts.push(k)),ne},unmount(a){var o=b.lookupPath(a,{follow_mount:!1});if(!b.isMountpoint(o.node))throw new b.ErrnoError(28);var d=o.node,g=d.mounted,M=b.getMounts(g);Object.keys(b.nameTable).forEach(U=>{for(var k=b.nameTable[U];k;){var ne=k.name_next;M.includes(k.mount)&&b.destroyNode(k),k=ne}}),d.mounted=null;var R=d.mount.mounts.indexOf(g);d.mount.mounts.splice(R,1)},lookup(a,o){return a.node_ops.lookup(a,o)},mknod(a,o,d){var g=b.lookupPath(a,{parent:!0}),M=g.node,R=ae.basename(a);if(!R||R==="."||R==="..")throw new b.ErrnoError(28);var U=b.mayCreate(M,R);if(U)throw new b.ErrnoError(U);if(!M.node_ops.mknod)throw new b.ErrnoError(63);return M.node_ops.mknod(M,R,o,d)},create(a,o){return o=o!==void 0?o:438,o&=4095,o|=32768,b.mknod(a,o,0)},mkdir(a,o){return o=o!==void 0?o:511,o&=1023,o|=16384,b.mknod(a,o,0)},mkdirTree(a,o){for(var d=a.split("/"),g="",M=0;M<d.length;++M)if(d[M]){g+="/"+d[M];try{b.mkdir(g,o)}catch(R){if(R.errno!=20)throw R}}},mkdev(a,o,d){return typeof d>"u"&&(d=o,o=438),o|=8192,b.mknod(a,o,d)},symlink(a,o){if(!$e.resolve(a))throw new b.ErrnoError(44);var d=b.lookupPath(o,{parent:!0}),g=d.node;if(!g)throw new b.ErrnoError(44);var M=ae.basename(o),R=b.mayCreate(g,M);if(R)throw new b.ErrnoError(R);if(!g.node_ops.symlink)throw new b.ErrnoError(63);return g.node_ops.symlink(g,M,a)},rename(a,o){var d=ae.dirname(a),g=ae.dirname(o),M=ae.basename(a),R=ae.basename(o),U,k,ne;if(U=b.lookupPath(a,{parent:!0}),k=U.node,U=b.lookupPath(o,{parent:!0}),ne=U.node,!k||!ne)throw new b.ErrnoError(44);if(k.mount!==ne.mount)throw new b.ErrnoError(75);var ge=b.lookupNode(k,M),Oe=$e.relative(a,g);if(Oe.charAt(0)!==".")throw new b.ErrnoError(28);if(Oe=$e.relative(o,d),Oe.charAt(0)!==".")throw new b.ErrnoError(55);var Ge;try{Ge=b.lookupNode(ne,R)}catch{}if(ge!==Ge){var ct=b.isDir(ge.mode),qe=b.mayDelete(k,M,ct);if(qe)throw new b.ErrnoError(qe);if(qe=Ge?b.mayDelete(ne,R,ct):b.mayCreate(ne,R),qe)throw new b.ErrnoError(qe);if(!k.node_ops.rename)throw new b.ErrnoError(63);if(b.isMountpoint(ge)||Ge&&b.isMountpoint(Ge))throw new b.ErrnoError(10);if(ne!==k&&(qe=b.nodePermissions(k,"w"),qe))throw new b.ErrnoError(qe);b.hashRemoveNode(ge);try{k.node_ops.rename(ge,ne,R),ge.parent=ne}catch(mt){throw mt}finally{b.hashAddNode(ge)}}},rmdir(a){var o=b.lookupPath(a,{parent:!0}),d=o.node,g=ae.basename(a),M=b.lookupNode(d,g),R=b.mayDelete(d,g,!0);if(R)throw new b.ErrnoError(R);if(!d.node_ops.rmdir)throw new b.ErrnoError(63);if(b.isMountpoint(M))throw new b.ErrnoError(10);d.node_ops.rmdir(d,g),b.destroyNode(M)},readdir(a){var o=b.lookupPath(a,{follow:!0}),d=o.node;if(!d.node_ops.readdir)throw new b.ErrnoError(54);return d.node_ops.readdir(d)},unlink(a){var o=b.lookupPath(a,{parent:!0}),d=o.node;if(!d)throw new b.ErrnoError(44);var g=ae.basename(a),M=b.lookupNode(d,g),R=b.mayDelete(d,g,!1);if(R)throw new b.ErrnoError(R);if(!d.node_ops.unlink)throw new b.ErrnoError(63);if(b.isMountpoint(M))throw new b.ErrnoError(10);d.node_ops.unlink(d,g),b.destroyNode(M)},readlink(a){var o=b.lookupPath(a),d=o.node;if(!d)throw new b.ErrnoError(44);if(!d.node_ops.readlink)throw new b.ErrnoError(28);return $e.resolve(b.getPath(d.parent),d.node_ops.readlink(d))},stat(a,o){var d=b.lookupPath(a,{follow:!o}),g=d.node;if(!g)throw new b.ErrnoError(44);if(!g.node_ops.getattr)throw new b.ErrnoError(63);return g.node_ops.getattr(g)},lstat(a){return b.stat(a,!0)},chmod(a,o,d){var g;if(typeof a=="string"){var M=b.lookupPath(a,{follow:!d});g=M.node}else g=a;if(!g.node_ops.setattr)throw new b.ErrnoError(63);g.node_ops.setattr(g,{mode:o&4095|g.mode&-4096,timestamp:Date.now()})},lchmod(a,o){b.chmod(a,o,!0)},fchmod(a,o){var d=b.getStreamChecked(a);b.chmod(d.node,o)},chown(a,o,d,g){var M;if(typeof a=="string"){var R=b.lookupPath(a,{follow:!g});M=R.node}else M=a;if(!M.node_ops.setattr)throw new b.ErrnoError(63);M.node_ops.setattr(M,{timestamp:Date.now()})},lchown(a,o,d){b.chown(a,o,d,!0)},fchown(a,o,d){var g=b.getStreamChecked(a);b.chown(g.node,o,d)},truncate(a,o){if(o<0)throw new b.ErrnoError(28);var d;if(typeof a=="string"){var g=b.lookupPath(a,{follow:!0});d=g.node}else d=a;if(!d.node_ops.setattr)throw new b.ErrnoError(63);if(b.isDir(d.mode))throw new b.ErrnoError(31);if(!b.isFile(d.mode))throw new b.ErrnoError(28);var M=b.nodePermissions(d,"w");if(M)throw new b.ErrnoError(M);d.node_ops.setattr(d,{size:o,timestamp:Date.now()})},ftruncate(a,o){var d=b.getStreamChecked(a);if(!(d.flags&2097155))throw new b.ErrnoError(28);b.truncate(d.node,o)},utime(a,o,d){var g=b.lookupPath(a,{follow:!0}),M=g.node;M.node_ops.setattr(M,{timestamp:Math.max(o,d)})},open(a,o,d){if(a==="")throw new b.ErrnoError(44);o=typeof o=="string"?zn(o):o,o&64?(d=typeof d>"u"?438:d,d=d&4095|32768):d=0;var g;if(typeof a=="object")g=a;else{a=ae.normalize(a);try{var M=b.lookupPath(a,{follow:!(o&131072)});g=M.node}catch{}}var R=!1;if(o&64)if(g){if(o&128)throw new b.ErrnoError(20)}else g=b.mknod(a,d,0),R=!0;if(!g)throw new b.ErrnoError(44);if(b.isChrdev(g.mode)&&(o&=-513),o&65536&&!b.isDir(g.mode))throw new b.ErrnoError(54);if(!R){var U=b.mayOpen(g,o);if(U)throw new b.ErrnoError(U)}o&512&&!R&&b.truncate(g,0),o&=-131713;var k=b.createStream({node:g,path:b.getPath(g),flags:o,seekable:!0,position:0,stream_ops:g.stream_ops,ungotten:[],error:!1});return k.stream_ops.open&&k.stream_ops.open(k),n.logReadFiles&&!(o&1)&&(a in b.readFiles||(b.readFiles[a]=1)),k},close(a){if(b.isClosed(a))throw new b.ErrnoError(8);a.getdents&&(a.getdents=null);try{a.stream_ops.close&&a.stream_ops.close(a)}catch(o){throw o}finally{b.closeStream(a.fd)}a.fd=null},isClosed(a){return a.fd===null},llseek(a,o,d){if(b.isClosed(a))throw new b.ErrnoError(8);if(!a.seekable||!a.stream_ops.llseek)throw new b.ErrnoError(70);if(d!=0&&d!=1&&d!=2)throw new b.ErrnoError(28);return a.position=a.stream_ops.llseek(a,o,d),a.ungotten=[],a.position},read(a,o,d,g,M){if(g<0||M<0)throw new b.ErrnoError(28);if(b.isClosed(a))throw new b.ErrnoError(8);if((a.flags&2097155)===1)throw new b.ErrnoError(8);if(b.isDir(a.node.mode))throw new b.ErrnoError(31);if(!a.stream_ops.read)throw new b.ErrnoError(28);var R=typeof M<"u";if(!R)M=a.position;else if(!a.seekable)throw new b.ErrnoError(70);var U=a.stream_ops.read(a,o,d,g,M);return R||(a.position+=U),U},write(a,o,d,g,M,R){if(g<0||M<0)throw new b.ErrnoError(28);if(b.isClosed(a))throw new b.ErrnoError(8);if(!(a.flags&2097155))throw new b.ErrnoError(8);if(b.isDir(a.node.mode))throw new b.ErrnoError(31);if(!a.stream_ops.write)throw new b.ErrnoError(28);a.seekable&&a.flags&1024&&b.llseek(a,0,2);var U=typeof M<"u";if(!U)M=a.position;else if(!a.seekable)throw new b.ErrnoError(70);var k=a.stream_ops.write(a,o,d,g,M,R);return U||(a.position+=k),k},allocate(a,o,d){if(b.isClosed(a))throw new b.ErrnoError(8);if(o<0||d<=0)throw new b.ErrnoError(28);if(!(a.flags&2097155))throw new b.ErrnoError(8);if(!b.isFile(a.node.mode)&&!b.isDir(a.node.mode))throw new b.ErrnoError(43);if(!a.stream_ops.allocate)throw new b.ErrnoError(138);a.stream_ops.allocate(a,o,d)},mmap(a,o,d,g,M){if(g&2&&!(M&2)&&(a.flags&2097155)!==2)throw new b.ErrnoError(2);if((a.flags&2097155)===1)throw new b.ErrnoError(2);if(!a.stream_ops.mmap)throw new b.ErrnoError(43);if(!o)throw new b.ErrnoError(28);return a.stream_ops.mmap(a,o,d,g,M)},msync(a,o,d,g,M){return a.stream_ops.msync?a.stream_ops.msync(a,o,d,g,M):0},ioctl(a,o,d){if(!a.stream_ops.ioctl)throw new b.ErrnoError(59);return a.stream_ops.ioctl(a,o,d)},readFile(a,o={}){if(o.flags=o.flags||0,o.encoding=o.encoding||"binary",o.encoding!=="utf8"&&o.encoding!=="binary")throw new Error(`Invalid encoding type "${o.encoding}"`);var d,g=b.open(a,o.flags),M=b.stat(a),R=M.size,U=new Uint8Array(R);return b.read(g,U,0,R,0),o.encoding==="utf8"?d=nt(U):o.encoding==="binary"&&(d=U),b.close(g),d},writeFile(a,o,d={}){d.flags=d.flags||577;var g=b.open(a,d.flags,d.mode);if(typeof o=="string"){var M=new Uint8Array(Ce(o)+1),R=we(o,M,0,M.length);b.write(g,M,0,R,void 0,d.canOwn)}else if(ArrayBuffer.isView(o))b.write(g,o,0,o.byteLength,void 0,d.canOwn);else throw new Error("Unsupported data type");b.close(g)},cwd:()=>b.currentPath,chdir(a){var o=b.lookupPath(a,{follow:!0});if(o.node===null)throw new b.ErrnoError(44);if(!b.isDir(o.node.mode))throw new b.ErrnoError(54);var d=b.nodePermissions(o.node,"x");if(d)throw new b.ErrnoError(d);b.currentPath=o.path},createDefaultDirectories(){b.mkdir("/tmp"),b.mkdir("/home"),b.mkdir("/home/web_user")},createDefaultDevices(){b.mkdir("/dev"),b.registerDevice(b.makedev(1,3),{read:()=>0,write:(g,M,R,U,k)=>U}),b.mkdev("/dev/null",b.makedev(1,3)),le.register(b.makedev(5,0),le.default_tty_ops),le.register(b.makedev(6,0),le.default_tty1_ops),b.mkdev("/dev/tty",b.makedev(5,0)),b.mkdev("/dev/tty1",b.makedev(6,0));var a=new Uint8Array(1024),o=0,d=()=>(o===0&&(o=rt(a).byteLength),a[--o]);b.createDevice("/dev","random",d),b.createDevice("/dev","urandom",d),b.mkdir("/dev/shm"),b.mkdir("/dev/shm/tmp")},createSpecialDirectories(){b.mkdir("/proc");var a=b.mkdir("/proc/self");b.mkdir("/proc/self/fd"),b.mount({mount(){var o=b.createNode(a,"fd",16895,73);return o.node_ops={lookup(d,g){var M=+g,R=b.getStreamChecked(M),U={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>R.path}};return U.parent=U,U}},o}},{},"/proc/self/fd")},createStandardStreams(a,o,d){a?b.createDevice("/dev","stdin",a):b.symlink("/dev/tty","/dev/stdin"),o?b.createDevice("/dev","stdout",null,o):b.symlink("/dev/tty","/dev/stdout"),d?b.createDevice("/dev","stderr",null,d):b.symlink("/dev/tty1","/dev/stderr");var g=b.open("/dev/stdin",0),M=b.open("/dev/stdout",1),R=b.open("/dev/stderr",1)},staticInit(){[44].forEach(a=>{b.genericErrors[a]=new b.ErrnoError(a),b.genericErrors[a].stack="<generic error, no stack>"}),b.nameTable=new Array(4096),b.mount(ke,{},"/"),b.createDefaultDirectories(),b.createDefaultDevices(),b.createSpecialDirectories(),b.filesystems={MEMFS:ke}},init(a,o,d){b.initialized=!0,a??(a=n.stdin),o??(o=n.stdout),d??(d=n.stderr),b.createStandardStreams(a,o,d)},quit(){b.initialized=!1;for(var a=0;a<b.streams.length;a++){var o=b.streams[a];o&&b.close(o)}},findObject(a,o){var d=b.analyzePath(a,o);return d.exists?d.object:null},analyzePath(a,o){try{var d=b.lookupPath(a,{follow:!o});a=d.path}catch{}var g={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var d=b.lookupPath(a,{parent:!0});g.parentExists=!0,g.parentPath=d.path,g.parentObject=d.node,g.name=ae.basename(a),d=b.lookupPath(a,{follow:!o}),g.exists=!0,g.path=d.path,g.object=d.node,g.name=d.node.name,g.isRoot=d.path==="/"}catch(M){g.error=M.errno}return g},createPath(a,o,d,g){a=typeof a=="string"?a:b.getPath(a);for(var M=o.split("/").reverse();M.length;){var R=M.pop();if(R){var U=ae.join2(a,R);try{b.mkdir(U)}catch{}a=U}}return U},createFile(a,o,d,g,M){var R=ae.join2(typeof a=="string"?a:b.getPath(a),o),U=Wn(g,M);return b.create(R,U)},createDataFile(a,o,d,g,M,R){var U=o;a&&(a=typeof a=="string"?a:b.getPath(a),U=o?ae.join2(a,o):a);var k=Wn(g,M),ne=b.create(U,k);if(d){if(typeof d=="string"){for(var ge=new Array(d.length),Oe=0,Ge=d.length;Oe<Ge;++Oe)ge[Oe]=d.charCodeAt(Oe);d=ge}b.chmod(ne,k|146);var ct=b.open(ne,577);b.write(ct,d,0,d.length,0,R),b.close(ct),b.chmod(ne,k)}},createDevice(a,o,d,g){var k;var M=ae.join2(typeof a=="string"?a:b.getPath(a),o),R=Wn(!!d,!!g);(k=b.createDevice).major??(k.major=64);var U=b.makedev(b.createDevice.major++,0);return b.registerDevice(U,{open(ne){ne.seekable=!1},close(ne){g?.buffer?.length&&g(10)},read(ne,ge,Oe,Ge,ct){for(var qe=0,mt=0;mt<Ge;mt++){var Pt;try{Pt=d()}catch{throw new b.ErrnoError(29)}if(Pt===void 0&&qe===0)throw new b.ErrnoError(6);if(Pt==null)break;qe++,ge[Oe+mt]=Pt}return qe&&(ne.node.timestamp=Date.now()),qe},write(ne,ge,Oe,Ge,ct){for(var qe=0;qe<Ge;qe++)try{g(ge[Oe+qe])}catch{throw new b.ErrnoError(29)}return Ge&&(ne.node.timestamp=Date.now()),qe}}),b.mkdev(M,R,U)},forceLoadFile(a){if(a.isDevice||a.isFolder||a.link||a.contents)return!0;if(typeof XMLHttpRequest<"u")throw new Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");try{a.contents=p(a.url),a.usedBytes=a.contents.length}catch{throw new b.ErrnoError(29)}},createLazyFile(a,o,d,g,M){class R{constructor(){this.lengthKnown=!1,this.chunks=[]}get(qe){if(!(qe>this.length-1||qe<0)){var mt=qe%this.chunkSize,Pt=qe/this.chunkSize|0;return this.getter(Pt)[mt]}}setDataGetter(qe){this.getter=qe}cacheLength(){var qe=new XMLHttpRequest;if(qe.open("HEAD",d,!1),qe.send(null),!(qe.status>=200&&qe.status<300||qe.status===304))throw new Error("Couldn't load "+d+". Status: "+qe.status);var mt=Number(qe.getResponseHeader("Content-length")),Pt,un=(Pt=qe.getResponseHeader("Accept-Ranges"))&&Pt==="bytes",jt=(Pt=qe.getResponseHeader("Content-Encoding"))&&Pt==="gzip",Yn=1024*1024;un||(Yn=mt);var Zn=(ni,yr)=>{if(ni>yr)throw new Error("invalid range ("+ni+", "+yr+") or no bytes requested!");if(yr>mt-1)throw new Error("only "+mt+" bytes available! programmer error!");var dn=new XMLHttpRequest;if(dn.open("GET",d,!1),mt!==Yn&&dn.setRequestHeader("Range","bytes="+ni+"-"+yr),dn.responseType="arraybuffer",dn.overrideMimeType&&dn.overrideMimeType("text/plain; charset=x-user-defined"),dn.send(null),!(dn.status>=200&&dn.status<300||dn.status===304))throw new Error("Couldn't load "+d+". Status: "+dn.status);return dn.response!==void 0?new Uint8Array(dn.response||[]):Ee(dn.responseText||"",!0)},os=this;os.setDataGetter(ni=>{var yr=ni*Yn,dn=(ni+1)*Yn-1;if(dn=Math.min(dn,mt-1),typeof os.chunks[ni]>"u"&&(os.chunks[ni]=Zn(yr,dn)),typeof os.chunks[ni]>"u")throw new Error("doXHR failed!");return os.chunks[ni]}),(jt||!mt)&&(Yn=mt=1,mt=this.getter(0).length,Yn=mt,F("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=mt,this._chunkSize=Yn,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(typeof XMLHttpRequest<"u"){if(!u)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var U=new R,k={isDevice:!1,contents:U}}else var k={isDevice:!1,url:d};var ne=b.createFile(a,o,k,g,M);k.contents?ne.contents=k.contents:k.url&&(ne.contents=null,ne.url=k.url),Object.defineProperties(ne,{usedBytes:{get:function(){return this.contents.length}}});var ge={},Oe=Object.keys(ne.stream_ops);Oe.forEach(ct=>{var qe=ne.stream_ops[ct];ge[ct]=(...mt)=>(b.forceLoadFile(ne),qe(...mt))});function Ge(ct,qe,mt,Pt,un){var jt=ct.node.contents;if(un>=jt.length)return 0;var Yn=Math.min(jt.length-un,Pt);if(jt.slice)for(var Zn=0;Zn<Yn;Zn++)qe[mt+Zn]=jt[un+Zn];else for(var Zn=0;Zn<Yn;Zn++)qe[mt+Zn]=jt.get(un+Zn);return Yn}return ge.read=(ct,qe,mt,Pt,un)=>(b.forceLoadFile(ne),Ge(ct,qe,mt,Pt,un)),ge.mmap=(ct,qe,mt,Pt,un)=>{b.forceLoadFile(ne);var jt=Bt(qe);if(!jt)throw new b.ErrnoError(48);return Ge(ct,z,jt,qe,mt),{ptr:jt,allocated:!0}},ne.stream_ops=ge,ne}},ti=(a,o)=>a?nt(H,a,o):"",wt={DEFAULT_POLLMASK:5,calculateAt(a,o,d){if(ae.isAbs(o))return o;var g;if(a===-100)g=b.cwd();else{var M=wt.getStreamFromFD(a);g=M.path}if(o.length==0){if(!d)throw new b.ErrnoError(44);return g}return ae.join2(g,o)},doStat(a,o,d){var g=a(o);Z[d>>2]=g.dev,Z[d+4>>2]=g.mode,Q[d+8>>2]=g.nlink,Z[d+12>>2]=g.uid,Z[d+16>>2]=g.gid,Z[d+20>>2]=g.rdev,Le=[g.size>>>0,(K=g.size,+Math.abs(K)>=1?K>0?+Math.floor(K/4294967296)>>>0:~~+Math.ceil((K-+(~~K>>>0))/4294967296)>>>0:0)],Z[d+24>>2]=Le[0],Z[d+28>>2]=Le[1],Z[d+32>>2]=4096,Z[d+36>>2]=g.blocks;var M=g.atime.getTime(),R=g.mtime.getTime(),U=g.ctime.getTime();return Le=[Math.floor(M/1e3)>>>0,(K=Math.floor(M/1e3),+Math.abs(K)>=1?K>0?+Math.floor(K/4294967296)>>>0:~~+Math.ceil((K-+(~~K>>>0))/4294967296)>>>0:0)],Z[d+40>>2]=Le[0],Z[d+44>>2]=Le[1],Q[d+48>>2]=M%1e3*1e3*1e3,Le=[Math.floor(R/1e3)>>>0,(K=Math.floor(R/1e3),+Math.abs(K)>=1?K>0?+Math.floor(K/4294967296)>>>0:~~+Math.ceil((K-+(~~K>>>0))/4294967296)>>>0:0)],Z[d+56>>2]=Le[0],Z[d+60>>2]=Le[1],Q[d+64>>2]=R%1e3*1e3*1e3,Le=[Math.floor(U/1e3)>>>0,(K=Math.floor(U/1e3),+Math.abs(K)>=1?K>0?+Math.floor(K/4294967296)>>>0:~~+Math.ceil((K-+(~~K>>>0))/4294967296)>>>0:0)],Z[d+72>>2]=Le[0],Z[d+76>>2]=Le[1],Q[d+80>>2]=U%1e3*1e3*1e3,Le=[g.ino>>>0,(K=g.ino,+Math.abs(K)>=1?K>0?+Math.floor(K/4294967296)>>>0:~~+Math.ceil((K-+(~~K>>>0))/4294967296)>>>0:0)],Z[d+88>>2]=Le[0],Z[d+92>>2]=Le[1],0},doMsync(a,o,d,g,M){if(!b.isFile(o.node.mode))throw new b.ErrnoError(43);if(g&2)return 0;var R=H.slice(a,a+d);b.msync(o,R,M,d,g)},getStreamFromFD(a){var o=b.getStreamChecked(a);return o},varargs:void 0,getStr(a){var o=ti(a);return o}};function Xn(a,o){try{return a=wt.getStr(a),b.chmod(a,o),0}catch(d){if(typeof b>"u"||d.name!=="ErrnoError")throw d;return-d.errno}}function ui(a,o,d,g){try{if(o=wt.getStr(o),o=wt.calculateAt(a,o),d&-8)return-28;var M=b.lookupPath(o,{follow:!0}),R=M.node;if(!R)return-44;var U="";return d&4&&(U+="r"),d&2&&(U+="w"),d&1&&(U+="x"),U&&b.nodePermissions(R,U)?-2:0}catch(k){if(typeof b>"u"||k.name!=="ErrnoError")throw k;return-k.errno}}function di(){var a=Z[+wt.varargs>>2];return wt.varargs+=4,a}var qn=di;function Yi(a,o,d){wt.varargs=d;try{var g=wt.getStreamFromFD(a);switch(o){case 0:{var M=di();if(M<0)return-28;for(;b.streams[M];)M++;var R;return R=b.dupStream(g,M),R.fd}case 1:case 2:return 0;case 3:return g.flags;case 4:{var M=di();return g.flags|=M,0}case 12:{var M=qn(),U=0;return W[M+U>>1]=2,0}case 13:case 14:return 0}return-28}catch(k){if(typeof b>"u"||k.name!=="ErrnoError")throw k;return-k.errno}}function ts(a,o){try{var d=wt.getStreamFromFD(a);return wt.doStat(b.stat,d.path,o)}catch(g){if(typeof b>"u"||g.name!=="ErrnoError")throw g;return-g.errno}}function Ri(a,o,d){wt.varargs=d;try{var g=wt.getStreamFromFD(a);switch(o){case 21509:return g.tty?0:-59;case 21505:{if(!g.tty)return-59;if(g.tty.ops.ioctl_tcgets){var M=g.tty.ops.ioctl_tcgets(g),R=qn();Z[R>>2]=M.c_iflag||0,Z[R+4>>2]=M.c_oflag||0,Z[R+8>>2]=M.c_cflag||0,Z[R+12>>2]=M.c_lflag||0;for(var U=0;U<32;U++)z[R+U+17]=M.c_cc[U]||0;return 0}return 0}case 21510:case 21511:case 21512:return g.tty?0:-59;case 21506:case 21507:case 21508:{if(!g.tty)return-59;if(g.tty.ops.ioctl_tcsets){for(var R=qn(),k=Z[R>>2],ne=Z[R+4>>2],ge=Z[R+8>>2],Oe=Z[R+12>>2],Ge=[],U=0;U<32;U++)Ge.push(z[R+U+17]);return g.tty.ops.ioctl_tcsets(g.tty,o,{c_iflag:k,c_oflag:ne,c_cflag:ge,c_lflag:Oe,c_cc:Ge})}return 0}case 21519:{if(!g.tty)return-59;var R=qn();return Z[R>>2]=0,0}case 21520:return g.tty?-28:-59;case 21531:{var R=qn();return b.ioctl(g,o,R)}case 21523:{if(!g.tty)return-59;if(g.tty.ops.ioctl_tiocgwinsz){var ct=g.tty.ops.ioctl_tiocgwinsz(g.tty),R=qn();W[R>>1]=ct[0],W[R+2>>1]=ct[1]}return 0}case 21524:return g.tty?0:-59;case 21515:return g.tty?0:-59;default:return-28}}catch(qe){if(typeof b>"u"||qe.name!=="ErrnoError")throw qe;return-qe.errno}}function mr(a,o){try{return a=wt.getStr(a),wt.doStat(b.lstat,a,o)}catch(d){if(typeof b>"u"||d.name!=="ErrnoError")throw d;return-d.errno}}function gr(a,o,d,g){try{o=wt.getStr(o);var M=g&256,R=g&4096;return g=g&-6401,o=wt.calculateAt(a,o,R),wt.doStat(M?b.lstat:b.stat,o,d)}catch(U){if(typeof b>"u"||U.name!=="ErrnoError")throw U;return-U.errno}}function ns(a,o,d,g){wt.varargs=g;try{o=wt.getStr(o),o=wt.calculateAt(a,o);var M=g?di():0;return b.open(o,d,M).fd}catch(R){if(typeof b>"u"||R.name!=="ErrnoError")throw R;return-R.errno}}function E(a){try{return a=wt.getStr(a),b.rmdir(a),0}catch(o){if(typeof b>"u"||o.name!=="ErrnoError")throw o;return-o.errno}}function Y(a,o){try{return a=wt.getStr(a),wt.doStat(b.stat,a,o)}catch(d){if(typeof b>"u"||d.name!=="ErrnoError")throw d;return-d.errno}}function te(a,o,d){try{return o=wt.getStr(o),o=wt.calculateAt(a,o),d===0?b.unlink(o):d===512?b.rmdir(o):Ve("Invalid flags passed to unlinkat"),0}catch(g){if(typeof b>"u"||g.name!=="ErrnoError")throw g;return-g.errno}}var ie=()=>{Ve("")},$=(a,o,d,g,M)=>{},be=()=>{for(var a=new Array(256),o=0;o<256;++o)a[o]=String.fromCharCode(o);Ue=a},Ue,Fe=a=>{for(var o="",d=a;H[d];)o+=Ue[H[d++]];return o},Ne={},je={},it={},Qe,st=a=>{throw new Qe(a)},Ut,Wt=a=>{throw new Ut(a)},qt=(a,o,d)=>{a.forEach(k=>it[k]=o);function g(k){var ne=d(k);ne.length!==a.length&&Wt("Mismatched type converter count");for(var ge=0;ge<a.length;++ge)Ye(a[ge],ne[ge])}var M=new Array(o.length),R=[],U=0;o.forEach((k,ne)=>{je.hasOwnProperty(k)?M[ne]=je[k]:(R.push(k),Ne.hasOwnProperty(k)||(Ne[k]=[]),Ne[k].push(()=>{M[ne]=je[k],++U,U===R.length&&g(M)}))}),R.length===0&&g(M)};function zt(a,o,d={}){var g=o.name;if(a||st(`type "${g}" must have a positive integer typeid pointer`),je.hasOwnProperty(a)){if(d.ignoreDuplicateRegistrations)return;st(`Cannot register type '${g}' twice`)}if(je[a]=o,delete it[a],Ne.hasOwnProperty(a)){var M=Ne[a];delete Ne[a],M.forEach(R=>R())}}function Ye(a,o,d={}){return zt(a,o,d)}var Nt=8,Rt=(a,o,d,g)=>{o=Fe(o),Ye(a,{name:o,fromWireType:function(M){return!!M},toWireType:function(M,R){return R?d:g},argPackAdvance:Nt,readValueFromPointer:function(M){return this.fromWireType(H[M])},destructorFunction:null})},en=[],on=[],L=a=>{a>9&&--on[a+1]===0&&(on[a]=void 0,en.push(a))},X=()=>on.length/2-5-en.length,q=()=>{on.push(0,1,void 0,1,null,1,!0,1,!1,1),n.count_emval_handles=X},oe={toValue:a=>(a||st("Cannot use deleted val. handle = "+a),on[a]),toHandle:a=>{switch(a){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let o=en.pop()||on.length;return on[o]=a,on[o+1]=1,o}}}};function de(a){return this.fromWireType(Q[a>>2])}var me={name:"emscripten::val",fromWireType:a=>{var o=oe.toValue(a);return L(a),o},toWireType:(a,o)=>oe.toHandle(o),argPackAdvance:Nt,readValueFromPointer:de,destructorFunction:null},pe=a=>Ye(a,me),xe=(a,o)=>{switch(o){case 4:return function(d){return this.fromWireType(ce[d>>2])};case 8:return function(d){return this.fromWireType(re[d>>3])};default:throw new TypeError(`invalid float width (${o}): ${a}`)}},Re=(a,o,d)=>{o=Fe(o),Ye(a,{name:o,fromWireType:g=>g,toWireType:(g,M)=>M,argPackAdvance:Nt,readValueFromPointer:xe(o,d),destructorFunction:null})},Ae=(a,o)=>Object.defineProperty(o,"name",{value:a}),Te=a=>{for(;a.length;){var o=a.pop(),d=a.pop();d(o)}};function Me(a){for(var o=1;o<a.length;++o)if(a[o]!==null&&a[o].destructorFunction===void 0)return!0;return!1}function at(a,o){if(!(a instanceof Function))throw new TypeError(`new_ called with constructor type ${typeof a} which is not a function`);var d=Ae(a.name||"unknownFunctionName",function(){});d.prototype=a.prototype;var g=new d,M=a.apply(g,o);return M instanceof Object?M:g}function xt(a,o,d,g){var M=Me(a),R=a.length-2,U=[],k=["fn"];o&&k.push("thisWired");for(var ne=0;ne<R;++ne)U.push(`arg${ne}`),k.push(`arg${ne}Wired`);U=U.join(","),k=k.join(",");var ge=`return function (${U}) {
`;M&&(ge+=`var destructors = [];
`);var Oe=M?"destructors":"null",Ge=["humanName","throwBindingError","invoker","fn","runDestructors","retType","classParam"];o&&(ge+=`var thisWired = classParam['toWireType'](${Oe}, this);
`);for(var ne=0;ne<R;++ne)ge+=`var arg${ne}Wired = argType${ne}['toWireType'](${Oe}, arg${ne});
`,Ge.push(`argType${ne}`);if(ge+=(d||g?"var rv = ":"")+`invoker(${k});
`,M)ge+=`runDestructors(destructors);
`;else for(var ne=o?1:2;ne<a.length;++ne){var ct=ne===1?"thisWired":"arg"+(ne-2)+"Wired";a[ne].destructorFunction!==null&&(ge+=`${ct}_dtor(${ct});
`,Ge.push(`${ct}_dtor`))}return d&&(ge+=`var ret = retType['fromWireType'](rv);
return ret;
`),ge+=`}
`,[Ge,ge]}function It(a,o,d,g,M,R){var U=o.length;U<2&&st("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var k=o[1]!==null&&d!==null,ne=Me(o),ge=o[0].name!=="void",Oe=[a,st,g,M,Te,o[0],o[1]],Ge=0;Ge<U-2;++Ge)Oe.push(o[Ge+2]);if(!ne)for(var Ge=k?1:2;Ge<o.length;++Ge)o[Ge].destructorFunction!==null&&Oe.push(o[Ge].destructorFunction);let[ct,qe]=xt(o,k,ge,R);ct.push(qe);var mt=at(Function,ct)(...Oe);return Ae(a,mt)}var Et=(a,o,d)=>{if(a[o].overloadTable===void 0){var g=a[o];a[o]=function(...M){return a[o].overloadTable.hasOwnProperty(M.length)||st(`Function '${d}' called with an invalid number of arguments (${M.length}) - expects one of (${a[o].overloadTable})!`),a[o].overloadTable[M.length].apply(this,M)},a[o].overloadTable=[],a[o].overloadTable[g.argCount]=g}},Yt=(a,o,d)=>{n.hasOwnProperty(a)?((d===void 0||n[a].overloadTable!==void 0&&n[a].overloadTable[d]!==void 0)&&st(`Cannot register public name '${a}' twice`),Et(n,a,a),n.hasOwnProperty(d)&&st(`Cannot register multiple overloads of a function with the same number of arguments (${d})!`),n[a].overloadTable[d]=o):(n[a]=o,d!==void 0&&(n[a].numArguments=d))},Xt=(a,o)=>{for(var d=[],g=0;g<a;g++)d.push(Q[o+g*4>>2]);return d},vt=(a,o,d)=>{n.hasOwnProperty(a)||Wt("Replacing nonexistent public symbol"),n[a].overloadTable!==void 0&&d!==void 0?n[a].overloadTable[d]=o:(n[a]=o,n[a].argCount=d)},$t=(a,o,d)=>{a=a.replace(/p/g,"i");var g=n["dynCall_"+a];return g(o,...d)},vn=[],Ht,tn=a=>{var o=vn[a];return o||(a>=vn.length&&(vn.length=a+1),vn[a]=o=Ht.get(a)),o},In=(a,o,d=[])=>{if(a.includes("j"))return $t(a,o,d);var g=tn(o)(...d);return g},Dn=(a,o)=>(...d)=>In(a,o,d),Xs=(a,o)=>{a=Fe(a);function d(){return a.includes("j")?Dn(a,o):tn(o)}var g=d();return typeof g!="function"&&st(`unknown function pointer with signature ${a}: ${o}`),g},is=(a,o)=>{var d=Ae(o,function(g){this.name=o,this.message=g;var M=new Error(g).stack;M!==void 0&&(this.stack=this.toString()+`
`+M.replace(/^Error(:[^\n]*)?\n/,""))});return d.prototype=Object.create(a.prototype),d.prototype.constructor=d,d.prototype.toString=function(){return this.message===void 0?this.name:`${this.name}: ${this.message}`},d},xr,_r=a=>{var o=Uc(a),d=Fe(o);return pi(o),d},qs=(a,o)=>{var d=[],g={};function M(R){if(!g[R]&&!je[R]){if(it[R]){it[R].forEach(M);return}d.push(R),g[R]=!0}}throw o.forEach(M),new xr(`${a}: `+d.map(_r).join([", "]))},Ys=a=>{a=a.trim();let o=a.indexOf("(");return o!==-1?a.substr(0,o):a},Zs=(a,o,d,g,M,R,U,k)=>{var ne=Xt(o,d);a=Fe(a),a=Ys(a),M=Xs(g,M),Yt(a,function(){qs(`Cannot call ${a} due to unbound types`,ne)},o-1),qt([],ne,ge=>{var Oe=[ge[0],null].concat(ge.slice(1));return vt(a,It(a,Oe,null,M,R,U),o-1),[]})},$s=(a,o,d)=>{switch(o){case 1:return d?g=>z[g]:g=>H[g];case 2:return d?g=>W[g>>1]:g=>ee[g>>1];case 4:return d?g=>Z[g>>2]:g=>Q[g>>2];default:throw new TypeError(`invalid integer width (${o}): ${a}`)}},Js=(a,o,d,g,M)=>{o=Fe(o),M===-1&&(M=4294967295);var R=Oe=>Oe;if(g===0){var U=32-8*d;R=Oe=>Oe<<U>>>U}var k=o.includes("unsigned"),ne=(Oe,Ge)=>{},ge;k?ge=function(Oe,Ge){return ne(Ge,this.name),Ge>>>0}:ge=function(Oe,Ge){return ne(Ge,this.name),Ge},Ye(a,{name:o,fromWireType:R,toWireType:ge,argPackAdvance:Nt,readValueFromPointer:$s(o,d,g!==0),destructorFunction:null})},Ks=(a,o,d)=>{var g=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array],M=g[o];function R(U){var k=Q[U>>2],ne=Q[U+4>>2];return new M(z.buffer,ne,k)}d=Fe(d),Ye(a,{name:d,fromWireType:R,argPackAdvance:Nt,readValueFromPointer:R},{ignoreDuplicateRegistrations:!0})},fi=(a,o,d)=>we(a,H,o,d),js=(a,o)=>{o=Fe(o);var d=o==="std::string";Ye(a,{name:o,fromWireType(g){var M=Q[g>>2],R=g+4,U;if(d)for(var k=R,ne=0;ne<=M;++ne){var ge=R+ne;if(ne==M||H[ge]==0){var Oe=ge-k,Ge=ti(k,Oe);U===void 0?U=Ge:(U+="\0",U+=Ge),k=ge+1}}else{for(var ct=new Array(M),ne=0;ne<M;++ne)ct[ne]=String.fromCharCode(H[R+ne]);U=ct.join("")}return pi(g),U},toWireType(g,M){M instanceof ArrayBuffer&&(M=new Uint8Array(M));var R,U=typeof M=="string";U||M instanceof Uint8Array||M instanceof Uint8ClampedArray||M instanceof Int8Array||st("Cannot pass non-string to std::string"),d&&U?R=Ce(M):R=M.length;var k=ll(4+R+1),ne=k+4;if(Q[k>>2]=R,d&&U)fi(M,ne,R+1);else if(U)for(var ge=0;ge<R;++ge){var Oe=M.charCodeAt(ge);Oe>255&&(pi(ne),st("String has UTF-16 code units that do not fit in 8 bits")),H[ne+ge]=Oe}else for(var ge=0;ge<R;++ge)H[ne+ge]=M[ge];return g!==null&&g.push(pi,k),k},argPackAdvance:Nt,readValueFromPointer:de,destructorFunction(g){pi(g)}})},rs=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,Qs=(a,o)=>{for(var d=a,g=d>>1,M=g+o/2;!(g>=M)&&ee[g];)++g;if(d=g<<1,d-a>32&&rs)return rs.decode(H.subarray(a,d));for(var R="",U=0;!(U>=o/2);++U){var k=W[a+U*2>>1];if(k==0)break;R+=String.fromCharCode(k)}return R},ea=(a,o,d)=>{if(d??(d=2147483647),d<2)return 0;d-=2;for(var g=o,M=d<a.length*2?d/2:a.length,R=0;R<M;++R){var U=a.charCodeAt(R);W[o>>1]=U,o+=2}return W[o>>1]=0,o-g},ta=a=>a.length*2,ss=(a,o)=>{for(var d=0,g="";!(d>=o/4);){var M=Z[a+d*4>>2];if(M==0)break;if(++d,M>=65536){var R=M-65536;g+=String.fromCharCode(55296|R>>10,56320|R&1023)}else g+=String.fromCharCode(M)}return g},ju=(a,o,d)=>{if(d??(d=2147483647),d<4)return 0;for(var g=o,M=g+d-4,R=0;R<a.length;++R){var U=a.charCodeAt(R);if(U>=55296&&U<=57343){var k=a.charCodeAt(++R);U=65536+((U&1023)<<10)|k&1023}if(Z[o>>2]=U,o+=4,o+4>M)break}return Z[o>>2]=0,o-g},Qu=a=>{for(var o=0,d=0;d<a.length;++d){var g=a.charCodeAt(d);g>=55296&&g<=57343&&++d,o+=4}return o},ed=(a,o,d)=>{d=Fe(d);var g,M,R,U;o===2?(g=Qs,M=ea,U=ta,R=k=>ee[k>>1]):o===4&&(g=ss,M=ju,U=Qu,R=k=>Q[k>>2]),Ye(a,{name:d,fromWireType:k=>{for(var ne=Q[k>>2],ge,Oe=k+4,Ge=0;Ge<=ne;++Ge){var ct=k+4+Ge*o;if(Ge==ne||R(ct)==0){var qe=ct-Oe,mt=g(Oe,qe);ge===void 0?ge=mt:(ge+="\0",ge+=mt),Oe=ct+o}}return pi(k),ge},toWireType:(k,ne)=>{typeof ne!="string"&&st(`Cannot pass non-string to C++ string type ${d}`);var ge=U(ne),Oe=ll(4+ge+o);return Q[Oe>>2]=ge/o,M(ne,Oe+4,ge+o),k!==null&&k.push(pi,Oe),Oe},argPackAdvance:Nt,readValueFromPointer:de,destructorFunction(k){pi(k)}})},td=(a,o)=>{o=Fe(o),Ye(a,{isVoid:!0,name:o,argPackAdvance:0,fromWireType:()=>{},toWireType:(d,g)=>{}})},nd=1,id=()=>nd,Ic=a=>{for(var o=a.split("."),d=0;d<4;d++){var g=Number(o[d]);if(isNaN(g))return null;o[d]=g}return(o[0]|o[1]<<8|o[2]<<16|o[3]<<24)>>>0},na=a=>parseInt(a),rd=a=>{var o,d,g,M,R=/^((?=.*::)(?!.*::.+::)(::)?([\dA-F]{1,4}:(:|\b)|){5}|([\dA-F]{1,4}:){6})((([\dA-F]{1,4}((?!\3)::|:\b|$))|(?!\2\3)){2}|(((2[0-4]|1\d|[1-9])?\d|25[0-5])\.?\b){4})$/i,U=[];if(!R.test(a))return null;if(a==="::")return[0,0,0,0,0,0,0,0];for(a.startsWith("::")?a=a.replace("::","Z:"):a=a.replace("::",":Z:"),a.indexOf(".")>0?(a=a.replace(new RegExp("[.]","g"),":"),o=a.split(":"),o[o.length-4]=na(o[o.length-4])+na(o[o.length-3])*256,o[o.length-3]=na(o[o.length-2])+na(o[o.length-1])*256,o=o.slice(0,o.length-2)):o=a.split(":"),g=0,M=0,d=0;d<o.length;d++)if(typeof o[d]=="string")if(o[d]==="Z"){for(M=0;M<8-o.length+1;M++)U[d+M]=0;g=M-1}else U[d+g]=Nc(parseInt(o[d],16));else U[d+g]=o[d];return[U[1]<<16|U[0],U[3]<<16|U[2],U[5]<<16|U[4],U[7]<<16|U[6]]},Pi={address_map:{id:1,addrs:{},names:{}},lookup_name(a){var o=Ic(a);if(o!==null||(o=rd(a),o!==null))return a;var d;if(Pi.address_map.addrs[a])d=Pi.address_map.addrs[a];else{var g=Pi.address_map.id++;T(g<65535,"exceeded max address mappings of 65535"),d="172.29."+(g&255)+"."+(g&65280),Pi.address_map.names[d]=a,Pi.address_map.addrs[a]=d}return d},lookup_addr(a){return Pi.address_map.names[a]?Pi.address_map.names[a]:null}},sd=a=>{var o=ti(a);return Ic(Pi.lookup_name(o))},ad=(a,o,d)=>H.copyWithin(a,o,o+d),il=(a,o)=>{var d=je[a];return d===void 0&&st(`${o} has unknown type ${_r(a)}`),d},Dc=(a,o,d)=>{var g=[],M=a.toWireType(g,d);return g.length&&(Q[o>>2]=oe.toHandle(g)),M},od=(a,o,d)=>(a=oe.toValue(a),o=il(o,"emval::as"),Dc(o,d,a)),ld={},rl=a=>{var o=ld[a];return o===void 0?Fe(a):o},sl=[],cd=(a,o,d,g,M)=>(a=sl[a],o=oe.toValue(o),d=rl(d),a(o,o[d],g,M)),Lc=()=>typeof globalThis=="object"?globalThis:function(){return Function}()("return this")(),hd=a=>a===0?oe.toHandle(Lc()):(a=rl(a),oe.toHandle(Lc()[a])),ud=a=>{var o=sl.length;return sl.push(a),o},dd=(a,o)=>{for(var d=new Array(a),g=0;g<a;++g)d[g]=il(Q[o+g*4>>2],"parameter "+g);return d},i_=Reflect.construct,fd=(a,o,d)=>{var g=dd(a,o),M=g.shift();a--;var R=`return function (obj, func, destructorsRef, args) {
`,U=0,k=[];d===0&&k.push("obj");for(var ne=["retType"],ge=[M],Oe=0;Oe<a;++Oe)k.push("arg"+Oe),ne.push("argType"+Oe),ge.push(g[Oe]),R+=`  var arg${Oe} = argType${Oe}.readValueFromPointer(args${U?"+"+U:""});
`,U+=g[Oe].argPackAdvance;var Ge=d===1?"new func":"func.call";R+=`  var rv = ${Ge}(${k.join(", ")});
`,M.isVoid||(ne.push("emval_returnValue"),ge.push(Dc),R+=`  return emval_returnValue(retType, destructorsRef, rv);
`),R+=`};
`,ne.push(R);var ct=at(Function,ne)(...ge),qe=`methodCaller<(${g.map(mt=>mt.name).join(", ")}) => ${M.name}>`;return ud(Ae(qe,ct))},pd=(a,o)=>(a=oe.toValue(a),o=oe.toValue(o),oe.toHandle(a[o])),md=a=>{a>9&&(on[a+1]+=1)},gd=()=>oe.toHandle([]),xd=a=>oe.toHandle(rl(a)),_d=()=>oe.toHandle({}),vd=a=>{var o=oe.toValue(a);Te(o),L(a)},yd=(a,o,d)=>{a=oe.toValue(a),o=oe.toValue(o),d=oe.toValue(d),a[o]=d},bd=(a,o)=>{a=il(a,"_emval_take_value");var d=a.readValueFromPointer(o);return oe.toHandle(d)},Md=a=>a%4===0&&(a%100!==0||a%400===0),Sd=[0,31,60,91,121,152,182,213,244,274,305,335],wd=[0,31,59,90,120,151,181,212,243,273,304,334],Ed=a=>{var o=Md(a.getFullYear()),d=o?Sd:wd,g=d[a.getMonth()]+a.getDate()-1;return g},al=(a,o)=>o+2097152>>>0<4194305-!!a?(a>>>0)+o*4294967296:NaN;function Td(a,o,d){var g=al(a,o),M=new Date(g*1e3);Z[d>>2]=M.getSeconds(),Z[d+4>>2]=M.getMinutes(),Z[d+8>>2]=M.getHours(),Z[d+12>>2]=M.getDate(),Z[d+16>>2]=M.getMonth(),Z[d+20>>2]=M.getFullYear()-1900,Z[d+24>>2]=M.getDay();var R=Ed(M)|0;Z[d+28>>2]=R,Z[d+36>>2]=-(M.getTimezoneOffset()*60);var U=new Date(M.getFullYear(),0,1),k=new Date(M.getFullYear(),6,1).getTimezoneOffset(),ne=U.getTimezoneOffset(),ge=(k!=ne&&M.getTimezoneOffset()==Math.min(ne,k))|0;Z[d+32>>2]=ge}function Ad(a,o,d,g,M,R,U){var k=al(R,U);try{var ne=wt.getStreamFromFD(M);d&2&&wt.doMsync(a,ne,o,g,k)}catch(ge){if(typeof b>"u"||ge.name!=="ErrnoError")throw ge;return-ge.errno}}var Cd=(a,o,d,g)=>{var M=new Date().getFullYear(),R=new Date(M,0,1),U=new Date(M,6,1),k=R.getTimezoneOffset(),ne=U.getTimezoneOffset(),ge=Math.max(k,ne);Q[a>>2]=ge*60,Z[o>>2]=+(k!=ne);var Oe=qe=>{var mt=qe>=0?"-":"+",Pt=Math.abs(qe),un=String(Math.floor(Pt/60)).padStart(2,"0"),jt=String(Pt%60).padStart(2,"0");return`UTC${mt}${un}${jt}`},Ge=Oe(k),ct=Oe(ne);ne<k?(fi(Ge,d,17),fi(ct,g,17)):(fi(Ge,g,17),fi(ct,d,17))},Rd=()=>Date.now();function Pd(){return new Error().stack.toString()}var vr=a=>{vr.shown||(vr.shown={}),vr.shown[a]||(vr.shown[a]=1,h&&(a="warning: "+a),O(a))};function Id(a){var o=Pd(),d=o.lastIndexOf("_emscripten_log"),g=o.lastIndexOf("_emscripten_get_callstack"),M=o.indexOf(`
`,Math.max(d,g))+1;o=o.slice(M),a&8&&typeof emscripten_source_map>"u"&&(vr('Source map information is not available, emscripten_log with EM_LOG_C_STACK will be ignored. Build with "--pre-js $EMSCRIPTEN/src/emscripten-source-map.min.js" linker flag to add source map loading to code.'),a^=8,a|=16);var R=o.split(`
`);o="";var U=new RegExp("\\s*(.*?)@(.*?):([0-9]+):([0-9]+)"),k=new RegExp("\\s*(.*?)@(.*):(.*)(:(.*))?"),ne=new RegExp("\\s*at (.*?) \\((.*):(.*):(.*)\\)");for(var ge in R){var Oe=R[ge],Ge="",ct="",qe=0,mt=0,Pt=ne.exec(Oe);if(Pt&&Pt.length==5)Ge=Pt[1],ct=Pt[2],qe=Pt[3],mt=Pt[4];else if(Pt=U.exec(Oe)||k.exec(Oe),Pt&&Pt.length>=4)Ge=Pt[1],ct=Pt[2],qe=Pt[3],mt=Pt[4]|0;else{o+=Oe+`
`;continue}var un=!1;if(a&8){var jt=emscripten_source_map.originalPositionFor({line:qe,column:mt});un=jt?.source,un&&(a&64&&(jt.source=jt.source.substring(jt.source.replace(/\\/g,"/").lastIndexOf("/")+1)),o+=`    at ${Ge} (${jt.source}:${jt.line}:${jt.column})
`)}(a&16||!un)&&(a&64&&(ct=ct.substring(ct.replace(/\\/g,"/").lastIndexOf("/")+1)),o+=(un?`     = ${Ge}`:`    at ${Ge}`)+` (${ct}:${qe}:${mt})
`)}return o=o.replace(/\s+$/,""),o}function Dd(a,o,d){var g=Id(a);if(!o||d<=0)return Ce(g)+1;var M=fi(g,o,d);return M+1}var Fc=()=>2147483648,Ld=()=>Fc(),Fd=a=>{var o=V.buffer,d=(a-o.byteLength+65535)/65536|0;try{return V.grow(d),ve(),1}catch{}},Ud=a=>{var o=H.length;a>>>=0;var d=Fc();if(a>d)return!1;for(var g=1;g<=4;g*=2){var M=o*(1+.2/g);M=Math.min(M,a+100663296);var R=Math.min(d,lt(Math.max(a,M),65536)),U=Fd(R);if(U)return!0}return!1},ol={},Nd=()=>x||"./this.program",as=()=>{if(!as.strings){var a=(typeof navigator=="object"&&navigator.languages&&navigator.languages[0]||"C").replace("-","_")+".UTF-8",o={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:a,_:Nd()};for(var d in ol)ol[d]===void 0?delete o[d]:o[d]=ol[d];var g=[];for(var d in o)g.push(`${d}=${o[d]}`);as.strings=g}return as.strings},Od=(a,o)=>{for(var d=0;d<a.length;++d)z[o++]=a.charCodeAt(d);z[o]=0},Bd=(a,o)=>{var d=0;return as().forEach((g,M)=>{var R=o+d;Q[a+M*4>>2]=R,Od(g,R),d+=g.length+1}),0},zd=(a,o)=>{var d=as();Q[a>>2]=d.length;var g=0;return d.forEach(M=>g+=M.length+1),Q[o>>2]=g,0},kd=0,Vd=()=>Ze||kd>0,Hd=a=>{A=a,Vd()||(n.onExit?.(a),j=!0),_(a,new Ie(a))},Gd=(a,o)=>{A=a,Hd(a)},Wd=Gd;function Xd(a){try{var o=wt.getStreamFromFD(a);return b.close(o),0}catch(d){if(typeof b>"u"||d.name!=="ErrnoError")throw d;return d.errno}}var qd=(a,o,d,g)=>{for(var M=0,R=0;R<d;R++){var U=Q[o>>2],k=Q[o+4>>2];o+=8;var ne=b.read(a,z,U,k,g);if(ne<0)return-1;if(M+=ne,ne<k)break;typeof g<"u"&&(g+=ne)}return M};function Yd(a,o,d,g){try{var M=wt.getStreamFromFD(a),R=qd(M,o,d);return Q[g>>2]=R,0}catch(U){if(typeof b>"u"||U.name!=="ErrnoError")throw U;return U.errno}}function Zd(a,o,d,g,M){var R=al(o,d);try{if(isNaN(R))return 61;var U=wt.getStreamFromFD(a);return b.llseek(U,R,g),Le=[U.position>>>0,(K=U.position,+Math.abs(K)>=1?K>0?+Math.floor(K/4294967296)>>>0:~~+Math.ceil((K-+(~~K>>>0))/4294967296)>>>0:0)],Z[M>>2]=Le[0],Z[M+4>>2]=Le[1],U.getdents&&R===0&&g===0&&(U.getdents=null),0}catch(k){if(typeof b>"u"||k.name!=="ErrnoError")throw k;return k.errno}}var $d=(a,o,d,g)=>{for(var M=0,R=0;R<d;R++){var U=Q[o>>2],k=Q[o+4>>2];o+=8;var ne=b.write(a,z,U,k,g);if(ne<0)return-1;if(M+=ne,ne<k)break;typeof g<"u"&&(g+=ne)}return M};function Jd(a,o,d,g){try{var M=wt.getStreamFromFD(a),R=$d(M,o,d);return Q[g>>2]=R,0}catch(U){if(typeof b>"u"||U.name!=="ErrnoError")throw U;return U.errno}}b.createPreloadedFile=Ci,b.staticInit(),be(),Qe=n.BindingError=class extends Error{constructor(o){super(o),this.name="BindingError"}},Ut=n.InternalError=class extends Error{constructor(o){super(o),this.name="InternalError"}},q(),xr=n.UnboundTypeError=is(Error,"UnboundTypeError");var Kd={M:Xn,N:ui,h:Yi,I:ts,Q:Ri,F:mr,G:gr,j:ns,B:E,H:Y,C:te,A:ie,w:$,V:Rt,U:pe,n:Re,f:Zs,b:Js,a:Ks,m:js,i:ed,W:td,J:id,x:sd,L:ad,e:od,q:cd,T:L,u:hd,p:fd,k:pd,Y:md,X:gd,r:xd,Z:_d,o:vd,c:yd,d:bd,t:Td,s:Ad,O:Cd,K:Rd,R:Dd,z:Ld,y:Ud,D:Bd,E:zd,S:Wd,g:Xd,P:Yd,v:Zd,l:Jd},ln=fe(),jd=()=>(jd=ln.$)(),Uc=a=>(Uc=ln.aa)(a),ll=a=>(ll=ln.ca)(a),pi=a=>(pi=ln.da)(a),Nc=a=>(Nc=ln.ea)(a),Oc=(a,o)=>(Oc=ln.fa)(a,o),Bc=()=>(Bc=ln.ga)(),Qd=n.dynCall_viijii=(a,o,d,g,M,R,U)=>(Qd=n.dynCall_viijii=ln.ha)(a,o,d,g,M,R,U),ef=n.dynCall_viiiiji=(a,o,d,g,M,R,U,k)=>(ef=n.dynCall_viiiiji=ln.ia)(a,o,d,g,M,R,U,k),tf=n.dynCall_jiji=(a,o,d,g,M)=>(tf=n.dynCall_jiji=ln.ja)(a,o,d,g,M),nf=n.dynCall_iiiiij=(a,o,d,g,M,R,U)=>(nf=n.dynCall_iiiiij=ln.ka)(a,o,d,g,M,R,U),rf=n.dynCall_iiiiijj=(a,o,d,g,M,R,U,k,ne)=>(rf=n.dynCall_iiiiijj=ln.la)(a,o,d,g,M,R,U,k,ne),sf=n.dynCall_iiiiiijj=(a,o,d,g,M,R,U,k,ne,ge)=>(sf=n.dynCall_iiiiiijj=ln.ma)(a,o,d,g,M,R,U,k,ne,ge),ia,zc;Ft=function a(){ia||kc(),ia||(Ft=a)};function kc(){if(He>0||!zc&&(zc=1,Dt(),He>0))return;function a(){ia||(ia=1,n.calledRun=1,!j&&(Lt(),r(n),n.onRuntimeInitialized?.(),se()))}n.setStatus?(n.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>n.setStatus(""),1),a()},1)):a()}if(n.preInit)for(typeof n.preInit=="function"&&(n.preInit=[n.preInit]);n.preInit.length>0;)n.preInit.pop()();return kc(),t=l,t}})();typeof Ou=="object"&&typeof Tc=="object"?Tc.exports=Nu:typeof define=="function"&&define.amd&&define([],()=>Nu)});var n_={};df(n_,{default:()=>t_});var no="181",Hi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Gi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},mh=0,Hl=1,gh=2;var Gl=1,xh=2,ai=3,Mi=0,Sn=1,Rn=2,oi=0,Qi=1,Wl=2,Xl=3,ql=4,_h=5,Oi=100,vh=101,yh=102,bh=103,Mh=104,Sh=200,wh=201,Eh=202,Th=203,Ra=204,Pa=205,Ah=206,Ch=207,Rh=208,Ph=209,Ih=210,Dh=211,Lh=212,Fh=213,Uh=214,io=0,ro=1,so=2,er=3,ao=4,oo=5,lo=6,co=7,Yl=0,Nh=1,Oh=2,Ei=0,Bh=1,zh=2,kh=3,Vh=4,Hh=5,Gh=6,Wh=7;var Zl=300,ar=301,or=302,ho=303,uo=304,Os=306,Ia=1e3,ii=1001,Da=1002,Tn=1003,Xh=1004;var Bs=1005;var Nn=1006,fo=1007;var Wi=1008;var Qn=1009,$l=1010,Jl=1011,Zr=1012,po=1013,Xi=1014,li=1015,lr=1016,mo=1017,go=1018,$r=1020,Kl=35902,jl=35899,Ql=1021,ec=1022,Gn=1023,Nr=1026,Jr=1027,tc=1028,xo=1029,_o=1030,vo=1031;var yo=1033,zs=33776,ks=33777,Vs=33778,Hs=33779,bo=35840,Mo=35841,So=35842,wo=35843,Eo=36196,To=37492,Ao=37496,Co=37808,Ro=37809,Po=37810,Io=37811,Do=37812,Lo=37813,Fo=37814,Uo=37815,No=37816,Oo=37817,Bo=37818,zo=37819,ko=37820,Vo=37821,Ho=36492,Go=36494,Wo=36495,Xo=36283,qo=36284,Yo=36285,Zo=36286;var ps=2300,La=2301,Ca=2302,Ll=2400,Fl=2401,Ul=2402;var qh=3200,Yh=3201;var nc=0,Zh=1,Ti="",Un="srgb",tr="srgb-linear",ms="linear",kt="srgb";var ji=7680;var Nl=519,$h=512,Jh=513,Kh=514,ic=515,jh=516,Qh=517,eu=518,tu=519,Ol=35044;var rc="300 es",jn=2e3,gs=2001;function sc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function xs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nu(){let i=xs("canvas");return i.style.display="block",i}var Gc={},Or=null;function ac(...i){let e="THREE."+i.shift();Or?Or("log",e,...i):console.log(e,...i)}function ht(...i){let e="THREE."+i.shift();Or?Or("warn",e,...i):console.warn(e,...i)}function Tt(...i){let e="THREE."+i.shift();Or?Or("error",e,...i):console.error(e,...i)}function Br(...i){let e=i.join(" ");e in Gc||(Gc[e]=!0,ht(...i))}function iu(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,l=r.length;s<l;s++)r[s].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wc=1234567,Fr=Math.PI/180,zr=180/Math.PI;function Kr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function At(i,e,t){return Math.max(e,Math.min(t,i))}function oc(i,e){return(i%e+e)%e}function mf(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function gf(i,e,t){return i!==e?(t-i)/(e-i):0}function fs(i,e,t){return(1-t)*i+t*e}function xf(i,e,t,n){return fs(i,e,1-Math.exp(-t*n))}function _f(i,e=1){return e-Math.abs(oc(i,e*2)-e)}function vf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function yf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function bf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Mf(i,e){return i+Math.random()*(e-i)}function Sf(i){return i*(.5-Math.random())}function wf(i){i!==void 0&&(Wc=i);let e=Wc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ef(i){return i*Fr}function Tf(i){return i*zr}function Af(i){return(i&i-1)===0&&i!==0}function Cf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Rf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Pf(i,e,t,n,r){let s=Math.cos,l=Math.sin,c=s(t/2),u=l(t/2),h=s((e+n)/2),f=l((e+n)/2),m=s((e-n)/2),x=l((e-n)/2),_=s((n-e)/2),y=l((n-e)/2);switch(r){case"XYX":i.set(c*f,u*m,u*x,c*h);break;case"YZY":i.set(u*x,c*f,u*m,c*h);break;case"ZXZ":i.set(u*m,u*x,c*f,c*h);break;case"XZX":i.set(c*f,u*y,u*_,c*h);break;case"YXY":i.set(u*_,c*f,u*y,c*h);break;case"ZYZ":i.set(u*y,u*_,c*f,c*h);break;default:ht("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Lr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function yn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var cr={DEG2RAD:Fr,RAD2DEG:zr,generateUUID:Kr,clamp:At,euclideanModulo:oc,mapLinear:mf,inverseLerp:gf,lerp:fs,damp:xf,pingpong:_f,smoothstep:vf,smootherstep:yf,randInt:bf,randFloat:Mf,randFloatSpread:Sf,seededRandom:wf,degToRad:Ef,radToDeg:Tf,isPowerOfTwo:Af,ceilPowerOfTwo:Cf,floorPowerOfTwo:Rf,setQuaternionFromProperEuler:Pf,normalize:yn,denormalize:Lr},pt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,l=this.y-e.y;return this.x=s*n-l*r+e.x,this.y=s*r+l*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,l,c){let u=n[r+0],h=n[r+1],f=n[r+2],m=n[r+3],x=s[l+0],_=s[l+1],y=s[l+2],S=s[l+3];if(c<=0){e[t+0]=u,e[t+1]=h,e[t+2]=f,e[t+3]=m;return}if(c>=1){e[t+0]=x,e[t+1]=_,e[t+2]=y,e[t+3]=S;return}if(m!==S||u!==x||h!==_||f!==y){let v=u*x+h*_+f*y+m*S;v<0&&(x=-x,_=-_,y=-y,S=-S,v=-v);let p=1-c;if(v<.9995){let D=Math.acos(v),C=Math.sin(D);p=Math.sin(p*D)/C,c=Math.sin(c*D)/C,u=u*p+x*c,h=h*p+_*c,f=f*p+y*c,m=m*p+S*c}else{u=u*p+x*c,h=h*p+_*c,f=f*p+y*c,m=m*p+S*c;let D=1/Math.sqrt(u*u+h*h+f*f+m*m);u*=D,h*=D,f*=D,m*=D}}e[t]=u,e[t+1]=h,e[t+2]=f,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,r,s,l){let c=n[r],u=n[r+1],h=n[r+2],f=n[r+3],m=s[l],x=s[l+1],_=s[l+2],y=s[l+3];return e[t]=c*y+f*m+u*_-h*x,e[t+1]=u*y+f*x+h*m-c*_,e[t+2]=h*y+f*_+c*x-u*m,e[t+3]=f*y-c*m-u*x-h*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,l=e._order,c=Math.cos,u=Math.sin,h=c(n/2),f=c(r/2),m=c(s/2),x=u(n/2),_=u(r/2),y=u(s/2);switch(l){case"XYZ":this._x=x*f*m+h*_*y,this._y=h*_*m-x*f*y,this._z=h*f*y+x*_*m,this._w=h*f*m-x*_*y;break;case"YXZ":this._x=x*f*m+h*_*y,this._y=h*_*m-x*f*y,this._z=h*f*y-x*_*m,this._w=h*f*m+x*_*y;break;case"ZXY":this._x=x*f*m-h*_*y,this._y=h*_*m+x*f*y,this._z=h*f*y+x*_*m,this._w=h*f*m-x*_*y;break;case"ZYX":this._x=x*f*m-h*_*y,this._y=h*_*m+x*f*y,this._z=h*f*y-x*_*m,this._w=h*f*m+x*_*y;break;case"YZX":this._x=x*f*m+h*_*y,this._y=h*_*m+x*f*y,this._z=h*f*y-x*_*m,this._w=h*f*m-x*_*y;break;case"XZY":this._x=x*f*m-h*_*y,this._y=h*_*m-x*f*y,this._z=h*f*y+x*_*m,this._w=h*f*m+x*_*y;break;default:ht("Quaternion: .setFromEuler() encountered an unknown order: "+l)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],l=t[1],c=t[5],u=t[9],h=t[2],f=t[6],m=t[10],x=n+c+m;if(x>0){let _=.5/Math.sqrt(x+1);this._w=.25/_,this._x=(f-u)*_,this._y=(s-h)*_,this._z=(l-r)*_}else if(n>c&&n>m){let _=2*Math.sqrt(1+n-c-m);this._w=(f-u)/_,this._x=.25*_,this._y=(r+l)/_,this._z=(s+h)/_}else if(c>m){let _=2*Math.sqrt(1+c-n-m);this._w=(s-h)/_,this._x=(r+l)/_,this._y=.25*_,this._z=(u+f)/_}else{let _=2*Math.sqrt(1+m-n-c);this._w=(l-r)/_,this._x=(s+h)/_,this._y=(u+f)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,l=e._w,c=t._x,u=t._y,h=t._z,f=t._w;return this._x=n*f+l*c+r*h-s*u,this._y=r*f+l*u+s*c-n*h,this._z=s*f+l*h+n*u-r*c,this._w=l*f-n*c-r*u-s*h,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,r=e._y,s=e._z,l=e._w,c=this.dot(e);c<0&&(n=-n,r=-r,s=-s,l=-l,c=-c);let u=1-t;if(c<.9995){let h=Math.acos(c),f=Math.sin(h);u=Math.sin(u*h)/f,t=Math.sin(t*h)/f,this._x=this._x*u+n*t,this._y=this._y*u+r*t,this._z=this._z*u+s*t,this._w=this._w*u+l*t,this._onChangeCallback()}else this._x=this._x*u+n*t,this._y=this._y*u+r*t,this._z=this._z*u+s*t,this._w=this._w*u+l*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,l=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*l,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*l,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*l,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,l=e.y,c=e.z,u=e.w,h=2*(l*r-c*n),f=2*(c*t-s*r),m=2*(s*n-l*t);return this.x=t+u*h+l*m-c*f,this.y=n+u*f+c*h-s*m,this.z=r+u*m+s*f-l*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,l=t.x,c=t.y,u=t.z;return this.x=r*u-s*c,this.y=s*l-n*u,this.z=n*c-r*l,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cl.copy(this).projectOnVector(e),this.sub(cl)}reflect(e){return this.sub(cl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cl=new G,Xc=new Mn,_t=class i{constructor(e,t,n,r,s,l,c,u,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,l,c,u,h)}set(e,t,n,r,s,l,c,u,h){let f=this.elements;return f[0]=e,f[1]=r,f[2]=c,f[3]=t,f[4]=s,f[5]=u,f[6]=n,f[7]=l,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,l=n[0],c=n[3],u=n[6],h=n[1],f=n[4],m=n[7],x=n[2],_=n[5],y=n[8],S=r[0],v=r[3],p=r[6],D=r[1],C=r[4],F=r[7],O=r[2],I=r[5],V=r[8];return s[0]=l*S+c*D+u*O,s[3]=l*v+c*C+u*I,s[6]=l*p+c*F+u*V,s[1]=h*S+f*D+m*O,s[4]=h*v+f*C+m*I,s[7]=h*p+f*F+m*V,s[2]=x*S+_*D+y*O,s[5]=x*v+_*C+y*I,s[8]=x*p+_*F+y*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],l=e[4],c=e[5],u=e[6],h=e[7],f=e[8];return t*l*f-t*c*h-n*s*f+n*c*u+r*s*h-r*l*u}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],l=e[4],c=e[5],u=e[6],h=e[7],f=e[8],m=f*l-c*h,x=c*u-f*s,_=h*s-l*u,y=t*m+n*x+r*_;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/y;return e[0]=m*S,e[1]=(r*h-f*n)*S,e[2]=(c*n-r*l)*S,e[3]=x*S,e[4]=(f*t-r*u)*S,e[5]=(r*s-c*t)*S,e[6]=_*S,e[7]=(n*u-h*t)*S,e[8]=(l*t-n*s)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,l,c){let u=Math.cos(s),h=Math.sin(s);return this.set(n*u,n*h,-n*(u*l+h*c)+l+e,-r*h,r*u,-r*(-h*l+u*c)+c+t,0,0,1),this}scale(e,t){return this.premultiply(hl.makeScale(e,t)),this}rotate(e){return this.premultiply(hl.makeRotation(-e)),this}translate(e,t){return this.premultiply(hl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hl=new _t,qc=new _t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yc=new _t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function If(){let i={enabled:!0,workingColorSpace:tr,spaces:{},convert:function(r,s,l){return this.enabled===!1||s===l||!s||!l||(this.spaces[s].transfer===kt&&(r.r=bi(r.r),r.g=bi(r.g),r.b=bi(r.b)),this.spaces[s].primaries!==this.spaces[l].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===kt&&(r.r=Ur(r.r),r.g=Ur(r.g),r.b=Ur(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ti?ms:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,l){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[l].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Br("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Br("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[tr]:{primaries:e,whitePoint:n,transfer:ms,toXYZ:qc,fromXYZ:Yc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:qc,fromXYZ:Yc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),i}var Ot=If();function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var br,Fa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{br===void 0&&(br=xs("canvas")),br.width=e.width,br.height=e.height;let r=br.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=br}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let l=0;l<s.length;l++)s[l]=bi(s[l]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bi(t[n]/255)*255):t[n]=bi(t[n]);return{data:t,width:e.width,height:e.height}}else return ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Df=0,kr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Kr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let l=0,c=r.length;l<c;l++)r[l].isDataTexture?s.push(ul(r[l].image)):s.push(ul(r[l]))}else s=ul(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function ul(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ht("Texture: Unable to serialize Texture."),{})}var Lf=0,dl=new G,An=class i extends ri{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ii,r=ii,s=Nn,l=Wi,c=Gn,u=Qn,h=i.DEFAULT_ANISOTROPY,f=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Kr(),this.name="",this.source=new kr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=l,this.anisotropy=h,this.format=c,this.internalFormat=null,this.type=u,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(dl).x}get height(){return this.source.getSize(dl).y}get depth(){return this.source.getSize(dl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ht(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ht(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ia:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case Da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ia:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case Da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Zl;An.DEFAULT_ANISOTROPY=1;var Kt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,l=e.elements;return this.x=l[0]*t+l[4]*n+l[8]*r+l[12]*s,this.y=l[1]*t+l[5]*n+l[9]*r+l[13]*s,this.z=l[2]*t+l[6]*n+l[10]*r+l[14]*s,this.w=l[3]*t+l[7]*n+l[11]*r+l[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,u=e.elements,h=u[0],f=u[4],m=u[8],x=u[1],_=u[5],y=u[9],S=u[2],v=u[6],p=u[10];if(Math.abs(f-x)<.01&&Math.abs(m-S)<.01&&Math.abs(y-v)<.01){if(Math.abs(f+x)<.1&&Math.abs(m+S)<.1&&Math.abs(y+v)<.1&&Math.abs(h+_+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(h+1)/2,F=(_+1)/2,O=(p+1)/2,I=(f+x)/4,V=(m+S)/4,j=(y+v)/4;return C>F&&C>O?C<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(C),r=I/n,s=V/n):F>O?F<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(F),n=I/r,s=j/r):O<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(O),n=V/s,r=j/s),this.set(n,r,s,t),this}let D=Math.sqrt((v-y)*(v-y)+(m-S)*(m-S)+(x-f)*(x-f));return Math.abs(D)<.001&&(D=1),this.x=(v-y)/D,this.y=(m-S)/D,this.z=(x-f)/D,this.w=Math.acos((h+_+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this.w=At(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this.w=At(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ua=class extends ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new An(r);this.textures=[];let l=n.count;for(let c=0;c<l;c++)this.textures[c]=s.clone(),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new kr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends Ua{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_s=class extends An{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Na=class extends An{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let l=0,c=s.count;l<c;l++)e.isMesh===!0?e.getVertexPosition(l,$n):$n.fromBufferAttribute(s,l),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sa.copy(n.boundingBox)),sa.applyMatrix4(e.matrixWorld),this.union(sa)}let r=e.children;for(let s=0,l=r.length;s<l;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ls),aa.subVectors(this.max,ls),Mr.subVectors(e.a,ls),Sr.subVectors(e.b,ls),wr.subVectors(e.c,ls),Ii.subVectors(Sr,Mr),Di.subVectors(wr,Sr),Zi.subVectors(Mr,wr);let t=[0,-Ii.z,Ii.y,0,-Di.z,Di.y,0,-Zi.z,Zi.y,Ii.z,0,-Ii.x,Di.z,0,-Di.x,Zi.z,0,-Zi.x,-Ii.y,Ii.x,0,-Di.y,Di.x,0,-Zi.y,Zi.x,0];return!fl(t,Mr,Sr,wr,aa)||(t=[1,0,0,0,1,0,0,0,1],!fl(t,Mr,Sr,wr,aa))?!1:(oa.crossVectors(Ii,Di),t=[oa.x,oa.y,oa.z],fl(t,Mr,Sr,wr,aa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},mi=[new G,new G,new G,new G,new G,new G,new G,new G],$n=new G,sa=new Cn,Mr=new G,Sr=new G,wr=new G,Ii=new G,Di=new G,Zi=new G,ls=new G,aa=new G,oa=new G,$i=new G;function fl(i,e,t,n,r){for(let s=0,l=i.length-3;s<=l;s+=3){$i.fromArray(i,s);let c=r.x*Math.abs($i.x)+r.y*Math.abs($i.y)+r.z*Math.abs($i.z),u=e.dot($i),h=t.dot($i),f=n.dot($i);if(Math.max(-Math.max(u,h,f),Math.min(u,h,f))>c)return!1}return!0}var Ff=new Cn,cs=new G,pl=new G,nr=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ff.setFromPoints(e).getCenter(n);let r=0;for(let s=0,l=e.length;s<l;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cs.subVectors(e,this.center);let t=cs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(cs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cs.copy(e.center).add(pl)),this.expandByPoint(cs.copy(e.center).sub(pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gi=new G,ml=new G,la=new G,Li=new G,gl=new G,ca=new G,xl=new G,Bi=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gi.copy(this.origin).addScaledVector(this.direction,t),gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ml.copy(e).add(t).multiplyScalar(.5),la.copy(t).sub(e).normalize(),Li.copy(this.origin).sub(ml);let s=e.distanceTo(t)*.5,l=-this.direction.dot(la),c=Li.dot(this.direction),u=-Li.dot(la),h=Li.lengthSq(),f=Math.abs(1-l*l),m,x,_,y;if(f>0)if(m=l*u-c,x=l*c-u,y=s*f,m>=0)if(x>=-y)if(x<=y){let S=1/f;m*=S,x*=S,_=m*(m+l*x+2*c)+x*(l*m+x+2*u)+h}else x=s,m=Math.max(0,-(l*x+c)),_=-m*m+x*(x+2*u)+h;else x=-s,m=Math.max(0,-(l*x+c)),_=-m*m+x*(x+2*u)+h;else x<=-y?(m=Math.max(0,-(-l*s+c)),x=m>0?-s:Math.min(Math.max(-s,-u),s),_=-m*m+x*(x+2*u)+h):x<=y?(m=0,x=Math.min(Math.max(-s,-u),s),_=x*(x+2*u)+h):(m=Math.max(0,-(l*s+c)),x=m>0?s:Math.min(Math.max(-s,-u),s),_=-m*m+x*(x+2*u)+h);else x=l>0?-s:s,m=Math.max(0,-(l*x+c)),_=-m*m+x*(x+2*u)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,m),r&&r.copy(ml).addScaledVector(la,x),_}intersectSphere(e,t){gi.subVectors(e.center,this.origin);let n=gi.dot(this.direction),r=gi.dot(gi)-n*n,s=e.radius*e.radius;if(r>s)return null;let l=Math.sqrt(s-r),c=n-l,u=n+l;return u<0?null:c<0?this.at(u,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,l,c,u,h=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,x=this.origin;return h>=0?(n=(e.min.x-x.x)*h,r=(e.max.x-x.x)*h):(n=(e.max.x-x.x)*h,r=(e.min.x-x.x)*h),f>=0?(s=(e.min.y-x.y)*f,l=(e.max.y-x.y)*f):(s=(e.max.y-x.y)*f,l=(e.min.y-x.y)*f),n>l||s>r||((s>n||isNaN(n))&&(n=s),(l<r||isNaN(r))&&(r=l),m>=0?(c=(e.min.z-x.z)*m,u=(e.max.z-x.z)*m):(c=(e.max.z-x.z)*m,u=(e.min.z-x.z)*m),n>u||c>r)||((c>n||n!==n)&&(n=c),(u<r||r!==r)&&(r=u),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,t,n,r,s){gl.subVectors(t,e),ca.subVectors(n,e),xl.crossVectors(gl,ca);let l=this.direction.dot(xl),c;if(l>0){if(r)return null;c=1}else if(l<0)c=-1,l=-l;else return null;Li.subVectors(this.origin,e);let u=c*this.direction.dot(ca.crossVectors(Li,ca));if(u<0)return null;let h=c*this.direction.dot(gl.cross(Li));if(h<0||u+h>l)return null;let f=-c*Li.dot(xl);return f<0?null:this.at(f/l,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jt=class i{constructor(e,t,n,r,s,l,c,u,h,f,m,x,_,y,S,v){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,l,c,u,h,f,m,x,_,y,S,v)}set(e,t,n,r,s,l,c,u,h,f,m,x,_,y,S,v){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=l,p[9]=c,p[13]=u,p[2]=h,p[6]=f,p[10]=m,p[14]=x,p[3]=_,p[7]=y,p[11]=S,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Er.setFromMatrixColumn(e,0).length(),s=1/Er.setFromMatrixColumn(e,1).length(),l=1/Er.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*l,t[9]=n[9]*l,t[10]=n[10]*l,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,l=Math.cos(n),c=Math.sin(n),u=Math.cos(r),h=Math.sin(r),f=Math.cos(s),m=Math.sin(s);if(e.order==="XYZ"){let x=l*f,_=l*m,y=c*f,S=c*m;t[0]=u*f,t[4]=-u*m,t[8]=h,t[1]=_+y*h,t[5]=x-S*h,t[9]=-c*u,t[2]=S-x*h,t[6]=y+_*h,t[10]=l*u}else if(e.order==="YXZ"){let x=u*f,_=u*m,y=h*f,S=h*m;t[0]=x+S*c,t[4]=y*c-_,t[8]=l*h,t[1]=l*m,t[5]=l*f,t[9]=-c,t[2]=_*c-y,t[6]=S+x*c,t[10]=l*u}else if(e.order==="ZXY"){let x=u*f,_=u*m,y=h*f,S=h*m;t[0]=x-S*c,t[4]=-l*m,t[8]=y+_*c,t[1]=_+y*c,t[5]=l*f,t[9]=S-x*c,t[2]=-l*h,t[6]=c,t[10]=l*u}else if(e.order==="ZYX"){let x=l*f,_=l*m,y=c*f,S=c*m;t[0]=u*f,t[4]=y*h-_,t[8]=x*h+S,t[1]=u*m,t[5]=S*h+x,t[9]=_*h-y,t[2]=-h,t[6]=c*u,t[10]=l*u}else if(e.order==="YZX"){let x=l*u,_=l*h,y=c*u,S=c*h;t[0]=u*f,t[4]=S-x*m,t[8]=y*m+_,t[1]=m,t[5]=l*f,t[9]=-c*f,t[2]=-h*f,t[6]=_*m+y,t[10]=x-S*m}else if(e.order==="XZY"){let x=l*u,_=l*h,y=c*u,S=c*h;t[0]=u*f,t[4]=-m,t[8]=h*f,t[1]=x*m+S,t[5]=l*f,t[9]=_*m-y,t[2]=y*m-_,t[6]=c*f,t[10]=S*m+x}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Uf,e,Nf)}lookAt(e,t,n){let r=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Fi.crossVectors(n,Ln),Fi.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Fi.crossVectors(n,Ln)),Fi.normalize(),ha.crossVectors(Ln,Fi),r[0]=Fi.x,r[4]=ha.x,r[8]=Ln.x,r[1]=Fi.y,r[5]=ha.y,r[9]=Ln.y,r[2]=Fi.z,r[6]=ha.z,r[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,l=n[0],c=n[4],u=n[8],h=n[12],f=n[1],m=n[5],x=n[9],_=n[13],y=n[2],S=n[6],v=n[10],p=n[14],D=n[3],C=n[7],F=n[11],O=n[15],I=r[0],V=r[4],j=r[8],A=r[12],T=r[1],z=r[5],H=r[9],W=r[13],ee=r[2],Z=r[6],Q=r[10],ce=r[14],re=r[3],ve=r[7],ye=r[11],Je=r[15];return s[0]=l*I+c*T+u*ee+h*re,s[4]=l*V+c*z+u*Z+h*ve,s[8]=l*j+c*H+u*Q+h*ye,s[12]=l*A+c*W+u*ce+h*Je,s[1]=f*I+m*T+x*ee+_*re,s[5]=f*V+m*z+x*Z+_*ve,s[9]=f*j+m*H+x*Q+_*ye,s[13]=f*A+m*W+x*ce+_*Je,s[2]=y*I+S*T+v*ee+p*re,s[6]=y*V+S*z+v*Z+p*ve,s[10]=y*j+S*H+v*Q+p*ye,s[14]=y*A+S*W+v*ce+p*Je,s[3]=D*I+C*T+F*ee+O*re,s[7]=D*V+C*z+F*Z+O*ve,s[11]=D*j+C*H+F*Q+O*ye,s[15]=D*A+C*W+F*ce+O*Je,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],l=e[1],c=e[5],u=e[9],h=e[13],f=e[2],m=e[6],x=e[10],_=e[14],y=e[3],S=e[7],v=e[11],p=e[15];return y*(+s*u*m-r*h*m-s*c*x+n*h*x+r*c*_-n*u*_)+S*(+t*u*_-t*h*x+s*l*x-r*l*_+r*h*f-s*u*f)+v*(+t*h*m-t*c*_-s*l*m+n*l*_+s*c*f-n*h*f)+p*(-r*c*f-t*u*m+t*c*x+r*l*m-n*l*x+n*u*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],l=e[4],c=e[5],u=e[6],h=e[7],f=e[8],m=e[9],x=e[10],_=e[11],y=e[12],S=e[13],v=e[14],p=e[15],D=m*v*h-S*x*h+S*u*_-c*v*_-m*u*p+c*x*p,C=y*x*h-f*v*h-y*u*_+l*v*_+f*u*p-l*x*p,F=f*S*h-y*m*h+y*c*_-l*S*_-f*c*p+l*m*p,O=y*m*u-f*S*u-y*c*x+l*S*x+f*c*v-l*m*v,I=t*D+n*C+r*F+s*O;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/I;return e[0]=D*V,e[1]=(S*x*s-m*v*s-S*r*_+n*v*_+m*r*p-n*x*p)*V,e[2]=(c*v*s-S*u*s+S*r*h-n*v*h-c*r*p+n*u*p)*V,e[3]=(m*u*s-c*x*s-m*r*h+n*x*h+c*r*_-n*u*_)*V,e[4]=C*V,e[5]=(f*v*s-y*x*s+y*r*_-t*v*_-f*r*p+t*x*p)*V,e[6]=(y*u*s-l*v*s-y*r*h+t*v*h+l*r*p-t*u*p)*V,e[7]=(l*x*s-f*u*s+f*r*h-t*x*h-l*r*_+t*u*_)*V,e[8]=F*V,e[9]=(y*m*s-f*S*s-y*n*_+t*S*_+f*n*p-t*m*p)*V,e[10]=(l*S*s-y*c*s+y*n*h-t*S*h-l*n*p+t*c*p)*V,e[11]=(f*c*s-l*m*s-f*n*h+t*m*h+l*n*_-t*c*_)*V,e[12]=O*V,e[13]=(f*S*r-y*m*r+y*n*x-t*S*x-f*n*v+t*m*v)*V,e[14]=(y*c*r-l*S*r-y*n*u+t*S*u+l*n*v-t*c*v)*V,e[15]=(l*m*r-f*c*r+f*n*u-t*m*u-l*n*x+t*c*x)*V,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,l=e.x,c=e.y,u=e.z,h=s*l,f=s*c;return this.set(h*l+n,h*c-r*u,h*u+r*c,0,h*c+r*u,f*c+n,f*u-r*l,0,h*u-r*c,f*u+r*l,s*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,l){return this.set(1,n,s,0,e,1,l,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,l=t._y,c=t._z,u=t._w,h=s+s,f=l+l,m=c+c,x=s*h,_=s*f,y=s*m,S=l*f,v=l*m,p=c*m,D=u*h,C=u*f,F=u*m,O=n.x,I=n.y,V=n.z;return r[0]=(1-(S+p))*O,r[1]=(_+F)*O,r[2]=(y-C)*O,r[3]=0,r[4]=(_-F)*I,r[5]=(1-(x+p))*I,r[6]=(v+D)*I,r[7]=0,r[8]=(y+C)*V,r[9]=(v-D)*V,r[10]=(1-(x+S))*V,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Er.set(r[0],r[1],r[2]).length(),l=Er.set(r[4],r[5],r[6]).length(),c=Er.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Jn.copy(this);let h=1/s,f=1/l,m=1/c;return Jn.elements[0]*=h,Jn.elements[1]*=h,Jn.elements[2]*=h,Jn.elements[4]*=f,Jn.elements[5]*=f,Jn.elements[6]*=f,Jn.elements[8]*=m,Jn.elements[9]*=m,Jn.elements[10]*=m,t.setFromRotationMatrix(Jn),n.x=s,n.y=l,n.z=c,this}makePerspective(e,t,n,r,s,l,c=jn,u=!1){let h=this.elements,f=2*s/(t-e),m=2*s/(n-r),x=(t+e)/(t-e),_=(n+r)/(n-r),y,S;if(u)y=s/(l-s),S=l*s/(l-s);else if(c===jn)y=-(l+s)/(l-s),S=-2*l*s/(l-s);else if(c===gs)y=-l/(l-s),S=-l*s/(l-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=f,h[4]=0,h[8]=x,h[12]=0,h[1]=0,h[5]=m,h[9]=_,h[13]=0,h[2]=0,h[6]=0,h[10]=y,h[14]=S,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,r,s,l,c=jn,u=!1){let h=this.elements,f=2/(t-e),m=2/(n-r),x=-(t+e)/(t-e),_=-(n+r)/(n-r),y,S;if(u)y=1/(l-s),S=l/(l-s);else if(c===jn)y=-2/(l-s),S=-(l+s)/(l-s);else if(c===gs)y=-1/(l-s),S=-s/(l-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=f,h[4]=0,h[8]=0,h[12]=x,h[1]=0,h[5]=m,h[9]=0,h[13]=_,h[2]=0,h[6]=0,h[10]=y,h[14]=S,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Er=new G,Jn=new Jt,Uf=new G(0,0,0),Nf=new G(1,1,1),Fi=new G,ha=new G,Ln=new G,Zc=new Jt,$c=new Mn,On=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],l=r[4],c=r[8],u=r[1],h=r[5],f=r[9],m=r[2],x=r[6],_=r[10];switch(t){case"XYZ":this._y=Math.asin(At(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,_),this._z=Math.atan2(-l,s)):(this._x=Math.atan2(x,h),this._z=0);break;case"YXZ":this._x=Math.asin(-At(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(c,_),this._z=Math.atan2(u,h)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(At(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-m,_),this._z=Math.atan2(-l,h)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-At(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(x,_),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-l,h));break;case"YZX":this._z=Math.asin(At(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(c,_));break;case"XZY":this._z=Math.asin(-At(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(x,h),this._y=Math.atan2(c,s)):(this._x=Math.atan2(-f,_),this._y=0);break;default:ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $c.setFromEuler(this),this.setFromQuaternion($c,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Of=0,Jc=new G,Tr=new Mn,xi=new Jt,ua=new G,hs=new G,Bf=new G,zf=new Mn,Kc=new G(1,0,0),jc=new G(0,1,0),Qc=new G(0,0,1),eh={type:"added"},kf={type:"removed"},Ar={type:"childadded",child:null},_l={type:"childremoved",child:null},fn=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new On,n=new Mn,r=new G(1,1,1);function s(){n.setFromEuler(t,!1)}function l(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Jt},normalMatrix:{value:new _t}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(Kc,e)}rotateY(e){return this.rotateOnAxis(jc,e)}rotateZ(e){return this.rotateOnAxis(Qc,e)}translateOnAxis(e,t){return Jc.copy(e).applyQuaternion(this.quaternion),this.position.add(Jc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kc,e)}translateY(e){return this.translateOnAxis(jc,e)}translateZ(e){return this.translateOnAxis(Qc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ua.copy(e):ua.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(hs,ua,this.up):xi.lookAt(ua,hs,this.up),this.quaternion.setFromRotationMatrix(xi),r&&(xi.extractRotation(r.matrixWorld),Tr.setFromRotationMatrix(xi),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(eh),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):Tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kf),_l.child=e,this.dispatchEvent(_l),_l.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(eh),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let l=this.children[n].getObjectByProperty(e,t);if(l!==void 0)return l}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,l=r.length;s<l;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,e,Bf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,zf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,l=r.length;s<l;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(c,u){return c[u.uuid]===void 0&&(c[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let u=c.shapes;if(Array.isArray(u))for(let h=0,f=u.length;h<f;h++){let m=u[h];s(e.shapes,m)}else s(e.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let u=0,h=this.material.length;u<h;u++)c.push(s(e.materials,this.material[u]));r.material=c}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){let u=this.animations[c];r.animations.push(s(e.animations,u))}}if(t){let c=l(e.geometries),u=l(e.materials),h=l(e.textures),f=l(e.images),m=l(e.shapes),x=l(e.skeletons),_=l(e.animations),y=l(e.nodes);c.length>0&&(n.geometries=c),u.length>0&&(n.materials=u),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),m.length>0&&(n.shapes=m),x.length>0&&(n.skeletons=x),_.length>0&&(n.animations=_),y.length>0&&(n.nodes=y)}return n.object=r,n;function l(c){let u=[];for(let h in c){let f=c[h];delete f.metadata,u.push(f)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};fn.DEFAULT_UP=new G(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=new G,_i=new G,vl=new G,vi=new G,Cr=new G,Rr=new G,th=new G,yl=new G,bl=new G,Ml=new G,Sl=new Kt,wl=new Kt,El=new Kt,yi=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Kn.subVectors(e,t),r.cross(Kn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Kn.subVectors(r,t),_i.subVectors(n,t),vl.subVectors(e,t);let l=Kn.dot(Kn),c=Kn.dot(_i),u=Kn.dot(vl),h=_i.dot(_i),f=_i.dot(vl),m=l*h-c*c;if(m===0)return s.set(0,0,0),null;let x=1/m,_=(h*u-c*f)*x,y=(l*f-c*u)*x;return s.set(1-_-y,y,_)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,n,r,s,l,c,u){return this.getBarycoord(e,t,n,r,vi)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,vi.x),u.addScaledVector(l,vi.y),u.addScaledVector(c,vi.z),u)}static getInterpolatedAttribute(e,t,n,r,s,l){return Sl.setScalar(0),wl.setScalar(0),El.setScalar(0),Sl.fromBufferAttribute(e,t),wl.fromBufferAttribute(e,n),El.fromBufferAttribute(e,r),l.setScalar(0),l.addScaledVector(Sl,s.x),l.addScaledVector(wl,s.y),l.addScaledVector(El,s.z),l}static isFrontFacing(e,t,n,r){return Kn.subVectors(n,t),_i.subVectors(e,t),Kn.cross(_i).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Kn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,l,c;Cr.subVectors(r,n),Rr.subVectors(s,n),yl.subVectors(e,n);let u=Cr.dot(yl),h=Rr.dot(yl);if(u<=0&&h<=0)return t.copy(n);bl.subVectors(e,r);let f=Cr.dot(bl),m=Rr.dot(bl);if(f>=0&&m<=f)return t.copy(r);let x=u*m-f*h;if(x<=0&&u>=0&&f<=0)return l=u/(u-f),t.copy(n).addScaledVector(Cr,l);Ml.subVectors(e,s);let _=Cr.dot(Ml),y=Rr.dot(Ml);if(y>=0&&_<=y)return t.copy(s);let S=_*h-u*y;if(S<=0&&h>=0&&y<=0)return c=h/(h-y),t.copy(n).addScaledVector(Rr,c);let v=f*y-_*m;if(v<=0&&m-f>=0&&_-y>=0)return th.subVectors(s,r),c=(m-f)/(m-f+(_-y)),t.copy(r).addScaledVector(th,c);let p=1/(v+S+x);return l=S*p,c=x*p,t.copy(n).addScaledVector(Cr,l).addScaledVector(Rr,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},da={h:0,s:0,l:0};function Tl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var yt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ot.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ot.workingColorSpace){if(e=oc(e,1),t=At(t,0,1),n=At(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,l=2*n-s;this.r=Tl(l,s,e+1/3),this.g=Tl(l,s,e),this.b=Tl(l,s,e-1/3)}return Ot.colorSpaceToWorking(this,r),this}setStyle(e,t=Un){function n(s){s!==void 0&&parseFloat(s)<1&&ht("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,l=r[1],c=r[2];switch(l){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ht("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],l=s.length;if(l===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(l===6)return this.setHex(parseInt(s,16),t);ht("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Un){let n=ru[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ht("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=Ur(e.r),this.g=Ur(e.g),this.b=Ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Un){return Ot.workingToColorSpace(gn.copy(this),e),Math.round(At(gn.r*255,0,255))*65536+Math.round(At(gn.g*255,0,255))*256+Math.round(At(gn.b*255,0,255))}getHexString(e=Un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ot.workingColorSpace){Ot.workingToColorSpace(gn.copy(this),t);let n=gn.r,r=gn.g,s=gn.b,l=Math.max(n,r,s),c=Math.min(n,r,s),u,h,f=(c+l)/2;if(c===l)u=0,h=0;else{let m=l-c;switch(h=f<=.5?m/(l+c):m/(2-l-c),l){case n:u=(r-s)/m+(r<s?6:0);break;case r:u=(s-n)/m+2;break;case s:u=(n-r)/m+4;break}u/=6}return e.h=u,e.s=h,e.l=f,e}getRGB(e,t=Ot.workingColorSpace){return Ot.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=Un){Ot.workingToColorSpace(gn.copy(this),e);let t=gn.r,n=gn.g,r=gn.b;return e!==Un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(da);let n=fs(Ui.h,da.h,t),r=fs(Ui.s,da.s,t),s=fs(Ui.l,da.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new yt;yt.NAMES=ru;var Vf=0,Si=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Kr(),this.name="",this.type="Material",this.blending=Qi,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ra,this.blendDst=Pa,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ht(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ht(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qi&&(n.blending=this.blending),this.side!==Mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ra&&(n.blendSrc=this.blendSrc),this.blendDst!==Pa&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==er&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let l=[];for(let c in s){let u=s[c];delete u.metadata,l.push(u)}return l}if(t){let s=r(e.textures),l=r(e.images);s.length>0&&(n.textures=s),l.length>0&&(n.images=l)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},wi=class extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Qt=new G,fa=new pt,Hf=0,bn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ol,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fa.fromBufferAttribute(this,t),fa.applyMatrix3(e),this.setXY(t,fa.x,fa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Lr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Lr(t,this.array)),t}setX(e,t){return this.normalized&&(t=yn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Lr(t,this.array)),t}setY(e,t){return this.normalized&&(t=yn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Lr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Lr(t,this.array)),t}setW(e,t){return this.normalized&&(t=yn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=yn(t,this.array),n=yn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=yn(t,this.array),n=yn(n,this.array),r=yn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=yn(t,this.array),n=yn(n,this.array),r=yn(r,this.array),s=yn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ol&&(e.usage=this.usage),e}};var vs=class extends bn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ys=class extends bn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Vt=class extends bn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Gf=0,kn=new Jt,Al=new fn,Pr=new G,Fn=new Cn,us=new Cn,cn=new G,nn=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=Kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sc(e)?ys:vs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new _t().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,n){return kn.makeTranslation(e,t,n),this.applyMatrix4(kn),this}scale(e,t,n){return kn.makeScale(e,t,n),this.applyMatrix4(kn),this}lookAt(e){return Al.lookAt(e),Al.updateMatrix(),this.applyMatrix4(Al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let l=e[r];n.push(l.x,l.y,l.z||0)}this.setAttribute("position",new Vt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Fn.setFromBufferAttribute(s),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let s=0,l=t.length;s<l;s++){let c=t[s];us.setFromBufferAttribute(c),this.morphTargetsRelative?(cn.addVectors(Fn.min,us.min),Fn.expandByPoint(cn),cn.addVectors(Fn.max,us.max),Fn.expandByPoint(cn)):(Fn.expandByPoint(us.min),Fn.expandByPoint(us.max))}Fn.getCenter(n);let r=0;for(let s=0,l=e.count;s<l;s++)cn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(cn));if(t)for(let s=0,l=t.length;s<l;s++){let c=t[s],u=this.morphTargetsRelative;for(let h=0,f=c.count;h<f;h++)cn.fromBufferAttribute(c,h),u&&(Pr.fromBufferAttribute(e,h),cn.add(Pr)),r=Math.max(r,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bn(new Float32Array(4*n.count),4));let l=this.getAttribute("tangent"),c=[],u=[];for(let j=0;j<n.count;j++)c[j]=new G,u[j]=new G;let h=new G,f=new G,m=new G,x=new pt,_=new pt,y=new pt,S=new G,v=new G;function p(j,A,T){h.fromBufferAttribute(n,j),f.fromBufferAttribute(n,A),m.fromBufferAttribute(n,T),x.fromBufferAttribute(s,j),_.fromBufferAttribute(s,A),y.fromBufferAttribute(s,T),f.sub(h),m.sub(h),_.sub(x),y.sub(x);let z=1/(_.x*y.y-y.x*_.y);isFinite(z)&&(S.copy(f).multiplyScalar(y.y).addScaledVector(m,-_.y).multiplyScalar(z),v.copy(m).multiplyScalar(_.x).addScaledVector(f,-y.x).multiplyScalar(z),c[j].add(S),c[A].add(S),c[T].add(S),u[j].add(v),u[A].add(v),u[T].add(v))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let j=0,A=D.length;j<A;++j){let T=D[j],z=T.start,H=T.count;for(let W=z,ee=z+H;W<ee;W+=3)p(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let C=new G,F=new G,O=new G,I=new G;function V(j){O.fromBufferAttribute(r,j),I.copy(O);let A=c[j];C.copy(A),C.sub(O.multiplyScalar(O.dot(A))).normalize(),F.crossVectors(I,A);let z=F.dot(u[j])<0?-1:1;l.setXYZW(j,C.x,C.y,C.z,z)}for(let j=0,A=D.length;j<A;++j){let T=D[j],z=T.start,H=T.count;for(let W=z,ee=z+H;W<ee;W+=3)V(e.getX(W+0)),V(e.getX(W+1)),V(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let x=0,_=n.count;x<_;x++)n.setXYZ(x,0,0,0);let r=new G,s=new G,l=new G,c=new G,u=new G,h=new G,f=new G,m=new G;if(e)for(let x=0,_=e.count;x<_;x+=3){let y=e.getX(x+0),S=e.getX(x+1),v=e.getX(x+2);r.fromBufferAttribute(t,y),s.fromBufferAttribute(t,S),l.fromBufferAttribute(t,v),f.subVectors(l,s),m.subVectors(r,s),f.cross(m),c.fromBufferAttribute(n,y),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,v),c.add(f),u.add(f),h.add(f),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(S,u.x,u.y,u.z),n.setXYZ(v,h.x,h.y,h.z)}else for(let x=0,_=t.count;x<_;x+=3)r.fromBufferAttribute(t,x+0),s.fromBufferAttribute(t,x+1),l.fromBufferAttribute(t,x+2),f.subVectors(l,s),m.subVectors(r,s),f.cross(m),n.setXYZ(x+0,f.x,f.y,f.z),n.setXYZ(x+1,f.x,f.y,f.z),n.setXYZ(x+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(c,u){let h=c.array,f=c.itemSize,m=c.normalized,x=new h.constructor(u.length*f),_=0,y=0;for(let S=0,v=u.length;S<v;S++){c.isInterleavedBufferAttribute?_=u[S]*c.data.stride+c.offset:_=u[S]*f;for(let p=0;p<f;p++)x[y++]=h[_++]}return new bn(x,f,m)}if(this.index===null)return ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let c in r){let u=r[c],h=e(u,n);t.setAttribute(c,h)}let s=this.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,m=h.length;f<m;f++){let x=h[f],_=e(x,n);u.push(_)}t.morphAttributes[c]=u}t.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let c=0,u=l.length;c<u;c++){let h=l[c];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let u=this.parameters;for(let h in u)u[h]!==void 0&&(e[h]=u[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let u in n){let h=n[u];e.data.attributes[u]=h.toJSON(e.data)}let r={},s=!1;for(let u in this.morphAttributes){let h=this.morphAttributes[u],f=[];for(let m=0,x=h.length;m<x;m++){let _=h[m];f.push(_.toJSON(e.data))}f.length>0&&(r[u]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(e.data.groups=JSON.parse(JSON.stringify(l)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let h in r){let f=r[h];this.setAttribute(h,f.clone(t))}let s=e.morphAttributes;for(let h in s){let f=[],m=s[h];for(let x=0,_=m.length;x<_;x++)f.push(m[x].clone(t));this.morphAttributes[h]=f}this.morphTargetsRelative=e.morphTargetsRelative;let l=e.groups;for(let h=0,f=l.length;h<f;h++){let m=l[h];this.addGroup(m.start,m.count,m.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nh=new Jt,Ji=new Bi,pa=new nr,ih=new G,ma=new G,ga=new G,xa=new G,Cl=new G,_a=new G,rh=new G,va=new G,pn=class extends fn{constructor(e=new nn,t=new wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,l=r.length;s<l;s++){let c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,l=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(s&&c){_a.set(0,0,0);for(let u=0,h=s.length;u<h;u++){let f=c[u],m=s[u];f!==0&&(Cl.fromBufferAttribute(m,e),l?_a.addScaledVector(Cl,f):_a.addScaledVector(Cl.sub(t),f))}t.add(_a)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(s),Ji.copy(e.ray).recast(e.near),!(pa.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(pa,ih)===null||Ji.origin.distanceToSquared(ih)>(e.far-e.near)**2))&&(nh.copy(s).invert(),Ji.copy(e.ray).applyMatrix4(nh),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ji)))}_computeIntersections(e,t,n){let r,s=this.geometry,l=this.material,c=s.index,u=s.attributes.position,h=s.attributes.uv,f=s.attributes.uv1,m=s.attributes.normal,x=s.groups,_=s.drawRange;if(c!==null)if(Array.isArray(l))for(let y=0,S=x.length;y<S;y++){let v=x[y],p=l[v.materialIndex],D=Math.max(v.start,_.start),C=Math.min(c.count,Math.min(v.start+v.count,_.start+_.count));for(let F=D,O=C;F<O;F+=3){let I=c.getX(F),V=c.getX(F+1),j=c.getX(F+2);r=ya(this,p,e,n,h,f,m,I,V,j),r&&(r.faceIndex=Math.floor(F/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let y=Math.max(0,_.start),S=Math.min(c.count,_.start+_.count);for(let v=y,p=S;v<p;v+=3){let D=c.getX(v),C=c.getX(v+1),F=c.getX(v+2);r=ya(this,l,e,n,h,f,m,D,C,F),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(u!==void 0)if(Array.isArray(l))for(let y=0,S=x.length;y<S;y++){let v=x[y],p=l[v.materialIndex],D=Math.max(v.start,_.start),C=Math.min(u.count,Math.min(v.start+v.count,_.start+_.count));for(let F=D,O=C;F<O;F+=3){let I=F,V=F+1,j=F+2;r=ya(this,p,e,n,h,f,m,I,V,j),r&&(r.faceIndex=Math.floor(F/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let y=Math.max(0,_.start),S=Math.min(u.count,_.start+_.count);for(let v=y,p=S;v<p;v+=3){let D=v,C=v+1,F=v+2;r=ya(this,l,e,n,h,f,m,D,C,F),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}};function Wf(i,e,t,n,r,s,l,c){let u;if(e.side===Sn?u=n.intersectTriangle(l,s,r,!0,c):u=n.intersectTriangle(r,s,l,e.side===Mi,c),u===null)return null;va.copy(c),va.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(va);return h<t.near||h>t.far?null:{distance:h,point:va.clone(),object:i}}function ya(i,e,t,n,r,s,l,c,u,h){i.getVertexPosition(c,ma),i.getVertexPosition(u,ga),i.getVertexPosition(h,xa);let f=Wf(i,e,t,n,ma,ga,xa,rh);if(f){let m=new G;yi.getBarycoord(rh,ma,ga,xa,m),r&&(f.uv=yi.getInterpolatedAttribute(r,c,u,h,m,new pt)),s&&(f.uv1=yi.getInterpolatedAttribute(s,c,u,h,m,new pt)),l&&(f.normal=yi.getInterpolatedAttribute(l,c,u,h,m,new G),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let x={a:c,b:u,c:h,normal:new G,materialIndex:0};yi.getNormal(ma,ga,xa,x.normal),f.face=x,f.barycoord=m}return f}var Hr=class i extends nn{constructor(e=1,t=1,n=1,r=1,s=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:l};let c=this;r=Math.floor(r),s=Math.floor(s),l=Math.floor(l);let u=[],h=[],f=[],m=[],x=0,_=0;y("z","y","x",-1,-1,n,t,e,l,s,0),y("z","y","x",1,-1,n,t,-e,l,s,1),y("x","z","y",1,1,e,n,t,r,l,2),y("x","z","y",1,-1,e,n,-t,r,l,3),y("x","y","z",1,-1,e,t,n,r,s,4),y("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(u),this.setAttribute("position",new Vt(h,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(m,2));function y(S,v,p,D,C,F,O,I,V,j,A){let T=F/V,z=O/j,H=F/2,W=O/2,ee=I/2,Z=V+1,Q=j+1,ce=0,re=0,ve=new G;for(let ye=0;ye<Q;ye++){let Je=ye*z-W;for(let gt=0;gt<Z;gt++){let Ct=gt*T-H;ve[S]=Ct*D,ve[v]=Je*C,ve[p]=ee,h.push(ve.x,ve.y,ve.z),ve[S]=0,ve[v]=0,ve[p]=I>0?1:-1,f.push(ve.x,ve.y,ve.z),m.push(gt/V),m.push(1-ye/j),ce+=1}}for(let ye=0;ye<j;ye++)for(let Je=0;Je<V;Je++){let gt=x+Je+Z*ye,Ct=x+Je+Z*(ye+1),Dt=x+(Je+1)+Z*(ye+1),Lt=x+(Je+1)+Z*ye;u.push(gt,Ct,Lt),u.push(Ct,Dt,Lt),re+=6}c.addGroup(_,re,A),_+=re,x+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function hr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function _n(i){let e={};for(let t=0;t<i.length;t++){let n=hr(i[t]);for(let r in n)e[r]=n[r]}return e}function Xf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function lc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ot.workingColorSpace}var su={clone:hr,merge:_n},qf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qf,this.fragmentShader=Yf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hr(e.uniforms),this.uniformsGroups=Xf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let l=this.uniforms[r].value;l&&l.isTexture?t.uniforms[r]={type:"t",value:l.toJSON(e).uuid}:l&&l.isColor?t.uniforms[r]={type:"c",value:l.getHex()}:l&&l.isVector2?t.uniforms[r]={type:"v2",value:l.toArray()}:l&&l.isVector3?t.uniforms[r]={type:"v3",value:l.toArray()}:l&&l.isVector4?t.uniforms[r]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?t.uniforms[r]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?t.uniforms[r]={type:"m4",value:l.toArray()}:t.uniforms[r]={value:l}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},bs=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ni=new G,sh=new pt,ah=new pt,xn=class extends bs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zr*2*Math.atan(Math.tan(Fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,t){return this.getViewBounds(e,sh,ah),t.subVectors(ah,sh)}setViewOffset(e,t,n,r,s,l){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,l=this.view;if(this.view!==null&&this.view.enabled){let u=l.fullWidth,h=l.fullHeight;s+=l.offsetX*r/u,t-=l.offsetY*n/h,r*=l.width/u,n*=l.height/h}let c=this.filmOffset;c!==0&&(s+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ir=-90,Dr=1,Oa=class extends fn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new xn(Ir,Dr,e,t);r.layers=this.layers,this.add(r);let s=new xn(Ir,Dr,e,t);s.layers=this.layers,this.add(s);let l=new xn(Ir,Dr,e,t);l.layers=this.layers,this.add(l);let c=new xn(Ir,Dr,e,t);c.layers=this.layers,this.add(c);let u=new xn(Ir,Dr,e,t);u.layers=this.layers,this.add(u);let h=new xn(Ir,Dr,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,l,c,u]=t;for(let h of t)this.remove(h);if(e===jn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,l,c,u,h,f]=this.children,m=e.getRenderTarget(),x=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,l),e.setRenderTarget(n,2,r),e.render(t,c),e.setRenderTarget(n,3,r),e.render(t,u),e.setRenderTarget(n,4,r),e.render(t,h),n.texture.generateMipmaps=S,e.setRenderTarget(n,5,r),e.render(t,f),e.setRenderTarget(m,x,_),e.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Ms=class extends An{constructor(e=[],t=ar,n,r,s,l,c,u,h,f){super(e,t,n,r,s,l,c,u,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ba=class extends si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ms(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Hr(5,5,5),s=new Hn({name:"CubemapFromEquirect",uniforms:hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:oi});s.uniforms.tEquirect.value=t;let l=new pn(r,s),c=t.minFilter;return t.minFilter===Wi&&(t.minFilter=Nn),new Oa(1,10,this).update(e,l),t.minFilter=c,l.geometry.dispose(),l.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let l=0;l<6;l++)e.setRenderTarget(this,l),e.clear(t,n,r);e.setRenderTarget(s)}},Vn=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zf={type:"move"},Gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,l=null,c=this._targetRay,u=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){l=!0;for(let S of e.hand.values()){let v=t.getJointPose(S,n),p=this._getHandJoint(h,S);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}let f=h.joints["index-finger-tip"],m=h.joints["thumb-tip"],x=f.position.distanceTo(m.position),_=.02,y=.005;h.inputState.pinching&&x>_+y?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&x<=_-y&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1));c!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Zf)))}return c!==null&&(c.visible=r!==null),u!==null&&(u.visible=s!==null),h!==null&&(h.visible=l!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Vn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ss=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var za=class extends An{constructor(e=null,t=1,n=1,r,s,l,c,u,h=Tn,f=Tn,m,x){super(null,l,c,u,h,f,r,s,m,x),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rl=new G,$f=new G,Jf=new _t,En=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Rl.subVectors(n,t).cross($f.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Rl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Jf.getNormalMatrix(e),r=this.coplanarPoint(Rl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ki=new nr,Kf=new pt(.5,.5),ba=new G,Wr=class{constructor(e=new En,t=new En,n=new En,r=new En,s=new En,l=new En){this.planes=[e,t,n,r,s,l]}set(e,t,n,r,s,l){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(r),c[4].copy(s),c[5].copy(l),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jn,n=!1){let r=this.planes,s=e.elements,l=s[0],c=s[1],u=s[2],h=s[3],f=s[4],m=s[5],x=s[6],_=s[7],y=s[8],S=s[9],v=s[10],p=s[11],D=s[12],C=s[13],F=s[14],O=s[15];if(r[0].setComponents(h-l,_-f,p-y,O-D).normalize(),r[1].setComponents(h+l,_+f,p+y,O+D).normalize(),r[2].setComponents(h+c,_+m,p+S,O+C).normalize(),r[3].setComponents(h-c,_-m,p-S,O-C).normalize(),n)r[4].setComponents(u,x,v,F).normalize(),r[5].setComponents(h-u,_-x,p-v,O-F).normalize();else if(r[4].setComponents(h-u,_-x,p-v,O-F).normalize(),t===jn)r[5].setComponents(h+u,_+x,p+v,O+F).normalize();else if(t===gs)r[5].setComponents(u,x,v,F).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){Ki.center.set(0,0,0);let t=Kf.distanceTo(e.center);return Ki.radius=.7071067811865476+t,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ba.x=r.normal.x>0?e.max.x:e.min.x,ba.y=r.normal.y>0?e.max.y:e.min.y,ba.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var zi=class extends Si{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ka=new G,Va=new G,oh=new Jt,ds=new Bi,Ma=new nr,Pl=new G,lh=new G,Ha=class extends fn{constructor(e=new nn,t=new zi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)ka.fromBufferAttribute(t,r-1),Va.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=ka.distanceTo(Va);e.setAttribute("lineDistance",new Vt(n,1))}else ht("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,l=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(r),Ma.radius+=s,e.ray.intersectsSphere(Ma)===!1)return;oh.copy(r).invert(),ds.copy(e.ray).applyMatrix4(oh);let c=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=c*c,h=this.isLineSegments?2:1,f=n.index,x=n.attributes.position;if(f!==null){let _=Math.max(0,l.start),y=Math.min(f.count,l.start+l.count);for(let S=_,v=y-1;S<v;S+=h){let p=f.getX(S),D=f.getX(S+1),C=Sa(this,e,ds,u,p,D,S);C&&t.push(C)}if(this.isLineLoop){let S=f.getX(y-1),v=f.getX(_),p=Sa(this,e,ds,u,S,v,y-1);p&&t.push(p)}}else{let _=Math.max(0,l.start),y=Math.min(x.count,l.start+l.count);for(let S=_,v=y-1;S<v;S+=h){let p=Sa(this,e,ds,u,S,S+1,S);p&&t.push(p)}if(this.isLineLoop){let S=Sa(this,e,ds,u,y-1,_,y-1);S&&t.push(S)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,l=r.length;s<l;s++){let c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}};function Sa(i,e,t,n,r,s,l){let c=i.geometry.attributes.position;if(ka.fromBufferAttribute(c,r),Va.fromBufferAttribute(c,s),t.distanceSqToSegment(ka,Va,Pl,lh)>n)return;Pl.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Pl);if(!(h<e.near||h>e.far))return{distance:h,point:lh.clone().applyMatrix4(i.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:i}}var ch=new G,hh=new G,ir=class extends Ha{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)ch.fromBufferAttribute(t,r),hh.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+ch.distanceTo(hh);e.setAttribute("lineDistance",new Vt(n,1))}else ht("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ws=class extends An{constructor(e,t,n=Xi,r,s,l,c=Tn,u=Tn,h,f=Nr,m=1){if(f!==Nr&&f!==Jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let x={width:e,height:t,depth:m};super(x,r,s,l,c,u,f,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new kr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Es=class extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ga=class i extends nn{constructor(e=1,t=1,n=1,r=32,s=1,l=!1,c=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:l,thetaStart:c,thetaLength:u};let h=this;r=Math.floor(r),s=Math.floor(s);let f=[],m=[],x=[],_=[],y=0,S=[],v=n/2,p=0;D(),l===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(f),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(_,2));function D(){let F=new G,O=new G,I=0,V=(t-e)/n;for(let j=0;j<=s;j++){let A=[],T=j/s,z=T*(t-e)+e;for(let H=0;H<=r;H++){let W=H/r,ee=W*u+c,Z=Math.sin(ee),Q=Math.cos(ee);O.x=z*Z,O.y=-T*n+v,O.z=z*Q,m.push(O.x,O.y,O.z),F.set(Z,V,Q).normalize(),x.push(F.x,F.y,F.z),_.push(W,1-T),A.push(y++)}S.push(A)}for(let j=0;j<r;j++)for(let A=0;A<s;A++){let T=S[A][j],z=S[A+1][j],H=S[A+1][j+1],W=S[A][j+1];(e>0||A!==0)&&(f.push(T,z,W),I+=3),(t>0||A!==s-1)&&(f.push(z,H,W),I+=3)}h.addGroup(p,I,0),p+=I}function C(F){let O=y,I=new pt,V=new G,j=0,A=F===!0?e:t,T=F===!0?1:-1;for(let H=1;H<=r;H++)m.push(0,v*T,0),x.push(0,T,0),_.push(.5,.5),y++;let z=y;for(let H=0;H<=r;H++){let ee=H/r*u+c,Z=Math.cos(ee),Q=Math.sin(ee);V.x=A*Q,V.y=v*T,V.z=A*Z,m.push(V.x,V.y,V.z),x.push(0,T,0),I.x=Z*.5+.5,I.y=Q*.5*T+.5,_.push(I.x,I.y),y++}for(let H=0;H<r;H++){let W=O+H,ee=z+H;F===!0?f.push(ee,ee+1,W):f.push(ee+1,ee,W),j+=3}h.addGroup(p,j,F===!0?1:2),p+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ts=class i extends Ga{constructor(e=1,t=1,n=32,r=1,s=!1,l=0,c=Math.PI*2){super(0,e,t,n,r,s,l,c),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:l,thetaLength:c}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var wa=new G,Ea=new G,Il=new G,Ta=new yi,Xr=class extends nn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Fr*t),l=e.getIndex(),c=e.getAttribute("position"),u=l?l.count:c.count,h=[0,0,0],f=["a","b","c"],m=new Array(3),x={},_=[];for(let y=0;y<u;y+=3){l?(h[0]=l.getX(y),h[1]=l.getX(y+1),h[2]=l.getX(y+2)):(h[0]=y,h[1]=y+1,h[2]=y+2);let{a:S,b:v,c:p}=Ta;if(S.fromBufferAttribute(c,h[0]),v.fromBufferAttribute(c,h[1]),p.fromBufferAttribute(c,h[2]),Ta.getNormal(Il),m[0]=`${Math.round(S.x*r)},${Math.round(S.y*r)},${Math.round(S.z*r)}`,m[1]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,m[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(m[0]===m[1]||m[1]===m[2]||m[2]===m[0]))for(let D=0;D<3;D++){let C=(D+1)%3,F=m[D],O=m[C],I=Ta[f[D]],V=Ta[f[C]],j=`${F}_${O}`,A=`${O}_${F}`;A in x&&x[A]?(Il.dot(x[A].normal)<=s&&(_.push(I.x,I.y,I.z),_.push(V.x,V.y,V.z)),x[A]=null):j in x||(x[j]={index0:h[D],index1:h[C],normal:Il.clone()})}}for(let y in x)if(x[y]){let{index0:S,index1:v}=x[y];wa.fromBufferAttribute(c,S),Ea.fromBufferAttribute(c,v),_.push(wa.x,wa.y,wa.z),_.push(Ea.x,Ea.y,Ea.z)}this.setAttribute("position",new Vt(_,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var As=class i extends nn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,l=t/2,c=Math.floor(n),u=Math.floor(r),h=c+1,f=u+1,m=e/c,x=t/u,_=[],y=[],S=[],v=[];for(let p=0;p<f;p++){let D=p*x-l;for(let C=0;C<h;C++){let F=C*m-s;y.push(F,-D,0),S.push(0,0,1),v.push(C/c),v.push(1-p/u)}}for(let p=0;p<u;p++)for(let D=0;D<c;D++){let C=D+h*p,F=D+h*(p+1),O=D+1+h*(p+1),I=D+1+h*p;_.push(C,F,I),_.push(F,O,I)}this.setIndex(_),this.setAttribute("position",new Vt(y,3)),this.setAttribute("normal",new Vt(S,3)),this.setAttribute("uv",new Vt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Cs=class i extends nn{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,l=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:l,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let u=Math.min(l+c,Math.PI),h=0,f=[],m=new G,x=new G,_=[],y=[],S=[],v=[];for(let p=0;p<=n;p++){let D=[],C=p/n,F=0;p===0&&l===0?F=.5/t:p===n&&u===Math.PI&&(F=-.5/t);for(let O=0;O<=t;O++){let I=O/t;m.x=-e*Math.cos(r+I*s)*Math.sin(l+C*c),m.y=e*Math.cos(l+C*c),m.z=e*Math.sin(r+I*s)*Math.sin(l+C*c),y.push(m.x,m.y,m.z),x.copy(m).normalize(),S.push(x.x,x.y,x.z),v.push(I+F,1-C),D.push(h++)}f.push(D)}for(let p=0;p<n;p++)for(let D=0;D<t;D++){let C=f[p][D+1],F=f[p][D],O=f[p+1][D],I=f[p+1][D+1];(p!==0||l>0)&&_.push(C,F,I),(p!==n-1||u<Math.PI)&&_.push(F,O,I)}this.setIndex(_),this.setAttribute("position",new Vt(y,3)),this.setAttribute("normal",new Vt(S,3)),this.setAttribute("uv",new Vt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Rs=class extends Si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nc,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Wa=class extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xa=class extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Aa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function jf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var rr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let l;t:{i:if(!(e<r)){for(let c=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(s=r,r=t[++n],e<r)break e}l=t.length;break t}if(!(e>=s)){let c=t[1];e<c&&(n=2,s=c);for(let u=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(r=s,s=t[--n-1],e>=s)break e}l=n,n=0;break t}break n}for(;n<l;){let c=n+l>>>1;e<t[c]?l=c:n=c+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let l=0;l!==r;++l)t[l]=n[s+l];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},qa=class extends rr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ll,endingEnd:Ll}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,l=e+1,c=r[s],u=r[l];if(c===void 0)switch(this.getSettings_().endingStart){case Fl:s=e,c=2*t-n;break;case Ul:s=r.length-2,c=t+r[s]-r[s+1];break;default:s=e,c=n}if(u===void 0)switch(this.getSettings_().endingEnd){case Fl:l=e,u=2*n-t;break;case Ul:l=1,u=n+r[1]-r[0];break;default:l=e-1,u=t}let h=(n-t)*.5,f=this.valueSize;this._weightPrev=h/(t-c),this._weightNext=h/(u-n),this._offsetPrev=s*f,this._offsetNext=l*f}interpolate_(e,t,n,r){let s=this.resultBuffer,l=this.sampleValues,c=this.valueSize,u=e*c,h=u-c,f=this._offsetPrev,m=this._offsetNext,x=this._weightPrev,_=this._weightNext,y=(n-t)/(r-t),S=y*y,v=S*y,p=-x*v+2*x*S-x*y,D=(1+x)*v+(-1.5-2*x)*S+(-.5+x)*y+1,C=(-1-_)*v+(1.5+_)*S+.5*y,F=_*v-_*S;for(let O=0;O!==c;++O)s[O]=p*l[f+O]+D*l[h+O]+C*l[u+O]+F*l[m+O];return s}},Ya=class extends rr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,l=this.sampleValues,c=this.valueSize,u=e*c,h=u-c,f=(n-t)/(r-t),m=1-f;for(let x=0;x!==c;++x)s[x]=l[h+x]*m+l[u+x]*f;return s}},Za=class extends rr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Bn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Aa(t,this.TimeBufferType),this.values=Aa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Aa(e.times,Array),values:Aa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ps:t=this.InterpolantFactoryMethodDiscrete;break;case La:t=this.InterpolantFactoryMethodLinear;break;case Ca:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ht("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ps;case this.InterpolantFactoryMethodLinear:return La;case this.InterpolantFactoryMethodSmooth:return Ca}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,l=r-1;for(;s!==r&&n[s]<e;)++s;for(;l!==-1&&n[l]>t;)--l;if(++l,s!==0||l!==r){s>=l&&(l=Math.max(l,1),s=l-1);let c=this.getValueSize();this.times=n.slice(s,l),this.values=this.values.slice(s*c,l*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Tt("KeyframeTrack: Track is empty.",this),e=!1);let l=null;for(let c=0;c!==s;c++){let u=n[c];if(typeof u=="number"&&isNaN(u)){Tt("KeyframeTrack: Time is not a valid number.",this,c,u),e=!1;break}if(l!==null&&l>u){Tt("KeyframeTrack: Out of order keys.",this,c,u,l),e=!1;break}l=u}if(r!==void 0&&jf(r))for(let c=0,u=r.length;c!==u;++c){let h=r[c];if(isNaN(h)){Tt("KeyframeTrack: Value is not a valid number.",this,c,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ca,s=e.length-1,l=1;for(let c=1;c<s;++c){let u=!1,h=e[c],f=e[c+1];if(h!==f&&(c!==1||h!==e[0]))if(r)u=!0;else{let m=c*n,x=m-n,_=m+n;for(let y=0;y!==n;++y){let S=t[m+y];if(S!==t[x+y]||S!==t[_+y]){u=!0;break}}}if(u){if(c!==l){e[l]=e[c];let m=c*n,x=l*n;for(let _=0;_!==n;++_)t[x+_]=t[m+_]}++l}}if(s>0){e[l]=e[s];for(let c=s*n,u=l*n,h=0;h!==n;++h)t[u+h]=t[c+h];++l}return l!==e.length?(this.times=e.slice(0,l),this.values=t.slice(0,l*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=La;var ki=class extends Bn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=ps;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}};$a.prototype.ValueTypeName="color";var Ja=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}};Ja.prototype.ValueTypeName="number";var Ka=class extends rr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,l=this.sampleValues,c=this.valueSize,u=(n-t)/(r-t),h=e*c;for(let f=h+c;h!==f;h+=4)Mn.slerpFlat(s,0,l,h-c,l,h,u);return s}},Ps=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ka(this.times,this.values,this.getValueSize(),e)}};Ps.prototype.ValueTypeName="quaternion";Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends Bn{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=ps;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}};ja.prototype.ValueTypeName="vector";var Qa=class{constructor(e,t,n){let r=this,s=!1,l=0,c=0,u,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){c++,s===!1&&r.onStart!==void 0&&r.onStart(f,l,c),s=!0},this.itemEnd=function(f){l++,r.onProgress!==void 0&&r.onProgress(f,l,c),l===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return u?u(f):f},this.setURLModifier=function(f){return u=f,this},this.addHandler=function(f,m){return h.push(f,m),this},this.removeHandler=function(f){let m=h.indexOf(f);return m!==-1&&h.splice(m,2),this},this.getHandler=function(f){for(let m=0,x=h.length;m<x;m+=2){let _=h[m],y=h[m+1];if(_.global&&(_.lastIndex=0),_.test(f))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},au=new Qa,eo=class{constructor(e){this.manager=e!==void 0?e:au,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};eo.DEFAULT_MATERIAL_NAME="__DEFAULT";var qr=class extends fn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Is=class extends qr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Dl=new Jt,uh=new G,dh=new G,Bl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wr,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;uh.setFromMatrixPosition(e.matrixWorld),t.position.copy(uh),dh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dh),t.updateMatrixWorld(),Dl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Dl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ds=class extends bs{constructor(e=-1,t=1,n=1,r=-1,s=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=l,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,l=n+e,c=r+t,u=r-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,l=s+h*this.view.width,c-=f*this.view.offsetY,u=c-f*this.view.height}this.projectionMatrix.makeOrthographic(s,l,c,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zl=class extends Bl{constructor(){super(new Ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sr=class extends qr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new zl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ls=class extends qr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var to=class extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var cc="\\[\\]\\.:\\/",Qf=new RegExp("["+cc+"]","g"),hc="[^"+cc+"]",ep="[^"+cc.replace("\\.","")+"]",tp=/((?:WC+[\/:])*)/.source.replace("WC",hc),np=/(WCOD+)?/.source.replace("WCOD",ep),ip=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hc),rp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hc),sp=new RegExp("^"+tp+np+ip+rp+"$"),ap=["material","materials","bones","map"],kl=class{constructor(e,t,n){let r=n||Zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qf,"")}static parseTrackName(e){let t=sp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);ap.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let l=0;l<s.length;l++){let c=s[l];if(c.name===t||c.uuid===t)return c;let u=n(c.children);if(u)return u}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){Tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===h){h=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){Tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let l=e[r];if(l===void 0){let h=t.nodeName;Tt("PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}u=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=s}else l.fromArray!==void 0&&l.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(u=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=r;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Zt.Composite=kl;Zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Zt.prototype.GetterByBindingType=[Zt.prototype._getValue_direct,Zt.prototype._getValue_array,Zt.prototype._getValue_arrayElement,Zt.prototype._getValue_toArray];Zt.prototype.SetterByBindingTypeAndVersioning=[[Zt.prototype._setValue_direct,Zt.prototype._setValue_direct_setNeedsUpdate,Zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_array,Zt.prototype._setValue_array_setNeedsUpdate,Zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_arrayElement,Zt.prototype._setValue_arrayElement_setNeedsUpdate,Zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_fromArray,Zt.prototype._setValue_fromArray_setNeedsUpdate,Zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s_=new Float32Array(1);var fh=new Jt,Fs=class{constructor(e,t,n=0,r=1/0){this.ray=new Bi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Tt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return fh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fh),this}intersectObject(e,t=!0,n=[]){return Vl(e,this,n,t),n.sort(ph),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Vl(e[r],this,n,t);return n.sort(ph),n}};function ph(i,e){return i.distance-e.distance}function Vl(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let l=0,c=s.length;l<c;l++)Vl(s[l],e,t,!0)}}var Yr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=At(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(At(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Us=class extends ir{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],r=new nn;r.setAttribute("position",new Vt(t,3)),r.setAttribute("color",new Vt(n,3));let s=new zi({vertexColors:!0,toneMapped:!1});super(r,s),this.type="AxesHelper"}setColors(e,t,n){let r=new yt,s=this.geometry.attributes.color.array;return r.set(e),r.toArray(s,0),r.toArray(s,3),r.set(t),r.toArray(s,6),r.toArray(s,9),r.set(n),r.toArray(s,12),r.toArray(s,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};var Ns=class extends ri{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){ht("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function uc(i,e,t,n){let r=op(n);switch(t){case Ql:return i*e;case tc:return i*e/r.components*r.byteLength;case xo:return i*e/r.components*r.byteLength;case _o:return i*e*2/r.components*r.byteLength;case vo:return i*e*2/r.components*r.byteLength;case ec:return i*e*3/r.components*r.byteLength;case Gn:return i*e*4/r.components*r.byteLength;case yo:return i*e*4/r.components*r.byteLength;case zs:case ks:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vs:case Hs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mo:case wo:return Math.max(i,16)*Math.max(e,8)/4;case bo:case So:return Math.max(i,8)*Math.max(e,8)/2;case Eo:case To:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ro:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Po:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Io:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Do:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Lo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case No:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case zo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ko:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Vo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ho:case Go:case Wo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Xo:case qo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Yo:case Zo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function op(i){switch(i){case Qn:case $l:return{byteLength:1,components:1};case Zr:case Jl:case lr:return{byteLength:2,components:1};case mo:case go:return{byteLength:2,components:4};case Xi:case po:case li:return{byteLength:4,components:1};case Kl:case jl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:no}}));typeof window<"u"&&(window.__THREE__?ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=no);function Ru(){let i=null,e=!1,t=null,n=null;function r(s,l){t(s,l),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function lp(i){let e=new WeakMap;function t(c,u){let h=c.array,f=c.usage,m=h.byteLength,x=i.createBuffer();i.bindBuffer(u,x),i.bufferData(u,h,f),c.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)c.isFloat16BufferAttribute?_=i.HALF_FLOAT:_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:x,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:m}}function n(c,u,h){let f=u.array,m=u.updateRanges;if(i.bindBuffer(h,c),m.length===0)i.bufferSubData(h,0,f);else{m.sort((_,y)=>_.start-y.start);let x=0;for(let _=1;_<m.length;_++){let y=m[x],S=m[_];S.start<=y.start+y.count+1?y.count=Math.max(y.count,S.start+S.count-y.start):(++x,m[x]=S)}m.length=x+1;for(let _=0,y=m.length;_<y;_++){let S=m[_];i.bufferSubData(h,S.start*f.BYTES_PER_ELEMENT,f,S.start,S.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function s(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=e.get(c);u&&(i.deleteBuffer(u.buffer),e.delete(c))}function l(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=e.get(c);(!f||f.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,u));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,u),h.version=c.version}}return{get:r,remove:s,update:l}}var cp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hp=`#ifdef USE_ALPHAHASH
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
#endif`,up=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mp=`#ifdef USE_AOMAP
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
#endif`,gp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xp=`#ifdef USE_BATCHING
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
#endif`,_p=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mp=`#ifdef USE_IRIDESCENCE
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
#endif`,Sp=`#ifdef USE_BUMPMAP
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
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Dp=`#define PI 3.141592653589793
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
} // validated`,Lp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fp=`vec3 transformedNormal = objectNormal;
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
#endif`,Up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Np=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Op=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zp="gl_FragColor = linearToOutputTexel( gl_FragColor );",kp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Gp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xp=`#ifdef USE_ENVMAP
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
#endif`,qp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$p=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jp=`#ifdef USE_GRADIENTMAP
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
}`,Kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,em=`uniform bool receiveShadow;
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
#endif`,tm=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,nm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,am=`PhysicalMaterial material;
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
#endif`,om=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,lm=`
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
#endif`,cm=`#if defined( RE_IndirectDiffuse )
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
#endif`,hm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_m=`#if defined( USE_POINTS_UV )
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
#endif`,vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ym=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wm=`#ifdef USE_MORPHTARGETS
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
#endif`,Em=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Am=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Im=`#ifdef USE_NORMALMAP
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
#endif`,Dm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Um=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Om=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,Xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ym=`float getShadowMask() {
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
}`,Zm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$m=`#ifdef USE_SKINNING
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
#endif`,Jm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Km=`#ifdef USE_SKINNING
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
#endif`,jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n0=`#ifdef USE_TRANSMISSION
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
#endif`,i0=`#ifdef USE_TRANSMISSION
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
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,l0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c0=`uniform sampler2D t2D;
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
}`,h0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,d0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p0=`#include <common>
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
}`,m0=`#if DEPTH_PACKING == 3200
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
}`,g0=`#define DISTANCE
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
}`,x0=`#define DISTANCE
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`uniform float scale;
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
}`,b0=`uniform vec3 diffuse;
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
}`,M0=`#include <common>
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
}`,S0=`uniform vec3 diffuse;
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
}`,w0=`#define LAMBERT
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
}`,E0=`#define LAMBERT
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
}`,T0=`#define MATCAP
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
}`,A0=`#define MATCAP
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
}`,C0=`#define NORMAL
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
}`,R0=`#define NORMAL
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
}`,P0=`#define PHONG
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
}`,I0=`#define PHONG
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
}`,D0=`#define STANDARD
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
}`,L0=`#define STANDARD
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
}`,F0=`#define TOON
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
}`,U0=`#define TOON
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
}`,N0=`uniform float size;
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
}`,O0=`uniform vec3 diffuse;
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
}`,B0=`#include <common>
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
}`,z0=`uniform vec3 color;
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
}`,k0=`uniform float rotation;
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
}`,V0=`uniform vec3 diffuse;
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
}`,Mt={alphahash_fragment:cp,alphahash_pars_fragment:hp,alphamap_fragment:up,alphamap_pars_fragment:dp,alphatest_fragment:fp,alphatest_pars_fragment:pp,aomap_fragment:mp,aomap_pars_fragment:gp,batching_pars_vertex:xp,batching_vertex:_p,begin_vertex:vp,beginnormal_vertex:yp,bsdfs:bp,iridescence_fragment:Mp,bumpmap_pars_fragment:Sp,clipping_planes_fragment:wp,clipping_planes_pars_fragment:Ep,clipping_planes_pars_vertex:Tp,clipping_planes_vertex:Ap,color_fragment:Cp,color_pars_fragment:Rp,color_pars_vertex:Pp,color_vertex:Ip,common:Dp,cube_uv_reflection_fragment:Lp,defaultnormal_vertex:Fp,displacementmap_pars_vertex:Up,displacementmap_vertex:Np,emissivemap_fragment:Op,emissivemap_pars_fragment:Bp,colorspace_fragment:zp,colorspace_pars_fragment:kp,envmap_fragment:Vp,envmap_common_pars_fragment:Hp,envmap_pars_fragment:Gp,envmap_pars_vertex:Wp,envmap_physical_pars_fragment:tm,envmap_vertex:Xp,fog_vertex:qp,fog_pars_vertex:Yp,fog_fragment:Zp,fog_pars_fragment:$p,gradientmap_pars_fragment:Jp,lightmap_pars_fragment:Kp,lights_lambert_fragment:jp,lights_lambert_pars_fragment:Qp,lights_pars_begin:em,lights_toon_fragment:nm,lights_toon_pars_fragment:im,lights_phong_fragment:rm,lights_phong_pars_fragment:sm,lights_physical_fragment:am,lights_physical_pars_fragment:om,lights_fragment_begin:lm,lights_fragment_maps:cm,lights_fragment_end:hm,logdepthbuf_fragment:um,logdepthbuf_pars_fragment:dm,logdepthbuf_pars_vertex:fm,logdepthbuf_vertex:pm,map_fragment:mm,map_pars_fragment:gm,map_particle_fragment:xm,map_particle_pars_fragment:_m,metalnessmap_fragment:vm,metalnessmap_pars_fragment:ym,morphinstance_vertex:bm,morphcolor_vertex:Mm,morphnormal_vertex:Sm,morphtarget_pars_vertex:wm,morphtarget_vertex:Em,normal_fragment_begin:Tm,normal_fragment_maps:Am,normal_pars_fragment:Cm,normal_pars_vertex:Rm,normal_vertex:Pm,normalmap_pars_fragment:Im,clearcoat_normal_fragment_begin:Dm,clearcoat_normal_fragment_maps:Lm,clearcoat_pars_fragment:Fm,iridescence_pars_fragment:Um,opaque_fragment:Nm,packing:Om,premultiplied_alpha_fragment:Bm,project_vertex:zm,dithering_fragment:km,dithering_pars_fragment:Vm,roughnessmap_fragment:Hm,roughnessmap_pars_fragment:Gm,shadowmap_pars_fragment:Wm,shadowmap_pars_vertex:Xm,shadowmap_vertex:qm,shadowmask_pars_fragment:Ym,skinbase_vertex:Zm,skinning_pars_vertex:$m,skinning_vertex:Jm,skinnormal_vertex:Km,specularmap_fragment:jm,specularmap_pars_fragment:Qm,tonemapping_fragment:e0,tonemapping_pars_fragment:t0,transmission_fragment:n0,transmission_pars_fragment:i0,uv_pars_fragment:r0,uv_pars_vertex:s0,uv_vertex:a0,worldpos_vertex:o0,background_vert:l0,background_frag:c0,backgroundCube_vert:h0,backgroundCube_frag:u0,cube_vert:d0,cube_frag:f0,depth_vert:p0,depth_frag:m0,distanceRGBA_vert:g0,distanceRGBA_frag:x0,equirect_vert:_0,equirect_frag:v0,linedashed_vert:y0,linedashed_frag:b0,meshbasic_vert:M0,meshbasic_frag:S0,meshlambert_vert:w0,meshlambert_frag:E0,meshmatcap_vert:T0,meshmatcap_frag:A0,meshnormal_vert:C0,meshnormal_frag:R0,meshphong_vert:P0,meshphong_frag:I0,meshphysical_vert:D0,meshphysical_frag:L0,meshtoon_vert:F0,meshtoon_frag:U0,points_vert:N0,points_frag:O0,shadow_vert:B0,shadow_frag:z0,sprite_vert:k0,sprite_frag:V0},Be={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},ci={basic:{uniforms:_n([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:_n([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new yt(0)}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:_n([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:_n([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:_n([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new yt(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:_n([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:_n([Be.points,Be.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:_n([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:_n([Be.common,Be.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:_n([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:_n([Be.sprite,Be.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distanceRGBA:{uniforms:_n([Be.common,Be.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distanceRGBA_vert,fragmentShader:Mt.distanceRGBA_frag},shadow:{uniforms:_n([Be.lights,Be.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};ci.physical={uniforms:_n([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};var $o={r:0,b:0,g:0},ur=new On,H0=new Jt;function G0(i,e,t,n,r,s,l){let c=new yt(0),u=s===!0?0:1,h,f,m=null,x=0,_=null;function y(C){let F=C.isScene===!0?C.background:null;return F&&F.isTexture&&(F=(C.backgroundBlurriness>0?t:e).get(F)),F}function S(C){let F=!1,O=y(C);O===null?p(c,u):O&&O.isColor&&(p(O,1),F=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,l):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,l),(i.autoClear||F)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(C,F){let O=y(F);O&&(O.isCubeTexture||O.mapping===Os)?(f===void 0&&(f=new pn(new Hr(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:hr(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(I,V,j){this.matrixWorld.copyPosition(j.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),ur.copy(F.backgroundRotation),ur.x*=-1,ur.y*=-1,ur.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),f.material.uniforms.envMap.value=O,f.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=F.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(H0.makeRotationFromEuler(ur)),f.material.toneMapped=Ot.getTransfer(O.colorSpace)!==kt,(m!==O||x!==O.version||_!==i.toneMapping)&&(f.material.needsUpdate=!0,m=O,x=O.version,_=i.toneMapping),f.layers.enableAll(),C.unshift(f,f.geometry,f.material,0,0,null)):O&&O.isTexture&&(h===void 0&&(h=new pn(new As(2,2),new Hn({name:"BackgroundMaterial",uniforms:hr(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=O,h.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,h.material.toneMapped=Ot.getTransfer(O.colorSpace)!==kt,O.matrixAutoUpdate===!0&&O.updateMatrix(),h.material.uniforms.uvTransform.value.copy(O.matrix),(m!==O||x!==O.version||_!==i.toneMapping)&&(h.material.needsUpdate=!0,m=O,x=O.version,_=i.toneMapping),h.layers.enableAll(),C.unshift(h,h.geometry,h.material,0,0,null))}function p(C,F){C.getRGB($o,lc(i)),n.buffers.color.setClear($o.r,$o.g,$o.b,F,l)}function D(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return c},setClearColor:function(C,F=1){c.set(C),u=F,p(c,u)},getClearAlpha:function(){return u},setClearAlpha:function(C){u=C,p(c,u)},render:S,addToRenderList:v,dispose:D}}function W0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=x(null),s=r,l=!1;function c(T,z,H,W,ee){let Z=!1,Q=m(W,H,z);s!==Q&&(s=Q,h(s.object)),Z=_(T,W,H,ee),Z&&y(T,W,H,ee),ee!==null&&e.update(ee,i.ELEMENT_ARRAY_BUFFER),(Z||l)&&(l=!1,F(T,z,H,W),ee!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ee).buffer))}function u(){return i.createVertexArray()}function h(T){return i.bindVertexArray(T)}function f(T){return i.deleteVertexArray(T)}function m(T,z,H){let W=H.wireframe===!0,ee=n[T.id];ee===void 0&&(ee={},n[T.id]=ee);let Z=ee[z.id];Z===void 0&&(Z={},ee[z.id]=Z);let Q=Z[W];return Q===void 0&&(Q=x(u()),Z[W]=Q),Q}function x(T){let z=[],H=[],W=[];for(let ee=0;ee<t;ee++)z[ee]=0,H[ee]=0,W[ee]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:H,attributeDivisors:W,object:T,attributes:{},index:null}}function _(T,z,H,W){let ee=s.attributes,Z=z.attributes,Q=0,ce=H.getAttributes();for(let re in ce)if(ce[re].location>=0){let ye=ee[re],Je=Z[re];if(Je===void 0&&(re==="instanceMatrix"&&T.instanceMatrix&&(Je=T.instanceMatrix),re==="instanceColor"&&T.instanceColor&&(Je=T.instanceColor)),ye===void 0||ye.attribute!==Je||Je&&ye.data!==Je.data)return!0;Q++}return s.attributesNum!==Q||s.index!==W}function y(T,z,H,W){let ee={},Z=z.attributes,Q=0,ce=H.getAttributes();for(let re in ce)if(ce[re].location>=0){let ye=Z[re];ye===void 0&&(re==="instanceMatrix"&&T.instanceMatrix&&(ye=T.instanceMatrix),re==="instanceColor"&&T.instanceColor&&(ye=T.instanceColor));let Je={};Je.attribute=ye,ye&&ye.data&&(Je.data=ye.data),ee[re]=Je,Q++}s.attributes=ee,s.attributesNum=Q,s.index=W}function S(){let T=s.newAttributes;for(let z=0,H=T.length;z<H;z++)T[z]=0}function v(T){p(T,0)}function p(T,z){let H=s.newAttributes,W=s.enabledAttributes,ee=s.attributeDivisors;H[T]=1,W[T]===0&&(i.enableVertexAttribArray(T),W[T]=1),ee[T]!==z&&(i.vertexAttribDivisor(T,z),ee[T]=z)}function D(){let T=s.newAttributes,z=s.enabledAttributes;for(let H=0,W=z.length;H<W;H++)z[H]!==T[H]&&(i.disableVertexAttribArray(H),z[H]=0)}function C(T,z,H,W,ee,Z,Q){Q===!0?i.vertexAttribIPointer(T,z,H,ee,Z):i.vertexAttribPointer(T,z,H,W,ee,Z)}function F(T,z,H,W){S();let ee=W.attributes,Z=H.getAttributes(),Q=z.defaultAttributeValues;for(let ce in Z){let re=Z[ce];if(re.location>=0){let ve=ee[ce];if(ve===void 0&&(ce==="instanceMatrix"&&T.instanceMatrix&&(ve=T.instanceMatrix),ce==="instanceColor"&&T.instanceColor&&(ve=T.instanceColor)),ve!==void 0){let ye=ve.normalized,Je=ve.itemSize,gt=e.get(ve);if(gt===void 0)continue;let Ct=gt.buffer,Dt=gt.type,Lt=gt.bytesPerElement,se=Dt===i.INT||Dt===i.UNSIGNED_INT||ve.gpuType===po;if(ve.isInterleavedBufferAttribute){let ue=ve.data,Pe=ue.stride,ot=ve.offset;if(ue.isInstancedInterleavedBuffer){for(let He=0;He<re.locationSize;He++)p(re.location+He,ue.meshPerAttribute);T.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let He=0;He<re.locationSize;He++)v(re.location+He);i.bindBuffer(i.ARRAY_BUFFER,Ct);for(let He=0;He<re.locationSize;He++)C(re.location+He,Je/re.locationSize,Dt,ye,Pe*Lt,(ot+Je/re.locationSize*He)*Lt,se)}else{if(ve.isInstancedBufferAttribute){for(let ue=0;ue<re.locationSize;ue++)p(re.location+ue,ve.meshPerAttribute);T.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let ue=0;ue<re.locationSize;ue++)v(re.location+ue);i.bindBuffer(i.ARRAY_BUFFER,Ct);for(let ue=0;ue<re.locationSize;ue++)C(re.location+ue,Je/re.locationSize,Dt,ye,Je*Lt,Je/re.locationSize*ue*Lt,se)}}else if(Q!==void 0){let ye=Q[ce];if(ye!==void 0)switch(ye.length){case 2:i.vertexAttrib2fv(re.location,ye);break;case 3:i.vertexAttrib3fv(re.location,ye);break;case 4:i.vertexAttrib4fv(re.location,ye);break;default:i.vertexAttrib1fv(re.location,ye)}}}}D()}function O(){j();for(let T in n){let z=n[T];for(let H in z){let W=z[H];for(let ee in W)f(W[ee].object),delete W[ee];delete z[H]}delete n[T]}}function I(T){if(n[T.id]===void 0)return;let z=n[T.id];for(let H in z){let W=z[H];for(let ee in W)f(W[ee].object),delete W[ee];delete z[H]}delete n[T.id]}function V(T){for(let z in n){let H=n[z];if(H[T.id]===void 0)continue;let W=H[T.id];for(let ee in W)f(W[ee].object),delete W[ee];delete H[T.id]}}function j(){A(),l=!0,s!==r&&(s=r,h(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:j,resetDefaultState:A,dispose:O,releaseStatesOfGeometry:I,releaseStatesOfProgram:V,initAttributes:S,enableAttribute:v,disableUnusedAttributes:D}}function X0(i,e,t){let n;function r(h){n=h}function s(h,f){i.drawArrays(n,h,f),t.update(f,n,1)}function l(h,f,m){m!==0&&(i.drawArraysInstanced(n,h,f,m),t.update(f,n,m))}function c(h,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,f,0,m);let _=0;for(let y=0;y<m;y++)_+=f[y];t.update(_,n,1)}function u(h,f,m,x){if(m===0)return;let _=e.get("WEBGL_multi_draw");if(_===null)for(let y=0;y<h.length;y++)l(h[y],f[y],x[y]);else{_.multiDrawArraysInstancedWEBGL(n,h,0,f,0,x,0,m);let y=0;for(let S=0;S<m;S++)y+=f[S]*x[S];t.update(y,n,1)}}this.setMode=r,this.render=s,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function q0(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let V=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(V.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function l(V){return!(V!==Gn&&n.convert(V)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(V){let j=V===lr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(V!==Qn&&n.convert(V)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&V!==li&&!j)}function u(V){if(V==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";V="mediump"}return V==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",f=u(h);f!==h&&(ht("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let m=t.logarithmicDepthBuffer===!0,x=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),_=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),D=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),F=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=y>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:u,textureFormatReadable:l,textureTypeReadable:c,precision:h,logarithmicDepthBuffer:m,reversedDepthBuffer:x,maxTextures:_,maxVertexTextures:y,maxTextureSize:S,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:D,maxVaryings:C,maxFragmentUniforms:F,vertexTextures:O,maxSamples:I}}function Y0(i){let e=this,t=null,n=0,r=!1,s=!1,l=new En,c=new _t,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(m,x){let _=m.length!==0||x||n!==0||r;return r=x,n=m.length,_},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,x){t=f(m,x,0)},this.setState=function(m,x,_){let y=m.clippingPlanes,S=m.clipIntersection,v=m.clipShadows,p=i.get(m);if(!r||y===null||y.length===0||s&&!v)s?f(null):h();else{let D=s?0:n,C=D*4,F=p.clippingState||null;u.value=F,F=f(y,x,C,_);for(let O=0;O!==C;++O)F[O]=t[O];p.clippingState=F,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=D}};function h(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(m,x,_,y){let S=m!==null?m.length:0,v=null;if(S!==0){if(v=u.value,y!==!0||v===null){let p=_+S*4,D=x.matrixWorldInverse;c.getNormalMatrix(D),(v===null||v.length<p)&&(v=new Float32Array(p));for(let C=0,F=_;C!==S;++C,F+=4)l.copy(m[C]).applyMatrix4(D,c),l.normal.toArray(v,F),v[F+3]=l.constant}u.value=v,u.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,v}}function Z0(i){let e=new WeakMap;function t(l,c){return c===ho?l.mapping=ar:c===uo&&(l.mapping=or),l}function n(l){if(l&&l.isTexture){let c=l.mapping;if(c===ho||c===uo)if(e.has(l)){let u=e.get(l).texture;return t(u,l.mapping)}else{let u=l.image;if(u&&u.height>0){let h=new Ba(u.height);return h.fromEquirectangularTexture(i,l),e.set(l,h),l.addEventListener("dispose",r),t(h.texture,l.mapping)}else return null}}return l}function r(l){let c=l.target;c.removeEventListener("dispose",r);let u=e.get(c);u!==void 0&&(e.delete(c),u.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var qi=4,ou=[.125,.215,.35,.446,.526,.582],fr=20,$0=256,Gs=new Ds,lu=new yt,dc=null,fc=0,pc=0,mc=!1,J0=new G,Ko=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:l=256,position:c=J0}=s;dc=this._renderer.getRenderTarget(),fc=this._renderer.getActiveCubeFace(),pc=this._renderer.getActiveMipmapLevel(),mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(l);let u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(e,n,r,u,c),t>0&&this._blur(u,0,0,t),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(dc,fc,pc),this._renderer.xr.enabled=mc,e.scissorTest=!1,jr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ar||e.mapping===or?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),dc=this._renderer.getRenderTarget(),fc=this._renderer.getActiveCubeFace(),pc=this._renderer.getActiveMipmapLevel(),mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:lr,format:Gn,colorSpace:tr,depthBuffer:!1},r=cu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cu(e,t,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=K0(s)),this._blurMaterial=Q0(s,e,t),this._ggxMaterial=j0(s,e,t)}return r}_compileMaterial(e){let t=new pn(new nn,e);this._renderer.compile(t,Gs)}_sceneToCubeUV(e,t,n,r,s){let u=new xn(90,1,t,n),h=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],m=this._renderer,x=m.autoClear,_=m.toneMapping;m.getClearColor(lu),m.toneMapping=Ei,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(r),m.clearDepth(),m.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new pn(new Hr,new wi({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1})));let S=this._backgroundBox,v=S.material,p=!1,D=e.background;D?D.isColor&&(v.color.copy(D),e.background=null,p=!0):(v.color.copy(lu),p=!0);for(let C=0;C<6;C++){let F=C%3;F===0?(u.up.set(0,h[C],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x+f[C],s.y,s.z)):F===1?(u.up.set(0,0,h[C]),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y+f[C],s.z)):(u.up.set(0,h[C],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y,s.z+f[C]));let O=this._cubeSize;jr(r,F*O,C>2?O:0,O,O),m.setRenderTarget(r),p&&m.render(S,u),m.render(e,u)}m.toneMapping=_,m.autoClear=x,e.background=D}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===ar||e.mapping===or;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=uu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hu());let s=r?this._cubemapMaterial:this._equirectMaterial,l=this._lodMeshes[0];l.material=s;let c=s.uniforms;c.envMap.value=e;let u=this._cubeSize;jr(t,0,0,3*u,2*u),n.setRenderTarget(t),n.render(l,Gs)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,s=this._pingPongRenderTarget,l=this._ggxMaterial,c=this._lodMeshes[n];c.material=l;let u=l.uniforms,h=n/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),m=Math.sqrt(h*h-f*f),x=.05+h*.95,_=m*x,{_lodMax:y}=this,S=this._sizeLods[n],v=3*S*(n>y-qi?n-y+qi:0),p=4*(this._cubeSize-S);u.envMap.value=e.texture,u.roughness.value=_,u.mipInt.value=y-t,jr(s,v,p,3*S,2*S),r.setRenderTarget(s),r.render(c,Gs),u.envMap.value=s.texture,u.roughness.value=0,u.mipInt.value=y-n,jr(e,v,p,3*S,2*S),r.setRenderTarget(e),r.render(c,Gs)}_blur(e,t,n,r,s){let l=this._pingPongRenderTarget;this._halfBlur(e,l,t,n,r,"latitudinal",s),this._halfBlur(l,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,l,c){let u=this._renderer,h=this._blurMaterial;l!=="latitudinal"&&l!=="longitudinal"&&Tt("blur direction must be either latitudinal or longitudinal!");let f=3,m=this._lodMeshes[r];m.material=h;let x=h.uniforms,_=this._sizeLods[n]-1,y=isFinite(s)?Math.PI/(2*_):2*Math.PI/(2*fr-1),S=s/y,v=isFinite(s)?1+Math.floor(f*S):fr;v>fr&&ht(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${fr}`);let p=[],D=0;for(let V=0;V<fr;++V){let j=V/S,A=Math.exp(-j*j/2);p.push(A),V===0?D+=A:V<v&&(D+=2*A)}for(let V=0;V<p.length;V++)p[V]=p[V]/D;x.envMap.value=e.texture,x.samples.value=v,x.weights.value=p,x.latitudinal.value=l==="latitudinal",c&&(x.poleAxis.value=c);let{_lodMax:C}=this;x.dTheta.value=y,x.mipInt.value=C-n;let F=this._sizeLods[r],O=3*F*(r>C-qi?r-C+qi:0),I=4*(this._cubeSize-F);jr(t,O,I,3*F,2*F),u.setRenderTarget(t),u.render(m,Gs)}};function K0(i){let e=[],t=[],n=[],r=i,s=i-qi+1+ou.length;for(let l=0;l<s;l++){let c=Math.pow(2,r);e.push(c);let u=1/c;l>i-qi?u=ou[l-i+qi-1]:l===0&&(u=0),t.push(u);let h=1/(c-2),f=-h,m=1+h,x=[f,f,m,f,m,m,f,f,m,m,f,m],_=6,y=6,S=3,v=2,p=1,D=new Float32Array(S*y*_),C=new Float32Array(v*y*_),F=new Float32Array(p*y*_);for(let I=0;I<_;I++){let V=I%3*2/3-1,j=I>2?0:-1,A=[V,j,0,V+2/3,j,0,V+2/3,j+1,0,V,j,0,V+2/3,j+1,0,V,j+1,0];D.set(A,S*y*I),C.set(x,v*y*I);let T=[I,I,I,I,I,I];F.set(T,p*y*I)}let O=new nn;O.setAttribute("position",new bn(D,S)),O.setAttribute("uv",new bn(C,v)),O.setAttribute("faceIndex",new bn(F,p)),n.push(new pn(O,null)),r>qi&&r--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function cu(i,e,t){let n=new si(i,e,t);return n.texture.mapping=Os,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function jr(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function j0(i,e,t){return new Hn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:$0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Qo(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Q0(i,e,t){let n=new Float32Array(fr),r=new G(0,1,0);return new Hn({name:"SphericalGaussianBlur",defines:{n:fr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Qo(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function hu(){return new Hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qo(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function uu(){return new Hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Qo(){return`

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
	`}function eg(i){let e=new WeakMap,t=null;function n(c){if(c&&c.isTexture){let u=c.mapping,h=u===ho||u===uo,f=u===ar||u===or;if(h||f){let m=e.get(c),x=m!==void 0?m.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==x)return t===null&&(t=new Ko(i)),m=h?t.fromEquirectangular(c,m):t.fromCubemap(c,m),m.texture.pmremVersion=c.pmremVersion,e.set(c,m),m.texture;if(m!==void 0)return m.texture;{let _=c.image;return h&&_&&_.height>0||f&&_&&r(_)?(t===null&&(t=new Ko(i)),m=h?t.fromEquirectangular(c):t.fromCubemap(c),m.texture.pmremVersion=c.pmremVersion,e.set(c,m),c.addEventListener("dispose",s),m.texture):null}}}return c}function r(c){let u=0,h=6;for(let f=0;f<h;f++)c[f]!==void 0&&u++;return u===h}function s(c){let u=c.target;u.removeEventListener("dispose",s);let h=e.get(u);h!==void 0&&(e.delete(u),h.dispose())}function l(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:l}}function tg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Br("WebGLRenderer: "+n+" extension not supported."),r}}}function ng(i,e,t,n){let r={},s=new WeakMap;function l(m){let x=m.target;x.index!==null&&e.remove(x.index);for(let y in x.attributes)e.remove(x.attributes[y]);x.removeEventListener("dispose",l),delete r[x.id];let _=s.get(x);_&&(e.remove(_),s.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(m,x){return r[x.id]===!0||(x.addEventListener("dispose",l),r[x.id]=!0,t.memory.geometries++),x}function u(m){let x=m.attributes;for(let _ in x)e.update(x[_],i.ARRAY_BUFFER)}function h(m){let x=[],_=m.index,y=m.attributes.position,S=0;if(_!==null){let D=_.array;S=_.version;for(let C=0,F=D.length;C<F;C+=3){let O=D[C+0],I=D[C+1],V=D[C+2];x.push(O,I,I,V,V,O)}}else if(y!==void 0){let D=y.array;S=y.version;for(let C=0,F=D.length/3-1;C<F;C+=3){let O=C+0,I=C+1,V=C+2;x.push(O,I,I,V,V,O)}}else return;let v=new(sc(x)?ys:vs)(x,1);v.version=S;let p=s.get(m);p&&e.remove(p),s.set(m,v)}function f(m){let x=s.get(m);if(x){let _=m.index;_!==null&&x.version<_.version&&h(m)}else h(m);return s.get(m)}return{get:c,update:u,getWireframeAttribute:f}}function ig(i,e,t){let n;function r(x){n=x}let s,l;function c(x){s=x.type,l=x.bytesPerElement}function u(x,_){i.drawElements(n,_,s,x*l),t.update(_,n,1)}function h(x,_,y){y!==0&&(i.drawElementsInstanced(n,_,s,x*l,y),t.update(_,n,y))}function f(x,_,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,_,0,s,x,0,y);let v=0;for(let p=0;p<y;p++)v+=_[p];t.update(v,n,1)}function m(x,_,y,S){if(y===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let p=0;p<x.length;p++)h(x[p]/l,_[p],S[p]);else{v.multiDrawElementsInstancedWEBGL(n,_,0,s,x,0,S,0,y);let p=0;for(let D=0;D<y;D++)p+=_[D]*S[D];t.update(p,n,1)}}this.setMode=r,this.setIndex=c,this.render=u,this.renderInstances=h,this.renderMultiDraw=f,this.renderMultiDrawInstances=m}function rg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,l,c){switch(t.calls++,l){case i.TRIANGLES:t.triangles+=c*(s/3);break;case i.LINES:t.lines+=c*(s/2);break;case i.LINE_STRIP:t.lines+=c*(s-1);break;case i.LINE_LOOP:t.lines+=c*s;break;case i.POINTS:t.points+=c*s;break;default:Tt("WebGLInfo: Unknown draw mode:",l);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function sg(i,e,t){let n=new WeakMap,r=new Kt;function s(l,c,u){let h=l.morphTargetInfluences,f=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,m=f!==void 0?f.length:0,x=n.get(c);if(x===void 0||x.count!==m){let A=function(){V.dispose(),n.delete(c),c.removeEventListener("dispose",A)};x!==void 0&&x.texture.dispose();let _=c.morphAttributes.position!==void 0,y=c.morphAttributes.normal!==void 0,S=c.morphAttributes.color!==void 0,v=c.morphAttributes.position||[],p=c.morphAttributes.normal||[],D=c.morphAttributes.color||[],C=0;_===!0&&(C=1),y===!0&&(C=2),S===!0&&(C=3);let F=c.attributes.position.count*C,O=1;F>e.maxTextureSize&&(O=Math.ceil(F/e.maxTextureSize),F=e.maxTextureSize);let I=new Float32Array(F*O*4*m),V=new _s(I,F,O,m);V.type=li,V.needsUpdate=!0;let j=C*4;for(let T=0;T<m;T++){let z=v[T],H=p[T],W=D[T],ee=F*O*4*T;for(let Z=0;Z<z.count;Z++){let Q=Z*j;_===!0&&(r.fromBufferAttribute(z,Z),I[ee+Q+0]=r.x,I[ee+Q+1]=r.y,I[ee+Q+2]=r.z,I[ee+Q+3]=0),y===!0&&(r.fromBufferAttribute(H,Z),I[ee+Q+4]=r.x,I[ee+Q+5]=r.y,I[ee+Q+6]=r.z,I[ee+Q+7]=0),S===!0&&(r.fromBufferAttribute(W,Z),I[ee+Q+8]=r.x,I[ee+Q+9]=r.y,I[ee+Q+10]=r.z,I[ee+Q+11]=W.itemSize===4?r.w:1)}}x={count:m,texture:V,size:new pt(F,O)},n.set(c,x),c.addEventListener("dispose",A)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",l.morphTexture,t);else{let _=0;for(let S=0;S<h.length;S++)_+=h[S];let y=c.morphTargetsRelative?1:1-_;u.getUniforms().setValue(i,"morphTargetBaseInfluence",y),u.getUniforms().setValue(i,"morphTargetInfluences",h)}u.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}return{update:s}}function ag(i,e,t,n){let r=new WeakMap;function s(u){let h=n.render.frame,f=u.geometry,m=e.get(u,f);if(r.get(m)!==h&&(e.update(m),r.set(m,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),r.get(u)!==h&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,h))),u.isSkinnedMesh){let x=u.skeleton;r.get(x)!==h&&(x.update(),r.set(x,h))}return m}function l(){r=new WeakMap}function c(u){let h=u.target;h.removeEventListener("dispose",c),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:l}}var Pu=new An,du=new ws(1,1),Iu=new _s,Du=new Na,Lu=new Ms,fu=[],pu=[],mu=new Float32Array(16),gu=new Float32Array(9),xu=new Float32Array(4);function es(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=fu[r];if(s===void 0&&(s=new Float32Array(r),fu[r]=s),e!==0){n.toArray(s,0);for(let l=1,c=0;l!==e;++l)c+=t,i[l].toArray(s,c)}return s}function rn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function el(i,e){let t=pu[e];t===void 0&&(t=new Int32Array(e),pu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function og(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function ug(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,n))return;xu.set(n),i.uniformMatrix2fv(this.addr,!1,xu),sn(t,n)}}function dg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,n))return;gu.set(n),i.uniformMatrix3fv(this.addr,!1,gu),sn(t,n)}}function fg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,n))return;mu.set(n),i.uniformMatrix4fv(this.addr,!1,mu),sn(t,n)}}function pg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function _g(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function Mg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(du.compareFunction=ic,s=du):s=Pu,t.setTexture2D(e||s,r)}function Sg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Du,r)}function wg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Lu,r)}function Eg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Iu,r)}function Tg(i){switch(i){case 5126:return og;case 35664:return lg;case 35665:return cg;case 35666:return hg;case 35674:return ug;case 35675:return dg;case 35676:return fg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return xg;case 5125:return _g;case 36294:return vg;case 36295:return yg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Mg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Eg}}function Ag(i,e){i.uniform1fv(this.addr,e)}function Cg(i,e){let t=es(e,this.size,2);i.uniform2fv(this.addr,t)}function Rg(i,e){let t=es(e,this.size,3);i.uniform3fv(this.addr,t)}function Pg(i,e){let t=es(e,this.size,4);i.uniform4fv(this.addr,t)}function Ig(i,e){let t=es(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Dg(i,e){let t=es(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Lg(i,e){let t=es(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Fg(i,e){i.uniform1iv(this.addr,e)}function Ug(i,e){i.uniform2iv(this.addr,e)}function Ng(i,e){i.uniform3iv(this.addr,e)}function Og(i,e){i.uniform4iv(this.addr,e)}function Bg(i,e){i.uniform1uiv(this.addr,e)}function zg(i,e){i.uniform2uiv(this.addr,e)}function kg(i,e){i.uniform3uiv(this.addr,e)}function Vg(i,e){i.uniform4uiv(this.addr,e)}function Hg(i,e,t){let n=this.cache,r=e.length,s=el(t,r);rn(n,s)||(i.uniform1iv(this.addr,s),sn(n,s));for(let l=0;l!==r;++l)t.setTexture2D(e[l]||Pu,s[l])}function Gg(i,e,t){let n=this.cache,r=e.length,s=el(t,r);rn(n,s)||(i.uniform1iv(this.addr,s),sn(n,s));for(let l=0;l!==r;++l)t.setTexture3D(e[l]||Du,s[l])}function Wg(i,e,t){let n=this.cache,r=e.length,s=el(t,r);rn(n,s)||(i.uniform1iv(this.addr,s),sn(n,s));for(let l=0;l!==r;++l)t.setTextureCube(e[l]||Lu,s[l])}function Xg(i,e,t){let n=this.cache,r=e.length,s=el(t,r);rn(n,s)||(i.uniform1iv(this.addr,s),sn(n,s));for(let l=0;l!==r;++l)t.setTexture2DArray(e[l]||Iu,s[l])}function qg(i){switch(i){case 5126:return Ag;case 35664:return Cg;case 35665:return Rg;case 35666:return Pg;case 35674:return Ig;case 35675:return Dg;case 35676:return Lg;case 5124:case 35670:return Fg;case 35667:case 35671:return Ug;case 35668:case 35672:return Ng;case 35669:case 35673:return Og;case 5125:return Bg;case 36294:return zg;case 36295:return kg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return Xg}}var xc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Tg(t.type)}},_c=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qg(t.type)}},vc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,l=r.length;s!==l;++s){let c=r[s];c.setValue(e,t[c.id],n)}}},gc=/(\w+)(\])?(\[|\.)?/g;function _u(i,e){i.seq.push(e),i.map[e.id]=e}function Yg(i,e,t){let n=i.name,r=n.length;for(gc.lastIndex=0;;){let s=gc.exec(n),l=gc.lastIndex,c=s[1],u=s[2]==="]",h=s[3];if(u&&(c=c|0),h===void 0||h==="["&&l+2===r){_u(t,h===void 0?new xc(c,i,e):new _c(c,i,e));break}else{let m=t.map[c];m===void 0&&(m=new vc(c),_u(t,m)),t=m}}}var Qr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),l=e.getUniformLocation(t,s.name);Yg(s,l,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,l=t.length;s!==l;++s){let c=t[s],u=n[c.id];u.needsUpdate!==!1&&c.setValue(e,u.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let l=e[r];l.id in t&&n.push(l)}return n}};function vu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Zg=37297,$g=0;function Jg(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let l=r;l<s;l++){let c=l+1;n.push(`${c===e?">":" "} ${c}: ${t[l]}`)}return n.join(`
`)}var yu=new _t;function Kg(i){Ot._getMatrix(yu,Ot.workingColorSpace,i);let e=`mat3( ${yu.elements.map(t=>t.toFixed(4))} )`;switch(Ot.getTransfer(i)){case ms:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return ht("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function bu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let l=/ERROR: 0:(\d+)/.exec(s);if(l){let c=parseInt(l[1]);return t.toUpperCase()+`

`+s+`

`+Jg(i.getShaderSource(e),c)}else return s}function jg(i,e){let t=Kg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Qg(i,e){let t;switch(e){case Bh:t="Linear";break;case zh:t="Reinhard";break;case kh:t="Cineon";break;case Vh:t="ACESFilmic";break;case Gh:t="AgX";break;case Wh:t="Neutral";break;case Hh:t="Custom";break;default:ht("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jo=new G;function ex(){Ot.getLuminanceCoefficients(Jo);let i=Jo.x.toFixed(4),e=Jo.y.toFixed(4),t=Jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ws).join(`
`)}function nx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ix(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),l=s.name,c=1;s.type===i.FLOAT_MAT2&&(c=2),s.type===i.FLOAT_MAT3&&(c=3),s.type===i.FLOAT_MAT4&&(c=4),t[l]={type:s.type,location:i.getAttribLocation(e,l),locationSize:c}}return t}function Ws(i){return i!==""}function Mu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Su(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var rx=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(i){return i.replace(rx,ax)}var sx=new Map;function ax(i,e){let t=Mt[e];if(t===void 0){let n=sx.get(e);if(n!==void 0)t=Mt[n],ht('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return yc(t)}var ox=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wu(i){return i.replace(ox,lx)}function lx(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Eu(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function cx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Gl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===xh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ai&&(e="SHADOWMAP_TYPE_VSM"),e}function hx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ar:case or:e="ENVMAP_TYPE_CUBE";break;case Os:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ux(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case or:e="ENVMAP_MODE_REFRACTION";break}return e}function dx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Yl:e="ENVMAP_BLENDING_MULTIPLY";break;case Nh:e="ENVMAP_BLENDING_MIX";break;case Oh:e="ENVMAP_BLENDING_ADD";break}return e}function fx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function px(i,e,t,n){let r=i.getContext(),s=t.defines,l=t.vertexShader,c=t.fragmentShader,u=cx(t),h=hx(t),f=ux(t),m=dx(t),x=fx(t),_=tx(t),y=nx(s),S=r.createProgram(),v,p,D=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Ws).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Ws).join(`
`),p.length>0&&(p+=`
`)):(v=[Eu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ws).join(`
`),p=[Eu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMap?"#define "+m:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?Mt.tonemapping_pars_fragment:"",t.toneMapping!==Ei?Qg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,jg("linearToOutputTexel",t.outputColorSpace),ex(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ws).join(`
`)),l=yc(l),l=Mu(l,t),l=Su(l,t),c=yc(c),c=Mu(c,t),c=Su(c,t),l=wu(l),c=wu(c),t.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,v=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===rc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let C=D+v+l,F=D+p+c,O=vu(r,r.VERTEX_SHADER,C),I=vu(r,r.FRAGMENT_SHADER,F);r.attachShader(S,O),r.attachShader(S,I),t.index0AttributeName!==void 0?r.bindAttribLocation(S,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(S,0,"position"),r.linkProgram(S);function V(z){if(i.debug.checkShaderErrors){let H=r.getProgramInfoLog(S)||"",W=r.getShaderInfoLog(O)||"",ee=r.getShaderInfoLog(I)||"",Z=H.trim(),Q=W.trim(),ce=ee.trim(),re=!0,ve=!0;if(r.getProgramParameter(S,r.LINK_STATUS)===!1)if(re=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,S,O,I);else{let ye=bu(r,O,"vertex"),Je=bu(r,I,"fragment");Tt("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(S,r.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+Z+`
`+ye+`
`+Je)}else Z!==""?ht("WebGLProgram: Program Info Log:",Z):(Q===""||ce==="")&&(ve=!1);ve&&(z.diagnostics={runnable:re,programLog:Z,vertexShader:{log:Q,prefix:v},fragmentShader:{log:ce,prefix:p}})}r.deleteShader(O),r.deleteShader(I),j=new Qr(r,S),A=ix(r,S)}let j;this.getUniforms=function(){return j===void 0&&V(this),j};let A;this.getAttributes=function(){return A===void 0&&V(this),A};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=r.getProgramParameter(S,Zg)),T},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$g++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=O,this.fragmentShader=I,this}var mx=0,bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),l=this._getShaderCacheForMaterial(e);return l.has(r)===!1&&(l.add(r),r.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Mc(e),t.set(e,n)),n}},Mc=class{constructor(e){this.id=mx++,this.code=e,this.usedTimes=0}};function gx(i,e,t,n,r,s,l){let c=new Vr,u=new bc,h=new Set,f=[],m=r.logarithmicDepthBuffer,x=r.vertexTextures,_=r.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(A){return h.add(A),A===0?"uv":`uv${A}`}function v(A,T,z,H,W){let ee=H.fog,Z=W.geometry,Q=A.isMeshStandardMaterial?H.environment:null,ce=(A.isMeshStandardMaterial?t:e).get(A.envMap||Q),re=ce&&ce.mapping===Os?ce.image.height:null,ve=y[A.type];A.precision!==null&&(_=r.getMaxPrecision(A.precision),_!==A.precision&&ht("WebGLProgram.getParameters:",A.precision,"not supported, using",_,"instead."));let ye=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Je=ye!==void 0?ye.length:0,gt=0;Z.morphAttributes.position!==void 0&&(gt=1),Z.morphAttributes.normal!==void 0&&(gt=2),Z.morphAttributes.color!==void 0&&(gt=3);let Ct,Dt,Lt,se;if(ve){let ke=ci[ve];Ct=ke.vertexShader,Dt=ke.fragmentShader}else Ct=A.vertexShader,Dt=A.fragmentShader,u.update(A),Lt=u.getVertexShaderID(A),se=u.getFragmentShaderID(A);let ue=i.getRenderTarget(),Pe=i.state.buffers.depth.getReversed(),ot=W.isInstancedMesh===!0,He=W.isBatchedMesh===!0,ut=!!A.map,Ft=!!A.matcap,ft=!!ce,Ke=!!A.aoMap,N=!!A.lightMap,Ve=!!A.bumpMap,dt=!!A.normalMap,bt=!!A.displacementMap,De=!!A.emissiveMap,St=!!A.metalnessMap,Xe=!!A.roughnessMap,tt=A.anisotropy>0,P=A.clearcoat>0,w=A.dispersion>0,J=A.iridescence>0,he=A.sheen>0,fe=A.transmission>0,K=tt&&!!A.anisotropyMap,Le=P&&!!A.clearcoatMap,Ie=P&&!!A.clearcoatNormalMap,et=P&&!!A.clearcoatRoughnessMap,Ze=J&&!!A.iridescenceMap,ae=J&&!!A.iridescenceThicknessMap,Se=he&&!!A.sheenColorMap,rt=he&&!!A.sheenRoughnessMap,$e=!!A.specularMap,ze=!!A.specularColorMap,nt=!!A.specularIntensityMap,B=fe&&!!A.transmissionMap,Ce=fe&&!!A.thicknessMap,we=!!A.gradientMap,Ee=!!A.alphaMap,_e=A.alphaTest>0,le=!!A.alphaHash,We=!!A.extensions,lt=Ei;A.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(lt=i.toneMapping);let Bt={shaderID:ve,shaderType:A.type,shaderName:A.name,vertexShader:Ct,fragmentShader:Dt,defines:A.defines,customVertexShaderID:Lt,customFragmentShaderID:se,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:_,batching:He,batchingColor:He&&W._colorsTexture!==null,instancing:ot,instancingColor:ot&&W.instanceColor!==null,instancingMorph:ot&&W.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:tr,alphaToCoverage:!!A.alphaToCoverage,map:ut,matcap:Ft,envMap:ft,envMapMode:ft&&ce.mapping,envMapCubeUVHeight:re,aoMap:Ke,lightMap:N,bumpMap:Ve,normalMap:dt,displacementMap:x&&bt,emissiveMap:De,normalMapObjectSpace:dt&&A.normalMapType===Zh,normalMapTangentSpace:dt&&A.normalMapType===nc,metalnessMap:St,roughnessMap:Xe,anisotropy:tt,anisotropyMap:K,clearcoat:P,clearcoatMap:Le,clearcoatNormalMap:Ie,clearcoatRoughnessMap:et,dispersion:w,iridescence:J,iridescenceMap:Ze,iridescenceThicknessMap:ae,sheen:he,sheenColorMap:Se,sheenRoughnessMap:rt,specularMap:$e,specularColorMap:ze,specularIntensityMap:nt,transmission:fe,transmissionMap:B,thicknessMap:Ce,gradientMap:we,opaque:A.transparent===!1&&A.blending===Qi&&A.alphaToCoverage===!1,alphaMap:Ee,alphaTest:_e,alphaHash:le,combine:A.combine,mapUv:ut&&S(A.map.channel),aoMapUv:Ke&&S(A.aoMap.channel),lightMapUv:N&&S(A.lightMap.channel),bumpMapUv:Ve&&S(A.bumpMap.channel),normalMapUv:dt&&S(A.normalMap.channel),displacementMapUv:bt&&S(A.displacementMap.channel),emissiveMapUv:De&&S(A.emissiveMap.channel),metalnessMapUv:St&&S(A.metalnessMap.channel),roughnessMapUv:Xe&&S(A.roughnessMap.channel),anisotropyMapUv:K&&S(A.anisotropyMap.channel),clearcoatMapUv:Le&&S(A.clearcoatMap.channel),clearcoatNormalMapUv:Ie&&S(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&S(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Ze&&S(A.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&S(A.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&S(A.sheenColorMap.channel),sheenRoughnessMapUv:rt&&S(A.sheenRoughnessMap.channel),specularMapUv:$e&&S(A.specularMap.channel),specularColorMapUv:ze&&S(A.specularColorMap.channel),specularIntensityMapUv:nt&&S(A.specularIntensityMap.channel),transmissionMapUv:B&&S(A.transmissionMap.channel),thicknessMapUv:Ce&&S(A.thicknessMap.channel),alphaMapUv:Ee&&S(A.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(dt||tt),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!Z.attributes.uv&&(ut||Ee),fog:!!ee,useFog:A.fog===!0,fogExp2:!!ee&&ee.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Pe,skinning:W.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Je,morphTextureStride:gt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:ut&&A.map.isVideoTexture===!0&&Ot.getTransfer(A.map.colorSpace)===kt,decodeVideoTextureEmissive:De&&A.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(A.emissiveMap.colorSpace)===kt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Rn,flipSided:A.side===Sn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:We&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&A.extensions.multiDraw===!0||He)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Bt.vertexUv1s=h.has(1),Bt.vertexUv2s=h.has(2),Bt.vertexUv3s=h.has(3),h.clear(),Bt}function p(A){let T=[];if(A.shaderID?T.push(A.shaderID):(T.push(A.customVertexShaderID),T.push(A.customFragmentShaderID)),A.defines!==void 0)for(let z in A.defines)T.push(z),T.push(A.defines[z]);return A.isRawShaderMaterial===!1&&(D(T,A),C(T,A),T.push(i.outputColorSpace)),T.push(A.customProgramCacheKey),T.join()}function D(A,T){A.push(T.precision),A.push(T.outputColorSpace),A.push(T.envMapMode),A.push(T.envMapCubeUVHeight),A.push(T.mapUv),A.push(T.alphaMapUv),A.push(T.lightMapUv),A.push(T.aoMapUv),A.push(T.bumpMapUv),A.push(T.normalMapUv),A.push(T.displacementMapUv),A.push(T.emissiveMapUv),A.push(T.metalnessMapUv),A.push(T.roughnessMapUv),A.push(T.anisotropyMapUv),A.push(T.clearcoatMapUv),A.push(T.clearcoatNormalMapUv),A.push(T.clearcoatRoughnessMapUv),A.push(T.iridescenceMapUv),A.push(T.iridescenceThicknessMapUv),A.push(T.sheenColorMapUv),A.push(T.sheenRoughnessMapUv),A.push(T.specularMapUv),A.push(T.specularColorMapUv),A.push(T.specularIntensityMapUv),A.push(T.transmissionMapUv),A.push(T.thicknessMapUv),A.push(T.combine),A.push(T.fogExp2),A.push(T.sizeAttenuation),A.push(T.morphTargetsCount),A.push(T.morphAttributeCount),A.push(T.numDirLights),A.push(T.numPointLights),A.push(T.numSpotLights),A.push(T.numSpotLightMaps),A.push(T.numHemiLights),A.push(T.numRectAreaLights),A.push(T.numDirLightShadows),A.push(T.numPointLightShadows),A.push(T.numSpotLightShadows),A.push(T.numSpotLightShadowsWithMaps),A.push(T.numLightProbes),A.push(T.shadowMapType),A.push(T.toneMapping),A.push(T.numClippingPlanes),A.push(T.numClipIntersection),A.push(T.depthPacking)}function C(A,T){c.disableAll(),T.supportsVertexTextures&&c.enable(0),T.instancing&&c.enable(1),T.instancingColor&&c.enable(2),T.instancingMorph&&c.enable(3),T.matcap&&c.enable(4),T.envMap&&c.enable(5),T.normalMapObjectSpace&&c.enable(6),T.normalMapTangentSpace&&c.enable(7),T.clearcoat&&c.enable(8),T.iridescence&&c.enable(9),T.alphaTest&&c.enable(10),T.vertexColors&&c.enable(11),T.vertexAlphas&&c.enable(12),T.vertexUv1s&&c.enable(13),T.vertexUv2s&&c.enable(14),T.vertexUv3s&&c.enable(15),T.vertexTangents&&c.enable(16),T.anisotropy&&c.enable(17),T.alphaHash&&c.enable(18),T.batching&&c.enable(19),T.dispersion&&c.enable(20),T.batchingColor&&c.enable(21),T.gradientMap&&c.enable(22),A.push(c.mask),c.disableAll(),T.fog&&c.enable(0),T.useFog&&c.enable(1),T.flatShading&&c.enable(2),T.logarithmicDepthBuffer&&c.enable(3),T.reversedDepthBuffer&&c.enable(4),T.skinning&&c.enable(5),T.morphTargets&&c.enable(6),T.morphNormals&&c.enable(7),T.morphColors&&c.enable(8),T.premultipliedAlpha&&c.enable(9),T.shadowMapEnabled&&c.enable(10),T.doubleSided&&c.enable(11),T.flipSided&&c.enable(12),T.useDepthPacking&&c.enable(13),T.dithering&&c.enable(14),T.transmission&&c.enable(15),T.sheen&&c.enable(16),T.opaque&&c.enable(17),T.pointsUvs&&c.enable(18),T.decodeVideoTexture&&c.enable(19),T.decodeVideoTextureEmissive&&c.enable(20),T.alphaToCoverage&&c.enable(21),A.push(c.mask)}function F(A){let T=y[A.type],z;if(T){let H=ci[T];z=su.clone(H.uniforms)}else z=A.uniforms;return z}function O(A,T){let z;for(let H=0,W=f.length;H<W;H++){let ee=f[H];if(ee.cacheKey===T){z=ee,++z.usedTimes;break}}return z===void 0&&(z=new px(i,T,A,s),f.push(z)),z}function I(A){if(--A.usedTimes===0){let T=f.indexOf(A);f[T]=f[f.length-1],f.pop(),A.destroy()}}function V(A){u.remove(A)}function j(){u.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:F,acquireProgram:O,releaseProgram:I,releaseShaderCache:V,programs:f,dispose:j}}function xx(){let i=new WeakMap;function e(l){return i.has(l)}function t(l){let c=i.get(l);return c===void 0&&(c={},i.set(l,c)),c}function n(l){i.delete(l)}function r(l,c,u){i.get(l)[c]=u}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function _x(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Tu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Au(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function l(m,x,_,y,S,v){let p=i[e];return p===void 0?(p={id:m.id,object:m,geometry:x,material:_,groupOrder:y,renderOrder:m.renderOrder,z:S,group:v},i[e]=p):(p.id=m.id,p.object=m,p.geometry=x,p.material=_,p.groupOrder=y,p.renderOrder=m.renderOrder,p.z=S,p.group=v),e++,p}function c(m,x,_,y,S,v){let p=l(m,x,_,y,S,v);_.transmission>0?n.push(p):_.transparent===!0?r.push(p):t.push(p)}function u(m,x,_,y,S,v){let p=l(m,x,_,y,S,v);_.transmission>0?n.unshift(p):_.transparent===!0?r.unshift(p):t.unshift(p)}function h(m,x){t.length>1&&t.sort(m||_x),n.length>1&&n.sort(x||Tu),r.length>1&&r.sort(x||Tu)}function f(){for(let m=e,x=i.length;m<x;m++){let _=i[m];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:c,unshift:u,finish:f,sort:h}}function vx(){let i=new WeakMap;function e(n,r){let s=i.get(n),l;return s===void 0?(l=new Au,i.set(n,[l])):r>=s.length?(l=new Au,s.push(l)):l=s[r],l}function t(){i=new WeakMap}return{get:e,dispose:t}}function yx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new yt};break;case"SpotLight":t={position:new G,direction:new G,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new yt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":t={color:new yt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function bx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Mx=0;function Sx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function wx(i){let e=new yx,t=bx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new G);let r=new G,s=new Jt,l=new Jt;function c(h){let f=0,m=0,x=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let _=0,y=0,S=0,v=0,p=0,D=0,C=0,F=0,O=0,I=0,V=0;h.sort(Sx);for(let A=0,T=h.length;A<T;A++){let z=h[A],H=z.color,W=z.intensity,ee=z.distance,Z=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)f+=H.r*W,m+=H.g*W,x+=H.b*W;else if(z.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(z.sh.coefficients[Q],W);V++}else if(z.isDirectionalLight){let Q=e.get(z);if(Q.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let ce=z.shadow,re=t.get(z);re.shadowIntensity=ce.intensity,re.shadowBias=ce.bias,re.shadowNormalBias=ce.normalBias,re.shadowRadius=ce.radius,re.shadowMapSize=ce.mapSize,n.directionalShadow[_]=re,n.directionalShadowMap[_]=Z,n.directionalShadowMatrix[_]=z.shadow.matrix,D++}n.directional[_]=Q,_++}else if(z.isSpotLight){let Q=e.get(z);Q.position.setFromMatrixPosition(z.matrixWorld),Q.color.copy(H).multiplyScalar(W),Q.distance=ee,Q.coneCos=Math.cos(z.angle),Q.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),Q.decay=z.decay,n.spot[S]=Q;let ce=z.shadow;if(z.map&&(n.spotLightMap[O]=z.map,O++,ce.updateMatrices(z),z.castShadow&&I++),n.spotLightMatrix[S]=ce.matrix,z.castShadow){let re=t.get(z);re.shadowIntensity=ce.intensity,re.shadowBias=ce.bias,re.shadowNormalBias=ce.normalBias,re.shadowRadius=ce.radius,re.shadowMapSize=ce.mapSize,n.spotShadow[S]=re,n.spotShadowMap[S]=Z,F++}S++}else if(z.isRectAreaLight){let Q=e.get(z);Q.color.copy(H).multiplyScalar(W),Q.halfWidth.set(z.width*.5,0,0),Q.halfHeight.set(0,z.height*.5,0),n.rectArea[v]=Q,v++}else if(z.isPointLight){let Q=e.get(z);if(Q.color.copy(z.color).multiplyScalar(z.intensity),Q.distance=z.distance,Q.decay=z.decay,z.castShadow){let ce=z.shadow,re=t.get(z);re.shadowIntensity=ce.intensity,re.shadowBias=ce.bias,re.shadowNormalBias=ce.normalBias,re.shadowRadius=ce.radius,re.shadowMapSize=ce.mapSize,re.shadowCameraNear=ce.camera.near,re.shadowCameraFar=ce.camera.far,n.pointShadow[y]=re,n.pointShadowMap[y]=Z,n.pointShadowMatrix[y]=z.shadow.matrix,C++}n.point[y]=Q,y++}else if(z.isHemisphereLight){let Q=e.get(z);Q.skyColor.copy(z.color).multiplyScalar(W),Q.groundColor.copy(z.groundColor).multiplyScalar(W),n.hemi[p]=Q,p++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=m,n.ambient[2]=x;let j=n.hash;(j.directionalLength!==_||j.pointLength!==y||j.spotLength!==S||j.rectAreaLength!==v||j.hemiLength!==p||j.numDirectionalShadows!==D||j.numPointShadows!==C||j.numSpotShadows!==F||j.numSpotMaps!==O||j.numLightProbes!==V)&&(n.directional.length=_,n.spot.length=S,n.rectArea.length=v,n.point.length=y,n.hemi.length=p,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.pointShadow.length=C,n.pointShadowMap.length=C,n.spotShadow.length=F,n.spotShadowMap.length=F,n.directionalShadowMatrix.length=D,n.pointShadowMatrix.length=C,n.spotLightMatrix.length=F+O-I,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=V,j.directionalLength=_,j.pointLength=y,j.spotLength=S,j.rectAreaLength=v,j.hemiLength=p,j.numDirectionalShadows=D,j.numPointShadows=C,j.numSpotShadows=F,j.numSpotMaps=O,j.numLightProbes=V,n.version=Mx++)}function u(h,f){let m=0,x=0,_=0,y=0,S=0,v=f.matrixWorldInverse;for(let p=0,D=h.length;p<D;p++){let C=h[p];if(C.isDirectionalLight){let F=n.directional[m];F.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),F.direction.sub(r),F.direction.transformDirection(v),m++}else if(C.isSpotLight){let F=n.spot[_];F.position.setFromMatrixPosition(C.matrixWorld),F.position.applyMatrix4(v),F.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),F.direction.sub(r),F.direction.transformDirection(v),_++}else if(C.isRectAreaLight){let F=n.rectArea[y];F.position.setFromMatrixPosition(C.matrixWorld),F.position.applyMatrix4(v),l.identity(),s.copy(C.matrixWorld),s.premultiply(v),l.extractRotation(s),F.halfWidth.set(C.width*.5,0,0),F.halfHeight.set(0,C.height*.5,0),F.halfWidth.applyMatrix4(l),F.halfHeight.applyMatrix4(l),y++}else if(C.isPointLight){let F=n.point[x];F.position.setFromMatrixPosition(C.matrixWorld),F.position.applyMatrix4(v),x++}else if(C.isHemisphereLight){let F=n.hemi[S];F.direction.setFromMatrixPosition(C.matrixWorld),F.direction.transformDirection(v),S++}}}return{setup:c,setupView:u,state:n}}function Cu(i){let e=new wx(i),t=[],n=[];function r(f){h.camera=f,t.length=0,n.length=0}function s(f){t.push(f)}function l(f){n.push(f)}function c(){e.setup(t)}function u(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:h,setupLights:c,setupLightsView:u,pushLight:s,pushShadow:l}}function Ex(i){let e=new WeakMap;function t(r,s=0){let l=e.get(r),c;return l===void 0?(c=new Cu(i),e.set(r,[c])):s>=l.length?(c=new Cu(i),l.push(c)):c=l[s],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var Tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ax=`uniform sampler2D shadow_pass;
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
}`;function Cx(i,e,t){let n=new Wr,r=new pt,s=new pt,l=new Kt,c=new Wa({depthPacking:Yh}),u=new Xa,h={},f=t.maxTextureSize,m={[Mi]:Sn,[Sn]:Mi,[Rn]:Rn},x=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Tx,fragmentShader:Ax}),_=x.clone();_.defines.HORIZONTAL_PASS=1;let y=new nn;y.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new pn(y,x),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gl;let p=this.type;this.render=function(I,V,j){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||I.length===0)return;let A=i.getRenderTarget(),T=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),H=i.state;H.setBlending(oi),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let W=p!==ai&&this.type===ai,ee=p===ai&&this.type!==ai;for(let Z=0,Q=I.length;Z<Q;Z++){let ce=I[Z],re=ce.shadow;if(re===void 0){ht("WebGLShadowMap:",ce,"has no shadow.");continue}if(re.autoUpdate===!1&&re.needsUpdate===!1)continue;r.copy(re.mapSize);let ve=re.getFrameExtents();if(r.multiply(ve),s.copy(re.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/ve.x),r.x=s.x*ve.x,re.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/ve.y),r.y=s.y*ve.y,re.mapSize.y=s.y)),re.map===null||W===!0||ee===!0){let Je=this.type!==ai?{minFilter:Tn,magFilter:Tn}:{};re.map!==null&&re.map.dispose(),re.map=new si(r.x,r.y,Je),re.map.texture.name=ce.name+".shadowMap",re.camera.updateProjectionMatrix()}i.setRenderTarget(re.map),i.clear();let ye=re.getViewportCount();for(let Je=0;Je<ye;Je++){let gt=re.getViewport(Je);l.set(s.x*gt.x,s.y*gt.y,s.x*gt.z,s.y*gt.w),H.viewport(l),re.updateMatrices(ce,Je),n=re.getFrustum(),F(V,j,re.camera,ce,this.type)}re.isPointLightShadow!==!0&&this.type===ai&&D(re,j),re.needsUpdate=!1}p=this.type,v.needsUpdate=!1,i.setRenderTarget(A,T,z)};function D(I,V){let j=e.update(S);x.defines.VSM_SAMPLES!==I.blurSamples&&(x.defines.VSM_SAMPLES=I.blurSamples,_.defines.VSM_SAMPLES=I.blurSamples,x.needsUpdate=!0,_.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new si(r.x,r.y)),x.uniforms.shadow_pass.value=I.map.texture,x.uniforms.resolution.value=I.mapSize,x.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(V,null,j,x,S,null),_.uniforms.shadow_pass.value=I.mapPass.texture,_.uniforms.resolution.value=I.mapSize,_.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(V,null,j,_,S,null)}function C(I,V,j,A){let T=null,z=j.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(z!==void 0)T=z;else if(T=j.isPointLight===!0?u:c,i.localClippingEnabled&&V.clipShadows===!0&&Array.isArray(V.clippingPlanes)&&V.clippingPlanes.length!==0||V.displacementMap&&V.displacementScale!==0||V.alphaMap&&V.alphaTest>0||V.map&&V.alphaTest>0||V.alphaToCoverage===!0){let H=T.uuid,W=V.uuid,ee=h[H];ee===void 0&&(ee={},h[H]=ee);let Z=ee[W];Z===void 0&&(Z=T.clone(),ee[W]=Z,V.addEventListener("dispose",O)),T=Z}if(T.visible=V.visible,T.wireframe=V.wireframe,A===ai?T.side=V.shadowSide!==null?V.shadowSide:V.side:T.side=V.shadowSide!==null?V.shadowSide:m[V.side],T.alphaMap=V.alphaMap,T.alphaTest=V.alphaToCoverage===!0?.5:V.alphaTest,T.map=V.map,T.clipShadows=V.clipShadows,T.clippingPlanes=V.clippingPlanes,T.clipIntersection=V.clipIntersection,T.displacementMap=V.displacementMap,T.displacementScale=V.displacementScale,T.displacementBias=V.displacementBias,T.wireframeLinewidth=V.wireframeLinewidth,T.linewidth=V.linewidth,j.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let H=i.properties.get(T);H.light=j}return T}function F(I,V,j,A,T){if(I.visible===!1)return;if(I.layers.test(V.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&T===ai)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,I.matrixWorld);let W=e.update(I),ee=I.material;if(Array.isArray(ee)){let Z=W.groups;for(let Q=0,ce=Z.length;Q<ce;Q++){let re=Z[Q],ve=ee[re.materialIndex];if(ve&&ve.visible){let ye=C(I,ve,A,T);I.onBeforeShadow(i,I,V,j,W,ye,re),i.renderBufferDirect(j,null,W,ye,I,re),I.onAfterShadow(i,I,V,j,W,ye,re)}}}else if(ee.visible){let Z=C(I,ee,A,T);I.onBeforeShadow(i,I,V,j,W,Z,null),i.renderBufferDirect(j,null,W,Z,I,null),I.onAfterShadow(i,I,V,j,W,Z,null)}}let H=I.children;for(let W=0,ee=H.length;W<ee;W++)F(H[W],V,j,A,T)}function O(I){I.target.removeEventListener("dispose",O);for(let j in h){let A=h[j],T=I.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}var Rx={[io]:ro,[so]:lo,[ao]:co,[er]:oo,[ro]:io,[lo]:so,[co]:ao,[oo]:er};function Px(i,e){function t(){let B=!1,Ce=new Kt,we=null,Ee=new Kt(0,0,0,0);return{setMask:function(_e){we!==_e&&!B&&(i.colorMask(_e,_e,_e,_e),we=_e)},setLocked:function(_e){B=_e},setClear:function(_e,le,We,lt,Bt){Bt===!0&&(_e*=lt,le*=lt,We*=lt),Ce.set(_e,le,We,lt),Ee.equals(Ce)===!1&&(i.clearColor(_e,le,We,lt),Ee.copy(Ce))},reset:function(){B=!1,we=null,Ee.set(-1,0,0,0)}}}function n(){let B=!1,Ce=!1,we=null,Ee=null,_e=null;return{setReversed:function(le){if(Ce!==le){let We=e.get("EXT_clip_control");le?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),Ce=le;let lt=_e;_e=null,this.setClear(lt)}},getReversed:function(){return Ce},setTest:function(le){le?ue(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(le){we!==le&&!B&&(i.depthMask(le),we=le)},setFunc:function(le){if(Ce&&(le=Rx[le]),Ee!==le){switch(le){case io:i.depthFunc(i.NEVER);break;case ro:i.depthFunc(i.ALWAYS);break;case so:i.depthFunc(i.LESS);break;case er:i.depthFunc(i.LEQUAL);break;case ao:i.depthFunc(i.EQUAL);break;case oo:i.depthFunc(i.GEQUAL);break;case lo:i.depthFunc(i.GREATER);break;case co:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=le}},setLocked:function(le){B=le},setClear:function(le){_e!==le&&(Ce&&(le=1-le),i.clearDepth(le),_e=le)},reset:function(){B=!1,we=null,Ee=null,_e=null,Ce=!1}}}function r(){let B=!1,Ce=null,we=null,Ee=null,_e=null,le=null,We=null,lt=null,Bt=null;return{setTest:function(ke){B||(ke?ue(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(ke){Ce!==ke&&!B&&(i.stencilMask(ke),Ce=ke)},setFunc:function(ke,wn,hn){(we!==ke||Ee!==wn||_e!==hn)&&(i.stencilFunc(ke,wn,hn),we=ke,Ee=wn,_e=hn)},setOp:function(ke,wn,hn){(le!==ke||We!==wn||lt!==hn)&&(i.stencilOp(ke,wn,hn),le=ke,We=wn,lt=hn)},setLocked:function(ke){B=ke},setClear:function(ke){Bt!==ke&&(i.clearStencil(ke),Bt=ke)},reset:function(){B=!1,Ce=null,we=null,Ee=null,_e=null,le=null,We=null,lt=null,Bt=null}}}let s=new t,l=new n,c=new r,u=new WeakMap,h=new WeakMap,f={},m={},x=new WeakMap,_=[],y=null,S=!1,v=null,p=null,D=null,C=null,F=null,O=null,I=null,V=new yt(0,0,0),j=0,A=!1,T=null,z=null,H=null,W=null,ee=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,ce=0,re=i.getParameter(i.VERSION);re.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(re)[1]),Q=ce>=1):re.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),Q=ce>=2);let ve=null,ye={},Je=i.getParameter(i.SCISSOR_BOX),gt=i.getParameter(i.VIEWPORT),Ct=new Kt().fromArray(Je),Dt=new Kt().fromArray(gt);function Lt(B,Ce,we,Ee){let _e=new Uint8Array(4),le=i.createTexture();i.bindTexture(B,le),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<we;We++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(Ce,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(Ce+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return le}let se={};se[i.TEXTURE_2D]=Lt(i.TEXTURE_2D,i.TEXTURE_2D,1),se[i.TEXTURE_CUBE_MAP]=Lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[i.TEXTURE_2D_ARRAY]=Lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),se[i.TEXTURE_3D]=Lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ue(i.DEPTH_TEST),l.setFunc(er),Ve(!1),dt(Hl),ue(i.CULL_FACE),Ke(oi);function ue(B){f[B]!==!0&&(i.enable(B),f[B]=!0)}function Pe(B){f[B]!==!1&&(i.disable(B),f[B]=!1)}function ot(B,Ce){return m[B]!==Ce?(i.bindFramebuffer(B,Ce),m[B]=Ce,B===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=Ce),B===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=Ce),!0):!1}function He(B,Ce){let we=_,Ee=!1;if(B){we=x.get(Ce),we===void 0&&(we=[],x.set(Ce,we));let _e=B.textures;if(we.length!==_e.length||we[0]!==i.COLOR_ATTACHMENT0){for(let le=0,We=_e.length;le<We;le++)we[le]=i.COLOR_ATTACHMENT0+le;we.length=_e.length,Ee=!0}}else we[0]!==i.BACK&&(we[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(we)}function ut(B){return y!==B?(i.useProgram(B),y=B,!0):!1}let Ft={[Oi]:i.FUNC_ADD,[vh]:i.FUNC_SUBTRACT,[yh]:i.FUNC_REVERSE_SUBTRACT};Ft[bh]=i.MIN,Ft[Mh]=i.MAX;let ft={[Sh]:i.ZERO,[wh]:i.ONE,[Eh]:i.SRC_COLOR,[Ra]:i.SRC_ALPHA,[Ih]:i.SRC_ALPHA_SATURATE,[Rh]:i.DST_COLOR,[Ah]:i.DST_ALPHA,[Th]:i.ONE_MINUS_SRC_COLOR,[Pa]:i.ONE_MINUS_SRC_ALPHA,[Ph]:i.ONE_MINUS_DST_COLOR,[Ch]:i.ONE_MINUS_DST_ALPHA,[Dh]:i.CONSTANT_COLOR,[Lh]:i.ONE_MINUS_CONSTANT_COLOR,[Fh]:i.CONSTANT_ALPHA,[Uh]:i.ONE_MINUS_CONSTANT_ALPHA};function Ke(B,Ce,we,Ee,_e,le,We,lt,Bt,ke){if(B===oi){S===!0&&(Pe(i.BLEND),S=!1);return}if(S===!1&&(ue(i.BLEND),S=!0),B!==_h){if(B!==v||ke!==A){if((p!==Oi||F!==Oi)&&(i.blendEquation(i.FUNC_ADD),p=Oi,F=Oi),ke)switch(B){case Qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wl:i.blendFunc(i.ONE,i.ONE);break;case Xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ql:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Tt("WebGLState: Invalid blending: ",B);break}else switch(B){case Qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xl:Tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ql:Tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Tt("WebGLState: Invalid blending: ",B);break}D=null,C=null,O=null,I=null,V.set(0,0,0),j=0,v=B,A=ke}return}_e=_e||Ce,le=le||we,We=We||Ee,(Ce!==p||_e!==F)&&(i.blendEquationSeparate(Ft[Ce],Ft[_e]),p=Ce,F=_e),(we!==D||Ee!==C||le!==O||We!==I)&&(i.blendFuncSeparate(ft[we],ft[Ee],ft[le],ft[We]),D=we,C=Ee,O=le,I=We),(lt.equals(V)===!1||Bt!==j)&&(i.blendColor(lt.r,lt.g,lt.b,Bt),V.copy(lt),j=Bt),v=B,A=!1}function N(B,Ce){B.side===Rn?Pe(i.CULL_FACE):ue(i.CULL_FACE);let we=B.side===Sn;Ce&&(we=!we),Ve(we),B.blending===Qi&&B.transparent===!1?Ke(oi):Ke(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),l.setFunc(B.depthFunc),l.setTest(B.depthTest),l.setMask(B.depthWrite),s.setMask(B.colorWrite);let Ee=B.stencilWrite;c.setTest(Ee),Ee&&(c.setMask(B.stencilWriteMask),c.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),c.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),De(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(B){T!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),T=B)}function dt(B){B!==mh?(ue(i.CULL_FACE),B!==z&&(B===Hl?i.cullFace(i.BACK):B===gh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),z=B}function bt(B){B!==H&&(Q&&i.lineWidth(B),H=B)}function De(B,Ce,we){B?(ue(i.POLYGON_OFFSET_FILL),(W!==Ce||ee!==we)&&(i.polygonOffset(Ce,we),W=Ce,ee=we)):Pe(i.POLYGON_OFFSET_FILL)}function St(B){B?ue(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function Xe(B){B===void 0&&(B=i.TEXTURE0+Z-1),ve!==B&&(i.activeTexture(B),ve=B)}function tt(B,Ce,we){we===void 0&&(ve===null?we=i.TEXTURE0+Z-1:we=ve);let Ee=ye[we];Ee===void 0&&(Ee={type:void 0,texture:void 0},ye[we]=Ee),(Ee.type!==B||Ee.texture!==Ce)&&(ve!==we&&(i.activeTexture(we),ve=we),i.bindTexture(B,Ce||se[B]),Ee.type=B,Ee.texture=Ce)}function P(){let B=ye[ve];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(B){B("WebGLState:",B)}}function J(){try{i.compressedTexImage3D(...arguments)}catch(B){B("WebGLState:",B)}}function he(){try{i.texSubImage2D(...arguments)}catch(B){B("WebGLState:",B)}}function fe(){try{i.texSubImage3D(...arguments)}catch(B){B("WebGLState:",B)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(B){B("WebGLState:",B)}}function Le(){try{i.compressedTexSubImage3D(...arguments)}catch(B){B("WebGLState:",B)}}function Ie(){try{i.texStorage2D(...arguments)}catch(B){B("WebGLState:",B)}}function et(){try{i.texStorage3D(...arguments)}catch(B){B("WebGLState:",B)}}function Ze(){try{i.texImage2D(...arguments)}catch(B){B("WebGLState:",B)}}function ae(){try{i.texImage3D(...arguments)}catch(B){B("WebGLState:",B)}}function Se(B){Ct.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Ct.copy(B))}function rt(B){Dt.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Dt.copy(B))}function $e(B,Ce){let we=h.get(Ce);we===void 0&&(we=new WeakMap,h.set(Ce,we));let Ee=we.get(B);Ee===void 0&&(Ee=i.getUniformBlockIndex(Ce,B.name),we.set(B,Ee))}function ze(B,Ce){let Ee=h.get(Ce).get(B);u.get(Ce)!==Ee&&(i.uniformBlockBinding(Ce,Ee,B.__bindingPointIndex),u.set(Ce,Ee))}function nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),l.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},ve=null,ye={},m={},x=new WeakMap,_=[],y=null,S=!1,v=null,p=null,D=null,C=null,F=null,O=null,I=null,V=new yt(0,0,0),j=0,A=!1,T=null,z=null,H=null,W=null,ee=null,Ct.set(0,0,i.canvas.width,i.canvas.height),Dt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),l.reset(),c.reset()}return{buffers:{color:s,depth:l,stencil:c},enable:ue,disable:Pe,bindFramebuffer:ot,drawBuffers:He,useProgram:ut,setBlending:Ke,setMaterial:N,setFlipSided:Ve,setCullFace:dt,setLineWidth:bt,setPolygonOffset:De,setScissorTest:St,activeTexture:Xe,bindTexture:tt,unbindTexture:P,compressedTexImage2D:w,compressedTexImage3D:J,texImage2D:Ze,texImage3D:ae,updateUBOMapping:$e,uniformBlockBinding:ze,texStorage2D:Ie,texStorage3D:et,texSubImage2D:he,texSubImage3D:fe,compressedTexSubImage2D:K,compressedTexSubImage3D:Le,scissor:Se,viewport:rt,reset:nt}}function Ix(i,e,t,n,r,s,l){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new pt,f=new WeakMap,m,x=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(P,w){return _?new OffscreenCanvas(P,w):xs("canvas")}function S(P,w,J){let he=1,fe=tt(P);if((fe.width>J||fe.height>J)&&(he=J/Math.max(fe.width,fe.height)),he<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let K=Math.floor(he*fe.width),Le=Math.floor(he*fe.height);m===void 0&&(m=y(K,Le));let Ie=w?y(K,Le):m;return Ie.width=K,Ie.height=Le,Ie.getContext("2d").drawImage(P,0,0,K,Le),ht("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+K+"x"+Le+")."),Ie}else return"data"in P&&ht("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),P;return P}function v(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function D(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(P,w,J,he,fe=!1){if(P!==null){if(i[P]!==void 0)return i[P];ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let K=w;if(w===i.RED&&(J===i.FLOAT&&(K=i.R32F),J===i.HALF_FLOAT&&(K=i.R16F),J===i.UNSIGNED_BYTE&&(K=i.R8)),w===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(K=i.R8UI),J===i.UNSIGNED_SHORT&&(K=i.R16UI),J===i.UNSIGNED_INT&&(K=i.R32UI),J===i.BYTE&&(K=i.R8I),J===i.SHORT&&(K=i.R16I),J===i.INT&&(K=i.R32I)),w===i.RG&&(J===i.FLOAT&&(K=i.RG32F),J===i.HALF_FLOAT&&(K=i.RG16F),J===i.UNSIGNED_BYTE&&(K=i.RG8)),w===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(K=i.RG8UI),J===i.UNSIGNED_SHORT&&(K=i.RG16UI),J===i.UNSIGNED_INT&&(K=i.RG32UI),J===i.BYTE&&(K=i.RG8I),J===i.SHORT&&(K=i.RG16I),J===i.INT&&(K=i.RG32I)),w===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(K=i.RGB8UI),J===i.UNSIGNED_SHORT&&(K=i.RGB16UI),J===i.UNSIGNED_INT&&(K=i.RGB32UI),J===i.BYTE&&(K=i.RGB8I),J===i.SHORT&&(K=i.RGB16I),J===i.INT&&(K=i.RGB32I)),w===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),J===i.UNSIGNED_INT&&(K=i.RGBA32UI),J===i.BYTE&&(K=i.RGBA8I),J===i.SHORT&&(K=i.RGBA16I),J===i.INT&&(K=i.RGBA32I)),w===i.RGB&&(J===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),w===i.RGBA){let Le=fe?ms:Ot.getTransfer(he);J===i.FLOAT&&(K=i.RGBA32F),J===i.HALF_FLOAT&&(K=i.RGBA16F),J===i.UNSIGNED_BYTE&&(K=Le===kt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function F(P,w){let J;return P?w===null||w===Xi||w===$r?J=i.DEPTH24_STENCIL8:w===li?J=i.DEPTH32F_STENCIL8:w===Zr&&(J=i.DEPTH24_STENCIL8,ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Xi||w===$r?J=i.DEPTH_COMPONENT24:w===li?J=i.DEPTH_COMPONENT32F:w===Zr&&(J=i.DEPTH_COMPONENT16),J}function O(P,w){return v(P)===!0||P.isFramebufferTexture&&P.minFilter!==Tn&&P.minFilter!==Nn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function I(P){let w=P.target;w.removeEventListener("dispose",I),j(w),w.isVideoTexture&&f.delete(w)}function V(P){let w=P.target;w.removeEventListener("dispose",V),T(w)}function j(P){let w=n.get(P);if(w.__webglInit===void 0)return;let J=P.source,he=x.get(J);if(he){let fe=he[w.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&A(P),Object.keys(he).length===0&&x.delete(J)}n.remove(P)}function A(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let J=P.source,he=x.get(J);delete he[w.__cacheKey],l.memory.textures--}function T(P){let w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(w.__webglFramebuffer[he]))for(let fe=0;fe<w.__webglFramebuffer[he].length;fe++)i.deleteFramebuffer(w.__webglFramebuffer[he][fe]);else i.deleteFramebuffer(w.__webglFramebuffer[he]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[he])}else{if(Array.isArray(w.__webglFramebuffer))for(let he=0;he<w.__webglFramebuffer.length;he++)i.deleteFramebuffer(w.__webglFramebuffer[he]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let he=0;he<w.__webglColorRenderbuffer.length;he++)w.__webglColorRenderbuffer[he]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[he]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let J=P.textures;for(let he=0,fe=J.length;he<fe;he++){let K=n.get(J[he]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),l.memory.textures--),n.remove(J[he])}n.remove(P)}let z=0;function H(){z=0}function W(){let P=z;return P>=r.maxTextures&&ht("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),z+=1,P}function ee(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function Z(P,w){let J=n.get(P);if(P.isVideoTexture&&St(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&J.__version!==P.version){let he=P.image;if(he===null)ht("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)ht("WebGLRenderer: Texture marked for update but image is incomplete");else{se(J,P,w);return}}else P.isExternalTexture&&(J.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+w)}function Q(P,w){let J=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){se(J,P,w);return}else P.isExternalTexture&&(J.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+w)}function ce(P,w){let J=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){se(J,P,w);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+w)}function re(P,w){let J=n.get(P);if(P.version>0&&J.__version!==P.version){ue(J,P,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+w)}let ve={[Ia]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[Da]:i.MIRRORED_REPEAT},ye={[Tn]:i.NEAREST,[Xh]:i.NEAREST_MIPMAP_NEAREST,[Bs]:i.NEAREST_MIPMAP_LINEAR,[Nn]:i.LINEAR,[fo]:i.LINEAR_MIPMAP_NEAREST,[Wi]:i.LINEAR_MIPMAP_LINEAR},Je={[$h]:i.NEVER,[tu]:i.ALWAYS,[Jh]:i.LESS,[ic]:i.LEQUAL,[Kh]:i.EQUAL,[eu]:i.GEQUAL,[jh]:i.GREATER,[Qh]:i.NOTEQUAL};function gt(P,w){if(w.type===li&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Nn||w.magFilter===fo||w.magFilter===Bs||w.magFilter===Wi||w.minFilter===Nn||w.minFilter===fo||w.minFilter===Bs||w.minFilter===Wi)&&ht("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ve[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ve[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ve[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ye[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ye[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Je[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Tn||w.minFilter!==Bs&&w.minFilter!==Wi||w.type===li&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ct(P,w){let J=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",I));let he=w.source,fe=x.get(he);fe===void 0&&(fe={},x.set(he,fe));let K=ee(w);if(K!==P.__cacheKey){fe[K]===void 0&&(fe[K]={texture:i.createTexture(),usedTimes:0},l.memory.textures++,J=!0),fe[K].usedTimes++;let Le=fe[P.__cacheKey];Le!==void 0&&(fe[P.__cacheKey].usedTimes--,Le.usedTimes===0&&A(w)),P.__cacheKey=K,P.__webglTexture=fe[K].texture}return J}function Dt(P,w,J){return Math.floor(Math.floor(P/J)/w)}function Lt(P,w,J,he){let K=P.updateRanges;if(K.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,J,he,w.data);else{K.sort((ae,Se)=>ae.start-Se.start);let Le=0;for(let ae=1;ae<K.length;ae++){let Se=K[Le],rt=K[ae],$e=Se.start+Se.count,ze=Dt(rt.start,w.width,4),nt=Dt(Se.start,w.width,4);rt.start<=$e+1&&ze===nt&&Dt(rt.start+rt.count-1,w.width,4)===ze?Se.count=Math.max(Se.count,rt.start+rt.count-Se.start):(++Le,K[Le]=rt)}K.length=Le+1;let Ie=i.getParameter(i.UNPACK_ROW_LENGTH),et=i.getParameter(i.UNPACK_SKIP_PIXELS),Ze=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let ae=0,Se=K.length;ae<Se;ae++){let rt=K[ae],$e=Math.floor(rt.start/4),ze=Math.ceil(rt.count/4),nt=$e%w.width,B=Math.floor($e/w.width),Ce=ze,we=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,nt,B,Ce,we,J,he,w.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Ie),i.pixelStorei(i.UNPACK_SKIP_PIXELS,et),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ze)}}function se(P,w,J){let he=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(he=i.TEXTURE_3D);let fe=Ct(P,w),K=w.source;t.bindTexture(he,P.__webglTexture,i.TEXTURE0+J);let Le=n.get(K);if(K.version!==Le.__version||fe===!0){t.activeTexture(i.TEXTURE0+J);let Ie=Ot.getPrimaries(Ot.workingColorSpace),et=w.colorSpace===Ti?null:Ot.getPrimaries(w.colorSpace),Ze=w.colorSpace===Ti||Ie===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let ae=S(w.image,!1,r.maxTextureSize);ae=Xe(w,ae);let Se=s.convert(w.format,w.colorSpace),rt=s.convert(w.type),$e=C(w.internalFormat,Se,rt,w.colorSpace,w.isVideoTexture);gt(he,w);let ze,nt=w.mipmaps,B=w.isVideoTexture!==!0,Ce=Le.__version===void 0||fe===!0,we=K.dataReady,Ee=O(w,ae);if(w.isDepthTexture)$e=F(w.format===Jr,w.type),Ce&&(B?t.texStorage2D(i.TEXTURE_2D,1,$e,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,$e,ae.width,ae.height,0,Se,rt,null));else if(w.isDataTexture)if(nt.length>0){B&&Ce&&t.texStorage2D(i.TEXTURE_2D,Ee,$e,nt[0].width,nt[0].height);for(let _e=0,le=nt.length;_e<le;_e++)ze=nt[_e],B?we&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,ze.width,ze.height,Se,rt,ze.data):t.texImage2D(i.TEXTURE_2D,_e,$e,ze.width,ze.height,0,Se,rt,ze.data);w.generateMipmaps=!1}else B?(Ce&&t.texStorage2D(i.TEXTURE_2D,Ee,$e,ae.width,ae.height),we&&Lt(w,ae,Se,rt)):t.texImage2D(i.TEXTURE_2D,0,$e,ae.width,ae.height,0,Se,rt,ae.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){B&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,$e,nt[0].width,nt[0].height,ae.depth);for(let _e=0,le=nt.length;_e<le;_e++)if(ze=nt[_e],w.format!==Gn)if(Se!==null)if(B){if(we)if(w.layerUpdates.size>0){let We=uc(ze.width,ze.height,w.format,w.type);for(let lt of w.layerUpdates){let Bt=ze.data.subarray(lt*We/ze.data.BYTES_PER_ELEMENT,(lt+1)*We/ze.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,lt,ze.width,ze.height,1,Se,Bt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,ze.width,ze.height,ae.depth,Se,ze.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,$e,ze.width,ze.height,ae.depth,0,ze.data,0,0);else ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?we&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,ze.width,ze.height,ae.depth,Se,rt,ze.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,$e,ze.width,ze.height,ae.depth,0,Se,rt,ze.data)}else{B&&Ce&&t.texStorage2D(i.TEXTURE_2D,Ee,$e,nt[0].width,nt[0].height);for(let _e=0,le=nt.length;_e<le;_e++)ze=nt[_e],w.format!==Gn?Se!==null?B?we&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,ze.width,ze.height,Se,ze.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,$e,ze.width,ze.height,0,ze.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?we&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,ze.width,ze.height,Se,rt,ze.data):t.texImage2D(i.TEXTURE_2D,_e,$e,ze.width,ze.height,0,Se,rt,ze.data)}else if(w.isDataArrayTexture)if(B){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,$e,ae.width,ae.height,ae.depth),we)if(w.layerUpdates.size>0){let _e=uc(ae.width,ae.height,w.format,w.type);for(let le of w.layerUpdates){let We=ae.data.subarray(le*_e/ae.data.BYTES_PER_ELEMENT,(le+1)*_e/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,ae.width,ae.height,1,Se,rt,We)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Se,rt,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,$e,ae.width,ae.height,ae.depth,0,Se,rt,ae.data);else if(w.isData3DTexture)B?(Ce&&t.texStorage3D(i.TEXTURE_3D,Ee,$e,ae.width,ae.height,ae.depth),we&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Se,rt,ae.data)):t.texImage3D(i.TEXTURE_3D,0,$e,ae.width,ae.height,ae.depth,0,Se,rt,ae.data);else if(w.isFramebufferTexture){if(Ce)if(B)t.texStorage2D(i.TEXTURE_2D,Ee,$e,ae.width,ae.height);else{let _e=ae.width,le=ae.height;for(let We=0;We<Ee;We++)t.texImage2D(i.TEXTURE_2D,We,$e,_e,le,0,Se,rt,null),_e>>=1,le>>=1}}else if(nt.length>0){if(B&&Ce){let _e=tt(nt[0]);t.texStorage2D(i.TEXTURE_2D,Ee,$e,_e.width,_e.height)}for(let _e=0,le=nt.length;_e<le;_e++)ze=nt[_e],B?we&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Se,rt,ze):t.texImage2D(i.TEXTURE_2D,_e,$e,Se,rt,ze);w.generateMipmaps=!1}else if(B){if(Ce){let _e=tt(ae);t.texStorage2D(i.TEXTURE_2D,Ee,$e,_e.width,_e.height)}we&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,rt,ae)}else t.texImage2D(i.TEXTURE_2D,0,$e,Se,rt,ae);v(w)&&p(he),Le.__version=K.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ue(P,w,J){if(w.image.length!==6)return;let he=Ct(P,w),fe=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+J);let K=n.get(fe);if(fe.version!==K.__version||he===!0){t.activeTexture(i.TEXTURE0+J);let Le=Ot.getPrimaries(Ot.workingColorSpace),Ie=w.colorSpace===Ti?null:Ot.getPrimaries(w.colorSpace),et=w.colorSpace===Ti||Le===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let Ze=w.isCompressedTexture||w.image[0].isCompressedTexture,ae=w.image[0]&&w.image[0].isDataTexture,Se=[];for(let le=0;le<6;le++)!Ze&&!ae?Se[le]=S(w.image[le],!0,r.maxCubemapSize):Se[le]=ae?w.image[le].image:w.image[le],Se[le]=Xe(w,Se[le]);let rt=Se[0],$e=s.convert(w.format,w.colorSpace),ze=s.convert(w.type),nt=C(w.internalFormat,$e,ze,w.colorSpace),B=w.isVideoTexture!==!0,Ce=K.__version===void 0||he===!0,we=fe.dataReady,Ee=O(w,rt);gt(i.TEXTURE_CUBE_MAP,w);let _e;if(Ze){B&&Ce&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,nt,rt.width,rt.height);for(let le=0;le<6;le++){_e=Se[le].mipmaps;for(let We=0;We<_e.length;We++){let lt=_e[We];w.format!==Gn?$e!==null?B?we&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,We,0,0,lt.width,lt.height,$e,lt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,We,nt,lt.width,lt.height,0,lt.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,We,0,0,lt.width,lt.height,$e,ze,lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,We,nt,lt.width,lt.height,0,$e,ze,lt.data)}}}else{if(_e=w.mipmaps,B&&Ce){_e.length>0&&Ee++;let le=tt(Se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,nt,le.width,le.height)}for(let le=0;le<6;le++)if(ae){B?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Se[le].width,Se[le].height,$e,ze,Se[le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,nt,Se[le].width,Se[le].height,0,$e,ze,Se[le].data);for(let We=0;We<_e.length;We++){let Bt=_e[We].image[le].image;B?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,We+1,0,0,Bt.width,Bt.height,$e,ze,Bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,We+1,nt,Bt.width,Bt.height,0,$e,ze,Bt.data)}}else{B?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,$e,ze,Se[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,nt,$e,ze,Se[le]);for(let We=0;We<_e.length;We++){let lt=_e[We];B?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,We+1,0,0,$e,ze,lt.image[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,We+1,nt,$e,ze,lt.image[le])}}}v(w)&&p(i.TEXTURE_CUBE_MAP),K.__version=fe.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Pe(P,w,J,he,fe,K){let Le=s.convert(J.format,J.colorSpace),Ie=s.convert(J.type),et=C(J.internalFormat,Le,Ie,J.colorSpace),Ze=n.get(w),ae=n.get(J);if(ae.__renderTarget=w,!Ze.__hasExternalTextures){let Se=Math.max(1,w.width>>K),rt=Math.max(1,w.height>>K);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,K,et,Se,rt,w.depth,0,Le,Ie,null):t.texImage2D(fe,K,et,Se,rt,0,Le,Ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),De(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,fe,ae.__webglTexture,0,bt(w)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,fe,ae.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(P,w,J){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){let he=w.depthTexture,fe=he&&he.isDepthTexture?he.type:null,K=F(w.stencilBuffer,fe),Le=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=bt(w);De(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie,K,w.width,w.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,K,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,K,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,P)}else{let he=w.textures;for(let fe=0;fe<he.length;fe++){let K=he[fe],Le=s.convert(K.format,K.colorSpace),Ie=s.convert(K.type),et=C(K.internalFormat,Le,Ie,K.colorSpace),Ze=bt(w);J&&De(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,et,w.width,w.height):De(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze,et,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,et,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function He(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let he=n.get(w.depthTexture);he.__renderTarget=w,(!he.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),Z(w.depthTexture,0);let fe=he.__webglTexture,K=bt(w);if(w.depthTexture.format===Nr)De(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0);else if(w.depthTexture.format===Jr)De(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function ut(P){let w=n.get(P),J=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let he=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),he){let fe=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,he.removeEventListener("dispose",fe)};he.addEventListener("dispose",fe),w.__depthDisposeCallback=fe}w.__boundDepthTexture=he}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");let he=P.texture.mipmaps;he&&he.length>0?He(w.__webglFramebuffer[0],P):He(w.__webglFramebuffer,P)}else if(J){w.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[he]),w.__webglDepthbuffer[he]===void 0)w.__webglDepthbuffer[he]=i.createRenderbuffer(),ot(w.__webglDepthbuffer[he],P,!1);else{let fe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,K)}}else{let he=P.texture.mipmaps;if(he&&he.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ot(w.__webglDepthbuffer,P,!1);else{let fe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,K)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(P,w,J){let he=n.get(P);w!==void 0&&Pe(he.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&ut(P)}function ft(P){let w=P.texture,J=n.get(P),he=n.get(w);P.addEventListener("dispose",V);let fe=P.textures,K=P.isWebGLCubeRenderTarget===!0,Le=fe.length>1;if(Le||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=w.version,l.memory.textures++),K){J.__webglFramebuffer=[];for(let Ie=0;Ie<6;Ie++)if(w.mipmaps&&w.mipmaps.length>0){J.__webglFramebuffer[Ie]=[];for(let et=0;et<w.mipmaps.length;et++)J.__webglFramebuffer[Ie][et]=i.createFramebuffer()}else J.__webglFramebuffer[Ie]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){J.__webglFramebuffer=[];for(let Ie=0;Ie<w.mipmaps.length;Ie++)J.__webglFramebuffer[Ie]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Le)for(let Ie=0,et=fe.length;Ie<et;Ie++){let Ze=n.get(fe[Ie]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=i.createTexture(),l.memory.textures++)}if(P.samples>0&&De(P)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Ie=0;Ie<fe.length;Ie++){let et=fe[Ie];J.__webglColorRenderbuffer[Ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[Ie]);let Ze=s.convert(et.format,et.colorSpace),ae=s.convert(et.type),Se=C(et.internalFormat,Ze,ae,et.colorSpace,P.isXRRenderTarget===!0),rt=bt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,Se,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,J.__webglColorRenderbuffer[Ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(J.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),gt(i.TEXTURE_CUBE_MAP,w);for(let Ie=0;Ie<6;Ie++)if(w.mipmaps&&w.mipmaps.length>0)for(let et=0;et<w.mipmaps.length;et++)Pe(J.__webglFramebuffer[Ie][et],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,et);else Pe(J.__webglFramebuffer[Ie],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0);v(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let Ie=0,et=fe.length;Ie<et;Ie++){let Ze=fe[Ie],ae=n.get(Ze),Se=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Se=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,ae.__webglTexture),gt(Se,Ze),Pe(J.__webglFramebuffer,P,Ze,i.COLOR_ATTACHMENT0+Ie,Se,0),v(Ze)&&p(Se)}t.unbindTexture()}else{let Ie=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Ie=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ie,he.__webglTexture),gt(Ie,w),w.mipmaps&&w.mipmaps.length>0)for(let et=0;et<w.mipmaps.length;et++)Pe(J.__webglFramebuffer[et],P,w,i.COLOR_ATTACHMENT0,Ie,et);else Pe(J.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,Ie,0);v(w)&&p(Ie),t.unbindTexture()}P.depthBuffer&&ut(P)}function Ke(P){let w=P.textures;for(let J=0,he=w.length;J<he;J++){let fe=w[J];if(v(fe)){let K=D(P),Le=n.get(fe).__webglTexture;t.bindTexture(K,Le),p(K),t.unbindTexture()}}}let N=[],Ve=[];function dt(P){if(P.samples>0){if(De(P)===!1){let w=P.textures,J=P.width,he=P.height,fe=i.COLOR_BUFFER_BIT,K=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(P),Ie=w.length>1;if(Ie)for(let Ze=0;Ze<w.length;Ze++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ze,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ze,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer);let et=P.texture.mipmaps;et&&et.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ze=0;Ze<w.length;Ze++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),Ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ze]);let ae=n.get(w[Ze]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,J,he,0,0,J,he,fe,i.NEAREST),u===!0&&(N.length=0,Ve.length=0,N.push(i.COLOR_ATTACHMENT0+Ze),P.depthBuffer&&P.resolveDepthBuffer===!1&&(N.push(K),Ve.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ve)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,N))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ie)for(let Ze=0;Ze<w.length;Ze++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ze,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ze]);let ae=n.get(w[Ze]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ze,i.TEXTURE_2D,ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&u){let w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function bt(P){return Math.min(r.maxSamples,P.samples)}function De(P){let w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function St(P){let w=l.render.frame;f.get(P)!==w&&(f.set(P,w),P.update())}function Xe(P,w){let J=P.colorSpace,he=P.format,fe=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||J!==tr&&J!==Ti&&(Ot.getTransfer(J)===kt?(he!==Gn||fe!==Qn)&&ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Tt("WebGLTextures: Unsupported texture color space:",J)),w}function tt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=W,this.resetTextureUnits=H,this.setTexture2D=Z,this.setTexture2DArray=Q,this.setTexture3D=ce,this.setTextureCube=re,this.rebindTextures=Ft,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=Ke,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=De}function Dx(i,e){function t(n,r=Ti){let s,l=Ot.getTransfer(r);if(n===Qn)return i.UNSIGNED_BYTE;if(n===mo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===go)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$l)return i.BYTE;if(n===Jl)return i.SHORT;if(n===Zr)return i.UNSIGNED_SHORT;if(n===po)return i.INT;if(n===Xi)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===lr)return i.HALF_FLOAT;if(n===Ql)return i.ALPHA;if(n===ec)return i.RGB;if(n===Gn)return i.RGBA;if(n===Nr)return i.DEPTH_COMPONENT;if(n===Jr)return i.DEPTH_STENCIL;if(n===tc)return i.RED;if(n===xo)return i.RED_INTEGER;if(n===_o)return i.RG;if(n===vo)return i.RG_INTEGER;if(n===yo)return i.RGBA_INTEGER;if(n===zs||n===ks||n===Vs||n===Hs)if(l===kt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===zs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ks)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===zs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ks)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bo||n===Mo||n===So||n===wo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===bo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===So)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Eo||n===To||n===Ao)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Eo||n===To)return l===kt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ao)return l===kt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Co||n===Ro||n===Po||n===Io||n===Do||n===Lo||n===Fo||n===Uo||n===No||n===Oo||n===Bo||n===zo||n===ko||n===Vo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Co)return l===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ro)return l===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Po)return l===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Io)return l===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Do)return l===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lo)return l===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fo)return l===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uo)return l===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===No)return l===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oo)return l===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bo)return l===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zo)return l===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ko)return l===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vo)return l===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ho||n===Go||n===Wo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ho)return l===kt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Go)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xo||n===qo||n===Yo||n===Zo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Xo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===qo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$r?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fx=`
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

}`,Sc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Es(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Hn({vertexShader:Lx,fragmentShader:Fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pn(new As(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wc=class extends ri{constructor(e,t){super();let n=this,r=null,s=1,l=null,c="local-floor",u=1,h=null,f=null,m=null,x=null,_=null,y=null,S=typeof XRWebGLBinding<"u",v=new Sc,p={},D=t.getContextAttributes(),C=null,F=null,O=[],I=[],V=new pt,j=null,A=new xn;A.viewport=new Kt;let T=new xn;T.viewport=new Kt;let z=[A,T],H=new to,W=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let ue=O[se];return ue===void 0&&(ue=new Gr,O[se]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(se){let ue=O[se];return ue===void 0&&(ue=new Gr,O[se]=ue),ue.getGripSpace()},this.getHand=function(se){let ue=O[se];return ue===void 0&&(ue=new Gr,O[se]=ue),ue.getHandSpace()};function Z(se){let ue=I.indexOf(se.inputSource);if(ue===-1)return;let Pe=O[ue];Pe!==void 0&&(Pe.update(se.inputSource,se.frame,h||l),Pe.dispatchEvent({type:se.type,data:se.inputSource}))}function Q(){r.removeEventListener("select",Z),r.removeEventListener("selectstart",Z),r.removeEventListener("selectend",Z),r.removeEventListener("squeeze",Z),r.removeEventListener("squeezestart",Z),r.removeEventListener("squeezeend",Z),r.removeEventListener("end",Q),r.removeEventListener("inputsourceschange",ce);for(let se=0;se<O.length;se++){let ue=I[se];ue!==null&&(I[se]=null,O[se].disconnect(ue))}W=null,ee=null,v.reset();for(let se in p)delete p[se];e.setRenderTarget(C),_=null,x=null,m=null,r=null,F=null,Lt.stop(),n.isPresenting=!1,e.setPixelRatio(j),e.setSize(V.width,V.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){s=se,n.isPresenting===!0&&ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){c=se,n.isPresenting===!0&&ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||l},this.setReferenceSpace=function(se){h=se},this.getBaseLayer=function(){return x!==null?x:_},this.getBinding=function(){return m===null&&S&&(m=new XRWebGLBinding(r,t)),m},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(se){if(r=se,r!==null){if(C=e.getRenderTarget(),r.addEventListener("select",Z),r.addEventListener("selectstart",Z),r.addEventListener("selectend",Z),r.addEventListener("squeeze",Z),r.addEventListener("squeezestart",Z),r.addEventListener("squeezeend",Z),r.addEventListener("end",Q),r.addEventListener("inputsourceschange",ce),D.xrCompatible!==!0&&await t.makeXRCompatible(),j=e.getPixelRatio(),e.getSize(V),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,ot=null,He=null;D.depth&&(He=D.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=D.stencil?Jr:Nr,ot=D.stencil?$r:Xi);let ut={colorFormat:t.RGBA8,depthFormat:He,scaleFactor:s};m=this.getBinding(),x=m.createProjectionLayer(ut),r.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),F=new si(x.textureWidth,x.textureHeight,{format:Gn,type:Qn,depthTexture:new ws(x.textureWidth,x.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:D.stencil,colorSpace:e.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{let Pe={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:s};_=new XRWebGLLayer(r,t,Pe),r.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),F=new si(_.framebufferWidth,_.framebufferHeight,{format:Gn,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}F.isXRRenderTarget=!0,this.setFoveation(u),h=null,l=await r.requestReferenceSpace(c),Lt.setContext(r),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ce(se){for(let ue=0;ue<se.removed.length;ue++){let Pe=se.removed[ue],ot=I.indexOf(Pe);ot>=0&&(I[ot]=null,O[ot].disconnect(Pe))}for(let ue=0;ue<se.added.length;ue++){let Pe=se.added[ue],ot=I.indexOf(Pe);if(ot===-1){for(let ut=0;ut<O.length;ut++)if(ut>=I.length){I.push(Pe),ot=ut;break}else if(I[ut]===null){I[ut]=Pe,ot=ut;break}if(ot===-1)break}let He=O[ot];He&&He.connect(Pe)}}let re=new G,ve=new G;function ye(se,ue,Pe){re.setFromMatrixPosition(ue.matrixWorld),ve.setFromMatrixPosition(Pe.matrixWorld);let ot=re.distanceTo(ve),He=ue.projectionMatrix.elements,ut=Pe.projectionMatrix.elements,Ft=He[14]/(He[10]-1),ft=He[14]/(He[10]+1),Ke=(He[9]+1)/He[5],N=(He[9]-1)/He[5],Ve=(He[8]-1)/He[0],dt=(ut[8]+1)/ut[0],bt=Ft*Ve,De=Ft*dt,St=ot/(-Ve+dt),Xe=St*-Ve;if(ue.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(Xe),se.translateZ(St),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),He[10]===-1)se.projectionMatrix.copy(ue.projectionMatrix),se.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{let tt=Ft+St,P=ft+St,w=bt-Xe,J=De+(ot-Xe),he=Ke*ft/P*tt,fe=N*ft/P*tt;se.projectionMatrix.makePerspective(w,J,he,fe,tt,P),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function Je(se,ue){ue===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(ue.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(r===null)return;let ue=se.near,Pe=se.far;v.texture!==null&&(v.depthNear>0&&(ue=v.depthNear),v.depthFar>0&&(Pe=v.depthFar)),H.near=T.near=A.near=ue,H.far=T.far=A.far=Pe,(W!==H.near||ee!==H.far)&&(r.updateRenderState({depthNear:H.near,depthFar:H.far}),W=H.near,ee=H.far),H.layers.mask=se.layers.mask|6,A.layers.mask=H.layers.mask&3,T.layers.mask=H.layers.mask&5;let ot=se.parent,He=H.cameras;Je(H,ot);for(let ut=0;ut<He.length;ut++)Je(He[ut],ot);He.length===2?ye(H,A,T):H.projectionMatrix.copy(A.projectionMatrix),gt(se,H,ot)};function gt(se,ue,Pe){Pe===null?se.matrix.copy(ue.matrixWorld):(se.matrix.copy(Pe.matrixWorld),se.matrix.invert(),se.matrix.multiply(ue.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(ue.projectionMatrix),se.projectionMatrixInverse.copy(ue.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=zr*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(x===null&&_===null))return u},this.setFoveation=function(se){u=se,x!==null&&(x.fixedFoveation=se),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=se)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(H)},this.getCameraTexture=function(se){return p[se]};let Ct=null;function Dt(se,ue){if(f=ue.getViewerPose(h||l),y=ue,f!==null){let Pe=f.views;_!==null&&(e.setRenderTargetFramebuffer(F,_.framebuffer),e.setRenderTarget(F));let ot=!1;Pe.length!==H.cameras.length&&(H.cameras.length=0,ot=!0);for(let ft=0;ft<Pe.length;ft++){let Ke=Pe[ft],N=null;if(_!==null)N=_.getViewport(Ke);else{let dt=m.getViewSubImage(x,Ke);N=dt.viewport,ft===0&&(e.setRenderTargetTextures(F,dt.colorTexture,dt.depthStencilTexture),e.setRenderTarget(F))}let Ve=z[ft];Ve===void 0&&(Ve=new xn,Ve.layers.enable(ft),Ve.viewport=new Kt,z[ft]=Ve),Ve.matrix.fromArray(Ke.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(Ke.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(N.x,N.y,N.width,N.height),ft===0&&(H.matrix.copy(Ve.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),ot===!0&&H.cameras.push(Ve)}let He=r.enabledFeatures;if(He&&He.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){m=n.getBinding();let ft=m.getDepthInformation(Pe[0]);ft&&ft.isValid&&ft.texture&&v.init(ft,r.renderState)}if(He&&He.includes("camera-access")&&S){e.state.unbindTexture(),m=n.getBinding();for(let ft=0;ft<Pe.length;ft++){let Ke=Pe[ft].camera;if(Ke){let N=p[Ke];N||(N=new Es,p[Ke]=N);let Ve=m.getCameraImage(Ke);N.sourceTexture=Ve}}}}for(let Pe=0;Pe<O.length;Pe++){let ot=I[Pe],He=O[Pe];ot!==null&&He!==void 0&&He.update(ot,ue,h||l)}Ct&&Ct(se,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),y=null}let Lt=new Ru;Lt.setAnimationLoop(Dt),this.setAnimationLoop=function(se){Ct=se},this.dispose=function(){}}},dr=new On,Ux=new Jt;function Nx(i,e){function t(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function n(v,p){p.color.getRGB(v.fogColor.value,lc(i)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function r(v,p,D,C,F){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(v,p):p.isMeshToonMaterial?(s(v,p),m(v,p)):p.isMeshPhongMaterial?(s(v,p),f(v,p)):p.isMeshStandardMaterial?(s(v,p),x(v,p),p.isMeshPhysicalMaterial&&_(v,p,F)):p.isMeshMatcapMaterial?(s(v,p),y(v,p)):p.isMeshDepthMaterial?s(v,p):p.isMeshDistanceMaterial?(s(v,p),S(v,p)):p.isMeshNormalMaterial?s(v,p):p.isLineBasicMaterial?(l(v,p),p.isLineDashedMaterial&&c(v,p)):p.isPointsMaterial?u(v,p,D,C):p.isSpriteMaterial?h(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,t(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===Sn&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,t(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===Sn&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,t(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,t(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);let D=e.get(p),C=D.envMap,F=D.envMapRotation;C&&(v.envMap.value=C,dr.copy(F),dr.x*=-1,dr.y*=-1,dr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(dr.y*=-1,dr.z*=-1),v.envMapRotation.value.setFromMatrix4(Ux.makeRotationFromEuler(dr)),v.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,v.aoMapTransform))}function l(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform))}function c(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function u(v,p,D,C){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*D,v.scale.value=C*.5,p.map&&(v.map.value=p.map,t(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function h(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function f(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function m(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function x(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function _(v,p,D){v.ior.value=p.ior,p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Sn&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=D.texture,v.transmissionSamplerSize.value.set(D.width,D.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,v.specularIntensityMapTransform))}function y(v,p){p.matcap&&(v.matcap.value=p.matcap)}function S(v,p){let D=e.get(p).light;v.referencePosition.value.setFromMatrixPosition(D.matrixWorld),v.nearDistance.value=D.shadow.camera.near,v.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Ox(i,e,t,n){let r={},s={},l=[],c=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function u(D,C){let F=C.program;n.uniformBlockBinding(D,F)}function h(D,C){let F=r[D.id];F===void 0&&(y(D),F=f(D),r[D.id]=F,D.addEventListener("dispose",v));let O=C.program;n.updateUBOMapping(D,O);let I=e.render.frame;s[D.id]!==I&&(x(D),s[D.id]=I)}function f(D){let C=m();D.__bindingPointIndex=C;let F=i.createBuffer(),O=D.__size,I=D.usage;return i.bindBuffer(i.UNIFORM_BUFFER,F),i.bufferData(i.UNIFORM_BUFFER,O,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,C,F),F}function m(){for(let D=0;D<c;D++)if(l.indexOf(D)===-1)return l.push(D),D;return Tt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(D){let C=r[D.id],F=D.uniforms,O=D.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let I=0,V=F.length;I<V;I++){let j=Array.isArray(F[I])?F[I]:[F[I]];for(let A=0,T=j.length;A<T;A++){let z=j[A];if(_(z,I,A,O)===!0){let H=z.__offset,W=Array.isArray(z.value)?z.value:[z.value],ee=0;for(let Z=0;Z<W.length;Z++){let Q=W[Z],ce=S(Q);typeof Q=="number"||typeof Q=="boolean"?(z.__data[0]=Q,i.bufferSubData(i.UNIFORM_BUFFER,H+ee,z.__data)):Q.isMatrix3?(z.__data[0]=Q.elements[0],z.__data[1]=Q.elements[1],z.__data[2]=Q.elements[2],z.__data[3]=0,z.__data[4]=Q.elements[3],z.__data[5]=Q.elements[4],z.__data[6]=Q.elements[5],z.__data[7]=0,z.__data[8]=Q.elements[6],z.__data[9]=Q.elements[7],z.__data[10]=Q.elements[8],z.__data[11]=0):(Q.toArray(z.__data,ee),ee+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,z.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function _(D,C,F,O){let I=D.value,V=C+"_"+F;if(O[V]===void 0)return typeof I=="number"||typeof I=="boolean"?O[V]=I:O[V]=I.clone(),!0;{let j=O[V];if(typeof I=="number"||typeof I=="boolean"){if(j!==I)return O[V]=I,!0}else if(j.equals(I)===!1)return j.copy(I),!0}return!1}function y(D){let C=D.uniforms,F=0,O=16;for(let V=0,j=C.length;V<j;V++){let A=Array.isArray(C[V])?C[V]:[C[V]];for(let T=0,z=A.length;T<z;T++){let H=A[T],W=Array.isArray(H.value)?H.value:[H.value];for(let ee=0,Z=W.length;ee<Z;ee++){let Q=W[ee],ce=S(Q),re=F%O,ve=re%ce.boundary,ye=re+ve;F+=ve,ye!==0&&O-ye<ce.storage&&(F+=O-ye),H.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=F,F+=ce.storage}}}let I=F%O;return I>0&&(F+=O-I),D.__size=F,D.__cache={},this}function S(D){let C={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(C.boundary=4,C.storage=4):D.isVector2?(C.boundary=8,C.storage=8):D.isVector3||D.isColor?(C.boundary=16,C.storage=12):D.isVector4?(C.boundary=16,C.storage=16):D.isMatrix3?(C.boundary=48,C.storage=48):D.isMatrix4?(C.boundary=64,C.storage=64):D.isTexture?ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ht("WebGLRenderer: Unsupported uniform value type.",D),C}function v(D){let C=D.target;C.removeEventListener("dispose",v);let F=l.indexOf(C.__bindingPointIndex);l.splice(F,1),i.deleteBuffer(r[C.id]),delete r[C.id],delete s[C.id]}function p(){for(let D in r)i.deleteBuffer(r[D]);l=[],r={},s={}}return{bind:u,update:h,dispose:p}}var Bx=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),Ai=null;function zx(){return Ai===null&&(Ai=new za(Bx,32,32,_o,lr),Ai.minFilter=Nn,Ai.magFilter=Nn,Ai.wrapS=ii,Ai.wrapT=ii,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var jo=class{constructor(e={}){let{canvas:t=nu(),context:n=null,depth:r=!0,stencil:s=!1,alpha:l=!1,antialias:c=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=l;let y=new Set([yo,vo,xo]),S=new Set([Qn,Xi,Zr,$r,mo,go]),v=new Uint32Array(4),p=new Int32Array(4),D=null,C=null,F=[],O=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,V=!1;this._outputColorSpace=Un;let j=0,A=0,T=null,z=-1,H=null,W=new Kt,ee=new Kt,Z=null,Q=new yt(0),ce=0,re=t.width,ve=t.height,ye=1,Je=null,gt=null,Ct=new Kt(0,0,re,ve),Dt=new Kt(0,0,re,ve),Lt=!1,se=new Wr,ue=!1,Pe=!1,ot=new Jt,He=new G,ut=new Kt,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function Ke(){return T===null?ye:1}let N=n;function Ve(E,Y){return t.getContext(E,Y)}try{let E={alpha:!0,depth:r,stencil:s,antialias:c,premultipliedAlpha:u,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${no}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",le,!1),t.addEventListener("webglcontextcreationerror",We,!1),N===null){let Y="webgl2";if(N=Ve(Y,E),N===null)throw Ve(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw E("WebGLRenderer: "+E.message),E}let dt,bt,De,St,Xe,tt,P,w,J,he,fe,K,Le,Ie,et,Ze,ae,Se,rt,$e,ze,nt,B,Ce;function we(){dt=new tg(N),dt.init(),nt=new Dx(N,dt),bt=new q0(N,dt,e,nt),De=new Px(N,dt),bt.reversedDepthBuffer&&x&&De.buffers.depth.setReversed(!0),St=new rg(N),Xe=new xx,tt=new Ix(N,dt,De,Xe,bt,nt,St),P=new Z0(I),w=new eg(I),J=new lp(N),B=new W0(N,J),he=new ng(N,J,St,B),fe=new ag(N,he,J,St),rt=new sg(N,bt,tt),Ze=new Y0(Xe),K=new gx(I,P,w,dt,bt,B,Ze),Le=new Nx(I,Xe),Ie=new vx,et=new Ex(dt),Se=new G0(I,P,w,De,fe,_,u),ae=new Cx(I,fe,bt),Ce=new Ox(N,St,bt,De),$e=new X0(N,dt,St),ze=new ig(N,dt,St),St.programs=K.programs,I.capabilities=bt,I.extensions=dt,I.properties=Xe,I.renderLists=Ie,I.shadowMap=ae,I.state=De,I.info=St}we();let Ee=new wc(I,N);this.xr=Ee,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let E=dt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=dt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(E){E!==void 0&&(ye=E,this.setSize(re,ve,!1))},this.getSize=function(E){return E.set(re,ve)},this.setSize=function(E,Y,te=!0){if(Ee.isPresenting){ht("WebGLRenderer: Can't change size while VR device is presenting.");return}re=E,ve=Y,t.width=Math.floor(E*ye),t.height=Math.floor(Y*ye),te===!0&&(t.style.width=E+"px",t.style.height=Y+"px"),this.setViewport(0,0,E,Y)},this.getDrawingBufferSize=function(E){return E.set(re*ye,ve*ye).floor()},this.setDrawingBufferSize=function(E,Y,te){re=E,ve=Y,ye=te,t.width=Math.floor(E*te),t.height=Math.floor(Y*te),this.setViewport(0,0,E,Y)},this.getCurrentViewport=function(E){return E.copy(W)},this.getViewport=function(E){return E.copy(Ct)},this.setViewport=function(E,Y,te,ie){E.isVector4?Ct.set(E.x,E.y,E.z,E.w):Ct.set(E,Y,te,ie),De.viewport(W.copy(Ct).multiplyScalar(ye).round())},this.getScissor=function(E){return E.copy(Dt)},this.setScissor=function(E,Y,te,ie){E.isVector4?Dt.set(E.x,E.y,E.z,E.w):Dt.set(E,Y,te,ie),De.scissor(ee.copy(Dt).multiplyScalar(ye).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(E){De.setScissorTest(Lt=E)},this.setOpaqueSort=function(E){Je=E},this.setTransparentSort=function(E){gt=E},this.getClearColor=function(E){return E.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(E=!0,Y=!0,te=!0){let ie=0;if(E){let $=!1;if(T!==null){let be=T.texture.format;$=y.has(be)}if($){let be=T.texture.type,Ue=S.has(be),Fe=Se.getClearColor(),Ne=Se.getClearAlpha(),je=Fe.r,it=Fe.g,Qe=Fe.b;Ue?(v[0]=je,v[1]=it,v[2]=Qe,v[3]=Ne,N.clearBufferuiv(N.COLOR,0,v)):(p[0]=je,p[1]=it,p[2]=Qe,p[3]=Ne,N.clearBufferiv(N.COLOR,0,p))}else ie|=N.COLOR_BUFFER_BIT}Y&&(ie|=N.DEPTH_BUFFER_BIT),te&&(ie|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",le,!1),t.removeEventListener("webglcontextcreationerror",We,!1),Se.dispose(),Ie.dispose(),et.dispose(),Xe.dispose(),P.dispose(),w.dispose(),fe.dispose(),B.dispose(),Ce.dispose(),K.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",hi),Ee.removeEventListener("sessionend",Ci),zn.stop()};function _e(E){E.preventDefault(),ac("WebGLRenderer: Context Lost."),V=!0}function le(){ac("WebGLRenderer: Context Restored."),V=!1;let E=St.autoReset,Y=ae.enabled,te=ae.autoUpdate,ie=ae.needsUpdate,$=ae.type;we(),St.autoReset=E,ae.enabled=Y,ae.autoUpdate=te,ae.needsUpdate=ie,ae.type=$}function We(E){Tt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function lt(E){let Y=E.target;Y.removeEventListener("dispose",lt),Bt(Y)}function Bt(E){ke(E),Xe.remove(E)}function ke(E){let Y=Xe.get(E).programs;Y!==void 0&&(Y.forEach(function(te){K.releaseProgram(te)}),E.isShaderMaterial&&K.releaseShaderCache(E))}this.renderBufferDirect=function(E,Y,te,ie,$,be){Y===null&&(Y=Ft);let Ue=$.isMesh&&$.matrixWorld.determinant()<0,Fe=Yi(E,Y,te,ie,$);De.setMaterial(ie,Ue);let Ne=te.index,je=1;if(ie.wireframe===!0){if(Ne=he.getWireframeAttribute(te),Ne===void 0)return;je=2}let it=te.drawRange,Qe=te.attributes.position,st=it.start*je,Ut=(it.start+it.count)*je;be!==null&&(st=Math.max(st,be.start*je),Ut=Math.min(Ut,(be.start+be.count)*je)),Ne!==null?(st=Math.max(st,0),Ut=Math.min(Ut,Ne.count)):Qe!=null&&(st=Math.max(st,0),Ut=Math.min(Ut,Qe.count));let Wt=Ut-st;if(Wt<0||Wt===1/0)return;B.setup($,ie,Fe,te,Ne);let qt,zt=$e;if(Ne!==null&&(qt=J.get(Ne),zt=ze,zt.setIndex(qt)),$.isMesh)ie.wireframe===!0?(De.setLineWidth(ie.wireframeLinewidth*Ke()),zt.setMode(N.LINES)):zt.setMode(N.TRIANGLES);else if($.isLine){let Ye=ie.linewidth;Ye===void 0&&(Ye=1),De.setLineWidth(Ye*Ke()),$.isLineSegments?zt.setMode(N.LINES):$.isLineLoop?zt.setMode(N.LINE_LOOP):zt.setMode(N.LINE_STRIP)}else $.isPoints?zt.setMode(N.POINTS):$.isSprite&&zt.setMode(N.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Br("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),zt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))zt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Ye=$._multiDrawStarts,Nt=$._multiDrawCounts,Rt=$._multiDrawCount,en=Ne?J.get(Ne).bytesPerElement:1,on=Xe.get(ie).currentProgram.getUniforms();for(let L=0;L<Rt;L++)on.setValue(N,"_gl_DrawID",L),zt.render(Ye[L]/en,Nt[L])}else if($.isInstancedMesh)zt.renderInstances(st,Wt,$.count);else if(te.isInstancedBufferGeometry){let Ye=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Nt=Math.min(te.instanceCount,Ye);zt.renderInstances(st,Wt,Nt)}else zt.render(st,Wt)};function wn(E,Y,te){E.transparent===!0&&E.side===Rn&&E.forceSinglePass===!1?(E.side=Sn,E.needsUpdate=!0,ui(E,Y,te),E.side=Mi,E.needsUpdate=!0,ui(E,Y,te),E.side=Rn):ui(E,Y,te)}this.compile=function(E,Y,te=null){te===null&&(te=E),C=et.get(te),C.init(Y),O.push(C),te.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(C.pushLight($),$.castShadow&&C.pushShadow($))}),E!==te&&E.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(C.pushLight($),$.castShadow&&C.pushShadow($))}),C.setupLights();let ie=new Set;return E.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let be=$.material;if(be)if(Array.isArray(be))for(let Ue=0;Ue<be.length;Ue++){let Fe=be[Ue];wn(Fe,te,$),ie.add(Fe)}else wn(be,te,$),ie.add(be)}),C=O.pop(),ie},this.compileAsync=function(E,Y,te=null){let ie=this.compile(E,Y,te);return new Promise($=>{function be(){if(ie.forEach(function(Ue){Xe.get(Ue).currentProgram.isReady()&&ie.delete(Ue)}),ie.size===0){$(E);return}setTimeout(be,10)}dt.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let hn=null;function ei(E){hn&&hn(E)}function hi(){zn.stop()}function Ci(){zn.start()}let zn=new Ru;zn.setAnimationLoop(ei),typeof self<"u"&&zn.setContext(self),this.setAnimationLoop=function(E){hn=E,Ee.setAnimationLoop(E),E===null?zn.stop():zn.start()},Ee.addEventListener("sessionstart",hi),Ee.addEventListener("sessionend",Ci),this.render=function(E,Y){if(Y!==void 0&&Y.isCamera!==!0){Tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(Y),Y=Ee.getCamera()),E.isScene===!0&&E.onBeforeRender(I,E,Y,T),C=et.get(E,O.length),C.init(Y),O.push(C),ot.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),se.setFromProjectionMatrix(ot,jn,Y.reversedDepth),Pe=this.localClippingEnabled,ue=Ze.init(this.clippingPlanes,Pe),D=Ie.get(E,F.length),D.init(),F.push(D),Ee.enabled===!0&&Ee.isPresenting===!0){let be=I.xr.getDepthSensingMesh();be!==null&&Wn(be,Y,-1/0,I.sortObjects)}Wn(E,Y,0,I.sortObjects),D.finish(),I.sortObjects===!0&&D.sort(Je,gt),ft=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,ft&&Se.addToRenderList(D,E),this.info.render.frame++,ue===!0&&Ze.beginShadows();let te=C.state.shadowsArray;ae.render(te,E,Y),ue===!0&&Ze.endShadows(),this.info.autoReset===!0&&this.info.reset();let ie=D.opaque,$=D.transmissive;if(C.setupLights(),Y.isArrayCamera){let be=Y.cameras;if($.length>0)for(let Ue=0,Fe=be.length;Ue<Fe;Ue++){let Ne=be[Ue];ti(ie,$,E,Ne)}ft&&Se.render(E);for(let Ue=0,Fe=be.length;Ue<Fe;Ue++){let Ne=be[Ue];b(D,E,Ne,Ne.viewport)}}else $.length>0&&ti(ie,$,E,Y),ft&&Se.render(E),b(D,E,Y);T!==null&&A===0&&(tt.updateMultisampleRenderTarget(T),tt.updateRenderTargetMipmap(T)),E.isScene===!0&&E.onAfterRender(I,E,Y),B.resetDefaultState(),z=-1,H=null,O.pop(),O.length>0?(C=O[O.length-1],ue===!0&&Ze.setGlobalState(I.clippingPlanes,C.state.camera)):C=null,F.pop(),F.length>0?D=F[F.length-1]:D=null};function Wn(E,Y,te,ie){if(E.visible===!1)return;if(E.layers.test(Y.layers)){if(E.isGroup)te=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(Y);else if(E.isLight)C.pushLight(E),E.castShadow&&C.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||se.intersectsSprite(E)){ie&&ut.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ot);let Ue=fe.update(E),Fe=E.material;Fe.visible&&D.push(E,Ue,Fe,te,ut.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||se.intersectsObject(E))){let Ue=fe.update(E),Fe=E.material;if(ie&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ut.copy(E.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),ut.copy(Ue.boundingSphere.center)),ut.applyMatrix4(E.matrixWorld).applyMatrix4(ot)),Array.isArray(Fe)){let Ne=Ue.groups;for(let je=0,it=Ne.length;je<it;je++){let Qe=Ne[je],st=Fe[Qe.materialIndex];st&&st.visible&&D.push(E,Ue,st,te,ut.z,Qe)}}else Fe.visible&&D.push(E,Ue,Fe,te,ut.z,null)}}let be=E.children;for(let Ue=0,Fe=be.length;Ue<Fe;Ue++)Wn(be[Ue],Y,te,ie)}function b(E,Y,te,ie){let{opaque:$,transmissive:be,transparent:Ue}=E;C.setupLightsView(te),ue===!0&&Ze.setGlobalState(I.clippingPlanes,te),ie&&De.viewport(W.copy(ie)),$.length>0&&wt($,Y,te),be.length>0&&wt(be,Y,te),Ue.length>0&&wt(Ue,Y,te),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function ti(E,Y,te,ie){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;C.state.transmissionRenderTarget[ie.id]===void 0&&(C.state.transmissionRenderTarget[ie.id]=new si(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?lr:Qn,minFilter:Wi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ot.workingColorSpace}));let be=C.state.transmissionRenderTarget[ie.id],Ue=ie.viewport||W;be.setSize(Ue.z*I.transmissionResolutionScale,Ue.w*I.transmissionResolutionScale);let Fe=I.getRenderTarget(),Ne=I.getActiveCubeFace(),je=I.getActiveMipmapLevel();I.setRenderTarget(be),I.getClearColor(Q),ce=I.getClearAlpha(),ce<1&&I.setClearColor(16777215,.5),I.clear(),ft&&Se.render(te);let it=I.toneMapping;I.toneMapping=Ei;let Qe=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),C.setupLightsView(ie),ue===!0&&Ze.setGlobalState(I.clippingPlanes,ie),wt(E,te,ie),tt.updateMultisampleRenderTarget(be),tt.updateRenderTargetMipmap(be),dt.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let Ut=0,Wt=Y.length;Ut<Wt;Ut++){let qt=Y[Ut],{object:zt,geometry:Ye,material:Nt,group:Rt}=qt;if(Nt.side===Rn&&zt.layers.test(ie.layers)){let en=Nt.side;Nt.side=Sn,Nt.needsUpdate=!0,Xn(zt,te,ie,Ye,Nt,Rt),Nt.side=en,Nt.needsUpdate=!0,st=!0}}st===!0&&(tt.updateMultisampleRenderTarget(be),tt.updateRenderTargetMipmap(be))}I.setRenderTarget(Fe,Ne,je),I.setClearColor(Q,ce),Qe!==void 0&&(ie.viewport=Qe),I.toneMapping=it}function wt(E,Y,te){let ie=Y.isScene===!0?Y.overrideMaterial:null;for(let $=0,be=E.length;$<be;$++){let Ue=E[$],{object:Fe,geometry:Ne,group:je}=Ue,it=Ue.material;it.allowOverride===!0&&ie!==null&&(it=ie),Fe.layers.test(te.layers)&&Xn(Fe,Y,te,Ne,it,je)}}function Xn(E,Y,te,ie,$,be){E.onBeforeRender(I,Y,te,ie,$,be),E.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),$.onBeforeRender(I,Y,te,ie,E,be),$.transparent===!0&&$.side===Rn&&$.forceSinglePass===!1?($.side=Sn,$.needsUpdate=!0,I.renderBufferDirect(te,Y,ie,$,E,be),$.side=Mi,$.needsUpdate=!0,I.renderBufferDirect(te,Y,ie,$,E,be),$.side=Rn):I.renderBufferDirect(te,Y,ie,$,E,be),E.onAfterRender(I,Y,te,ie,$,be)}function ui(E,Y,te){Y.isScene!==!0&&(Y=Ft);let ie=Xe.get(E),$=C.state.lights,be=C.state.shadowsArray,Ue=$.state.version,Fe=K.getParameters(E,$.state,be,Y,te),Ne=K.getProgramCacheKey(Fe),je=ie.programs;ie.environment=E.isMeshStandardMaterial?Y.environment:null,ie.fog=Y.fog,ie.envMap=(E.isMeshStandardMaterial?w:P).get(E.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&E.envMap===null?Y.environmentRotation:E.envMapRotation,je===void 0&&(E.addEventListener("dispose",lt),je=new Map,ie.programs=je);let it=je.get(Ne);if(it!==void 0){if(ie.currentProgram===it&&ie.lightsStateVersion===Ue)return qn(E,Fe),it}else Fe.uniforms=K.getUniforms(E),E.onBeforeCompile(Fe,I),it=K.acquireProgram(Fe,Ne),je.set(Ne,it),ie.uniforms=Fe.uniforms;let Qe=ie.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Qe.clippingPlanes=Ze.uniform),qn(E,Fe),ie.needsLights=Ri(E),ie.lightsStateVersion=Ue,ie.needsLights&&(Qe.ambientLightColor.value=$.state.ambient,Qe.lightProbe.value=$.state.probe,Qe.directionalLights.value=$.state.directional,Qe.directionalLightShadows.value=$.state.directionalShadow,Qe.spotLights.value=$.state.spot,Qe.spotLightShadows.value=$.state.spotShadow,Qe.rectAreaLights.value=$.state.rectArea,Qe.ltc_1.value=$.state.rectAreaLTC1,Qe.ltc_2.value=$.state.rectAreaLTC2,Qe.pointLights.value=$.state.point,Qe.pointLightShadows.value=$.state.pointShadow,Qe.hemisphereLights.value=$.state.hemi,Qe.directionalShadowMap.value=$.state.directionalShadowMap,Qe.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Qe.spotShadowMap.value=$.state.spotShadowMap,Qe.spotLightMatrix.value=$.state.spotLightMatrix,Qe.spotLightMap.value=$.state.spotLightMap,Qe.pointShadowMap.value=$.state.pointShadowMap,Qe.pointShadowMatrix.value=$.state.pointShadowMatrix),ie.currentProgram=it,ie.uniformsList=null,it}function di(E){if(E.uniformsList===null){let Y=E.currentProgram.getUniforms();E.uniformsList=Qr.seqWithValue(Y.seq,E.uniforms)}return E.uniformsList}function qn(E,Y){let te=Xe.get(E);te.outputColorSpace=Y.outputColorSpace,te.batching=Y.batching,te.batchingColor=Y.batchingColor,te.instancing=Y.instancing,te.instancingColor=Y.instancingColor,te.instancingMorph=Y.instancingMorph,te.skinning=Y.skinning,te.morphTargets=Y.morphTargets,te.morphNormals=Y.morphNormals,te.morphColors=Y.morphColors,te.morphTargetsCount=Y.morphTargetsCount,te.numClippingPlanes=Y.numClippingPlanes,te.numIntersection=Y.numClipIntersection,te.vertexAlphas=Y.vertexAlphas,te.vertexTangents=Y.vertexTangents,te.toneMapping=Y.toneMapping}function Yi(E,Y,te,ie,$){Y.isScene!==!0&&(Y=Ft),tt.resetTextureUnits();let be=Y.fog,Ue=ie.isMeshStandardMaterial?Y.environment:null,Fe=T===null?I.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:tr,Ne=(ie.isMeshStandardMaterial?w:P).get(ie.envMap||Ue),je=ie.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,it=!!te.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Qe=!!te.morphAttributes.position,st=!!te.morphAttributes.normal,Ut=!!te.morphAttributes.color,Wt=Ei;ie.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Wt=I.toneMapping);let qt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,zt=qt!==void 0?qt.length:0,Ye=Xe.get(ie),Nt=C.state.lights;if(ue===!0&&(Pe===!0||E!==H)){let me=E===H&&ie.id===z;Ze.setState(ie,E,me)}let Rt=!1;ie.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Nt.state.version||Ye.outputColorSpace!==Fe||$.isBatchedMesh&&Ye.batching===!1||!$.isBatchedMesh&&Ye.batching===!0||$.isBatchedMesh&&Ye.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Ye.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Ye.instancing===!1||!$.isInstancedMesh&&Ye.instancing===!0||$.isSkinnedMesh&&Ye.skinning===!1||!$.isSkinnedMesh&&Ye.skinning===!0||$.isInstancedMesh&&Ye.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ye.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ye.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ye.instancingMorph===!1&&$.morphTexture!==null||Ye.envMap!==Ne||ie.fog===!0&&Ye.fog!==be||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==Ze.numPlanes||Ye.numIntersection!==Ze.numIntersection)||Ye.vertexAlphas!==je||Ye.vertexTangents!==it||Ye.morphTargets!==Qe||Ye.morphNormals!==st||Ye.morphColors!==Ut||Ye.toneMapping!==Wt||Ye.morphTargetsCount!==zt)&&(Rt=!0):(Rt=!0,Ye.__version=ie.version);let en=Ye.currentProgram;Rt===!0&&(en=ui(ie,Y,$));let on=!1,L=!1,X=!1,q=en.getUniforms(),oe=Ye.uniforms;if(De.useProgram(en.program)&&(on=!0,L=!0,X=!0),ie.id!==z&&(z=ie.id,L=!0),on||H!==E){De.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),q.setValue(N,"projectionMatrix",E.projectionMatrix),q.setValue(N,"viewMatrix",E.matrixWorldInverse);let pe=q.map.cameraPosition;pe!==void 0&&pe.setValue(N,He.setFromMatrixPosition(E.matrixWorld)),bt.logarithmicDepthBuffer&&q.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&q.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),H!==E&&(H=E,L=!0,X=!0)}if($.isSkinnedMesh){q.setOptional(N,$,"bindMatrix"),q.setOptional(N,$,"bindMatrixInverse");let me=$.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),q.setValue(N,"boneTexture",me.boneTexture,tt))}$.isBatchedMesh&&(q.setOptional(N,$,"batchingTexture"),q.setValue(N,"batchingTexture",$._matricesTexture,tt),q.setOptional(N,$,"batchingIdTexture"),q.setValue(N,"batchingIdTexture",$._indirectTexture,tt),q.setOptional(N,$,"batchingColorTexture"),$._colorsTexture!==null&&q.setValue(N,"batchingColorTexture",$._colorsTexture,tt));let de=te.morphAttributes;if((de.position!==void 0||de.normal!==void 0||de.color!==void 0)&&rt.update($,te,en),(L||Ye.receiveShadow!==$.receiveShadow)&&(Ye.receiveShadow=$.receiveShadow,q.setValue(N,"receiveShadow",$.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(oe.envMap.value=Ne,oe.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&Y.environment!==null&&(oe.envMapIntensity.value=Y.environmentIntensity),oe.dfgLUT!==void 0&&(oe.dfgLUT.value=zx()),L&&(q.setValue(N,"toneMappingExposure",I.toneMappingExposure),Ye.needsLights&&ts(oe,X),be&&ie.fog===!0&&Le.refreshFogUniforms(oe,be),Le.refreshMaterialUniforms(oe,ie,ye,ve,C.state.transmissionRenderTarget[E.id]),Qr.upload(N,di(Ye),oe,tt)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Qr.upload(N,di(Ye),oe,tt),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&q.setValue(N,"center",$.center),q.setValue(N,"modelViewMatrix",$.modelViewMatrix),q.setValue(N,"normalMatrix",$.normalMatrix),q.setValue(N,"modelMatrix",$.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){let me=ie.uniformsGroups;for(let pe=0,xe=me.length;pe<xe;pe++){let Re=me[pe];Ce.update(Re,en),Ce.bind(Re,en)}}return en}function ts(E,Y){E.ambientLightColor.needsUpdate=Y,E.lightProbe.needsUpdate=Y,E.directionalLights.needsUpdate=Y,E.directionalLightShadows.needsUpdate=Y,E.pointLights.needsUpdate=Y,E.pointLightShadows.needsUpdate=Y,E.spotLights.needsUpdate=Y,E.spotLightShadows.needsUpdate=Y,E.rectAreaLights.needsUpdate=Y,E.hemisphereLights.needsUpdate=Y}function Ri(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(E,Y,te){let ie=Xe.get(E);ie.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),Xe.get(E.texture).__webglTexture=Y,Xe.get(E.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:te,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,Y){let te=Xe.get(E);te.__webglFramebuffer=Y,te.__useDefaultFramebuffer=Y===void 0};let mr=N.createFramebuffer();this.setRenderTarget=function(E,Y=0,te=0){T=E,j=Y,A=te;let ie=!0,$=null,be=!1,Ue=!1;if(E){let Ne=Xe.get(E);if(Ne.__useDefaultFramebuffer!==void 0)De.bindFramebuffer(N.FRAMEBUFFER,null),ie=!1;else if(Ne.__webglFramebuffer===void 0)tt.setupRenderTarget(E);else if(Ne.__hasExternalTextures)tt.rebindTextures(E,Xe.get(E.texture).__webglTexture,Xe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Qe=E.depthTexture;if(Ne.__boundDepthTexture!==Qe){if(Qe!==null&&Xe.has(Qe)&&(E.width!==Qe.image.width||E.height!==Qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(E)}}let je=E.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Ue=!0);let it=Xe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(it[Y])?$=it[Y][te]:$=it[Y],be=!0):E.samples>0&&tt.useMultisampledRTT(E)===!1?$=Xe.get(E).__webglMultisampledFramebuffer:Array.isArray(it)?$=it[te]:$=it,W.copy(E.viewport),ee.copy(E.scissor),Z=E.scissorTest}else W.copy(Ct).multiplyScalar(ye).floor(),ee.copy(Dt).multiplyScalar(ye).floor(),Z=Lt;if(te!==0&&($=mr),De.bindFramebuffer(N.FRAMEBUFFER,$)&&ie&&De.drawBuffers(E,$),De.viewport(W),De.scissor(ee),De.setScissorTest(Z),be){let Ne=Xe.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ne.__webglTexture,te)}else if(Ue){let Ne=Y;for(let je=0;je<E.textures.length;je++){let it=Xe.get(E.textures[je]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+je,it.__webglTexture,te,Ne)}}else if(E!==null&&te!==0){let Ne=Xe.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ne.__webglTexture,te)}z=-1},this.readRenderTargetPixels=function(E,Y,te,ie,$,be,Ue,Fe=0){if(!(E&&E.isWebGLRenderTarget)){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=Xe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ne=Ne[Ue]),Ne){De.bindFramebuffer(N.FRAMEBUFFER,Ne);try{let je=E.textures[Fe],it=je.format,Qe=je.type;if(!bt.textureFormatReadable(it)){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!bt.textureTypeReadable(Qe)){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=E.width-ie&&te>=0&&te<=E.height-$&&(E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Fe),N.readPixels(Y,te,ie,$,nt.convert(it),nt.convert(Qe),be))}finally{let je=T!==null?Xe.get(T).__webglFramebuffer:null;De.bindFramebuffer(N.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(E,Y,te,ie,$,be,Ue,Fe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=Xe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ne=Ne[Ue]),Ne)if(Y>=0&&Y<=E.width-ie&&te>=0&&te<=E.height-$){De.bindFramebuffer(N.FRAMEBUFFER,Ne);let je=E.textures[Fe],it=je.format,Qe=je.type;if(!bt.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!bt.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,st),N.bufferData(N.PIXEL_PACK_BUFFER,be.byteLength,N.STREAM_READ),E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Fe),N.readPixels(Y,te,ie,$,nt.convert(it),nt.convert(Qe),0);let Ut=T!==null?Xe.get(T).__webglFramebuffer:null;De.bindFramebuffer(N.FRAMEBUFFER,Ut);let Wt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await iu(N,Wt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,st),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,be),N.deleteBuffer(st),N.deleteSync(Wt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,Y=null,te=0){let ie=Math.pow(2,-te),$=Math.floor(E.image.width*ie),be=Math.floor(E.image.height*ie),Ue=Y!==null?Y.x:0,Fe=Y!==null?Y.y:0;tt.setTexture2D(E,0),N.copyTexSubImage2D(N.TEXTURE_2D,te,0,0,Ue,Fe,$,be),De.unbindTexture()};let gr=N.createFramebuffer(),ns=N.createFramebuffer();this.copyTextureToTexture=function(E,Y,te=null,ie=null,$=0,be=null){be===null&&($!==0?(Br("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),be=$,$=0):be=0);let Ue,Fe,Ne,je,it,Qe,st,Ut,Wt,qt=E.isCompressedTexture?E.mipmaps[be]:E.image;if(te!==null)Ue=te.max.x-te.min.x,Fe=te.max.y-te.min.y,Ne=te.isBox3?te.max.z-te.min.z:1,je=te.min.x,it=te.min.y,Qe=te.isBox3?te.min.z:0;else{let de=Math.pow(2,-$);Ue=Math.floor(qt.width*de),Fe=Math.floor(qt.height*de),E.isDataArrayTexture?Ne=qt.depth:E.isData3DTexture?Ne=Math.floor(qt.depth*de):Ne=1,je=0,it=0,Qe=0}ie!==null?(st=ie.x,Ut=ie.y,Wt=ie.z):(st=0,Ut=0,Wt=0);let zt=nt.convert(Y.format),Ye=nt.convert(Y.type),Nt;Y.isData3DTexture?(tt.setTexture3D(Y,0),Nt=N.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(tt.setTexture2DArray(Y,0),Nt=N.TEXTURE_2D_ARRAY):(tt.setTexture2D(Y,0),Nt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Y.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,Y.unpackAlignment);let Rt=N.getParameter(N.UNPACK_ROW_LENGTH),en=N.getParameter(N.UNPACK_IMAGE_HEIGHT),on=N.getParameter(N.UNPACK_SKIP_PIXELS),L=N.getParameter(N.UNPACK_SKIP_ROWS),X=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,qt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,qt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,je),N.pixelStorei(N.UNPACK_SKIP_ROWS,it),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Qe);let q=E.isDataArrayTexture||E.isData3DTexture,oe=Y.isDataArrayTexture||Y.isData3DTexture;if(E.isDepthTexture){let de=Xe.get(E),me=Xe.get(Y),pe=Xe.get(de.__renderTarget),xe=Xe.get(me.__renderTarget);De.bindFramebuffer(N.READ_FRAMEBUFFER,pe.__webglFramebuffer),De.bindFramebuffer(N.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Re=0;Re<Ne;Re++)q&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Xe.get(E).__webglTexture,$,Qe+Re),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Xe.get(Y).__webglTexture,be,Wt+Re)),N.blitFramebuffer(je,it,Ue,Fe,st,Ut,Ue,Fe,N.DEPTH_BUFFER_BIT,N.NEAREST);De.bindFramebuffer(N.READ_FRAMEBUFFER,null),De.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if($!==0||E.isRenderTargetTexture||Xe.has(E)){let de=Xe.get(E),me=Xe.get(Y);De.bindFramebuffer(N.READ_FRAMEBUFFER,gr),De.bindFramebuffer(N.DRAW_FRAMEBUFFER,ns);for(let pe=0;pe<Ne;pe++)q?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,de.__webglTexture,$,Qe+pe):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,de.__webglTexture,$),oe?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,me.__webglTexture,be,Wt+pe):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,me.__webglTexture,be),$!==0?N.blitFramebuffer(je,it,Ue,Fe,st,Ut,Ue,Fe,N.COLOR_BUFFER_BIT,N.NEAREST):oe?N.copyTexSubImage3D(Nt,be,st,Ut,Wt+pe,je,it,Ue,Fe):N.copyTexSubImage2D(Nt,be,st,Ut,je,it,Ue,Fe);De.bindFramebuffer(N.READ_FRAMEBUFFER,null),De.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else oe?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(Nt,be,st,Ut,Wt,Ue,Fe,Ne,zt,Ye,qt.data):Y.isCompressedArrayTexture?N.compressedTexSubImage3D(Nt,be,st,Ut,Wt,Ue,Fe,Ne,zt,qt.data):N.texSubImage3D(Nt,be,st,Ut,Wt,Ue,Fe,Ne,zt,Ye,qt):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,be,st,Ut,Ue,Fe,zt,Ye,qt.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,be,st,Ut,qt.width,qt.height,zt,qt.data):N.texSubImage2D(N.TEXTURE_2D,be,st,Ut,Ue,Fe,zt,Ye,qt);N.pixelStorei(N.UNPACK_ROW_LENGTH,Rt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,en),N.pixelStorei(N.UNPACK_SKIP_PIXELS,on),N.pixelStorei(N.UNPACK_SKIP_ROWS,L),N.pixelStorei(N.UNPACK_SKIP_IMAGES,X),be===0&&Y.generateMipmaps&&N.generateMipmap(Nt),De.unbindTexture()},this.initRenderTarget=function(E){Xe.get(E).__webglFramebuffer===void 0&&tt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?tt.setTextureCube(E,0):E.isData3DTexture?tt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?tt.setTexture2DArray(E,0):tt.setTexture2D(E,0),De.unbindTexture()},this.resetState=function(){j=0,A=0,T=null,De.reset(),B.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ot._getUnpackColorSpace()}};var zu=ff(Bu()),pr=null,Ac=!1;async function ku(){if(Ac)return pr;if(pr=await(0,zu.default)({locateFile:()=>typeof window<"u"&&window.STEPVIEWER_WASM_URL||typeof globalThis<"u"&&globalThis.STEPVIEWER_WASM_URL||"/vendor/stepviewer/occt-import-js.wasm"}),!pr||typeof pr.ReadStepFile!="function")throw new Error("WASM \u521D\u59CB\u5316\u5931\u8D25\uFF1AReadStepFile \u65B9\u6CD5\u4E0D\u53EF\u7528");return Ac=!0,pr}function Vu(i){if(!Ac||!pr)throw new Error("StepParser \u672A\u521D\u59CB\u5316\uFF0C\u8BF7\u5148\u8C03\u7528 await initParser()");let e=i instanceof ArrayBuffer?new Uint8Array(i):i;if(!e||e.byteLength===0)throw new Error("STEP \u6587\u4EF6\u4E3A\u7A7A");let t=0;for(e.length>=3&&e[0]===239&&e[1]===187&&e[2]===191&&(t=3);t<e.length&&(e[t]===32||e[t]===9||e[t]===10||e[t]===13);)t++;let n=Math.min(e.length-t,32),r=new TextDecoder("ascii").decode(e.slice(t,t+n));if(!r.startsWith("ISO-10303-21"))throw new Error(`\u6587\u4EF6\u5934\u4E0D\u662F ISO-10303-21\uFF08\u9996\u6BB5: ${JSON.stringify(r.slice(0,24))}\uFF09\uFF0C\u8BF7\u786E\u8BA4\u4E0A\u4F20\u7684\u662F\u5408\u6CD5 STEP \u6587\u4EF6`);try{return pr.ReadStepFile(e,null)}catch(s){throw new Error("STEP \u89E3\u6790\u5F02\u5E38\uFF08occt \u629B\u51FA\uFF09: "+(s?.message||String(s)))}}function Hu(i,e,t={}){let{scene:n,camera:r,controls:s}=e,{showEdges:l=!0,asyncEdges:c=!0,batchSize:u=1,onProgress:h}=t;if(!i)throw new Error("\u89E3\u6790\u7ED3\u679C\u4E3A\u7A7A");if(i.success===!1){let m=!!(i.root&&(i.root.name||Array.isArray(i.root.meshes)&&i.root.meshes.length>0||Array.isArray(i.root.children)&&i.root.children.length>0)),x=Array.isArray(i.meshes)?i.meshes.length:0,_;throw!m&&x===0?_="\u672A\u8BC6\u522B\u5230\u4EFB\u4F55\u51E0\u4F55\u4F53\uFF08STEP \u7ED3\u6784\u635F\u574F / \u8BED\u6CD5\u9519\u8BEF\uFF0C\u8BE6\u89C1\u6D4F\u89C8\u5668\u63A7\u5236\u53F0\uFF09":x===0?_="\u8BC6\u522B\u5230\u6811\u7ED3\u6784\u4F46\u672A\u751F\u6210\u4EFB\u4F55 mesh\uFF08\u53EF\u80FD\u51E0\u4F55\u7C7B\u578B\u4E0D\u88AB occt \u652F\u6301\uFF09":_="\u89E3\u6790\u4E2D\u9014\u5931\u8D25\uFF08\u90E8\u5206 mesh \u5DF2\u751F\u6210\u4F46\u672A\u5B8C\u6574\uFF0C\u8BE6\u89C1\u6D4F\u89C8\u5668\u63A7\u5236\u53F0 occt \u9519\u8BEF\u65E5\u5FD7\uFF09",new Error("STEP \u89E3\u6790\u5931\u8D25\uFF1A"+_)}if(!i.meshes||!Array.isArray(i.meshes)||i.meshes.length===0)throw new Error("\u89E3\u6790\u7ED3\u679C\u4E0D\u5305\u542B\u4EFB\u4F55 mesh");let f=i.meshes.length;return new Promise(m=>{let x=new Map,_=new Vn,y=new Vn;y.visible=l&&!c,_.add(y);let S=0,v=0,p=new Map,D=new Map;(function H(W){Array.isArray(W)&&W.forEach((ee,Z)=>{let Q=(ee.name||"body_"+Z)+"|"+Z+"|"+Math.random().toString(36).slice(2,7);Array.isArray(ee.meshes)&&ee.meshes.forEach(ce=>{p.set(ce,Q),D.set(ce,ee.name||"\u96F6\u4EF6 "+(Z+1))}),ee.children&&ee.children.length>0&&H(ee.children)})})(i.root?i.root.children||[]:[]);let C=new Map;function F(H,W,ee){return Math.round(H/1)+"|"+Math.round(W/1)+"|"+Math.round(ee/1)}h&&h({phase:"render",current:0,total:f,message:"\u5F00\u59CB\u6E32\u67D3\u6A21\u578B..."});let O=new Set;(function H(W){Array.isArray(W)&&W.forEach(ee=>{Array.isArray(ee.meshes)&&ee.meshes.forEach(Z=>O.add(Z)),ee.children&&ee.children.length>0&&H(ee.children)})})(i.root?i.root.children||[]:[]);let I=(i.meshes||[]).length,V=0,j=0,A=[];for(let H=0;H<I;H++)O.has(H)||(V++,A.length<5&&A.push(H));O.forEach(H=>{(H<0||H>=I)&&j++}),console.log("[StepParser] mesh \u5BF9\u8D26: result.meshes="+I+" treeNode.meshes \u7D22\u5F15="+O.size+" mesh \u5728 tree \u4E2D\u7F3A\u5931="+V+" tree \u7D22\u5F15\u8D85\u51FA result.meshes="+j,"\u793A\u4F8B\u7F3A\u5931 mesh \u4E0B\u6807:",A),console.log("[StepParser] occt root \u5B50\u8282\u70B9\u6570\u91CF:",Array.isArray(i.root&&i.root.children)?i.root.children.length:0);function T(){if(!n||!r||!s||s._aifixDisposed){z();return}let H=0;for(;H<u&&S<f;){let W=i.meshes[S];h&&h({phase:"render",current:S+1,total:f,message:`\u6E32\u67D3\u96F6\u4EF6 ${S+1}/${f}`,percent:Math.round((S+1)/f*100)});let ee=new Map,Z=W.attributes.position.array,Q=W.attributes.normal?W.attributes.normal.array:null,ce=W.index?W.index.array:null,re=[],ve=[],ye=[],Je=[],gt=0,Ct=!1,Dt=[1,1,1];if(!!(W.brep_faces&&W.brep_faces.length>0))for(let Ke=0;Ke<W.brep_faces.length;Ke++){let N=W.brep_faces[Ke],Ve;N.color&&Array.isArray(N.color)&&N.color.length>=3?(Ve=[N.color[0],N.color[1],N.color[2]],Ct=!0):W.color&&Array.isArray(W.color)&&W.color.length>=3?Ve=[W.color[0],W.color[1],W.color[2]]:Ve=Dt,ee.set(v+Ke,{r:Ve[0],g:Ve[1],b:Ve[2]});let dt=ce?Math.max(0,Math.min(N.last,ce.length/3-1)-N.first+1):0;for(let bt=0;bt<dt;bt++){let De=N.first+bt,St=ce[De*3],Xe=ce[De*3+1],tt=ce[De*3+2];for(let P of[St,Xe,tt])re.push(Z[P*3],Z[P*3+1],Z[P*3+2]),Q&&ve.push(Q[P*3],Q[P*3+1],Q[P*3+2]),ye.push(Ve[0],Ve[1],Ve[2]);Je.push(gt,gt+1,gt+2),gt+=3}N.first=gt/3-dt,N.last=N.first+dt-1}else{let Ke;W.color?Ke=[W.color[0],W.color[1],W.color[2]]:Ke=Dt;let N=Z.length/3;for(let Ve=0;Ve<N;Ve++)ye.push(Ke[0],Ke[1],Ke[2]);if(re.push(...Z),Q&&ve.push(...Q),ce)for(let Ve=0;Ve<ce.length;Ve++)Je.push(ce[Ve]);else for(let Ve=0;Ve<N;Ve++)Je.push(Ve)}let se=new nn;se.setAttribute("position",new Vt(new Float32Array(re),3)),ve.length>0?se.setAttribute("normal",new Vt(new Float32Array(ve),3)):W.attributes.normal&&se.setAttribute("normal",new Vt(W.attributes.normal.array,3)),se.setAttribute("color",new Vt(new Float32Array(ye),3)),Je.length>0&&se.setIndex(new bn(new Uint32Array(Je),1));let ue=new Rs({color:16777215,vertexColors:!0,side:Rn,polygonOffset:!0,polygonOffsetFactor:1,metalness:.3,roughness:.4});ue.polygonOffsetUnit=1;let Pe=new pn(se,ue);Pe.userData.meshIndex=S;let ot=0,He=0,ut=0;if(W.attributes.position){let Ke=W.attributes.position.array;if(Ke.length/3>0){let Ve=1/0,dt=1/0,bt=1/0,De=-1/0,St=-1/0,Xe=-1/0;for(let tt=0;tt<Ke.length;tt+=3){let P=Ke[tt],w=Ke[tt+1],J=Ke[tt+2];P<Ve&&(Ve=P),P>De&&(De=P),w<dt&&(dt=w),w>St&&(St=w),J<bt&&(bt=J),J>Xe&&(Xe=J)}ot=(Ve+De)/2,He=(dt+St)/2,ut=(bt+Xe)/2}}let Ft=p.get(S);if(!Ft){let Ke=F(ot,He,ut);C.has(Ke)?Ft=C.get(Ke):(Ft="geomhash_"+Ke,C.set(Ke,Ft))}Pe.userData.bodyId=Ft;let ft=D.get(S);if(ft&&(Pe.userData.bodyLabel=ft,Pe.userData.productName=ft,Pe.name||(Pe.name=ft)),_.add(Pe),W.brep_faces&&W.brep_faces.length>0){for(let Ke=0;Ke<W.brep_faces.length;Ke++)W.brep_faces[Ke].globalId=v+Ke;x.set(Pe,{faces:W.brep_faces,geometry:se,baseColors:new Float32Array(ye),stpFaceColorMap:ee,occtPerFaceColorUsed:Ct}),v+=W.brep_faces.length}if(l&&!c){let Ke=new zi({color:2236962}),N=null;W.brep_faces&&W.brep_faces.length>0&&(N=Gu(se,W.brep_faces)),N||(N=new Xr(se,5));let Ve=new ir(N,Ke);Ve.userData.meshIndex=S,y.add(Ve)}S++,H++}S<f?requestAnimationFrame(T):z()}function z(){if(!n||!r||!s||s._aifixDisposed){m({meshBrepMap:x,meshes:i.meshes,treeData:[],currentModel:_});return}let H=new Cn().setFromObject(_),W=H.getCenter(new G);_.position.sub(W);let ee=H.getSize(new G),Q=Math.max(ee.x,ee.y,ee.z)*2;r.position.set(Q,Q,Q),s.target.set(0,0,0),s.update(),n.add(_);let ce=Wu(i.root?i.root.children||[]:[],0,p);h&&h({phase:"complete",current:f,total:f,message:"\u52A0\u8F7D\u5B8C\u6210",percent:100}),l&&c&&kx(_,y,f,h,x),m({meshBrepMap:x,meshes:i.meshes,treeData:ce,currentModel:_})}requestAnimationFrame(T)})}function Gu(i,e){if(!e||!Array.isArray(e)||e.length===0||!i||!i.attributes||!i.attributes.position)return null;let t=i.attributes.position.array,n=i.index?i.index.array:null,r=n?n.length/3:t.length/9;if(r===0)return null;let s=new Int32Array(r).fill(-1);for(let _=0;_<e.length;_++){let y=e[_];if(typeof y.first!="number"||typeof y.last!="number")continue;let S=Math.min(y.last,r-1);for(let v=y.first;v<=S;v++)s[v]=_}let l=1e4,c=new Map;function u(_){return Math.round(t[_*3]*l)+","+Math.round(t[_*3+1]*l)+","+Math.round(t[_*3+2]*l)}function h(_,y,S){let v=u(_),p=u(y),D=v<p?v+"|"+p:p+"|"+v,C=c.get(D);C||(C=[],c.set(D,C));let F=v<p?_:y,O=v<p?y:_;C.push({triIdx:S,faceId:s[S],a:F,b:O})}for(let _=0;_<r;_++){let y=n?n[_*3]:_*3,S=n?n[_*3+1]:_*3+1,v=n?n[_*3+2]:_*3+2;h(y,S,_),h(S,v,_),h(y,v,_)}let f=[];for(let[,_]of c){if(_.length===1){f.push(_[0].a,_[0].b);continue}new Set(_.map(S=>S.faceId)).size>1&&f.push(_[0].a,_[0].b)}if(f.length===0)return null;let m=new Float32Array(f.length*3);for(let _=0;_<f.length;_++){let y=f[_];m[_*3]=t[y*3],m[_*3+1]=t[y*3+1],m[_*3+2]=t[y*3+2]}let x=new nn;return x.setAttribute("position",new Vt(m,3)),x}function kx(i,e,t,n,r){n&&n({phase:"edges",current:0,total:t,message:"\u751F\u6210\u8FB9\u7F18\u7EBF...",percent:95});let s=i.children.filter(h=>h.isMesh),l=0,c=5;function u(){let h=0;for(;h<c&&l<s.length;){let f=s[l],m=new zi({color:2236962}),x=r?r.get(f):null,_=null;x&&x.faces&&x.faces.length>0&&(_=Gu(f.geometry,x.faces)),_||(_=new Xr(f.geometry,5));let y=new ir(_,m);y.userData.meshIndex=f.userData.meshIndex,(f.visible===!1||f.userData.bodyHidden===!0)&&(y.visible=!1),e.add(y),n&&n({phase:"edges",current:l+1,total:s.length,message:`\u751F\u6210\u8FB9\u7F18\u7EBF ${l+1}/${s.length}`,percent:95+Math.round((l+1)/s.length*5)}),l++,h++}l<s.length?requestAnimationFrame(u):(e.visible=!0,n&&n({phase:"edges",current:s.length,total:s.length,message:"\u8FB9\u7F18\u7EBF\u751F\u6210\u5B8C\u6210",percent:100}))}setTimeout(()=>requestAnimationFrame(u),50)}function Wu(i,e=0,t=null){return(i||[]).map((n,r)=>{let s=null;t&&Array.isArray(n.meshes)&&n.meshes.length>0&&(s=t.get(n.meshes[0])||null);let l={id:e+"_"+r+"_"+Math.random().toString(36).substr(2,5),bodyId:s,label:n.name||"\u96F6\u4EF6 "+(r+1),type:n.children&&n.children.length>0?"assembly":"part",level:e,meshIndices:Array.isArray(n.meshes)?[...n.meshes]:[],raw:n};return n.children&&n.children.length>0&&(l.children=Wu(n.children,e+1,t)),l})}var Xu={type:"change"},Rc={type:"start"},Yu={type:"end"},tl=new Bi,qu=new En,Vx=Math.cos(70*cr.DEG2RAD),an=new G,Pn=2*Math.PI,Gt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Cc=1e-6,nl=class extends Ns{constructor(e,t=null){super(e,t),this.state=Gt.NONE,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Hi.ROTATE,MIDDLE:Hi.DOLLY,RIGHT:Hi.PAN},this.touches={ONE:Gi.ROTATE,TWO:Gi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new Mn,this._lastTargetPosition=new G,this._quat=new Mn().setFromUnitVectors(e.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Yr,this._sphericalDelta=new Yr,this._scale=1,this._panOffset=new G,this._rotateStart=new pt,this._rotateEnd=new pt,this._rotateDelta=new pt,this._panStart=new pt,this._panEnd=new pt,this._panDelta=new pt,this._dollyStart=new pt,this._dollyEnd=new pt,this._dollyDelta=new pt,this._dollyDirection=new G,this._mouse=new pt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Gx.bind(this),this._onPointerDown=Hx.bind(this),this._onPointerUp=Wx.bind(this),this._onContextMenu=Kx.bind(this),this._onMouseWheel=Yx.bind(this),this._onKeyDown=Zx.bind(this),this._onTouchStart=$x.bind(this),this._onTouchMove=Jx.bind(this),this._onMouseDown=Xx.bind(this),this._onMouseMove=qx.bind(this),this._interceptControlDown=jx.bind(this),this._interceptControlUp=Qx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Xu),this.update(),this.state=Gt.NONE}update(e=null){let t=this.object.position;an.copy(t).sub(this.target),an.applyQuaternion(this._quat),this._spherical.setFromVector3(an),this.autoRotate&&this.state===Gt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Pn:n>Math.PI&&(n-=Pn),r<-Math.PI?r+=Pn:r>Math.PI&&(r-=Pn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let l=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=l!=this._spherical.radius}if(an.setFromSpherical(this._spherical),an.applyQuaternion(this._quatInverse),t.copy(this.target).add(an),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let l=null;if(this.object.isPerspectiveCamera){let c=an.length();l=this._clampDistance(c*this._scale);let u=c-l;this.object.position.addScaledVector(this._dollyDirection,u),this.object.updateMatrixWorld(),s=!!u}else if(this.object.isOrthographicCamera){let c=new G(this._mouse.x,this._mouse.y,0);c.unproject(this.object);let u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=u!==this.object.zoom;let h=new G(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(c),this.object.updateMatrixWorld(),l=an.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;l!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(l).add(this.object.position):(tl.origin.copy(this.object.position),tl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(tl.direction))<Vx?this.object.lookAt(this.target):(qu.setFromNormalAndCoplanarPoint(this.object.up,this.target),tl.intersectPlane(qu,this.target))))}else if(this.object.isOrthographicCamera){let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),l!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Cc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Cc||this._lastTargetPosition.distanceToSquared(this.target)>Cc?(this.dispatchEvent(Xu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Pn/60*this.autoRotateSpeed*e:Pn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){an.setFromMatrixColumn(t,0),an.multiplyScalar(-e),this._panOffset.add(an)}_panUp(e,t){this.screenSpacePanning===!0?an.setFromMatrixColumn(t,1):(an.setFromMatrixColumn(t,0),an.crossVectors(this.object.up,an)),an.multiplyScalar(e),this._panOffset.add(an)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;an.copy(r).sub(this.target);let s=an.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,l=n.width,c=n.height;this._mouse.x=r/l*2-1,this._mouse.y=-(s/c)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Pn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Pn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Pn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Pn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let l=(e.pageX+t.x)*.5,c=(e.pageY+t.y)*.5;this._updateZoomParameters(l,c)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new pt,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Hx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Gx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Wx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Yu),this.state=Gt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Xx(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Hi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Gt.DOLLY;break;case Hi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Gt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Gt.ROTATE}break;case Hi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Gt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Gt.PAN}break;default:this.state=Gt.NONE}this.state!==Gt.NONE&&this.dispatchEvent(Rc)}function qx(i){switch(this.state){case Gt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Gt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Gt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Yx(i){this.enabled===!1||this.enableZoom===!1||this.state!==Gt.NONE||(i.preventDefault(),this.dispatchEvent(Rc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Yu))}function Zx(i){this.enabled!==!1&&this._handleKeyDown(i)}function $x(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Gi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Gt.TOUCH_ROTATE;break;case Gi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Gt.TOUCH_PAN;break;default:this.state=Gt.NONE}break;case 2:switch(this.touches.TWO){case Gi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Gt.TOUCH_DOLLY_PAN;break;case Gi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Gt.TOUCH_DOLLY_ROTATE;break;default:this.state=Gt.NONE}break;default:this.state=Gt.NONE}this.state!==Gt.NONE&&this.dispatchEvent(Rc)}function Jx(i){switch(this._trackPointer(i),this.state){case Gt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Gt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Gt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Gt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Gt.NONE}}function Kx(i){this.enabled!==!1&&i.preventDefault()}function jx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Qx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Pc(i,e,t=.6){if(t<0||t>1)throw new Error("alpha must be in [0, 1], got "+t);return[i[0]*(1-t)+e[0]*t,i[1]*(1-t)+e[1]*t,i[2]*(1-t)+e[2]*t]}function Zu(i,e){let t=Array.isArray(i)?i:[],n=Array.isArray(e)?e:[],r=new Map;n.forEach((c,u)=>{let h=Number(c&&c.faceCount);!Number.isFinite(h)||h<=0||(r.has(h)||r.set(h,[]),r.get(h).push(u))});let s=new Map,l=[];return t.forEach((c,u)=>{let h=Number(c&&c.face_count);if(!Number.isFinite(h)||h<=0)return;let f=r.get(h)||[],m=s.get(h)||0;m>=f.length||(l.push({shellIndex:u,meshIndex:f[m],face_count:h}),s.set(h,m+1))}),l}function $u(){let i=null,e=null,t=null,n=null,r=null,s=null,l=null,c=null,u=null,h=null,f=new Map,m=[],x=null,_=[],y=new Mn,S=200,v=200,p=new G,D=new G,C={x:0,y:0},F=new G,O=new G,I=new G,V=new G,j=new G(0,0,1),A=new G,T=new G,z=new G,H=new G,W=new En,ee=new G,Z=new G(1,1,1).normalize(),Q=4,ce=null,re=null,ve=null,ye=0,Je=new yt(16715792);function gt(L,X){L.up.set(0,0,1);let q=new nl(L,X);return q.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},q.enableRotate=!1,q.enableZoom=!1,q.enablePan=!1,q.zoomToCursor=!1,q.enableDamping=!1,q.rotateSpeed=0,q.zoomSpeed=0,q.target.copy(p),tt(q),N(q,L,X),q}let Ct=new G,Dt=new G,Lt=new Mn,se=0,ue=0,Pe=1,ot=.0012*Math.PI,He=new On,ut=new G,Ft=!1,ft=0;function Ke(){return He.setFromQuaternion(y,"YXZ"),ut.set(0,0,1).applyQuaternion(y),{orient:[y.x,y.y,y.z,y.w],eulerYXZ_deg:[He.x*180/Math.PI,He.y*180/Math.PI,He.z*180/Math.PI],eyeDir:[ut.x,ut.y,ut.z],radius:S,rotateDx:se,rotateDy:ue}}function N(L,X,q){let oe=xe=>{((xe.buttons||0)&2?2:xe.button)===0&&(xe.button===0&&xe.preventDefault(),q.setPointerCapture?.(xe.pointerId))},de=xe=>{(xe.buttons||0)&1&&(se+=xe.movementX??0,ue+=xe.movementY??0)},me=xe=>{q.releasePointerCapture?.(xe.pointerId)},pe=xe=>{xe.preventDefault();let Re=Ce(xe,!0);Re&&Ee(Re);let Ae=xe.deltaY>0?1.1:1/1.1;Pe*=Ae};q.addEventListener("pointerdown",oe),q.addEventListener("pointermove",de),q.addEventListener("pointerup",me),q.addEventListener("pointercancel",me),q.addEventListener("wheel",pe,{passive:!1});{let xe=new G().subVectors(X.position,p).normalize();xe.lengthSq()>1e-6&&y.setFromUnitVectors(j,xe)}L.quaternionRotateRig={setOrientFromEyeDir(xe){y.setFromUnitVectors(j,xe.clone().normalize())},getEyeDir(){return new G(0,0,1).applyQuaternion(y)}}}function Ve(){!se&&!ue||(Dt.set(0,1,0).applyQuaternion(y).normalize(),Lt.setFromAxisAngle(Dt,-se*ot),y.premultiply(Lt),Ct.set(1,0,0).applyQuaternion(y).normalize(),Lt.setFromAxisAngle(Ct,-ue*ot),y.premultiply(Lt),se=0,ue=0)}function dt(){Pe!==1&&(bt(Pe),Pe=1)}function bt(L){S=Math.max(S*L,.001),v=Math.max(v*L,.001)}function De(){c&&c.position.copy(D)}function St(){C.x=0,C.y=0,F.set(0,0,0)}function Xe(){if(!C.x&&!C.y){F.set(0,0,0);return}let L=t?.domElement?.clientHeight||1,X=2*S*Math.tan(cr.degToRad(e.fov*.5))/L;O.setFromMatrixColumn(e.matrixWorld,0),I.setFromMatrixColumn(e.matrixWorld,1),F.copy(O).multiplyScalar(-C.x*X).addScaledVector(I,C.y*X)}function tt(L){L.update=function(){return!e||L._aifixDisposed?!1:(Ve(),dt(),A.copy(j).applyQuaternion(y).multiplyScalar(S),e.quaternion.copy(y),e.position.copy(p).add(A).sub(F),e.updateMatrixWorld(),Xe(),e.position.copy(p).add(A).add(F),e.updateMatrixWorld(),he(),!0)}}function P(){return v}function w(){return new G(0,0,1).applyQuaternion(y)}function J(L){n?.quaternionRotateRig&&n.quaternionRotateRig.setOrientFromEyeDir(L)}function he(){if(typeof ve!="function")return;let L=P();ye&&Math.abs(L-ye)/ye<.005||(ye=L,ve(L,!1))}function fe(L,X,q,oe){let de=L.get(X),me=de?.geometry?.attributes?.color;if(!me||!q)return!1;let pe=me.array,xe=de.geometry.index?de.geometry.index.array:null,Re=!1;for(let Ae=q.first;Ae<=q.last;Ae++){let Te,Me,at;xe?(Te=xe[Ae*3],Me=xe[Ae*3+1],at=xe[Ae*3+2]):(Te=Ae*3,Me=Ae*3+1,at=Ae*3+2),pe[Te*3]=oe.r,pe[Te*3+1]=oe.g,pe[Te*3+2]=oe.b,pe[Me*3]=oe.r,pe[Me*3+1]=oe.g,pe[Me*3+2]=oe.b,pe[at*3]=oe.r,pe[at*3+1]=oe.g,pe[at*3+2]=oe.b,Re=!0}return Re}function K(L){let X=L.clientWidth||L.offsetWidth||1,q=L.clientHeight||L.offsetHeight||1;i=new Ss,i.background=null,e=new xn(45,X/q,.1,1e4),e.position.set(100,100,100),t=new jo({antialias:!0,alpha:!0}),t.setSize(X,q),t.setPixelRatio(window.devicePixelRatio),L.appendChild(t.domElement),n=gt(e,t.domElement);let oe=new Ls(16777215,.7);i.add(oe);let de=new Is(16777215,5592405,.5);i.add(de);let me=new sr(16777215,.4);me.position.set(100,100,100),i.add(me);let pe=new sr(16777215,.4);pe.position.set(-100,100,-100),i.add(pe);let xe=new sr(16777215,.3);xe.position.set(0,-100,0),i.add(xe),c=new Us(80),c.visible=!0,i.add(c),s=new Fs,l=new pt;let Re=t.domElement;return Re.addEventListener("pointerdown",B),Re.addEventListener("pointermove",_e),Re.addEventListener("pointerup",le),Re.addEventListener("pointercancel",We),Re.addEventListener("lostpointercapture",We),{scene:i,camera:e,renderer:t,controls:n}}function Le(){if(r=requestAnimationFrame(Le),!n||!t||!i||!e)return;n.update(),t.render(i,e),(se!==0||ue!==0||Ft)&&performance.now()-ft>100&&(ft=performance.now(),console.log("[3D debug]",Ke()))}function Ie(){r&&(cancelAnimationFrame(r),r=null)}function et(L){if(!L||!e||!t)return;let X=L.clientWidth||L.offsetWidth||1,q=L.clientHeight||L.offsetHeight||1;e.aspect=X/q,e.updateProjectionMatrix(),t.setSize(X,q),n&&typeof n.handleResize=="function"&&n.handleResize()}function Ze(){h&&(i.remove(h),h.geometry.dispose(),h.material.dispose(),h=null)}function ae(){Ze(),Xn(),Ye(),f.clear(),i&&i.children.filter(X=>X.isGroup).forEach(X=>{i.remove(X),X.traverse(q=>{(q.isMesh||q.isLineSegments||q.isLine)&&(q.geometry&&q.geometry.dispose(),q.material&&q.material.dispose())})}),u&&(u=null)}function Se(L){f=L}function rt(L){u=L,L&&$e()}function $e(){if(!u||!n||!e)return;u.updateMatrixWorld(!0);let L=new Cn().setFromObject(u);L.isEmpty()||(L.getCenter(D),p.copy(D),n.target.copy(p),St(),v=S,De(),n.update(),typeof ve=="function"&&(ye=v,ve(v,!0)))}function ze(L){let X=t.domElement.getBoundingClientRect();return{x:L.clientX-X.left,y:L.clientY-X.top}}function nt(L){return(L.buttons||0)&2?2:L.button}function B(L){if(!t)return;(L.button===0||nt(L)===2)&&L.preventDefault();let X=ze(L);ce={pointerId:L.pointerId,button:nt(L),startX:X.x,startY:X.y,lastX:X.x,lastY:X.y,moved:!1},ce.button===0&&we(L)}function Ce(L,X){if(!e||!s)return null;let q=lt(L);if(!q)return null;if(u){s.setFromCamera(q,e);let oe=u.children.length?u.children:[u],de=s.intersectObjects(oe,!0);for(let me=0;me<de.length;me++){let pe=de[me];if(pe&&pe.object&&pe.object.isMesh&&Bt(pe.object)&&pe.point)return pe.point}}return!X||(T.copy(j).applyQuaternion(y).normalize(),W.setFromNormalAndCoplanarPoint(T,p),s.setFromCamera(q,e),!s.ray.intersectPlane(W,ee))?null:ee}function we(L){let X=Ce(L,!1);X&&Ee(X)}function Ee(L){if(!e||!t||!n)return!1;T.copy(j).applyQuaternion(y).normalize(),Xe(),z.copy(p).addScaledVector(T,S).add(F).sub(L);let X=z.dot(T);if(!(X>.001))return!1;H.copy(z).addScaledVector(T,-X),O.set(1,0,0).applyQuaternion(y).normalize(),I.set(0,1,0).applyQuaternion(y).normalize();let q=t.domElement.clientHeight||1,oe=2*X*Math.tan(cr.degToRad(e.fov*.5))/q;return oe>1e-12?(p.copy(L),S=X,C.x=-H.dot(O)/oe,C.y=H.dot(I)/oe,n.target.copy(p),e.quaternion.copy(y),e.updateMatrixWorld(),Xe(),e.position.copy(p).addScaledVector(T,S).add(F),e.updateMatrixWorld(),!0):!1}function _e(L){if(!ce||L.pointerId!==ce.pointerId)return;let X=ze(L);if(!ce.moved){let q=X.x-ce.startX,oe=X.y-ce.startY;Math.sqrt(q*q+oe*oe)>=Q&&(ce.moved=!0)}ce.button===2&&(C.x+=X.x-ce.lastX,C.y+=X.y-ce.lastY),ce.lastX=X.x,ce.lastY=X.y}function le(L){if(!ce||L.pointerId!==ce.pointerId)return;let X=!ce.moved&&ce.button===0;ce=null,X&&typeof re=="function"&&re(L)}function We(){ce=null}function lt(L){if(!t||!l)return l;let X=t.domElement.getBoundingClientRect();return l.x=(L.clientX-X.left)/X.width*2-1,l.y=-((L.clientY-X.top)/X.height)*2+1,l}function Bt(L){let X=L;for(;X;){if(X.visible===!1)return!1;X=X.parent}return!0}function ke(L){if(!u||!Array.isArray(L)||L.length===0)return;Xn();let X=new Set;u.traverse(q=>{if(q.isMesh&&L.includes(q.userData.meshIndex)){let oe=q.userData.bodyId||"mesh_"+q.userData.meshIndex;oe&&X.add(oe)}}),X.forEach(q=>Wn(q,null))}function wn(L){if(!u||!Array.isArray(L)||L.length===0)return 0;let X=L.map(de=>String(de||"").trim().toLowerCase()).filter(Boolean);if(X.length===0)return 0;Xn(),Ri();let q=new Set;u.traverse(de=>{if(!de.isMesh)return;let me=String(de.userData?.bodyId||""),pe=me.includes("|")?me.split("|")[0]:me,xe=[de.name,de.userData?.label,de.userData?.name,de.userData?.bodyLabel,de.userData?.productName,de.userData?.stepName,pe,me].map(Te=>String(Te||"").trim().toLowerCase()).filter(Boolean);if(!X.some(Te=>xe.some(Me=>Me===Te||Me.startsWith(Te))))return;let Ae=de.userData?.bodyId||`mesh_${de.userData?.meshIndex??de.uuid}`;Ae&&q.add(Ae)});let oe=0;return q.forEach(de=>{Wn(de,null)&&(oe+=1)}),oe}let hn=new yt(16715792),ei=new Set,hi=new Map;function Ci(L){return L&&L.userData?L.userData.bodyId:null}function zn(L){let X=[];return!L||!u||u.traverse(q=>{q.isMesh&&q.userData&&q.userData.bodyId===L&&X.push(q)}),X}function Wn(L,X){if(!L||ei.has(L))return!1;let q=zn(L),oe=q.length>0?q:X&&X.isMesh?[X]:[];return oe.length===0?!1:(oe.forEach(de=>{let me=f.get(de),xe=(me?.geometry||de.geometry)?.attributes?.color;if(!xe)return;me&&!me.baseColors&&(me.baseColors=new Float32Array(xe.array));let Re=xe.array,Ae=me&&me.baseColors?me.baseColors:new Float32Array(xe.array);for(let Te=0;Te<Re.length;Te+=3)Re[Te]=Ae[Te]*.4+hn.r*.6,Re[Te+1]=Ae[Te+1]*.4+hn.g*.6,Re[Te+2]=Ae[Te+2]*.4+hn.b*.6;xe.needsUpdate=!0}),hi.set(L,oe),ei.add(L),!0)}function b(L){if(!L||!L.isMesh)return!1;let X=Ci(L)||L.uuid;return Wn(X,L)}function ti(L){if(!L||!ei.has(L))return;(hi.get(L)||[]).forEach(q=>{let oe=f.get(q);if(oe&&oe.geometry&&oe.baseColors){let de=oe.geometry.attributes.color;de&&(de.array.set(oe.baseColors),de.needsUpdate=!0)}q.material&&q.userData.__origEmissive&&(q.material.emissive.copy(q.userData.__origEmissive),q.material.emissiveIntensity=q.userData.__origEmissiveIntensity??0,q.userData.__origEmissive=null,q.userData.__origEmissiveIntensity=null)}),ei.delete(L),hi.delete(L)}function wt(L){if(!L)return;if(typeof L=="string"){ti(L);return}let X=Ci(L)||L.uuid;ti(X)}function Xn(){Array.from(ei).forEach(L=>ti(L)),ei.clear(),hi.clear()}function ui(){Ze(),Xn(),Fe(),Ri()}function di(){let L=[];for(let X of _)X&&X.userData&&X.userData.faceId!==void 0&&L.push(X.userData.faceId);return L}function qn(L){if(!Array.isArray(L)||L.length===0)return 0;let X=0;for(let q of L)Number.isFinite(q)&&Yi(q)&&X++;return X}function Yi(L){if(L==null)return!1;let X=mr(L);if(!X)return!1;let{mesh:q,localFaceId:oe}=X,de=f.get(q);if(!de||!de.faces||oe<0||oe>=de.faces.length)return!1;let me=de.faces[oe],pe=de.geometry,xe=pe.attributes.position,Re=pe.index?pe.index.array:null,Ae=me.last-me.first+1;if(Ae<=0)return!1;q.updateMatrixWorld();let Te=q.matrixWorld,Me=new Float32Array(Ae*9),at=0,xt=0,It=new G;for(let $t=me.first;$t<=me.last;$t++){let vn,Ht,tn;if(Re){let ss=$t*3;vn=Re[ss],Ht=Re[ss+1],tn=Re[ss+2]}else vn=$t*3,Ht=$t*3+1,tn=$t*3+2;It.fromBufferAttribute(xe,vn).applyMatrix4(Te);let In=It.x,Dn=It.y,Xs=It.z;It.fromBufferAttribute(xe,Ht).applyMatrix4(Te);let is=It.x,xr=It.y,_r=It.z;It.fromBufferAttribute(xe,tn).applyMatrix4(Te);let qs=It.x,Ys=It.y,Zs=It.z,$s=qs-is,Js=Ys-xr,Ks=Zs-_r,fi=In-is,js=Dn-xr,rs=Xs-_r,Qs=Js*rs-Ks*js,ea=Ks*fi-$s*rs,ta=$s*js-Js*fi;Qs*Qs+ea*ea+ta*ta<1e-18||(Me[at++]=In,Me[at++]=Dn,Me[at++]=Xs,Me[at++]=is,Me[at++]=xr,Me[at++]=_r,Me[at++]=qs,Me[at++]=Ys,Me[at++]=Zs,xt++)}if(xt===0)return!1;let Et=xt===Ae?Me:Me.slice(0,xt*9),Yt=new nn;Yt.setAttribute("position",new Vt(Et,3)),Yt.computeBoundingSphere();let Xt=new wi({color:16711680,side:Rn,transparent:!1,depthTest:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-20,polygonOffsetUnits:-20}),vt=new pn(Yt,Xt);return vt.renderOrder=999,vt.userData={faceId:L},i.add(vt),_.push(vt),!0}function ts(L){if(L==null)return;let X=_.findIndex(q=>q.userData&&q.userData.faceId===L);if(X!==-1){let q=_.splice(X,1)[0];i&&i.remove(q),q.geometry&&q.geometry.dispose(),q.material&&q.material.dispose()}}function Ri(){_.forEach(L=>{i&&i.remove(L),L.geometry&&L.geometry.dispose(),L.material&&L.material.dispose()}),_=[]}function mr(L){let X=null;for(let[q,oe]of f.entries()){if(X)break;let de=oe?.faces;if(Array.isArray(de)){for(let me=0;me<de.length;me++)if(de[me].globalId===L){X={mesh:q,localFaceId:me};break}}}return X}function gr(L){let X=L?.geometry?.attributes?.color;return X?(L.baseColors||(L.baseColors=new Float32Array(X.array)),X):null}function ns(){let L=0;return f.forEach(X=>{let q=X?.geometry?.attributes?.color;!q||!X.baseColors||(q.array.set(X.baseColors),q.needsUpdate=!0,L++)}),L}function E(L,X,q=.6){if(!Array.isArray(L)||L.length===0)return 0;let oe=Array.isArray(X)?X:[X?.r??1,X?.g??0,X?.b??0],de=0;return L.forEach(me=>{let pe=mr(me);if(!pe)return;let{mesh:xe,localFaceId:Re}=pe,Ae=f.get(xe),Te=Ae?.faces?.[Re],Me=gr(Ae);if(!Te||!Me)return;let at=Me.array,xt=Ae.baseColors,It=Ae.geometry.index?Ae.geometry.index.array:null;for(let Et=Te.first;Et<=Te.last;Et++)(It?[It[Et*3],It[Et*3+1],It[Et*3+2]]:[Et*3,Et*3+1,Et*3+2]).forEach(Xt=>{let vt=Xt*3,$t=Pc([xt[vt],xt[vt+1],xt[vt+2]],oe,q);at[vt]=$t[0],at[vt+1]=$t[1],at[vt+2]=$t[2]});Me.needsUpdate=!0,de++}),de}function Y(L,X,q,oe=.85){if(!Array.isArray(X)||X.length===0)return 0;let de=(L||[]).map(Te=>String(Te||"").toLowerCase()).filter(Boolean),me=Array.isArray(q)?q:[q?.r??1,q?.g??0,q?.b??0],pe=new Set(X.map(Te=>Number(Te)).filter(Te=>Number.isFinite(Te))),xe=[];for(let[Te,Me]of f.entries()){let at=String(Te.name||Te.userData?.name||Te.userData?.label||"").toLowerCase(),xt=Me?.faces;if(!Array.isArray(xt)||xt.length===0)continue;let It=de.length===0||de.some(Et=>at.includes(Et));xe.push({brepInfo:Me,faces:xt,nameHit:It,faceCount:xt.length})}let Re=xe.filter(Te=>Te.nameHit);Re.length===0&&(Re=[...xe].sort((Te,Me)=>Me.faceCount-Te.faceCount).slice(0,1));let Ae=0;return Re.forEach(({brepInfo:Te,faces:Me})=>{let at=gr(Te);if(!at)return;let xt=at.array,It=Te.baseColors,Et=Te.geometry.index?Te.geometry.index.array:null;pe.forEach(Yt=>{let Xt=Me[Yt];if(Xt){for(let vt=Xt.first;vt<=Xt.last;vt++)(Et?[Et[vt*3],Et[vt*3+1],Et[vt*3+2]]:[vt*3,vt*3+1,vt*3+2]).forEach(vn=>{let Ht=vn*3,tn=Pc([It[Ht],It[Ht+1],It[Ht+2]],me,oe);xt[Ht]=tn[0],xt[Ht+1]=tn[1],xt[Ht+2]=tn[2]});Ae++}}),at.needsUpdate=!0}),Ae}function te(){for(let[,L]of f.entries())if(L?.occtPerFaceColorUsed)return!0;return!1}function ie(){return te()}function $(L){let X=Array.isArray(L)?L:[];if(X.length===0)return{painted:0,meshCount:0,faceCount:0,matchedShells:0};let q=[];for(let[,xe]of f.entries()){let Re=xe?.faces;!Array.isArray(Re)||Re.length===0||q.push({brepInfo:xe,faces:Re,faceCount:Re.length})}if(q.length===0)return{painted:0,meshCount:0,faceCount:0,matchedShells:0};let oe=Zu(X,q),de=0,me=0;q.forEach(xe=>{me+=xe.faceCount});let pe=(xe,Re,Ae)=>{let Te=xe?.geometry?.attributes?.color;if(!Te||!Re||!Array.isArray(Ae)||Ae.length<3)return!1;let Me=Te.array,at=xe.geometry.index?xe.geometry.index.array:null,xt=Number(Ae[0]),It=Number(Ae[1]),Et=Number(Ae[2]);for(let Yt=Re.first;Yt<=Re.last;Yt++)(at?[at[Yt*3],at[Yt*3+1],at[Yt*3+2]]:[Yt*3,Yt*3+1,Yt*3+2]).forEach(vt=>{let $t=vt*3;Me[$t]=xt,Me[$t+1]=It,Me[$t+2]=Et});return Te.needsUpdate=!0,!0};for(let{shellIndex:xe,meshIndex:Re}of oe){let Ae=X[xe],Te=q[Re];if(!Ae||!Te)continue;let Me=Array.isArray(Ae.rgb_by_local)?Ae.rgb_by_local:[],{brepInfo:at,faces:xt}=Te,It=0,Et=Math.min(xt.length,Me.length);for(let Xt=0;Xt<Et;Xt++){let vt=Me[Xt];!Array.isArray(vt)||vt.length<3||pe(at,xt[Xt],vt)&&(It++,de++)}let Yt=at?.geometry?.attributes?.color;if(Yt&&It>0&&(at.baseColors=new Float32Array(Yt.array),at.stpFaceColorMap&&typeof at.stpFaceColorMap.set=="function"))for(let Xt=0;Xt<Et;Xt++){let vt=Me[Xt];if(!Array.isArray(vt)||vt.length<3)continue;let $t=xt[Xt],vn=Number.isFinite(Number($t?.globalId))?Number($t.globalId):Xt;at.stpFaceColorMap.set(vn,{r:vt[0],g:vt[1],b:vt[2]})}}return{painted:de,meshCount:q.length,faceCount:me,matchedShells:oe.length}}function be(L){let X=new Map;if(L instanceof Map?L.forEach((pe,xe)=>X.set(Number(xe),pe)):Array.isArray(L)?L.forEach(pe=>{pe&&Number.isFinite(Number(pe.face_index))&&Array.isArray(pe.rgb)&&X.set(Number(pe.face_index),pe.rgb)}):L&&typeof L=="object"&&Object.keys(L).forEach(pe=>{X.set(Number(pe),L[pe])}),X.size===0)return{painted:0,meshCount:0,faceCount:0};let q=0,oe=0,de=0,me=(pe,xe,Re)=>{let Ae=pe?.geometry?.attributes?.color;if(!Ae||!xe||!Array.isArray(Re)||Re.length<3)return!1;let Te=Ae.array,Me=pe.geometry.index?pe.geometry.index.array:null,at=Number(Re[0]),xt=Number(Re[1]),It=Number(Re[2]);for(let Et=xe.first;Et<=xe.last;Et++)(Me?[Me[Et*3],Me[Et*3+1],Me[Et*3+2]]:[Et*3,Et*3+1,Et*3+2]).forEach(Xt=>{let vt=Xt*3;Te[vt]=at,Te[vt+1]=xt,Te[vt+2]=It});return Ae.needsUpdate=!0,!0};for(let[,pe]of f.entries()){let xe=pe?.faces;if(!Array.isArray(xe)||xe.length===0)continue;oe++,de+=xe.length;let Re=0;for(let Te=0;Te<xe.length;Te++){let Me=xe[Te],at=Number.isFinite(Number(Me?.globalId))?Number(Me.globalId):Te,xt=X.get(at);xt&&me(pe,Me,xt)&&(Re++,q++)}let Ae=pe?.geometry?.attributes?.color;if(Ae&&Re>0&&(pe.baseColors=new Float32Array(Ae.array),pe.stpFaceColorMap&&typeof pe.stpFaceColorMap.set=="function"))for(let Te=0;Te<xe.length;Te++){let Me=xe[Te],at=Number.isFinite(Number(Me?.globalId))?Number(Me.globalId):Te,xt=X.get(at);xt&&pe.stpFaceColorMap.set(at,{r:xt[0],g:xt[1],b:xt[2]})}}return{painted:q,meshCount:oe,faceCount:de}}function Ue(L){if(!L||!x)return;let X=L.userData?.associatedCone;X&&(x.remove(X),X.geometry&&X.geometry.dispose(),X.material&&X.material.dispose()),x.remove(L),L.geometry&&L.geometry.dispose(),L.material&&L.material.dispose()}function Fe(){x&&i&&(i.remove(x),x.traverse(L=>{L.isMesh&&(L.geometry&&L.geometry.dispose(),L.material&&L.material.dispose())}),x=null)}function Ne(L){let X={vertexCount:0,triangleCount:0,surfaceArea:0,volume:0,bbox:null,bboxSize:null,bboxCenter:null,bboxDiagonal:0};if(!L||!L.attributes||!L.attributes.position)return X;let q=L.attributes.position,oe=q.array,de=oe.length/3;X.vertexCount=de;let me=1/0,pe=1/0,xe=1/0,Re=-1/0,Ae=-1/0,Te=-1/0;for(let Ht=0;Ht<oe.length;Ht+=3){let tn=oe[Ht],In=oe[Ht+1],Dn=oe[Ht+2];tn<me&&(me=tn),tn>Re&&(Re=tn),In<pe&&(pe=In),In>Ae&&(Ae=In),Dn<xe&&(xe=Dn),Dn>Te&&(Te=Dn)}X.bbox={min:{x:me,y:pe,z:xe},max:{x:Re,y:Ae,z:Te}},X.bboxSize={x:Re-me,y:Ae-pe,z:Te-xe},X.bboxCenter={x:(me+Re)/2,y:(pe+Ae)/2,z:(xe+Te)/2},X.bboxDiagonal=Math.sqrt(Math.pow(Re-me,2)+Math.pow(Ae-pe,2)+Math.pow(Te-xe,2));let Me=L.index?L.index.array:null,at=Me?Me.length/3:de/3;X.triangleCount=at;let xt=0,It=0,Et=new G,Yt=new G,Xt=new G,vt=new G,$t=new G,vn=new G;for(let Ht=0;Ht<at;Ht++){let tn,In,Dn;Me?(tn=Me[Ht*3],In=Me[Ht*3+1],Dn=Me[Ht*3+2]):(tn=Ht*3,In=Ht*3+1,Dn=Ht*3+2),Et.fromBufferAttribute(q,tn),Yt.fromBufferAttribute(q,In),Xt.fromBufferAttribute(q,Dn),vt.subVectors(Yt,Et),$t.subVectors(Xt,Et),vn.crossVectors(vt,$t),xt+=vn.length()*.5,It+=Et.dot(new G().crossVectors(Yt,Xt))/6}return X.surfaceArea=xt,X.volume=Math.abs(It),X}function je(L){if(!L||!L.isMesh)return null;let X=Ci(L),q;X?q=zn(X):q=[L],q.length===0&&(q=[L]);let oe={bodyId:X,meshCount:q.length,vertexCount:0,triangleCount:0,surfaceArea:0,volume:0,bbox:null,bboxSize:null,bboxCenter:null,bboxDiagonal:0,meshIndex:L.userData?L.userData.meshIndex:null},de=1/0,me=1/0,pe=1/0,xe=-1/0,Re=-1/0,Ae=-1/0;return q.forEach(Te=>{let Me=Ne(Te.geometry);oe.vertexCount+=Me.vertexCount,oe.triangleCount+=Me.triangleCount,oe.surfaceArea+=Me.surfaceArea,oe.volume+=Me.volume,Me.bbox&&(Me.bbox.min.x<de&&(de=Me.bbox.min.x),Me.bbox.min.y<me&&(me=Me.bbox.min.y),Me.bbox.min.z<pe&&(pe=Me.bbox.min.z),Me.bbox.max.x>xe&&(xe=Me.bbox.max.x),Me.bbox.max.y>Re&&(Re=Me.bbox.max.y),Me.bbox.max.z>Ae&&(Ae=Me.bbox.max.z))}),de!==1/0&&(oe.bbox={min:{x:de,y:me,z:pe},max:{x:xe,y:Re,z:Ae}},oe.bboxSize={x:xe-de,y:Re-me,z:Ae-pe},oe.bboxCenter={x:(de+xe)/2,y:(me+Re)/2,z:(pe+Ae)/2},oe.bboxDiagonal=Math.sqrt(Math.pow(xe-de,2)+Math.pow(Re-me,2)+Math.pow(Ae-pe,2))),oe}function it(){if(!u)return .5;let X=new Cn().setFromObject(u).getSize(new G),q=Math.max(X.x,X.y,X.z);return Math.max(.1,q*.005)}function Qe({position:L,normal:X,radius:q,color:oe,showNormal:de=!0}){if(!i)return null;x||(x=new Vn,i.add(x));let me=typeof q=="number"&&q>0?q:it(),pe=typeof oe=="number"?oe:16739125,xe=new Cs(me,16,16),Re=new wi({color:pe,depthTest:!1}),Ae=new pn(xe,Re);if(Ae.position.copy(L),Ae.renderOrder=1e3,Ae.userData.markerRadius=me,x.add(Ae),de&&X){let Te=me*2,Me=new Ts(me*.45,Te,8),at=new wi({color:pe,depthTest:!1}),xt=new pn(Me,at);xt.position.copy(L).add(X.clone().normalize().multiplyScalar(me*1.5)),xt.lookAt(L),xt.rotateX(Math.PI/2),xt.renderOrder=999,x.add(xt),Ae.userData.associatedCone=xt}return Ae}function st(){if(!u||!e||!n)return;u.updateMatrixWorld(!0);let L=new Cn().setFromObject(u);if(L.isEmpty())return;let X=L.getSize(new G),q=L.getCenter(new G),oe=Math.max(X.x,X.y,X.z),de=cr.degToRad(e.fov),me=Math.max(oe/(2*Math.tan(de/2))*1.5,.001);return S=me*2,v=S,D.copy(q),p.copy(D),n.target.copy(p),De(),St(),J(Z),n.update(),{center:q,maxDim:oe,radius:S,fitRadius:me}}function Ut(){if(!u){if(!e||!n)return;p.set(0,0,0),D.set(0,0,0),n.target.copy(p),De(),St(),S=Math.sqrt(3)*100,v=S,J(Z),n.update();return}return st()}function Wt(L,X,q,oe){if(!(!e||!n))return p.copy(D),n.target.copy(p),S=Math.max(v,.001),St(),V.set(X,q,oe),V.lengthSq()===0||(J(V.normalize()),n.update()),L}function qt(L){if(!(!e||!n||!L))return bt(1/L),n.update(),S}function zt(L,X=!1){X||(Ze(),Ri());let q=L.object,oe=f.get(q),de=L.faceIndex;if(!oe||!oe.faces)return{error:"\u65E0\u6CD5\u83B7\u53D6\u9762\u4FE1\u606F"};let me=null;for(let Re=0;Re<oe.faces.length;Re++){let Ae=oe.faces[Re];if(de>=Ae.first&&de<=Ae.last){me=Ae;break}}if(!me)return{error:`\u672A\u627E\u5230\u5BF9\u5E94\u7684 CAD \u9762 (\u70B9\u51FB\u7D22\u5F15: ${de})`};let pe=me.globalId;return X&&_.findIndex(Ae=>Ae.userData&&Ae.userData.faceId===pe)!==-1?{faceId:pe,alreadyHighlighted:!0}:Yi(pe)?{faceId:pe}:{error:`\u9AD8\u4EAE\u9762\u5931\u8D25 (faceId: ${pe})`}}function Ye(){[...m].forEach(X=>{i&&i.remove(X),X.geometry&&X.geometry.dispose(),X.material&&X.material.dispose()}),m=[],f.forEach(X=>{let q=X?.geometry?.attributes?.color;!q||!X.baseColors||(q.array.set(X.baseColors),q.needsUpdate=!0)})}function Nt(L,X){if(Ye(),!L||L.length===0)return 0;let q=new yt(X),oe=0;return f.forEach((de,me)=>{if(!de?.geometry?.attributes?.color)return;let xe=!1;L.forEach(Re=>{let Ae=de.faces,Te=null;for(let Me=0;Me<Ae.length;Me++)if(Ae[Me].globalId===Re){Te=Ae[Me];break}Te&&fe(f,me,Te,q)&&(xe=!0,oe++)}),xe&&(de.geometry.attributes.color.needsUpdate=!0)}),oe}function Rt(L,X){if(!u)return 0;let q=Math.max(0,Math.min(1,Number(X)));if(Number.isNaN(q))return 0;let oe=0;return u.traverse(de=>{if(de.isMesh&&de.userData&&de.userData.meshIndex===L){let me=de.material;if(me){let pe=q<1;me.transparent!==pe&&(me.transparent=pe),me.opacity!==q&&(me.opacity=q),me.needsUpdate=!0}de.userData.bodyOpacity=q,oe++}}),oe}function en(L,X){if(!u)return 0;let q=!!X,oe=0;return u.traverse(de=>{!de.isMesh&&!de.isLineSegments&&!de.isLine||de.userData&&de.userData.meshIndex===L&&(de.visible!==q&&(de.visible=q),de.userData.bodyHidden=!q,oe++)}),oe}function on(){if(Ie(),t){let L=t.domElement;L.removeEventListener("pointerdown",B),L.removeEventListener("pointermove",_e),L.removeEventListener("pointerup",le),L.removeEventListener("pointercancel",We),L.removeEventListener("lostpointercapture",We),L.remove()}n&&(n._aifixDisposed=!0,n.dispose(),n=null),t&&(t.dispose(),t=null),ui(),ae(),ce=null,re=null,ve=null,St(),i=null,e=null,s=null,l=null,c=null}return{get scene(){return i},get camera(){return e},get renderer(){return t},get controls(){return n},get currentModel(){return u},get raycaster(){return s},get mouse(){return l},get pivot(){return p},get modelCenter(){return D},get radius(){return S},get orient(){return y},meshBrepMap:f,RULE_HIGHLIGHT_COLOR:Je,init:K,animate:Le,stopAnimate:Ie,onWindowResize:et,clearSelection:Ze,clear3DModel:ae,setMeshBrepMap:Se,setOrbitTargetToModelCenter:$e,screenToNdc:lt,isVisibleInScene:Bt,getOrbitRadius:P,getOrbitDirection:w,resetPan:St,fitView:st,resetView:Ut,setStandardView:Wt,zoomBy:qt,handleFaceSelection:zt,handleBodySelection:b,removeBodyHighlight:wt,clearBodySelection:Xn,clearAllSelections:ui,getHighlightedFaceIds:di,restoreFaceHighlights:qn,clearAllFaceHighlights:Ri,highlightFace:Yi,unhighlightFace:ts,restoreImportedModelColors:ns,colorFacesOnInputModel:E,colorLocalFacesOnNamedMeshes:Y,hasDistinctOcctFaceColors:ie,hasOcctPerFaceColors:te,applyAbsoluteFaceColorsByGlobalIndex:be,applyFaceColorsByShellSegments:$,clearRuleHighlightMeshes:Ye,applyHighlights:Nt,highlightNode:ke,clearNodeHighlight:Xn,setMeshOpacity:Rt,setMeshVisible:en,highlightBodiesByNamePrefixes:wn,setCurrentModel:rt,addPointMarker:Qe,clearPointMarkers:Fe,removePointMarker:Ue,estimatePointMarkerSize:it,getBodyDetail:je,computeMeshStats:Ne,dispose:on,setPickHandler(L){re=L},setCameraChangeHandler(L){ve=L,ye=0},debug3D:{snapshot:Ke,setLogging:L=>{Ft=!!L,ft=0},isLogging:()=>Ft}}}var Ju={iso:[1,1,1],top:[0,0,1],bottom:[0,0,-1],front:[0,-1,0],back:[0,1,0],left:[-1,0,0],right:[1,0,0]};function e_(i){let e=$u(),t=!1,n=null;e.init(i),e.animate();let r=()=>{try{e.onWindowResize(i)}catch{}};typeof ResizeObserver<"u"&&(n=new ResizeObserver(r),n.observe(i)),window.addEventListener("resize",r);let s=()=>{try{let c=e.renderer;c&&e.scene&&e.camera&&c.render(e.scene,e.camera)}catch{}};i.addEventListener("pointerup",s),i.addEventListener("wheel",s,{passive:!0});function l(c){try{let u=e.screenToNdc(c);e.raycaster.setFromCamera(u,e.camera);let h=e.raycaster.intersectObjects(e.currentModel.children,!0).filter(x=>x.object&&x.object.isMesh&&e.isVisibleInScene(x.object));if(!h.length)return null;let f=h[0].object,m=f.userData||{};return{object:f,meshIndex:m.meshIndex,bodyId:m.bodyId,label:m.bodyLabel||m.productName||""}}catch{return null}}return{async load(c,u={}){let h=Vu(c),f=window.requestAnimationFrame,m="raf",x=new Set,_=y=>{if(m==="micro")return Promise.resolve().then(()=>y(performance.now())),0;let S=!1,v=D=>{S||(S=!0,x.delete(y),y(D))};x.add(y);let p=f.call(window,v);return setTimeout(()=>{S||(m="micro",v(performance.now()))},600),p};window.requestAnimationFrame=_;try{e.stopAnimate()}catch{}try{let y=await Hu(h,{scene:e.scene,camera:e.camera,controls:e.controls},{showEdges:!0,asyncEdges:!0,batchSize:2,onProgress:u.onProgress});e.setMeshBrepMap(y.meshBrepMap),e.setCurrentModel(y.currentModel);let S=new Map;for(let D of h.meshes||[]){let C=D&&D.name||"";C&&S.set(C,(S.get(C)||0)+1)}let v=new Map,p=[];y.currentModel.traverse(D=>{if(!D.isMesh)return;let C=D.userData||{};if(typeof C.meshIndex!="number")return;let F=h.meshes[C.meshIndex]&&h.meshes[C.meshIndex].name||"\u4F53 "+(C.meshIndex+1),O=(v.get(F)||0)+1;v.set(F,O);let I=(S.get(F)||0)>1?F+" #"+O:F;C.bodyId="mesh-"+C.meshIndex,C.bodyLabel=I,p.push({id:"mesh-"+C.meshIndex,label:I,type:"part",level:0,meshIndices:[C.meshIndex]})}),p.sort((D,C)=>D.meshIndices[0]-C.meshIndices[0]),e.fitView();try{e.zoomBy(1.15)}catch{}try{e.renderer.render(e.scene,e.camera)}catch{}return{bodies:p,meshCount:(y.meshes||[]).length}}finally{window.requestAnimationFrame=f;try{e.animate()}catch{}}},setVisible(c,u){e.setMeshVisible(c,!!u),this.renderOnce()},setOpacity(c,u){e.setMeshOpacity(c,u),this.renderOnce()},onPick(c){e.setPickHandler(u=>{let h=l(u);if(h)try{e.handleBodySelection(h.object)}catch{}else try{e.clearBodySelection()}catch{}this.renderOnce(),typeof c=="function"&&c(h?{meshIndex:h.meshIndex,bodyId:h.bodyId,label:h.label}:null)})},selectMesh(c){let u=null;try{e.currentModel.traverse(h=>{!u&&h.isMesh&&h.userData&&h.userData.meshIndex===c&&(u=h)})}catch{}if(u)try{e.handleBodySelection(u)}catch{}this.renderOnce()},clearSelect(){try{e.clearBodySelection()}catch{}this.renderOnce()},renderOnce(){try{let c=e.renderer;c&&e.scene&&e.camera&&c.render(e.scene,e.camera)}catch{}},fitView(){e.fitView(),this.renderOnce()},zoomBy(c){e.zoomBy(c),this.renderOnce()},resetView(){e.resetView(),this.renderOnce()},setStandardView(c){let u=Ju[c]||Ju.iso;e.setStandardView(c,u[0],u[1],u[2]),this.renderOnce()},resize:r,dispose(){if(!t){if(t=!0,window.removeEventListener("resize",r),i.removeEventListener("pointerup",s),i.removeEventListener("wheel",s),n){try{n.disconnect()}catch{}n=null}try{e.dispose()}catch(c){console.warn("[stepviewer] dispose",c)}try{let c=e.renderer;c&&c.forceContextLoss&&c.forceContextLoss()}catch{}}}}}var Ku={initParser:ku,createViewer:e_};typeof window<"u"&&(window.StepViewer=Ku);var t_=Ku;return pf(n_);})();
