import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ClubTask, TeamMember } from '../../types';
import { STAGES } from '../../data/initialData';
import { build3DTaskCard, TaskCardMeshObject } from './taskCardModel';
import { createFloorGridTexture, createParticleSpriteTexture } from './proceduralTextures';

interface HolographicCanvasProps {
  tasks: ClubTask[];
  teamMembers: TeamMember[];
  selectedTaskId: string | null;
  onSelectTask: (task: ClubTask) => void;
  onNudgeTask: (taskId: string) => void;
  onTaskPositionChange?: (taskId: string, newPos: { x: number; y: number; z: number }) => void;
  cameraPreset?: string;
}

export const HolographicCanvas: React.FC<HolographicCanvasProps> = ({
  tasks,
  teamMembers,
  selectedTaskId,
  onSelectTask,
  onNudgeTask,
  cameraPreset = 'overview',
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const cardObjectsRef = useRef<Map<string, TaskCardMeshObject>>(new Map());
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const [hoveredTask, setHoveredTask] = useState<ClubTask | null>(null);

  // Target camera state for smooth exponential damping
  const targetCamPos = useRef(new THREE.Vector3(0, 8, 16));
  const targetCamLook = useRef(new THREE.Vector3(0, 0, 0));

  // Update target camera based on preset
  useEffect(() => {
    if (!controlsRef.current) return;
    if (cameraPreset === 'overview') {
      targetCamPos.current.set(0, 7, 15);
      targetCamLook.current.set(0, 0, 0);
    } else if (cameraPreset === 'stage1') {
      targetCamPos.current.set(-5, 4, 8);
      targetCamLook.current.set(-5, 0.5, 0);
    } else if (cameraPreset === 'stage4') {
      targetCamPos.current.set(0, 4, 8);
      targetCamLook.current.set(0, 0.5, 0);
    } else if (cameraPreset === 'stage7') {
      targetCamPos.current.set(6, 4, 8);
      targetCamLook.current.set(6, 0.5, 0);
    } else if (cameraPreset === 'topdown') {
      targetCamPos.current.set(0, 18, 0.01);
      targetCamLook.current.set(0, 0, 0);
    }
  }, [cameraPreset]);

  // Main Three.js Scene Setup
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Software-WebGL Detection as required by Three.js architecture guidelines
    const isSoftwareGl = (() => {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // 2. Renderer setup
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
      alpha: false,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // 3. Scene & Horizon Fog
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color(0x130822);
    scene.fog = new THREE.FogExp2(0x130822, 0.024);

    // 4. Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 8, 16);
    cameraRef.current = camera;

    // 5. OrbitControls with smooth damping
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2 - 0.04; // Don't dip below floor
    controls.minDistance = 3;
    controls.maxDistance = 35;
    controlsRef.current = controls;

    // 6. Mandatory Studio Environment Reflection (RoomEnvironment)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    // 7. PBR Studio Lighting Rig
    // Warm Key Light with soft shadows
    const keyLight = new THREE.DirectionalLight(0xfff4e0, 2.4);
    keyLight.position.set(8, 14, 10);
    keyLight.castShadow = !isSoftwareGl;
    if (keyLight.castShadow) {
      keyLight.shadow.mapSize.width = 1024;
      keyLight.shadow.mapSize.height = 1024;
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 40;
      keyLight.shadow.camera.left = -16;
      keyLight.shadow.camera.right = 16;
      keyLight.shadow.camera.top = 16;
      keyLight.shadow.camera.bottom = -16;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    // Cool Fill Light
    const fillLight = new THREE.DirectionalLight(0x7dd3fc, 0.9);
    fillLight.position.set(-10, 8, -6);
    scene.add(fillLight);

    // Vibrant Teal & Gold Rim Lights
    const rimLightTeal = new THREE.PointLight(0x00c9a9, 3, 20);
    rimLightTeal.position.set(0, 6, -5);
    scene.add(rimLightTeal);

    const rimLightGold = new THREE.PointLight(0xd4af37, 2.5, 20);
    rimLightGold.position.set(-6, 4, 3);
    scene.add(rimLightGold);

    // Cool / Warm Hemisphere Fill
    const hemiLight = new THREE.HemisphereLight(0x2e1a47, 0x0a0412, 1.1);
    scene.add(hemiLight);

    // 8. Grid Floor Plane with Procedural Canvas Texture
    const floorGeo = new THREE.PlaneGeometry(60, 60);
    const floorTexture = createFloorGridTexture();
    floorTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const floorMat = new THREE.MeshStandardMaterial({
      map: floorTexture,
      roughness: 0.45,
      metalness: 0.5,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -2.8;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    // 9. Stage Columns & Archway Beacons along X-axis
    const stageGroup = new THREE.Group();
    const stagePositions = [-7.5, -5, -2.5, 0, 2.5, 5, 7.5];
    const columnGeo = new THREE.CylinderGeometry(0.08, 0.12, 4, 16);
    const archMat = new THREE.MeshStandardMaterial({
      color: 0x00c9a9,
      emissive: 0x00c9a9,
      emissiveIntensity: 0.25,
      roughness: 0.3,
      metalness: 0.8,
    });
    const beaconGeo = new THREE.SphereGeometry(0.18, 16, 16);
    const beaconMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      emissive: 0xd4af37,
      emissiveIntensity: 0.7,
      roughness: 0.2,
      metalness: 0.9,
    });

    stagePositions.forEach((posX, idx) => {
      // Pedestal pillar
      const pillar = new THREE.Mesh(columnGeo, archMat);
      pillar.position.set(posX, -0.8, -3.5);
      // Beacon orb
      const orb = new THREE.Mesh(beaconGeo, beaconMat);
      orb.position.set(posX, 1.3, -3.5);
      stageGroup.add(pillar, orb);
    });
    scene.add(stageGroup);

    // 10. Holographic Ambient Particle Field (Points)
    const particleCount = 280;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 35;
      particlePositions[i + 1] = Math.random() * 12 - 2;
      particlePositions[i + 2] = (Math.random() - 0.5) * 25;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleTexture = createParticleSpriteTexture();
    const particleMat = new THREE.PointsMaterial({
      size: 0.35,
      map: particleTexture,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 11. Multi-User Real-Time Cursor Indicator Meshes
    const cursorGroup = new THREE.Group();
    const cursorMeshes = new Map<string, THREE.Group>();

    teamMembers.forEach((member) => {
      const curObj = new THREE.Group();
      // Pointer Cone
      const pointer = new THREE.Mesh(
        new THREE.ConeGeometry(0.12, 0.35, 12),
        new THREE.MeshBasicMaterial({ color: 0x00c9a9 })
      );
      pointer.rotation.x = Math.PI;
      pointer.position.y = 0.2;

      // Halo ring
      const halo = new THREE.Mesh(
        new THREE.RingGeometry(0.18, 0.24, 24),
        new THREE.MeshBasicMaterial({ color: 0xd4af37, side: THREE.DoubleSide })
      );
      halo.rotation.x = -Math.PI / 2;

      curObj.add(pointer, halo);
      if (member.cursorPos) {
        curObj.position.set(member.cursorPos.x, member.cursorPos.y, member.cursorPos.z || 0);
      }
      cursorGroup.add(curObj);
      cursorMeshes.set(member.id, curObj);
    });
    scene.add(cursorGroup);

    // 12. Build Initial 3D Task Cards
    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    tasks.forEach((task) => {
      const cardObj = build3DTaskCard(task, maxAnisotropy);
      scene.add(cardObj.group);
      cardObjectsRef.current.set(task.id, cardObj);
    });

    // 13. Interactive Raycasting for Hover & Selection
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const handlePointerMove = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(scene.children, true);

      let foundTask: ClubTask | null = null;
      let hitId: string | null = null;

      for (const hit of intersects) {
        if (hit.object.userData?.isTaskCard && hit.object.userData.taskId) {
          hitId = hit.object.userData.taskId;
          break;
        }
      }

      cardObjectsRef.current.forEach((cardObj, id) => {
        if (id === hitId) {
          cardObj.isHovered = true;
          foundTask = cardObj.task;
        } else {
          cardObj.isHovered = false;
        }
      });

      setHoveredTask(foundTask);
      renderer.domElement.style.cursor = hitId ? 'pointer' : 'default';
    };

    const handlePointerDown = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(scene.children, true);

      for (const hit of intersects) {
        if (hit.object.userData?.isTaskCard && hit.object.userData.taskId) {
          const taskId = hit.object.userData.taskId;
          const cardObj = cardObjectsRef.current.get(taskId);
          if (cardObj) {
            onSelectTask(cardObj.task);
            return;
          }
        }
      }
    };

    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);

    // 14. Damped 60fps Loop
    let animId = 0;
    const clock = new THREE.Clock();

    const tick = () => {
      animId = requestAnimationFrame(tick);
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      // Smooth camera transition toward target preset
      camera.position.lerp(targetCamPos.current, 0.04);
      controls.target.lerp(targetCamLook.current, 0.04);
      controls.update();

      // Drift floating particles
      const posArr = particleGeo.attributes.position.array as Float32Array;
      for (let i = 1; i < posArr.length; i += 3) {
        posArr[i] += Math.sin(elapsed + i) * 0.003;
        if (posArr[i] > 10) posArr[i] = -2;
      }
      particleGeo.attributes.position.needsUpdate = true;

      // Animate team member cursor halos
      cursorMeshes.forEach((curGroup, memberId) => {
        curGroup.rotation.y = elapsed * 1.5;
        const member = teamMembers.find((m) => m.id === memberId);
        if (member?.cursorPos) {
          curGroup.position.x = member.cursorPos.x + Math.sin(elapsed * 2 + member.id.charCodeAt(0)) * 0.15;
          curGroup.position.y = member.cursorPos.y + Math.cos(elapsed * 2 + member.id.charCodeAt(0)) * 0.15;
        }
      });

      // Update 3D task card objects
      cardObjectsRef.current.forEach((cardObj) => {
        cardObj.isSelected = cardObj.task.id === selectedTaskId;
        cardObj.update(delta, elapsed);
      });

      renderer.render(scene, camera);
    };

    tick();

    // Resize handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      cardObjectsRef.current.forEach((card) => card.dispose());
      cardObjectsRef.current.clear();
      floorTexture.dispose();
      particleTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement) {
        renderer.domElement.parentElement.removeChild(renderer.domElement);
      }
    };
  }, []); // Run setup once to avoid tearing down WebGL canvas

  // Synchronize dynamic task prop changes with existing 3D card objects
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    // Check for removed or updated tasks
    tasks.forEach((task) => {
      let cardObj = cardObjectsRef.current.get(task.id);
      if (cardObj) {
        cardObj.task = task;
        cardObj.isSelected = task.id === selectedTaskId;
        // Update position if nudged
        cardObj.targetPos.set(task.position3D.x, task.position3D.y, task.position3D.z);
        if (task.position3D.rotY !== undefined) {
          cardObj.targetRotY = task.position3D.rotY;
        }
      } else {
        // New task added dynamically
        cardObj = build3DTaskCard(task);
        scene.add(cardObj.group);
        cardObjectsRef.current.set(task.id, cardObj);
      }
    });
  }, [tasks, selectedTaskId]);

  return (
    <div className="relative w-full h-full overflow-hidden select-none bg-[#130822]">
      {/* Three.js mount point container outside React HUD elements */}
      <div ref={mountRef} className="absolute inset-0 w-full h-full" />

      {/* Floating Hover Card HUD Inspection */}
      {hoveredTask && (
        <div className="absolute top-6 left-6 z-20 pointer-events-none max-w-sm rounded-xl border border-teal-500/30 bg-[#1E1035]/90 p-4 shadow-2xl backdrop-blur-md transition-all">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-teal-400 font-bold px-2 py-0.5 rounded bg-teal-950/60 border border-teal-500/20">
              Stage {hoveredTask.stageIndex + 1}: {STAGES[hoveredTask.stageIndex]?.split('. ')[1]}
            </span>
            <span
              className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                hoveredTask.priority === 'urgent'
                  ? 'bg-rose-900/60 text-rose-300 border border-rose-500/30'
                  : hoveredTask.priority === 'high'
                  ? 'bg-amber-900/60 text-amber-300 border border-amber-500/30'
                  : 'bg-emerald-900/60 text-emerald-300 border border-emerald-500/30'
              }`}
            >
              {hoveredTask.priority}
            </span>
          </div>
          <h4 className="text-base font-bold text-white leading-tight">{hoveredTask.title}</h4>
          <p className="text-xs text-white/70 mt-1 line-clamp-2">{hoveredTask.description}</p>
          <div className="mt-3 flex items-center justify-between text-xs border-t border-white/10 pt-2 text-white/80">
            <div>
              <span className="text-amber-400 font-semibold">{hoveredTask.assigneeRole}: </span>
              <span>{hoveredTask.assigneeName}</span>
            </div>
            <span className="font-mono text-teal-300 font-medium">{hoveredTask.progress}% done</span>
          </div>
          <div className="mt-2 text-[10px] text-teal-400/80 italic">Click card in 3D to open task details & nudge</div>
        </div>
      )}

      {/* Real-time Team Presence Badges (Top-Right) */}
      <div className="absolute top-6 right-6 z-20 flex items-center gap-2 rounded-xl border border-white/10 bg-[#1E1035]/85 px-3 py-2 shadow-xl backdrop-blur-md">
        <span className="text-[11px] uppercase tracking-wider text-teal-400 font-bold flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-teal-400" /> Live Collab
        </span>
        <div className="flex -space-x-2 overflow-hidden ml-1">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              title={`${member.name} (${member.role})`}
              className="w-7 h-7 rounded-full bg-gradient-to-tr from-indigo-700 to-teal-500 border-2 border-[#1E1035] flex items-center justify-center text-[10px] font-bold text-white shadow"
            >
              {member.avatar}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
