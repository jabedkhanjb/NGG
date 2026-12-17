import {World,Body,Box,Vec3,Plane} from 'cannon-es'
window.simulate=async function(motion,hits,T,progress){
 const n=128, hz=90, counts=Array(6).fill(0), path=[], contacts=[]
 let seed=72341
 function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 for(let run=0;run<n;run++){
  const w=new World({gravity:new Vec3(0,-24,0)})
  w.defaultContactMaterial.restitution=.32+rand()*.25
  w.defaultContactMaterial.friction=.37
  function wall(x,y,z,rx,ry){
   let b=new Body({mass:0,shape:new Plane(),position:new Vec3(x,y,z)})
   b.quaternion.setFromEuler(rx,ry,0);w.addBody(b)
  }
  wall(0,0,0,-Math.PI/2,0);wall(0,3.5,0,Math.PI/2,0)
  for(let j=0;j<12;j++){
    let a=j*Math.PI/6;wall(-1.75*Math.sin(a),0,-1.75*Math.cos(a),0,a)
  }
  const d=new Body({mass:1,shape:new Box(new Vec3(.39,.39,.39)),position:new Vec3(0,.83,0)})
  d.quaternion.setFromEuler(rand()*6.28,rand()*6.28,rand()*6.28)
  d.angularVelocity.set(rand()*8,rand()*8,rand()*8);d.angularDamping=.42
  w.addBody(d)
  let k=0,t=0,angle=0
  if(!run)d.addEventListener('collide',()=>{if(t<T && t-(contacts.at(-1)??-1)>.03)contacts.push(t)})
  for(let i=0;i<(T+1.65)*hz;i++){
   t=i/hz
   if(t<T){
    let m=motion[Math.floor(t/T*motion.length)]||0
    if(i%8===0)angle=rand()*6.28
    d.force.set(68*m*Math.cos(angle),m*15,68*m*Math.sin(angle))
    if(t>=hits[k]){
      k++; d.velocity.y+=2+rand()*4;d.angularVelocity.x+=rand()*18-9;d.angularVelocity.z+=rand()*18-9
    }
   }
   w.step(1/hz)
   if(!run)path.push([d.position.toArray(),d.quaternion.toArray()])
  }
  let u=d.quaternion.conjugate().vmult(new Vec3(0,1,0))
  let faces=[u.y,u.x,u.z,-u.z,-u.x,-u.y]
  counts[faces.indexOf(Math.max(...faces))]++
  if(!run)progress(1,{path,contacts,hz});if(run%8===7){progress(run+1);await new Promise(r=>setTimeout(r,0))}
 }
 return {path,contacts,counts,hz}
}
