import * as T from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { buildArchitecture } from './buildArchitecture';
import { phase } from './architectureData';

// A small studio reflection map gives the bevels distinct cool and violet highlights.
function studio() {
  const canvas = document.createElement('canvas');
  canvas.width = 256; canvas.height = 128;
  const g = canvas.getContext('2d');
  const fill = g.createLinearGradient(0,0,0,128);
  fill.addColorStop(0,'#888fb3'); fill.addColorStop(.48,'#182035'); fill.addColorStop(1,'#080814');
  g.fillStyle = fill; g.fillRect(0,0,256,128);
  for (const [x,y,w,h,color] of [[32,25,48,13,'#d6edff'],[144,40,56,8,'#b697ff'],[218,35,18,46,'#558cff']]) {
    g.fillStyle = color; g.fillRect(x,y,w,h);
  }
  const texture = new T.CanvasTexture(canvas);
  texture.mapping = T.EquirectangularReflectionMapping; texture.colorSpace = T.SRGBColorSpace;
  return texture;
}

export function mountArchitecture(host, progress, selected, onSelect, onFailure, transition) {
  const gl = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(32, 1, .1, 75);
  let composer, bloom, output, observer, frame = 0, stopped = false;
  let width = 1, height = 1, last = 0, elapsed = 0, slowFrames = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const ray = new T.Raycaster();
  const pointer = new T.Vector2();
  let targets = [];
  function hitLayer(event) {
    if (progress.current < .75 || progress.current > .9) return undefined;
    const rect = gl.domElement.getBoundingClientRect();
    pointer.set(2*(event.clientX-rect.left)/rect.width-1,1-2*(event.clientY-rect.top)/rect.height);
    ray.setFromCamera(pointer,camera);
    let object = ray.intersectObjects(targets,true)[0]?.object;
    while (object && object.userData.layer === undefined) object = object.parent;
    return object?.userData.layer;
  }
  function hover(event) { gl.domElement.style.cursor = hitLayer(event) === undefined ? 'auto' : 'pointer'; }
  function pick(event) {
    const index = hitLayer(event);
    if (index !== undefined) onSelect(index);
  }
  const fail = () => { if (!stopped) { dispose(); onFailure(); } };
  function dispose() {
    if (stopped) return;
    stopped = true;
    cancelAnimationFrame(frame);
    observer?.disconnect();
    window.removeEventListener('scroll', wake);
    document.removeEventListener('visibilitychange', wake);
    gl.domElement.removeEventListener('webglcontextlost',fail);
    gl.domElement.removeEventListener('pointermove',hover);
    gl.domElement.removeEventListener('click',pick);
    const resources = new Set();
    scene.traverse(({ geometry, material }) => {
      if (geometry) resources.add(geometry);
      if (material) { resources.add(material); if (material.map) resources.add(material.map); }
    });
    for (const item of resources) item.dispose();
    scene.environment?.dispose();
    output?.dispose(); bloom?.dispose(); composer?.dispose();
    gl.dispose(); gl.forceContextLoss(); gl.domElement.remove();
  }

  function resize() {
    width = Math.max(1,host.clientWidth); height = Math.max(1,host.clientHeight);
    gl.setPixelRatio(dpr); gl.setSize(width,height,false);
    camera.aspect = width / height; camera.updateProjectionMatrix();
    composer?.setPixelRatio(dpr); composer?.setSize(width,height);
    // Only emissive highlights exceed the bloom threshold. Blur at half resolution.
    bloom?.setSize(Math.ceil(width*dpr*.5),Math.ceil(height*dpr*.5));
    wake();
  }
  function wake() {
    if (!stopped && !document.hidden && !frame) frame = requestAnimationFrame(render);
  }
  let update;
  function render(now) {
    frame = 0;
    const p = progress.current;
    if (document.hidden || p <= .003 || p >= 1) { last = 0; return; }
    try {
      const delta = last ? (now-last)/1000 : 0;
      last = now; elapsed += Math.min(delta,.075);
      // Reduce fill cost if the device repeatedly misses its frame budget.
      slowFrames = delta > .032 ? slowFrames+1 : Math.max(0,slowFrames-1);
      if (slowFrames >= 24 && (dpr > .85 || bloom?.enabled)) {
        dpr = Math.max(.85,dpr-.25);
        if (bloom && dpr <= 1) bloom.enabled = false;
        slowFrames = 0; resize();
      }
      const approach = phase(p,0,.3), orbit = phase(p,.75,.9), exit = transition?.current ?? phase(p,.9,1);
      const angle = .59 + .145*orbit + .06*exit;
      const pitch = .48 + .06*approach + .035*orbit;
      const distance = Math.max(11.95, 11.45/(2*Math.tan(Math.PI*camera.fov/360)*camera.aspect)) + (1-approach)*2.1 + exit*5;
      // Move along the camera's screen-right and screen-down axes. The curved
      // vertical component creates parallax against the existing circuit floor.
      const right = exit*4.2;
      const down = exit*exit*2.8;
      const panX = Math.cos(angle)*right + Math.sin(pitch)*Math.sin(angle)*down;
      const panY = -Math.cos(pitch)*down;
      const panZ = -Math.sin(angle)*right + Math.sin(pitch)*Math.cos(angle)*down;
      camera.position.set(panX + Math.sin(angle)*Math.cos(pitch)*distance,1.53+panY+Math.sin(pitch)*distance,panZ+Math.cos(angle)*Math.cos(pitch)*distance);
      camera.lookAt(panX,1.53+panY,panZ);
      update(p,elapsed,selected.current,height*dpr);
      if (bloom?.enabled) composer.render();
      else gl.render(scene,camera);
      wake();
    } catch { fail(); }
  }
  try {
    scene.background = new T.Color('#0c0c17');
    scene.environment = studio();
    scene.environmentIntensity = .88;
    gl.toneMapping = T.ACESFilmicToneMapping;
    update = buildArchitecture(scene);
    targets = scene.children.filter(object => object.userData.layer !== undefined);
    if (gl.extensions.has('EXT_color_buffer_float') && (navigator.hardwareConcurrency || 4) >= 4) {
      composer = new EffectComposer(gl);
      composer.addPass(new RenderPass(scene,camera));
      bloom = new UnrealBloomPass(new T.Vector2(1,1),.38,.42,.98);
      output = new OutputPass();
      composer.addPass(bloom); composer.addPass(output);
    }
    host.appendChild(gl.domElement);
    gl.domElement.addEventListener('webglcontextlost', fail);
    gl.domElement.addEventListener('pointermove', hover);
    gl.domElement.addEventListener('click', pick);
    window.addEventListener('scroll', wake, { passive: true });
    document.addEventListener('visibilitychange', wake);
    observer = new ResizeObserver(resize); observer.observe(host); resize();
  } catch (error) { dispose(); throw error; }
  return dispose;
}
