import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { layers, modules, phase } from './architectureData';

const v = (x, y, z) => new T.Vector3(x, y, z);
const yaw = 0.64;
const boardPoint = (u, height, depth) => v(u, height, depth).applyAxisAngle(v(0, 1, 0), yaw);
const glow = (color, power = 1) => new T.MeshBasicMaterial({ color: new T.Color(color).multiplyScalar(power) });
const alloy = color => new T.MeshStandardMaterial({ color, metalness: .7, roughness: .29 });

function mesh(parent, geometry, material, x = 0, y = 0, z = 0) {
  const object = new T.Mesh(geometry, material);
  object.position.set(x, y, z);
  parent.add(object);
  return object;
}

function strokes(parent, points, color, intensity = 1) {
  const shape = new T.BufferGeometry().setFromPoints(points);
  const lines = new T.LineSegments(shape, new T.LineBasicMaterial({ color: new T.Color(color).multiplyScalar(intensity) }));
  parent.add(lines);
  return lines;
}

// A narrow, bevel-following light strip with a blue-to-violet finish.
function rim(parent, width, depth, radius, y, strength, thickness = .014) {
  const path = [];
  for (let i = 0; i < 4; i++) {
    const angle = i * Math.PI / 2;
    const cx = Math.sign(Math.cos(angle + .75)) * (width / 2 - radius);
    const cz = Math.sign(Math.sin(angle + .75)) * (depth / 2 - radius);
    for (let j = 0; j <= 6; j++) {
      const a = angle + j * Math.PI / 12;
      path.push(v(cx + radius * Math.cos(a), y, cz + radius * Math.sin(a)));
    }
  }
  const vertices = [], colors = [];
  const cold = new T.Color('#53cfff'), violet = new T.Color('#ac64ff');
  for (let i = 0; i < path.length; i++) {
    const a = path[i], b = path[(i + 1) % path.length];
    for (const [p, dy] of [[a,0],[a,thickness],[b,0],[b,0],[a,thickness],[b,thickness]]) {
      vertices.push(p.x, p.y + dy, p.z);
      const color = cold.clone().lerp(violet, .5 + p.x / width).multiplyScalar(strength);
      colors.push(color.r, color.g, color.b);
    }
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
  geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  return mesh(parent, geometry, new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }));
}

function decal(parent, width, height, w, h, draw, x, y, z) {
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  draw(canvas.getContext('2d'), w, h);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return mesh(parent, new T.PlaneGeometry(width, height),
    new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }), x, y, z);
}

function makeTray(scene, layer, index) {
  const group = new T.Group();
  group.userData.layer = index;
  scene.add(group);
  const w = 3.34 + .15 * index, d = 2.84 + .13 * index;
  mesh(group, slab(w, d, .32, .18, .035), alloy('#172335'));
  mesh(group, slab(w-.17, d-.17, .1, .12, .022), alloy('#0a1023'), 0, -.19);
  mesh(group, slab(w-.035, d-.035, .057, .17, .012),
    new T.MeshPhysicalMaterial({ color: '#182139', roughness: .24, metalness: .65, clearcoat: .8 }), 0, .145);
  const edge = rim(group, w + .015, d + .015, .185, .115, 3.8, .026);
  rim(group, w - .102, d - .102, .126, -.185, 1.4, .018);

  const engraving = [];
  for (const sx of [-1,1]) for (const sz of [-1,1]) {
    for (let j=0; j<4; j++) {
      const x = sx*(w/2-.2-j*.068), z = sz*(d/2-.17-j*.055);
      const a=v(x,.175,z-sz*.29), b=v(x,.175,z-sz*.07), c=v(x-sx*.07,.175,z), end=v(x-sx*.34,.175,z);
      engraving.push(a,b,b,c,c,end);
    }
  }
  strokes(group, engraving, '#6685ac', .6);

  // Contact pads and parallel ventilation cuts on the two exposed faces.
  const ticks = [];
  for (let j = 0; j < 18; j++) {
    const z = -.92 + j * .073;
    ticks.push(v(w / 2 + .002, -.08, z), v(w / 2 + .002, .052, z + .034));
  }
  strokes(group, ticks, layer.color, .85);
  decal(group, w * .85, .22, 768, 58, (ctx, width, height) => {
    ctx.font = '600 42px Consolas, monospace';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#eaf0ff'; ctx.fillText('0' + (index + 1) + '  /  ' + layer.name.toUpperCase(), width / 2, height / 2);
  }, 0, 0, d / 2 + .003);
  return { group, edge };
}

function slab(width, depth, height, radius, bevel) {
  const x = width/2-bevel, z = depth/2-bevel;
  const outline = new T.Shape();
  outline.moveTo(x-radius,z);
  outline.lineTo(-x+radius,z); outline.quadraticCurveTo(-x,z,-x,z-radius);
  outline.lineTo(-x,-z+radius); outline.quadraticCurveTo(-x,-z,-x+radius,-z);
  outline.lineTo(x-radius,-z); outline.quadraticCurveTo(x,-z,x,-z+radius);
  outline.lineTo(x,z-radius); outline.quadraticCurveTo(x,z,x-radius,z);
  const geometry = new T.ExtrudeGeometry(outline, {
    depth: height-2*bevel, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2, curveSegments: 5,
  });
  geometry.rotateX(-Math.PI/2);
  geometry.translate(0,bevel-height/2,0);
  return geometry;
}

function makeCube(scene) {
  const cube = new T.Group();
  scene.add(cube);
  const size = 1.69, half = size / 2;
  const shell = mesh(cube, new RoundedBoxGeometry(size, size, size, 3, .052),
    new T.MeshPhysicalMaterial({ color: '#315aaa', metalness: .45, roughness: .16, clearcoat: .85,
      transparent: true, opacity: .09, depthWrite: false, side: T.DoubleSide }));
  shell.renderOrder = 3;
  const edges = [], innerEdges = [];
  for (const x of [-1, 1]) for (const y of [-1, 1]) {
    edges.push(v(x,y,-1),v(x,y,1), v(x,-1,y),v(x,1,y), v(-1,x,y),v(1,x,y));
  }
  for (const p of edges) innerEdges.push(p.clone().multiplyScalar(half * .945));
  strokes(cube, edges.map(p => p.multiplyScalar(half)), '#7cafff', 3);
  strokes(cube, innerEdges, '#7053cb', .8);
  const socket = new T.Group();
  cube.add(socket);
  mesh(socket, new RoundedBoxGeometry(1.91,.11,1.91,3,.055), alloy('#233150'), 0, -half-.065);
  rim(socket, 1.86, 1.86, .075, -half-.056, 4);

  const net = new T.Group();
  cube.add(net);
  const nodes = [v(0,0,0)], sizes = [1.8];
  for (const r of [.38, .68]) {
    for (const x of [-r,r]) for (const y of [-r,r]) for (const z of [-r,r]) {
      nodes.push(v(x,y,z)); sizes.push(r < .4 ? 1 : .82);
    }
    for (let axis = 0; axis < 3; axis++) for (const sign of [-1,1]) {
      const p = v(0,0,0); p.setComponent(axis,r * sign); nodes.push(p); sizes.push(1.06);
    }
  }
  const links = [];
  nodes.forEach((p,i) => nodes.slice(i + 1).forEach(q => {
    const distance = p.distanceTo(q);
    if (distance > .26 && distance < .78) links.push(p, q);
  }));
  strokes(net, links, '#4279ef', .95);
  const cloud = new T.BufferGeometry().setFromPoints(nodes);
  cloud.setAttribute('weight', new T.Float32BufferAttribute(sizes, 1));
  const stars = new T.ShaderMaterial({
    transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uPixels: { value: 600 }, uOpacity: { value: 1 } },
    vertexShader: `attribute float weight; uniform float uTime, uPixels; varying vec3 tint;
      void main(){ vec4 p=modelViewMatrix*vec4(position,1.);
        tint=mix(vec3(.17,.65,1.),vec3(.63,.28,1.),smoothstep(-.4,.7,position.x));
        gl_PointSize=clamp(uPixels*.23*weight*(1.+.1*sin(uTime*1.7+position.x*9.))/-p.z,2.,40.);
        gl_Position=projectionMatrix*p; }`,
    fragmentShader: `uniform float uOpacity; varying vec3 tint;
      void main(){float r=length(gl_PointCoord-.5)*2.; float glow=exp(-4.*r*r);
        gl_FragColor=vec4(tint*1.7+vec3(exp(-40.*r*r)*2.8),glow*(1.-smoothstep(.75,1.,r))*uOpacity);}`,
  });
  net.add(new T.Points(cloud, stars));
  const motes = new T.BufferGeometry();
  const positions = new T.Float32BufferAttribute(new Float32Array(16*3),3).setUsage(T.DynamicDrawUsage);
  motes.setAttribute('position',positions);
  const particles = new T.Points(motes,new T.PointsMaterial({ color: '#b9e6ff', size: .021 }));
  particles.frustumCulled = false;
  net.add(particles);
  const point = v(0,0,0);
  function animateNetwork(time) {
    net.rotation.y = .16*Math.sin(time*.32);
    for (let i=0; i<positions.count; i++) {
      const edge = ((i*13) % (links.length/2))*2;
      point.lerpVectors(links[edge],links[edge+1],(time*.25+i*.17)%1);
      positions.setXYZ(i,point.x,point.y,point.z);
    }
    positions.needsUpdate = true;
  }
  return { cube, net, stars, animateNetwork };
}

const iconPaths = {
  api: 'M8 6L2 12L8 18 M16 6L22 12L16 18 M14 3L10 21',
  lock: 'M6 10H18V21H6Z M8 10V7C8 1 16 1 16 7V10 M12 14V17',
  bell: 'M4 18L6 15V10C6 2 18 2 18 10V15L20 18Z M10 21Q12 23 14 21',
  signal: 'M2 12H5L8 5L12 19L16 8L19 12H22',
  code: 'M8 6L2 12L8 18 M16 6L22 12L16 18 M14 4L10 20',
  cloud: 'M6 19C0 19 0 10 6 10C7 1 18 2 18 10C24 9 25 19 18 19Z',
};

function makeTerminal(group, data, i, plateHeight) {
  const w = 1.48, h = 1.03;
  const block = new T.Group();
  group.add(block); block.position.y = plateHeight;
  mesh(block, new RoundedBoxGeometry(w, h, .24, 3, .09), alloy('#25375d'));
  const front = decal(block, w - .055, h - .055, 448, 304, (ctx, width, height) => {
    const gradient = ctx.createLinearGradient(0,0,width,height);
    gradient.addColorStop(0, '#203252'); gradient.addColorStop(.55, '#10182f'); gradient.addColorStop(1,'#1b1535');
    ctx.fillStyle = gradient; ctx.beginPath(); ctx.roundRect(0,0,width,height,22); ctx.fill();
    ctx.strokeStyle = i < 3 ? '#62b9ff' : '#ad97ff'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(4,4,width-8,height-8,19); ctx.stroke();
    ctx.save(); ctx.translate(width/2-41,42); ctx.scale(3.5,3.5); ctx.lineWidth = 1.45;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(new Path2D(iconPaths[data.icon])); ctx.restore();
    ctx.fillStyle = '#edf2ff'; ctx.textAlign = 'center'; ctx.font = '600 43px system-ui';
    ctx.fillText(data.name, width/2,205,width-26);
    ctx.fillStyle = '#80abce'; ctx.fillRect(width/2-18,244,36,3);
  }, 0, 0, .122);
  mesh(group, new RoundedBoxGeometry(1.15,.09,.57,2,.04), alloy('#17273c'), 0,.04);
  rim(group,1.12,.55,.055,.06,1.7,.012);
  strokes(group,[v(0,.1,0),v(0,plateHeight - h/2,0)],'#557ab4',.7);

  return {block,front};
}

function makeStorage(group) {
  const block = new T.Group();
  group.add(block);
  const body = alloy('#233657');
  const light = glow('#689dff',2.7);
  for (let i=0; i<3; i++) {
    const y = .14+i*.175;
    mesh(block,new T.CylinderGeometry(.37,.37,.16,40),body,0,y);
    mesh(block,new T.CylinderGeometry(.376,.376,.027,40),light,0,y-.074);
  }
  mesh(block,new T.CylinderGeometry(.31,.31,.018,40),alloy('#314965'),0,.58);
  const front = decal(block,1.02,.20,384,80,(ctx,w,h) => {
    ctx.font = '600 58px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#d9e3ff'; ctx.fillText('MongoDB',w/2,h/2);
  },0,.04,.51);
  front.rotation.x = -.6;
  return {block,front};
}

function makeModule(scene, data, i) {
  const group = new T.Group();
  group.userData.layer = data.layer;
  scene.add(group);
  const [u, d] = data.at, side = Math.sign(u);
  group.position.copy(boardPoint(u, .08, d));
  group.rotation.y = yaw - side * .38;
  const storage = data.icon === 'storage';
  const plateHeight = storage ? .035 : d < -1 ? 1.58 : 1.23;
  const {block,front} = storage ? makeStorage(group) : makeTerminal(group,data,i,plateHeight);

  // Trace follows the board axes, from a port under the central stack to the remote socket.
  const end = group.position.clone(); end.y = .095;
  const start = boardPoint(side * 1.27, .095, d * .24);
  const bend = v(end.x, .095, start.z);
  const cut = Math.min(.23,start.distanceTo(bend)*.4,bend.distanceTo(end)*.4);
  const points = [start,bend.clone().addScaledVector(start.clone().sub(bend).normalize(),cut),
    bend.clone().addScaledVector(end.clone().sub(bend).normalize(),cut),end];
  const path = new T.CurvePath();
  points.slice(1).forEach((p,j) => path.add(new T.LineCurve3(points[j],p)));
  const tubing = new T.TubeGeometry(path, 48,.013,5,false);
  const trace = mesh(scene,tubing,glow(i < 3 ? '#2a9bff' : '#9464ff',2.6));
  const pulse = mesh(scene,new T.SphereGeometry(.04,8,6),glow('#adebff',5));
  return { group, block, front, trace, pulse, path, plateHeight };
}

// Capture each material's resting opacity, including the transparent glass.
function fader(group) {
  const materials = new Set();
  group.traverse(({material}) => { if (material) materials.add(material); });
  const values = [...materials].map(m => [m,m.opacity,m.transparent,m.depthWrite]);
  let last;
  return amount => {
    if (last === amount) return;
    last = amount;
    group.visible = amount > .001;
    for (const [m,opacity,transparent,depthWrite] of values) {
      const blend = transparent || amount < 1;
      if (m.transparent !== blend) { m.transparent = blend; m.needsUpdate = true; }
      m.depthWrite = depthWrite && amount > .65;
      m.opacity = opacity * amount;
    }
  };
}

function floor(scene) {
  const board = mesh(scene, new T.PlaneGeometry(38,38), new T.ShaderMaterial({
    vertexShader: 'varying vec2 pos; void main(){pos=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 pos;
      float grid(vec2 p){vec2 line=abs(fract(p-.5)-.5)/fwidth(p);return 1.-min(min(line.x,line.y),1.);}
      void main(){float falloff=exp(-dot(pos,pos)*.026); float g=grid(pos*1.6)*.32+grid(pos*.4)*.5;
        vec3 tint=mix(vec3(.018,.065,.14),vec3(.073,.032,.12),smoothstep(-4.,4.,pos.x));
        gl_FragColor=vec4(vec3(.003,.003,.006)+falloff*(tint*(.16+g)),1.);
        #include <colorspace_fragment>
      }`,
  }));
  board.rotation.x = -Math.PI/2;
  const etched = [];
  for (let j = 0; j < 48; j++) {
    const sign = j%2 ? 1 : -1, x = sign*(1.2+(j%7)*.43), z = ((j*19)%37)*.32-5.8;
    const a=v(x,.015,z), b=v(x+sign*.64,.015,z), c=v(b.x+sign*.25,.015,z+.25), d=v(c.x,.015,z+.75);
    etched.push(a,b,b,c,c,d);
  }
  strokes(scene,etched,'#263149',.65);
}

export function buildArchitecture(scene) {
  floor(scene);
  const trays = layers.map((layer,i) => makeTray(scene,layer,i));
  const trayFades = trays.map(tray => fader(tray.group));
  const {cube,net,stars,animateNetwork} = makeCube(scene);
  const cubeFade = fader(cube);
  const remotes = modules.map((module,i) => makeModule(scene,module,i));
  const moduleFades = remotes.map(m => fader(m.group));
  const fill = new T.HemisphereLight('#adcfff','#3e2c83',2);
  scene.add(fill);
  for (const [x,y,z,color,intensity] of [[-4,7,4,'#88cfff',4],[4,3,-3,'#ac7bff',6],[2,6,3,'#d9ddff',1.4]]) {
    const light = new T.DirectionalLight(color,intensity); light.position.set(x,y,z); scene.add(light);
  }
  const key = new T.PointLight('#479aff',9,7);
  key.position.set(-1,3,1); scene.add(key);
  const sample = v(0,0,0);
  const focus = trays.map(() => 0);
  let previousTime = 0;
  return function update(p,time,selection,pixels) {
    const delta = Math.max(0,time-previousTime);
    previousTime = time;
    const active = phase(p,.74,.88);
    key.intensity = 7 + 5*active;
    trays.forEach(({group: tray, edge},i) => {
      const k = phase(p,.15+(3-i)*.027,.265+(3-i)*.027);
      focus[i] = T.MathUtils.damp(focus[i],selection === i ? 1 : 0,12,delta);
      tray.position.set((1-k)*(i%2 ? -.85 : .85), .45+(3-i)*.57+(1-k)*1.25 + focus[i]*.12,0);
      tray.rotation.y = (1-k)*(i%2 ? -.24 : .24);
      trayFades[i](k);
      edge.material.color.setScalar(1+focus[i]*3);
    });
    const glass = phase(p,.35,.51);
    cube.position.y = 3.35+(1-glass)*1.18;
    cube.scale.setScalar(.72+.28*glass);
    cube.rotation.y = (1-glass)*.42;
    cubeFade(glass);
    net.scale.setScalar(.2+.8*phase(p,.385,.55));
    animateNetwork(time);
    stars.uniforms.uTime.value = time;
    stars.uniforms.uPixels.value = pixels;
    stars.uniforms.uOpacity.value = phase(p,.38,.54);
    remotes.forEach(({group,block,front,trace,pulse,path,plateHeight},i) => {
      const k = phase(p,.42+i*.014,.54+i*.014);
      moduleFades[i](k);
      block.position.y = plateHeight + (1-k)*.8 + .025*Math.sin(time*.8+i);
      group.scale.setScalar(.85+.15*k);
      front.material.opacity = phase(p,.55+i*.015,.65+i*.015);
      const connection = phase(p,.55+i*.012,.67+i*.012);
      trace.visible = connection > 0;
      trace.geometry.setDrawRange(0, Math.floor(connection*48)*5*6);
      pulse.visible = connection > .01;
      if (pulse.visible) pulse.position.copy(path.getPointAt(((time*.26+i*.17)%1)*connection,sample));
    });
  };
}
