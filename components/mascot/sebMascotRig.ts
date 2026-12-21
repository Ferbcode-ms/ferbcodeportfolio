// @ts-nocheck
import * as THREE from "three";
import gsap from "gsap";

export function createSebMascotRig(look: any) {
  const Xt = THREE.MeshStandardMaterial;
  const Re = THREE.Mesh;
  const Si = THREE.SphereGeometry;
  const Hi = THREE.CapsuleGeometry;
  const nn = THREE.CylinderGeometry;
  const gr = THREE.LatheGeometry;
  const ei = THREE.TorusGeometry;
  const Cr = THREE.BoxGeometry;
  const ea = THREE.MeshBasicMaterial;
  const ht = THREE.Group;
  const We = THREE.Color;
  const Me = THREE.Vector2;
  const L = THREE.Vector3;
  const Ct = THREE.Vector4;
  const Kc = THREE.Scene;
  const oa = THREE.OrthographicCamera;
  const Sn = THREE.WebGLRenderTarget;
  const Un = THREE.ShaderMaterial;
  const os = THREE.PlaneGeometry;
  const Qt = THREE.BufferGeometry;
  const Dn = THREE.BufferAttribute;
  const gt = THREE.Float32BufferAttribute;
  const od = THREE.InstancedMesh;
  const bi = THREE.Box3;
  const qi = THREE.Quaternion;
  const Mt = THREE.Matrix4;
  const ou = THREE.DirectionalLight;
  const Dd = THREE.HemisphereLight;
  const fn = THREE.DoubleSide;
  const nu = THREE.CatmullRomCurve3;
  const ul = THREE.TubeGeometry;
  const xn = THREE.MathUtils;
  const ne = gsap;

  const Ut=1.4,Ka=2.8,mc=4.55,Ja=1,gc=.9,Fg=-.65,Os=16,_c={eyes:"open",mouth:"smile",brows:[0,0],gaze:[0,0]},Bs={smile:{width:.36,open:.24,smile:.08},laugh:{width:.42,open:.34,smile:.1},open:{width:.27,open:.32,smile:.03},flat:{width:.16,open:.04,smile:-.02},oh:{width:.17,open:.26,smile:-.05},yawn:{width:.24,open:.36,smile:-.02}},Og={relaxed:{fingers:[.25,.3,.35,.4],thumb:[.4,.2]},open:{fingers:[0,0,.03,.06],thumb:[1,0]},point:{fingers:[0,1,1,1],thumb:[.35,.9]},thumb:{fingers:[1,1,1,1],thumb:[1.5,0]},peace:{fingers:[0,0,1,1],thumb:[.35,.9]}},Bg={wave:{pose:{shoulder:[2.3,-.2,-1.57],elbow:.45,wrist:[1.57,0,0],hand:"open"},neck:[.1,-.1,0],face:{eyes:"happy",mouth:"laugh",brows:[.06,.06],gaze:[0,0]},beats:[["elbow",{x:.35},5,.55],["wrist",{z:.45},5,.62]]},think:{pose:{shoulder:[.85,-.45,-1.57],elbow:2,wrist:[1.57,0,0],hand:"point"},neck:[.15,.08,0],face:{eyes:"open",mouth:"flat",brows:[.1,-.01],gaze:[.06,.05]},beats:[["wrist",{x:.4},3,.6]]},thumbs:{pose:{shoulder:[1.4,-.3,-1.57],elbow:1,wrist:[1.57,0,-.4],hand:"thumb"},neck:[.12,-.06,0],face:{eyes:"happy",mouth:"open",brows:[.05,.05],gaze:[0,0]},beats:[["elbow",{x:1.35},1,.65]]},cheer:{neck:[.1,-.12,0],face:{eyes:"happy",mouth:"laugh",brows:[.07,.07],gaze:[0,0]},beats:[]},watch:{pose:{shoulder:[1.51,-.68,.29],elbow:-1.73,wrist:[-.19,-.54,0],hand:"relaxed"},neck:[.3,.05,.55],face:{eyes:"open",mouth:"oh",brows:[.12,.12],gaze:[.06,-.1]},beats:[]}},kn=new Si(1,24,16),zs=new Hi(.085,.12,4,10);let $a=7;const zg=(i,e)=>($a=$a*16807%2147483647,i+$a/2147483647*(e-i)),ur=(i,e,t=Ut)=>new L(Math.sin(i)*Math.cos(e),Math.sin(e),Math.cos(i)*Math.cos(e)).multiplyScalar(t),Qa=(i,e)=>{const t=new ht;return t.rotation.set(-e,i,0,"YXZ"),t},Gg=(i,e,t)=>{const n=[];for(let s=0;s<e;s++){const a=1-(s+.5)/e*2,o=Math.sqrt(1-a*a),l=new L(Math.cos(s*2.4)*o,a,Math.sin(s*2.4)*o),c=t(l)*zg(.85,1.15);if(l.x<0||!c)continue;const h=l.multiplyScalar(Ut-.03+c*.3);n.push(new Mt().makeScale(c,c,c).setPosition(h),new Mt().makeScale(c,c,c).setPosition(-h.x,h.y,h.z))}const r=new od(kn,i,n.length);return n.forEach((s,a)=>r.setMatrixAt(a,s)),r},Hg=i=>{const e=new Xt({color:i.colors.skin,roughness:.55}),t=new Xt({color:i.colors.skin,roughness:.55,vertexColors:!0}),n=new Xt({color:new We(i.colors.skin).multiplyScalar(.3),roughness:.6}),r=new Xt({color:i.colors.hair,roughness:.6}),s=new Xt({color:i.colors.sweater,roughness:.85}),a=new Xt({color:new We(i.colors.sweater).multiplyScalar(.7),roughness:.85}),o=new Xt({color:"#f4f4f2",roughness:.5}),l=new Xt({color:"#1c1c1c",roughness:.4}),c=new Xt({color:"#8a8a55",emissive:"#2e2e1c",roughness:.9,side:fn}),h=new Xt({roughness:.95,vertexColors:!0,side:fn}),p=new Xt({color:"#d9a93a",roughness:.5}),u=new Xt({color:"#2f4166",roughness:.85,side:fn}),f=new Xt({roughness:.9,vertexColors:!0}),g=new ea({color:"#000"}),M=new ea({color:"#fff"}),m=new ht,d=new ht,y=new ht,A=new ht,S=new ht;m.rotation.order="ZYX",m.add(d),d.add(y),y.add(A),A.add(S),y.position.y=Ka,S.position.y=mc-Ka,S.scale.set(.92,1.04,.96);const w=Array.from({length:25},(R,k)=>{const oe=k/24*(Math.PI/2);return new Me(2*Math.cos(oe)**.85,2.85*Math.sin(oe)**.85)}),E=new Re(new gr([new Me(2,-2),...w],48),s);E.scale.z=.72;const C=new Re(new ei(.5,.13,12,32).rotateX(Math.PI/2).scale(1,1,.82),a);C.position.y=Ka;const x=new Re(new nn(.42,.46,1.1,24),n);x.position.y=.5;const b=new Si(Ut,64,48),P=[ur(.62,-.32,1),ur(-.62,-.32,1)],I=new L,O=[];for(let R=0;R<b.attributes.position.count;R++){I.fromBufferAttribute(b.attributes.position,R).normalize();const k=Math.max(...P.map(oe=>ne.utils.clamp(0,1,1-I.distanceTo(oe)/.34)))**2;O.push(1-k*.06,1-k*.22,1-k*.2)}b.setAttribute("color",new gt(O,3));const H=new Re(b,t),U=new Re(kn,e);U.scale.set(.17,.13,.12),U.position.copy(ur(0,-.24,Ut-.02));const W=[1,-1].map(R=>{const k=new Re(kn,e);k.scale.set(.17,.3,.22),k.position.set(R*(Ut-.03),-.14,-.08),k.rotation.y=R*.4;const oe=new Re(new ei(.5,.12,8,20,Math.PI*1.3).rotateZ(Math.PI*.35).rotateY(-Math.PI/2),g);return oe.position.x=R*.9,k.add(oe),k}),$=W.map(R=>R.children[0]),K=new ht,se=new ht;K.add(se),K.rotation.order=se.rotation.order="YXZ";const X=[1,-1].map(R=>{const k=new ht;k.position.z=Ut-.015;const oe=new Re(kn,g);oe.scale.set(.18,.26,.08);const Ue=new Re(kn,M);Ue.scale.setScalar(.045),Ue.position.set(-.065,.1,.05);const ze=new Re(new ei(.14,.042,8,20,Math.PI*.8).scale(1,1,.5),g);return ze.rotation.z=Math.PI*.1,ze.position.y=-.06,ze.visible=!1,k.add(oe,Ue,ze),se.add(Qa(R*.34,-.05).add(k)),{eye:k,open:[oe,Ue],arc:ze}}),te=new ht,re=[1,-1].map(R=>{const k=new ht,oe=new Re(new Hi(.065,.26,4,12).rotateZ(Math.PI/2).scale(1,1,.55),g);return oe.position.z=Ut,oe.rotation.z=R*-.12,k.add(oe),te.add(Qa(R*.36,.31).add(k)),{lift:k,bar:oe,side:R}}),Le=new Qt;Le.setAttribute("position",new Dn(new Float32Array((Os+1)*6),3)),Le.setIndex(Array.from({length:Os},(R,k)=>[k*2,k*2+1,k*2+2,k*2+2,k*2+1,k*2+3]).flat());const De=new Re(Le,g),Qe={...Bs.smile,chatter:0},ke=()=>{const R=Le.attributes.position;for(let k=0;k<=Os;k++){const oe=k/Os*2-1,Ue=oe*Qe.width,ze=Fg+Qe.smile*oe*oe,st=ze-Qe.open*(1-Qe.chatter)*Math.sqrt(1-oe*oe);R.setXYZ(k*2,...ur(Ue/Ut,ze/Ut,Ut+.012).toArray()),R.setXYZ(k*2+1,...ur(Ue/Ut,st/Ut,Ut+.012).toArray())}R.needsUpdate=!0},et=new Re(new Si(Ut*1.02,32,16,0,Math.PI*2,0,i.hair==="curly"?1.53:1.35),r);et.rotation.x=i.hair==="curly"?-.83:-.42;const Z=new ht;if(S.add(H,U,...W,K,te,De,et,Z),i.hair==="curly"){const R=new L(0,1,0).applyEuler(et.rotation),k=Math.cos(et.geometry.parameters.thetaLength);Z.add(Gg(r,400,oe=>oe.dot(R)>k?.1+.24*xn.smoothstep(oe.y+.25*oe.z,.1,.6):0))}if(i.beard){const R=new Si(Ut,160,120),k=R.attributes.position,oe=new We(i.colors.skin),Ue=new We(i.colors.beard),ze=new We,st=[];for(let lt=0;lt<k.count;lt++){I.fromBufferAttribute(k,lt).normalize();const ft=Math.abs(Math.atan2(I.x,I.z)),ln=Math.asin(I.y),Ai=-.5+.26*xn.smoothstep(ft,.45,1.25)+.54*xn.smoothstep(ft,1.26,1.34),Ri=(1-xn.smoothstep(ln,Ai-.08,Ai+.04))*(1-xn.smoothstep(ft,1.4,1.5)),Ir=(1-xn.smoothstep(ln,-.36-.5*ft*ft,-.3-.5*ft*ft))*(1-xn.smoothstep(ft,.42,.5)),Zi=xn.smoothstep((ft/.34)**4+((ln+.59)/.14)**4,.8,1.3),Ki=Math.max(Ri,Ir)*Zi*(1+xn.smoothstep(-I.y,.6,.95));st.push(...ze.lerpColors(oe,Ue,xn.smoothstep(Ki,.4,1)).toArray()),k.setXYZ(lt,...I.multiplyScalar(Ut-.015+Ki*.035).toArray())}R.setAttribute("color",new gt(st,3)),R.computeVertexNormals(),S.add(new Re(R,new Xt({vertexColors:!0,roughness:.6})))}const ee=new ht;for(const R of[-1,1]){const k=new Re(new ei(.34,.06,8,32),l);k.position.z=Ut+.1,ee.add(Qa(R*.34,-.08).add(k))}const Ee=new Re(new nn(.04,.04,.3),l);Ee.position.copy(ur(0,-.03,Ut+.12)),Ee.rotation.z=Math.PI/2,ee.add(Ee);const Fe=new ht,be=new Re(new gr([[2.2,.08],[1.62,.45],[1.6,.52],[1.5,1],[1.25,1.33],[.75,1.46],[0,1.5]].map(([R,k])=>new Me(R,k)),48),c),Xe=new Re(new nn(1.59,1.61,.18,48,1,!0),l);Xe.position.y=.62,Fe.add(be,Xe),Fe.rotation.x=-.2,Fe.position.y=.12;const Tt=new ht,Ge=new gr([[1.02,0],[.93,.33],...Array.from({length:25},(R,k)=>[.86*(1-k/24),.33+1.42*k/24])].map(([R,k])=>new Me(R,k)),48),it=[];for(let R=0;R<Ge.attributes.position.count;R++){I.fromBufferAttribute(Ge.attributes.position,R);const k=Math.atan2(I.x,I.z);it.push(...new We(I.y>.45&&I.y<1.25&&Math.abs(k)<1.1&&I.y*5%1<.45?"#55524b":"#c4bfb2").toArray()),Ge.attributes.position.setZ(R,I.z*Math.sqrt(Math.abs(Math.cos(k))))}Ge.setAttribute("color",new gt(it,3)),Ge.scale(1.65,1,1.5).computeVertexNormals(),Tt.add(new Re(Ge,h)),Tt.position.y=.66;const ct=new ht,Je=new Re(new nn(1.46,1.5,.6,48,1,!0),l);Je.position.y=1.12;const St=new Re(new Cr(2.6,.1,2.6),l);St.position.y=1.47,St.rotation.y=Math.PI/4;const Lt=new Re(kn,p);Lt.scale.set(.12,.05,.12),Lt.position.y=1.52;const kt=new Re(new nn(.03,.03,1.84).rotateZ(Math.PI/2),p);kt.position.set(.92,1.54,0);const At=new Re(new nn(.03,.12,.95,12),p);At.position.set(1.84,1.05,0),ct.add(Je,St,Lt,kt,At),ct.rotation.x=-.2;const yt=new ht,F=new Re(new gr([[1.5,.45],[1.53,.95],[1.86,1.38],[1.82,1.5],[1.2,1.6],[0,1.64]].map(([R,k])=>new Me(R,k)),48),u),Ft=new Re(new nn(1.535,1.535,.36,48,1,!0),l);Ft.position.y=.66;const ut=new Re(new nn(1,1,.07,32,1,!1,-1.25,2.5).scale(1.6,1,2.1),l);ut.position.y=1,ut.rotation.x=.35;const T=new Re(new ei(1.56,.05,6,32,2.2).rotateZ(Math.PI/2-1.1).rotateX(Math.PI/2),p);T.position.y=.6;const _=new Re(kn,p);_.scale.set(.24,.19,.06),_.position.set(0,1.08,1.58),yt.add(F,Ft,ut,T,_),yt.rotation.x=-.2,yt.position.y=.2;const B=new ht,V=new nu([new L(0,.45,0),new L(0,1.45,-.1),new L(.4,2.05,-.25),new L(1.3,1.95,-.4),new L(1.85,1.15,-.4),new L(1.9,.4,-.3)]),Y=new ul(V,64,1,24),le=new L,ce=[];for(let R=0;R<Y.attributes.position.count;R++){const k=Y.attributes.uv.getX(R);V.getPointAt(k,le),I.fromBufferAttribute(Y.attributes.position,R).sub(le),Y.attributes.position.setXYZ(R,...le.addScaledVector(I,1.55*(1-k)**1.4+.1).toArray()),ce.push(...new We(Math.floor(k*11)%2?"#efe9dc":"#2a3a6a").toArray())}Y.setAttribute("color",new gt(ce,3));const J=new Re(kn,o);J.scale.setScalar(.32),J.position.set(1.9,.4,-.3),B.add(new Re(Y,f),J),B.rotation.x=-.2,S.add(ee,Fe,Tt,ct,yt,B);const j=new ht;for(const R of[-1,1]){const k=new Re(new nn(.26,.07,.4,16).scale(1,1,.45),l);k.rotation.z=-R*(Math.PI/2),k.position.x=R*.21,j.add(k)}const he=new Re(kn,l);he.scale.set(.11,.13,.1),j.add(he),j.position.set(0,2.5,.85),j.rotation.x=-.3;const ae=[1,-1].map(R=>{const k=new ht;k.scale.x=R;const oe=new ht;oe.position.set(1.1,2.05,0),oe.rotation.order="ZXY";const Ue=new Re(new Hi(.28,Ja,6,16),s);Ue.position.y=-Ja/2;const ze=new ht;ze.position.y=-Ja;const st=new Re(new Hi(.25,gc-.25,6,16),s);st.position.y=-.65/2;const lt=new ht;lt.position.y=-gc,lt.rotation.order="YXZ";const ft=new Re(new ei(.27,.08,10,24).rotateX(Math.PI/2),o);ft.position.y=-.04;const ln=new Re(kn,o);ln.scale.set(.3,.33,.19),ln.position.y=-.36;const Ai=[[.2,-.58,1],[.07,-.63,1.08],[-.07,-.62,1],[-.2,-.56,.85]].map(([hs,Bu,Ur])=>{const ds=new ht;ds.position.set(hs,Bu,0),ds.rotation.z=hs*.4;const fa=new Re(zs,o);fa.position.y=-.12*Ur,fa.scale.y=Ur;const fs=new ht;fs.position.y=-.25*Ur;const pa=new Re(zs,o);return pa.position.y=-.1*Ur,pa.scale.set(.95,.85*Ur,.95),fs.add(pa),ds.add(fa,fs),{knuckle:ds,joint:fs}}),Ri=new ht;Ri.position.set(.24,-.22,.06),Ri.rotation.order="ZXY";const Ir=new Re(zs,o);Ir.position.y=-.13,Ir.scale.setScalar(1.15);const Zi=new ht;Zi.position.y=-.27;const Ki=new Re(zs,o);return Ki.position.y=-.1,Ki.scale.set(1.1,.85,1.1),Zi.add(Ki),Ri.add(Ir,Zi),lt.add(ft,ln,Ri,...Ai.map(({knuckle:hs})=>hs)),ze.add(st,lt),oe.add(Ue,ze),k.add(oe),{mount:k,shoulder:oe,elbow:ze,wrist:lt,fingers:Ai,thumb:Ri,thumbJoint:Zi}}),ue=new ht,pe=new Re(new ei(.26,.06,8,24).rotateX(Math.PI/2),l),Pe=new Re(new nn(.24,.24,.1,24).rotateX(Math.PI/2),l);Pe.position.z=-.3;const Ne=new Re(new nn(.18,.18,.02,24).rotateX(Math.PI/2),o);Ne.position.z=-.36,ue.add(pe,Pe,Ne),ue.position.y=.2,ae[0].wrist.add(ue),y.add(x),d.add(E,C,j,...ae.map(({mount:R})=>R));const Oe={watchmaker:[j,ue],gamer:[ee],hiker:[Fe],reporter:[Tt],graduate:[ct],driver:[yt],sleepyhead:[B]},N=Object.values(Oe).flat();for(const R of N)R.scale.setScalar(0);const de={hat:Fe,glasses:ee,bowtie:j,watch:ue,paperHat:Tt,mortarboard:ct,peakedCap:yt},Q=[Fe,Tt,ct,yt,B],fe=new Map(Object.values(de).map(R=>[R,{parent:R.parent,position:R.position.clone(),quaternion:R.quaternion.clone()}]));let _e=!1,ie=0,ve={x:0,y:0},we=0,ot=0,rt=0,bt=0,tt,jt,qe,Nn,Yn,li,wi=!1,Yi=!1,mn;const nt={hop:0,doze:0,turn:0},gn={angle:0,velocity:0},yn={zone:"head",since:0,last:0},En={count:0,last:0},Dt=R=>window.dispatchEvent(new CustomEvent("mascot:react",{detail:R})),Ti=()=>bt||tt?.isActive()||jt?.isActive()||qe?.isActive(),Vt=()=>qe!==void 0&&qe.progress()<1,Dr=(R,k)=>R!==void 0&&R.isActive()&&k in R.labels&&R.time()>R.labels[k]&&R.time()<R.labels[k]+.6,ls=()=>{wi&&(wi=!1,window.dispatchEvent(new Event("mascot:beat")))},ha=R=>(_e=R,ne.timeline().to(X.map(({eye:k})=>k.scale),{y:.1,duration:.07,ease:"power2.in"}).call(()=>{for(const{open:k,arc:oe}of X)k.forEach(Ue=>Ue.visible=!R),oe.visible=R}).to(X.map(({eye:k})=>k.scale),{y:1,duration:.12,ease:"power2.out"})),Ye=(R,k=1)=>{R.eyes==="happy"!==_e&&ha(R.eyes==="happy"),ne.to(Qe,{...Bs[R.mouth],duration:.3,ease:"power3.out",overwrite:"auto",onUpdate:ke});for(const{lift:oe,bar:Ue,side:ze}of re){const st=R.brows[ze===k?0:1];ne.to(oe.rotation,{x:-st,duration:.35,ease:"back.out(2)",overwrite:"auto"}),ne.to(Ue.rotation,{z:ze*(st*1.5-.12),duration:.35,ease:"back.out(2)",overwrite:"auto"})}ne.to(K.rotation,{y:R.gaze[0]*k,x:-R.gaze[1],duration:.15,ease:"power2.out",overwrite:"auto"})},cs=(R,k,oe)=>{const{fingers:Ue,thumb:[ze,st]}=Og[k];return ne.timeline({defaults:{duration:oe,ease:"power3.out"}}).to(R.fingers.map(({knuckle:lt})=>lt.rotation),{x:lt=>-Ue[lt]*1.5,stagger:.03},0).to(R.fingers.map(({joint:lt})=>lt.rotation),{x:lt=>-Ue[lt]*1.7,stagger:.03},.04).to(R.thumb.rotation,{z:ze,x:-st},0).to(R.thumbJoint.rotation,{x:-st*.8},.04)},Fn=(R,k,oe)=>{const[Ue,ze,st]=k.shoulder,[lt,ft,ln]=k.wrist;return ne.timeline({defaults:{duration:oe,ease:"back.out(1.5)"}}).to(R.shoulder.rotation,{z:Ue,x:ze,y:st},0).to(R.elbow.rotation,{x:k.elbow},oe*.12).to(R.wrist.rotation,{y:lt,x:ft,z:ln},oe*.24).add(cs(R,k.hand,oe*.7),oe*.2)},v=(R,k)=>ne.timeline({defaults:{duration:k,ease:"power2.in"}}).to(R.shoulder.rotation,{z:0,x:0},0).to(R.elbow.rotation,{x:0},0).to(R.wrist.rotation,{x:0,z:0},0).add(cs(R,"relaxed",k),0),D=()=>ne.timeline({onStart:()=>{Vt()||Ye(_c)}}).to(y.rotation,{x:0,y:0,z:0,duration:1.2,ease:"power3.inOut"},0).to(d.rotation,{z:0,duration:1.2,ease:"power3.inOut"},0).add(v(ae[0],.35),0).add(v(ae[1],.35),0),q=(R,k)=>{if(wi||Vt()){li=[R,k];return}const oe=Bg[R],[Ue,ze]=k>0?ae:[ae[1],ae[0]];bt=0,jt?.kill(),tt?.kill(),Ye(oe.face,k);const st=ze.shoulder.rotation.z?.25:0;tt=ne.timeline({data:[R,k]}).add(v(ze,.25),0).to(y.rotation,{y:oe.neck[0]*k,z:oe.neck[1]*k,x:oe.neck[2],duration:.9,ease:"power3.out"},.05).to(d.rotation,{z:-k*.04,duration:.9,ease:"power3.out"},0),oe.pose?tt.add(Fn(Ue,oe.pose,.7),st):tt.add(v(Ue,.25),0);for(const[lt,ft,ln,Ai]of oe.beats)tt.to(Ue[lt].rotation,{...ft,duration:.2,ease:"sine.inOut",repeat:ln,yoyo:!0,overwrite:"auto"},st+Ai);tt.add(D(),"+=1.6")},G=()=>{const R=li;li=void 0,R&&q(...R)},z=()=>{Ye(_c),G()},me=(R,k)=>{const oe=R<ve.x?-1:1,Ue=Math.hypot(R-ve.x,k-ve.y);return jt?.kill(),Ye({eyes:"open",mouth:"smile",brows:[.05,.05],gaze:[Math.abs(R-ve.x)/Ue*.07,(ve.y-k)/Ue*.05]},oe),ne.to(y.rotation,{x:(k-ve.y)/Ue*.15,y:oe*.25,z:0,duration:.8,ease:"power3.out",overwrite:"auto"}),oe},Se=(R,k,oe)=>{const Ue=R.mount.worldToLocal(new L(k,-oe,0)).sub(R.shoulder.position),ze=Math.atan2(Math.abs(Ue.x),-Ue.y),st=ne.utils.clamp(.6,2,ze);return[st,ne.utils.clamp(-.7,.7,ze-st)]},ge=(R,k)=>{if(Vt())return;const oe=me(R,k),[Ue,ze]=oe>0?ae:[ae[1],ae[0]],[st,lt]=Se(Ue,R,k);if(oe===bt)ne.to(Ue.shoulder.rotation,{z:st,duration:.5,ease:"power3.out",overwrite:"auto"}),ne.to(Ue.wrist.rotation,{z:lt,duration:.5,ease:"power3.out",overwrite:"auto"});else{const ft=ze.shoulder.rotation.z?.25:0;bt=oe,tt?.kill(),tt=ne.timeline().add(v(ze,.25),0).add(Fn(Ue,{shoulder:[st,-.3,0],elbow:-.25,wrist:[0,0,lt],hand:"point"},.6),ft)}jt=ne.delayedCall(1.4,()=>{bt=0,tt=D()})},Te=(R,k)=>{if(Vt()){window.dispatchEvent(new Event("mascot:beat"));return}const oe=tt?.data&&tt.time()===0?tt.data:li;tt?.kill(),li=oe,wi=!0,bt=0;const Ue=me(R,k),[ze,st]=Ue>0?ae:[ae[1],ae[0]],[lt,ft]=Se(ze,R,k),ln=st.shoulder.rotation.z?.25:0;tt=ne.timeline({onInterrupt:()=>{ls(),li=void 0}}).add(v(st,.25),0).add(Fn(ze,{shoulder:[lt,-.3,0],elbow:-.25,wrist:[0,0,ft],hand:"open"},.45),ln).to(ze.shoulder.rotation,{z:lt+.2,duration:.15,ease:"power3.out"}).to(ze.wrist.rotation,{z:ft+.6,duration:.15,ease:"power3.out"},"<").call(ls,[],"<").call(G).to(ze.shoulder.rotation,{z:lt,duration:.4,ease:"power2.inOut"}).to(ze.wrist.rotation,{z:ft,duration:.4,ease:"power2.inOut"},"<").add(D(),"+=0.4")},Ce=()=>{const R=performance.now();R-ie<120||(ie=R,ne.timeline().to(Qe,{chatter:ne.utils.random(.4,.8),duration:.07,ease:"power2.out",onUpdate:ke}).to(Qe,{chatter:0,duration:.14,ease:"power2.inOut",onUpdate:ke}),Math.random()<.25&&ne.to(te.rotation,{x:-.05,duration:.14,ease:"power2.out",repeat:1,yoyo:!0,overwrite:"auto"}))},Ve=()=>{!_e&&!qe?.isActive()&&ne.timeline({repeat:Math.random()<.2?1:0}).to(X.map(({eye:R})=>R.scale),{y:.1,duration:.06,ease:"power2.in"}).to(X.map(({eye:R})=>R.scale),{y:1,duration:.1,ease:"power2.out"}),ne.delayedCall(ne.utils.random(2,5),Ve)},Ze=()=>{const R=ne.utils.random(-.03,.05);ne.to(se.rotation,{x:-R,y:ne.utils.random(-.06,.06),duration:.1,ease:"power2.out"}),ne.to(te.rotation,{x:-Math.max(R,0)*.6,duration:.3,ease:"power2.out",overwrite:"auto"}),ne.delayedCall(ne.utils.random(.8,3),Ze)},Ae=R=>ne.timeline({onStart:()=>{Dt("pat"),Ye({eyes:"happy",mouth:"smile",brows:[.04,.04],gaze:[0,0]})},onComplete:z}).to(A.rotation,{x:-.06,z:R*.08,duration:.3,ease:"power2.out"},0).to(nt,{hop:.04,duration:.3,ease:"power2.out"},0).addLabel("rub").to(A.rotation,{x:0,z:0,duration:.5,ease:"power2.inOut"},"+=0.6").to(nt,{hop:0,duration:.5,ease:"power2.inOut"},"<"),dt=R=>ne.timeline({onStart:()=>{Dt("giggle"),Ye({eyes:"happy",mouth:"laugh",brows:[.06,.06],gaze:[0,0]})},onComplete:z}).to(nt,{hop:.1,duration:.15,ease:"sine.inOut",repeat:3,yoyo:!0},0).to(A.rotation,{z:R*.05,duration:.12,ease:"sine.inOut",repeat:5,yoyo:!0},0).to(A.rotation,{z:0,duration:.3,ease:"power2.out"}),It=()=>ne.timeline({onStart:()=>{Dt("surprise"),Ye({eyes:"open",mouth:"oh",brows:[.13,.13],gaze:[0,.03]})},onComplete:z}).to(X.map(({eye:R})=>R.scale),{x:1.12,y:1.12,duration:.18,ease:"back.out(2)"},0).to(A.rotation,{x:-.08,duration:.25,ease:"power3.out"},0).addLabel("stare",.1).call(()=>Ye({eyes:"open",mouth:"smile",brows:[.05,.05],gaze:[0,0]}),[],.7).to(X.map(({eye:R})=>R.scale),{x:1,y:1,duration:.3,ease:"power2.out"},.7).to(A.rotation,{x:0,duration:.5,ease:"power2.inOut"},.7),wt=()=>ne.timeline({onStart:()=>{Dt("laugh"),Ye({eyes:"happy",mouth:"laugh",brows:[.08,.08],gaze:[0,0]})},onComplete:z}).to(A.rotation,{x:-.16,duration:.3,ease:"power2.out"},0).to(nt,{hop:.12,duration:.1,ease:"sine.inOut",repeat:13,yoyo:!0},0).to(A.rotation,{z:.07,duration:.14,ease:"sine.inOut",repeat:9,yoyo:!0},0).to(Qe,{chatter:.7,duration:.1,ease:"sine.inOut",repeat:13,yoyo:!0,onUpdate:ke},0).to(A.rotation,{x:0,z:0,duration:.5,ease:"power2.inOut"},1.5),_t=()=>{qe?.kill(),qe=ne.timeline({onStart:()=>{Dt("sniffle"),Ye({eyes:"open",mouth:"open",brows:[.12,.12],gaze:[0,.04]})},onComplete:z}).to(X.map(({eye:R})=>R.scale),{x:1,y:.5,duration:.5,ease:"power2.inOut"},0).to(A.rotation,{x:-.1,duration:.4,ease:"power2.inOut"},0).to(A.rotation,{x:-.2,duration:.4,ease:"power2.inOut"},.6).to(nt,{hop:.06,duration:1,ease:"power1.in"},0).call(()=>{Dt("sneeze"),Ye({eyes:"happy",mouth:"oh",brows:[-.04,-.04],gaze:[0,0]})},[],1.15).to(A.rotation,{x:.24,duration:.09,ease:"power3.out"},1.15).to(nt,{hop:0,duration:.12,ease:"power3.out"},1.15).to([...Q,ee].map(({position:R})=>R),{y:"+=0.5",duration:.14,ease:"power2.out",yoyo:!0,repeat:1},1.15).call(()=>Ye({eyes:"open",mouth:"smile",brows:[.06,.06],gaze:[0,0]}),[],1.8).to(A.rotation,{x:0,duration:.6,ease:"power2.inOut"},1.8)},Gt=()=>{const R=ve.x>window.innerWidth/2?-1:1;qe?.kill(),bt=0,jt?.kill(),tt?.kill(),tt=D(),qe=ne.timeline({onStart:()=>{Dt("sulk"),Ye({eyes:"open",mouth:"flat",brows:[.06,.06],gaze:[0,0]})},onComplete:z}).to(X.map(({eye:k})=>k.scale),{x:1,y:.1,duration:.15,ease:"power2.in"},0).to(A.rotation,{x:-.14,duration:.3,ease:"power2.out"},0).to(nt,{turn:R*2.5,duration:.8,ease:"power2.inOut"},.25).to(A.rotation,{y:-R,duration:.45,ease:"power2.inOut"},2.1).to(X.map(({eye:k})=>k.scale),{y:.6,duration:.2,ease:"power2.out"},2.2).to(A.rotation,{y:0,duration:.4,ease:"power2.inOut"},3).to(X.map(({eye:k})=>k.scale),{y:1,duration:.2,ease:"power2.out"},3.2).to(nt,{turn:0,duration:.8,ease:"power2.inOut"},3.2).to(A.rotation,{x:0,duration:.5,ease:"power2.inOut"},3.2).call(()=>Ye({eyes:"happy",mouth:"smile",brows:[.05,.05],gaze:[0,0]}),[],3.6)},ye=(R,k)=>{const oe=Ut*m.scale.x,Ue=ne.utils.clamp(-1,1,(R-ve.x)/oe),ze=(k-ve.y)/oe,st=ne.ticker.time;if(En.count=st-En.last<1?En.count+1:1,En.last=st,qe?.kill(),qe=void 0,bt=0,jt?.kill(),tt?.kill(),En.count>4){En.count=0,da();return}const lt=ze<-.6?"top":ze<.55?"face":ze<1.3?"chin":"body",ft={top:{face:{eyes:"happy",mouth:"flat",brows:[-.04,-.04],gaze:[0,0]},tilt:{x:.15,y:0,z:Ue*.1},hop:-.25,lean:0},face:{face:{eyes:"happy",mouth:"oh",brows:[.12,.12],gaze:[0,0]},tilt:{x:-.1-.15*(1-Math.abs(Ue)),y:-Ue*.6,z:Ue*.3},hop:.03,lean:Ue*.1},chin:{face:{eyes:"happy",mouth:"open",brows:[.14,.14],gaze:[0,0]},tilt:{x:-.4,y:-Ue*.2,z:Ue*.15},hop:.3,lean:0},body:{face:{eyes:"happy",mouth:"yawn",brows:[.1,.1],gaze:[0,0]},tilt:{x:.3,y:0,z:0},hop:-.15,lean:Ue*.05}}[lt];Dt(lt==="top"?"bonk":"punch"),qe=ne.timeline({onComplete:z}).call(Ye,[ft.face]).to(A.rotation,{...ft.tilt,duration:.08,ease:"power3.out"},0).to(d.rotation,{z:ft.lean,duration:.08,ease:"power3.out"},0).to(nt,{hop:ft.hop,duration:.08,ease:"power3.out"},0).to(A.rotation,{x:0,y:0,z:0,duration:1.4,ease:"elastic.out(1, 0.3)"},.1).to(d.rotation,{z:0,duration:1.4,ease:"elastic.out(1, 0.3)"},.1).to(nt,{hop:0,duration:.9,ease:"elastic.out(1, 0.4)"},.1).call(Ye,[{eyes:"open",mouth:"flat",brows:[.08,-.02],gaze:[0,0]}],.4)},Wt=R=>{Vt()?qe.then(R):R()},je=R=>{Vt()||(qe={head:Ae,face:It,body:dt}[R](ve.x>window.innerWidth/2?-1:1))},sn=()=>{qe?.isActive()&&"stare"in qe.labels?qe.restart():je("face")},_n=R=>{const k=ne.ticker.time;(R!==yn.zone||k-yn.last>.6)&&(yn.since=k),yn.zone=R,yn.last=k,R==="head"&&Dr(qe,"rub")?k-yn.since>3?Ru():qe.seek("rub"):R==="face"&&Dr(qe,"stare")?k-yn.since>1.2?_t():qe.seek("stare"):R==="body"&&k-yn.since>2.5&&!Vt()?qe=wt():je(R)},On=()=>{qe?.kill(),qe=void 0,jt?.kill(),tt?.kill(),bt=0,Yi=!0,gn.angle=ae[0].shoulder.rotation.z-ae[1].shoulder.rotation.z,gn.velocity=0,rt=0,Ye({eyes:"open",mouth:"oh",brows:[.13,.13],gaze:[0,.03]}),ne.to(A.rotation,{x:0,y:0,z:0,duration:.3,ease:"power2.out"}),ne.to(nt,{hop:0,doze:0,turn:0,duration:.3,ease:"power2.out"}),ne.to(X.map(({eye:R})=>R.scale),{x:1,y:1,duration:.2,ease:"power2.out"}),v(ae[0],.3),v(ae[1],.3)},ci=R=>{R||Ye({eyes:"happy",mouth:"smile",brows:[.05,.05],gaze:[0,0]}),jt=ne.delayedCall(.5,()=>{Yi=!1,bt=0,R&&da(),tt=D()})},xt=R=>{if(R===mn)return;mn&&ne.to(Oe[mn].map(({scale:oe})=>oe),{x:0,y:0,z:0,duration:.2,ease:"power2.in",overwrite:!0}),R&&(ne.to(Oe[R].map(({scale:oe})=>oe),{x:1,y:1,z:1,duration:.5,ease:"back.out(2.5)",stagger:.12,delay:.15,overwrite:!0}),window.dispatchEvent(new CustomEvent("mascot:dress",{detail:Oe[R]})));const k=R&&Oe[R].some(oe=>Q.includes(oe))?.82:1;ne.to(Z.scale,{x:k,y:k,z:k,duration:.4,ease:"power2.inOut",overwrite:!0}),mn=R},Pt=R=>{const{parent:k,position:oe,quaternion:Ue}=fe.get(R);k.attach(R);const ze=R.quaternion.clone(),st=ne.to(R,{duration:.3,ease:"power2.out",onUpdate:()=>{R.quaternion.slerpQuaternions(ze,Ue,st.ratio)}});ne.to(R.position,{x:oe.x,y:oe.y,z:oe.z,duration:.6,ease:"power3.out"}),ne.to(R.scale,{x:1,y:1,z:1,duration:.6,ease:"power3.out"}),Q.includes(R)&&ne.to(Z.scale,{x:.82,y:.82,z:.82,duration:.4,ease:"power2.inOut",overwrite:!0})},Bn=R=>{ne.killTweensOf([R,R.position,R.scale]),m.parent.attach(R),Q.includes(R)&&ne.to(Z.scale,{x:1,y:1,z:1,duration:.4,ease:"power2.inOut",overwrite:!0})},Et=()=>{for(const[R,{parent:k,position:oe,quaternion:Ue}]of fe)ne.killTweensOf([R,R.position,R.scale]),k.add(R),R.position.copy(oe),R.quaternion.copy(Ue),R.scale.setScalar(0);Z.scale.setScalar(1)},zn=R=>{Yn=R},Zn=()=>ne.timeline().to(X.map(({eye:R})=>R.scale),{y:.1,duration:1.2,ease:"power2.inOut"},0).to(nt,{doze:1,hop:0,duration:3,ease:"sine.inOut"},0).to(A.rotation,{x:.22,z:.06,duration:3,ease:"sine.inOut"},0).to(A.rotation,{x:.28,duration:2.5,ease:"sine.inOut",repeat:-1,yoyo:!0}),us=R=>{Ti()||(Dt("sleep"),qe=Nn=ne.timeline(),R&&Nn.call(Ye,[{eyes:"open",mouth:"flat",brows:[.1,.1],gaze:[0,.05]}]).to(Qe,{...Bs.yawn,duration:.9,ease:"sine.inOut",onUpdate:ke},.35).to(X.map(({eye:k})=>k.scale),{y:.1,duration:.5,ease:"power2.inOut"},.2).to(A.rotation,{x:-.15,duration:.9,ease:"sine.inOut"},.1).to(nt,{hop:.05,duration:.9,ease:"sine.inOut"},.1).to(Qe,{...Bs.flat,duration:.6,ease:"sine.inOut",onUpdate:ke},1.7).to(X.map(({eye:k})=>k.scale),{y:.5,duration:.4,ease:"power2.out"},1.7).to(A.rotation,{x:0,duration:.6,ease:"sine.inOut"},1.7),Nn.call(Ye,[{eyes:"open",mouth:"flat",brows:[-.03,-.03],gaze:[0,0]}]).add(Zn()))},Ru=()=>{qe?.kill(),Dt("sleep"),qe=Nn=Zn()},Cu=()=>{Nn&&(Nn.kill(),Nn=void 0,Dt("wake"),qe=ne.timeline({onStart:()=>Ye({eyes:"open",mouth:"oh",brows:[.13,.13],gaze:[0,.03]}),onComplete:z}).to(nt,{doze:0,duration:.3,ease:"power2.out"},0).to(X.map(({eye:R})=>R.scale),{x:1.12,y:1.12,duration:.15,ease:"back.out(2)"},0).to(nt,{hop:.12,duration:.12,ease:"power2.out",repeat:1,yoyo:!0},0).to(A.rotation,{x:-.05,y:.3,z:0,duration:.25,ease:"power3.out"},.1).to(A.rotation,{y:-.3,duration:.35,ease:"power3.inOut"},.5).call(()=>Ye({eyes:"open",mouth:"smile",brows:[.05,.05],gaze:[0,0]}),[],.9).to(X.map(({eye:R})=>R.scale),{x:1,y:1,duration:.3,ease:"power2.out"},.9).to(A.rotation,{x:0,y:0,duration:.45,ease:"power2.inOut"},.95))},da=()=>{if(Vt())return;Dt("dizzy"),bt=0,jt?.kill(),tt?.kill(),ne.killTweensOf(ae.flatMap(({shoulder:k,wrist:oe})=>[k.rotation,oe.rotation]));const R={angle:0};qe=ne.timeline({onStart:()=>Ye({eyes:"open",mouth:"oh",brows:[.1,-.02],gaze:[0,0]}),onComplete:z}).add(v(ae[0],.3),0).add(v(ae[1],.3),0).to(R,{angle:Math.PI*6,duration:1.2,ease:"power1.inOut",onUpdate:()=>{const k=Math.sin(R.angle/6);K.rotation.set(Math.sin(R.angle)*.06*k,Math.cos(R.angle)*.08*k,0)}},0).to(A.rotation,{x:.05,z:.07,duration:.3,ease:"sine.inOut",repeat:3,yoyo:!0},0).to(A.rotation,{y:.12,duration:.07,ease:"sine.inOut",repeat:5,yoyo:!0},1.25).to(A.rotation,{x:0,y:0,z:0,duration:.3,ease:"power2.out"})},Pu=()=>{if(Vt())return;bt=0,jt?.kill(),tt?.kill(),ne.killTweensOf(ae.flatMap(({shoulder:k,wrist:oe})=>[k.rotation,oe.rotation]));const R={shoulder:[1.3,-.3,-1.57],elbow:1.3,wrist:[1.57,0,-.3],hand:"point"};qe=ne.timeline({onStart:()=>{Dt("dance"),Ye({eyes:"happy",mouth:"laugh",brows:[.06,.06],gaze:[0,0]})},onComplete:z}).to(nt,{hop:.14,duration:.2,ease:"sine.inOut",repeat:11,yoyo:!0},0).to(d.rotation,{keyframes:{z:[0,.08,-.08,.08,-.08,.08,-.08,0],easeEach:"sine.inOut"},duration:2.6},0).to(A.rotation,{keyframes:{z:[0,-.07,.07,-.07,.07,-.07,.07,0],easeEach:"sine.inOut"},duration:2.6},0).add(Fn(ae[0],R,.3),0).to(ae[0].elbow.rotation,{x:.7,duration:.2,ease:"sine.inOut",repeat:3,yoyo:!0},.3).add(v(ae[0],.25),1.15).add(Fn(ae[1],R,.3),1.45).to(ae[1].elbow.rotation,{x:.7,duration:.2,ease:"sine.inOut",repeat:3,yoyo:!0},1.75).add(v(ae[1],.25),2.6).to(nt,{turn:Math.PI*2,duration:.8,ease:"power2.inOut"},2.6).to(nt,{hop:.2,duration:.4,ease:"sine.out",repeat:1,yoyo:!0},2.6).set(nt,{turn:0})},Lu=()=>{Vt()||(bt=0,jt?.kill(),tt?.kill(),ne.killTweensOf(ae.flatMap(({shoulder:R,wrist:k})=>[R.rotation,k.rotation])),qe=ne.timeline({onStart:()=>{Dt("panic"),Ye({eyes:"open",mouth:"oh",brows:[.15,.15],gaze:[0,.04]})},onComplete:z}).to(X.map(({eye:R})=>R.scale),{x:1.18,y:1.18,duration:.15,ease:"back.out(2)"},0).to(A.rotation,{keyframes:{y:[0,.35,-.35,.35,-.35,.35,-.35,.35,-.35,0],easeEach:"sine.inOut"},duration:1.5},0).to(nt,{hop:.05,duration:.05,ease:"sine.inOut",repeat:29,yoyo:!0},0).to(Qe,{chatter:.8,duration:.08,ease:"sine.inOut",repeat:17,yoyo:!0,onUpdate:ke},0).add(Fn(ae[0],{shoulder:[1.5,-.4,-1.57],elbow:1.4,wrist:[1.57,0,0],hand:"open"},.25),0).to(ae[0].wrist.rotation,{z:.6,duration:.07,ease:"sine.inOut",repeat:17,yoyo:!0},.25).add(v(ae[0],.3),1.5).call(()=>Ye({eyes:"open",mouth:"flat",brows:[.04,.04],gaze:[0,0]}),[],1.6).to(X.map(({eye:R})=>R.scale),{x:1,y:1,duration:.3,ease:"power2.out"},1.6).to(A.rotation,{x:.12,duration:.4,ease:"sine.out"},1.7).to(A.rotation,{x:0,duration:.5,ease:"power2.inOut"},2.3).call(()=>Ye({eyes:"happy",mouth:"smile",brows:[.05,.05],gaze:[0,0]}),[],2.4))},Du=()=>{if(!Vt()){bt=0,jt?.kill(),tt?.kill(),ne.killTweensOf(ae.flatMap(({shoulder:R,wrist:k})=>[R.rotation,k.rotation])),qe=ne.timeline({onStart:()=>{Dt("fly"),Ye({eyes:"open",mouth:"flat",brows:[-.04,-.04],gaze:[0,.06]})},onComplete:z}).add(v(ae[0],.2),0).add(v(ae[1],.2),0).to(nt,{hop:.4,duration:1,ease:"power2.out"},.2).to(nt,{hop:.32,duration:.25,ease:"sine.inOut",repeat:3,yoyo:!0},1.2).to(A.rotation,{keyframes:{z:[0,.06,-.06,.06,-.06,0],easeEach:"sine.inOut"},duration:1.8},.2);for(let R=0;R<8;R++)qe.to(ae[R%2].shoulder.rotation,{z:1.5,duration:.12,ease:"power2.out",repeat:1,yoyo:!0},.2+R*.25);qe.call(()=>Ye({eyes:"open",mouth:"oh",brows:[.14,.14],gaze:[0,-.04]}),[],2.1).to(X.map(({eye:R})=>R.scale),{x:1.15,y:1.15,duration:.15,ease:"back.out(2)"},2.1).call(()=>{Dt("drop")},[],2.35).to(nt,{hop:0,duration:.25,ease:"power2.in"},2.35).to(nt,{hop:.12,duration:.12,ease:"power2.out",repeat:1,yoyo:!0},2.6).to(A.rotation,{x:.15,duration:.1,ease:"power2.out",repeat:1,yoyo:!0},2.6).to(X.map(({eye:R})=>R.scale),{x:1,y:1,duration:.3,ease:"power2.out"},2.7).call(()=>Ye({eyes:"happy",mouth:"smile",brows:[.05,.05],gaze:[0,0]}),[],3)}},Iu=()=>{if(!Vt()){qe=ne.timeline({onStart:()=>{Dt("hiccup"),Ye({eyes:"open",mouth:"flat",brows:[.04,.04],gaze:[0,0]})},onComplete:z});for(const R of[.3,1.2,1.8])qe.call(()=>Ye({eyes:"open",mouth:"oh",brows:[.14,.14],gaze:[0,.03]}),[],R).to(nt,{hop:.16,duration:.06,ease:"power2.out",repeat:1,yoyo:!0},R).to(X.map(({eye:k})=>k.scale),{x:1.15,y:1.15,duration:.06,ease:"power2.out",repeat:1,yoyo:!0},R).to(A.rotation,{x:-.08,duration:.06,ease:"power2.out",repeat:1,yoyo:!0},R).call(()=>Ye({eyes:"open",mouth:"flat",brows:[.04,.04],gaze:[0,0]}),[],R+.25);qe.call(()=>Ye({eyes:"happy",mouth:"smile",brows:[.05,.05],gaze:[0,0]}),[],2.6)}},Uu=()=>{Vt()||(qe=ne.timeline({onStart:()=>Ye({eyes:"happy",mouth:"smile",brows:[.05,.05],gaze:[0,0]}),onComplete:z}).to(nt,{hop:()=>-(window.innerHeight-ve.y)/m.scale.x-Ut*1.6,duration:.6,ease:"power2.in"},0).call(()=>{Dt("peekaboo"),Ye({eyes:"open",mouth:"laugh",brows:[.14,.14],gaze:[0,0]})},[],1.6).to(nt,{hop:.25,duration:.35,ease:"back.out(2)"},1.6).to(X.map(({eye:R})=>R.scale),{x:1.15,y:1.15,duration:.2,ease:"back.out(2)"},1.6).to(nt,{hop:0,duration:.4,ease:"power2.inOut"},2.2).to(X.map(({eye:R})=>R.scale),{x:1,y:1,duration:.3,ease:"power2.out"},2.2))},Nu=()=>{if(Vt())return;const R=ve.x>window.innerWidth/2?-1:1,k=R>0?ae[0]:ae[1];bt=0,jt?.kill(),tt?.kill(),ne.killTweensOf(ae.flatMap(({shoulder:oe,wrist:Ue})=>[oe.rotation,Ue.rotation])),qe=ne.timeline({onStart:()=>{Dt("selfie"),Ye({eyes:"open",mouth:"smile",brows:[.05,.05],gaze:[0,0]})},onComplete:z}).add(v(R>0?ae[1]:ae[0],.25),0).add(Fn(k,{shoulder:[1.3,-.2,-1.57],elbow:1.3,wrist:[1.57,0,0],hand:"peace"},.6),0).to(A.rotation,{x:-.05,z:R*.12,duration:.5,ease:"back.out(2)"},.2).call(()=>Ye({eyes:"happy",mouth:"laugh",brows:[.06,.06],gaze:[0,0]}),[],.9).to(nt,{hop:.06,duration:.08,ease:"power2.out",repeat:1,yoyo:!0},1.1).add(v(k,.35),2.2).to(A.rotation,{x:0,z:0,duration:.5,ease:"power2.inOut"},2.2)},Fu=R=>{if(d.position.y=xn.lerp(Math.sin(R*1.8)*.03,Math.sin(R*1.2)*.06,nt.doze),S.rotation.z=Math.sin(R*.8)*.035,S.rotation.x=Math.sin(R*.6)*.03,Yi?(rt=(rt+(ne.utils.clamp(-.35,.35,-we*3)-ot)*.06)*.92,ot+=rt,gn.velocity=(gn.velocity+(ne.utils.clamp(-1.1,1.1,-we*10)-gn.angle)*.1)*.9,gn.angle+=gn.velocity,ae[0].shoulder.rotation.z=Math.max(0,gn.angle),ae[1].shoulder.rotation.z=Math.max(0,-gn.angle)):ot+=(ne.utils.clamp(-.12,.12,-we*.5)-ot)*.1,Ti())return;const k=Yn?ne.utils.clamp(-.45,.45,(Yn.x-ve.x)/window.innerWidth*1.4):0,oe=Yn?ne.utils.clamp(-.22,.22,(Yn.y-ve.y)/window.innerHeight*.8):0;y.rotation.y+=(k-y.rotation.y)*.06,y.rotation.x+=(oe-y.rotation.x)*.06},Ou=(R,k,oe,Ue)=>{const ze=oe/Ut,st=(mc-nt.hop)*ze;we=(R-ve.x)/oe/ne.ticker.deltaRatio(),ve={x:R,y:k},m.scale.setScalar(ze),m.rotation.set(0,Ue+nt.turn,ot),m.position.set(R+Math.sin(ot)*st,-k-Math.cos(ot)*st,0);const lt=xn.smoothstep(Math.cos(m.rotation.y+y.rotation.y+A.rotation.y),-.6,-.2);for(const ft of $)ft.scale.setScalar(lt);for(const ft of N)ft.visible=ft.scale.x>0};return ke(),{root:m,head:S,hairCap:et,hairCurls:Z,items:de,hats:Q,place:Ou,play:q,lookAt:me,aim:ge,swipe:Te,talk:Ce,blink:Ve,glance:Ze,idle:Fu,tickle:je,poke:sn,pet:_n,grab:On,drop:ci,dress:xt,wear:Pt,shed:Bn,undress:Et,follow:zn,sleep:us,wake:Cu,dizzy:da,dance:Pu,panic:Lu,fly:Du,hiccup:Iu,peekaboo:Uu,selfie:Nu,sneeze:_t,sulk:Gt,punch:ye,afterReaction:Wt}};

  const rig = Hg(look);

  if (look.turban) {
    if (rig.hairCap) rig.hairCap.visible = false;
    if (rig.hairCurls) rig.hairCurls.visible = false;

    const head = rig.head;
    if (head) {
      const Ut = 1.4;

      // ----------------------------------------------------
      // A. AUTHENTIC SCULPTED SIKH TURBAN (DASTAR / PAGRI)
      // ----------------------------------------------------
      const turban = new THREE.Group();
      turban.name = "sikh-turban";

      // Color chosen to produce the exact balanced 50% Bayer dithering pattern
      const tbColor = new THREE.Color(look.colors?.turban || "#5b6d88");
      const tbFiftyColor = new THREE.Color("#181c26");

      const mainMat = new THREE.MeshStandardMaterial({
        color: tbColor,
        roughness: 0.72,
        side: THREE.DoubleSide,
      });
      const fiftyMat = new THREE.MeshBasicMaterial({ color: tbFiftyColor, side: THREE.DoubleSide });

      // 1. Procedurally sculpted turban dome with diagonal crossing Larh folds
      const domeGeo = new THREE.SphereGeometry(Ut * 1.06, 64, 48);
      const pos = domeGeo.attributes.position;
      const dir = new THREE.Vector3();
      const v = new THREE.Vector3();

      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i);
        dir.copy(v).normalize();
        const x = v.x, y = v.y, z = v.z;

        // Subtle crown joora bulge
        const crownBulge = y > 0.5 ? Math.sin((y - 0.5) / 1.1 * Math.PI * 0.5) * 0.12 : 0;

        // Crossing folds: left-over-right diagonal overlap seam
        const overlap = x - (y - 0.7) * 0.35;
        const leftFold = Math.sin((y - 0.50 * x) * 13.0) * 0.035;
        const rightFold = Math.sin((y + 0.50 * x) * 13.0) * 0.035 + 0.022;
        const crease = overlap > 0 ? rightFold : leftFold;

        const r = Ut * 1.06 + crownBulge + crease;
        v.copy(dir.multiplyScalar(r));
        pos.setXYZ(i, v.x, v.y, v.z);
      }

      // Cut out face opening along forehead arch with central V-notch
      const index = domeGeo.index;
      if (index) {
        const newIndices: number[] = [];
        const isInsideFace = (idx: number) => {
          v.fromBufferAttribute(pos, idx);
          const archY = 0.46 + 0.15 * Math.exp(-Math.pow(v.x / 0.42, 2)) - 0.38 * Math.pow(v.x / Ut, 2);
          return (v.z > 0.22 && v.y < archY);
        };

        for (let i = 0; i < index.count; i += 3) {
          const a = index.getX(i);
          const b = index.getX(i + 1);
          const c = index.getX(i + 2);
          if (!isInsideFace(a) || !isInsideFace(b) || !isInsideFace(c)) {
            newIndices.push(a, b, c);
          }
        }
        domeGeo.setIndex(newIndices);
      }
      domeGeo.computeVertexNormals();

      const domeMesh = new THREE.Mesh(domeGeo, mainMat);
      turban.add(domeMesh);

      // 2. Rolled hem border along the forehead arch
      const hemCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.25, -0.05, 0.4),
        new THREE.Vector3(-0.95, 0.22, 1.05),
        new THREE.Vector3(-0.45, 0.44, 1.34),
        new THREE.Vector3(0, 0.54, 1.40),
        new THREE.Vector3(0.45, 0.44, 1.34),
        new THREE.Vector3(0.95, 0.22, 1.05),
        new THREE.Vector3(1.25, -0.05, 0.4),
      ]);
      const hemMesh = new THREE.Mesh(new THREE.TubeGeometry(hemCurve, 32, 0.046, 10, false), mainMat);
      turban.add(hemMesh);

      // 3. Fifty (forehead under-band accent under central V)
      const fiftyGeo = new THREE.BufferGeometry();
      const fiftyPositions = new Float32Array([
        -0.28, 0.42, 1.36,
         0.28, 0.42, 1.36,
         0.0,  0.50, 1.39,
      ]);
      fiftyGeo.setAttribute("position", new THREE.BufferAttribute(fiftyPositions, 3));
      fiftyGeo.computeVertexNormals();
      const fiftyMesh = new THREE.Mesh(fiftyGeo, fiftyMat);
      turban.add(fiftyMesh);

      head.add(turban);

      // ----------------------------------------------------
      // B. AUTHENTIC MUSTACHE (CURVED GROOMED HANDLEBAR)
      // ----------------------------------------------------
      const hairBlackMat = new THREE.MeshBasicMaterial({ color: "#0b0b0c" });

      const mustacheGroup = new THREE.Group();
      mustacheGroup.name = "sikh-mustache";

      // Left wing
      const mLeftCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.02, -0.42, 1.39),
        new THREE.Vector3(-0.12, -0.41, 1.40),
        new THREE.Vector3(-0.24, -0.43, 1.37),
        new THREE.Vector3(-0.36, -0.48, 1.32),
      ]);
      const mLeftMesh = new THREE.Mesh(new THREE.TubeGeometry(mLeftCurve, 20, 0.048, 10, false), hairBlackMat);
      mustacheGroup.add(mLeftMesh);

      // Right wing
      const mRightCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.02, -0.42, 1.39),
        new THREE.Vector3(0.12, -0.41, 1.40),
        new THREE.Vector3(0.24, -0.43, 1.37),
        new THREE.Vector3(0.36, -0.48, 1.32),
      ]);
      const mRightMesh = new THREE.Mesh(new THREE.TubeGeometry(mRightCurve, 20, 0.048, 10, false), hairBlackMat);
      mustacheGroup.add(mRightMesh);

      head.add(mustacheGroup);

      // ----------------------------------------------------
      // C. AUTHENTIC CHIN BEARD (ANCHOR / GOATEE)
      // ----------------------------------------------------
      const beardGroup = new THREE.Group();
      beardGroup.name = "sikh-beard";

      // Soul patch below lower lip
      const soulPatchGeo = new THREE.CapsuleGeometry(0.045, 0.14, 8, 14);
      soulPatchGeo.scale(1, 1, 0.7);
      const soulPatch = new THREE.Mesh(soulPatchGeo, hairBlackMat);
      soulPatch.position.set(0, -0.74, 1.36);
      beardGroup.add(soulPatch);

      // Chin beard contour
      const chinCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.38, -0.90, 1.06),
        new THREE.Vector3(-0.25, -1.06, 1.20),
        new THREE.Vector3(0.0, -1.16, 1.24),
        new THREE.Vector3(0.25, -1.06, 1.20),
        new THREE.Vector3(0.38, -0.90, 1.06),
      ]);
      const chinBeardMesh = new THREE.Mesh(new THREE.TubeGeometry(chinCurve, 24, 0.088, 12, false), hairBlackMat);
      beardGroup.add(chinBeardMesh);

      // Chin point dome
      const chinDomeGeo = new THREE.SphereGeometry(0.36, 18, 14);
      chinDomeGeo.scale(1.15, 0.85, 0.85);
      const chinDome = new THREE.Mesh(chinDomeGeo, hairBlackMat);
      chinDome.position.set(0, -1.16, 1.05);
      beardGroup.add(chinDome);

      head.add(beardGroup);
    }
  }

  return rig;
}
