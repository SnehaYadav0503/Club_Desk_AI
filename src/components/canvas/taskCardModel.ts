import * as THREE from 'three';
import { ClubTask } from '../../types';
import { createTaskCardTexture } from './proceduralTextures';

export interface TaskCardMeshObject {
  group: THREE.Group;
  task: ClubTask;
  cardFaceMesh: THREE.Mesh;
  glowMesh: THREE.Mesh;
  roleAccentGroup: THREE.Group;
  priorityGem: THREE.Mesh;
  shadowDisc: THREE.Mesh;
  isHovered: boolean;
  isSelected: boolean;
  targetPos: THREE.Vector3;
  targetRotY: number;
  update: (delta: number, elapsed: number) => void;
  dispose: () => void;
}

export function build3DTaskCard(
  task: ClubTask,
  maxAnisotropy: number = 4
): TaskCardMeshObject {
  const group = new THREE.Group();
  group.name = `task-card-${task.id}`;
  group.position.set(task.position3D.x, task.position3D.y, task.position3D.z);
  if (task.position3D.rotY) {
    group.rotation.y = task.position3D.rotY;
  }

  // Dimensions
  const width = 2.4;
  const height = 1.6;
  const depth = 0.08;

  // 1. Primary silhouette: Card Substrate Slab (Beveled Box)
  const slabGeo = new THREE.BoxGeometry(width, height, depth);
  const slabMat = new THREE.MeshStandardMaterial({
    color: 0x1a0d2d,
    roughness: 0.35,
    metalness: 0.25,
  });
  const slabMesh = new THREE.Mesh(slabGeo, slabMat);
  slabMesh.castShadow = true;
  slabMesh.receiveShadow = true;
  group.add(slabMesh);

  // 2. Secondary read: Metallic Bezel Frame
  const frameGeo = new THREE.BoxGeometry(width + 0.04, height + 0.04, depth * 0.7);
  const frameColor = task.priority === 'urgent' ? 0xd4af37 : 0x00c9a9;
  const frameMat = new THREE.MeshStandardMaterial({
    color: frameColor,
    roughness: 0.2,
    metalness: 0.85,
  });
  const frameMesh = new THREE.Mesh(frameGeo, frameMat);
  frameMesh.position.z = -0.01;
  group.add(frameMesh);

  // 3. Card Face with High-Fidelity Procedural Canvas Texture
  const faceTexture = createTaskCardTexture(task);
  faceTexture.anisotropy = maxAnisotropy;
  const faceGeo = new THREE.PlaneGeometry(width * 0.98, height * 0.98);
  const faceMat = new THREE.MeshBasicMaterial({
    map: faceTexture,
    transparent: true,
  });
  const cardFaceMesh = new THREE.Mesh(faceGeo, faceMat);
  cardFaceMesh.position.z = depth / 2 + 0.005;
  // Tag with task id for raycasting
  cardFaceMesh.userData = { taskId: task.id, isTaskCard: true };
  slabMesh.userData = { taskId: task.id, isTaskCard: true };
  group.add(cardFaceMesh);

  // 4. Accent Detail: Glowing Selection / Hover Outline
  const glowGeo = new THREE.PlaneGeometry(width + 0.16, height + 0.16);
  const glowMat = new THREE.MeshBasicMaterial({
    color: 0x00c9a9,
    transparent: true,
    opacity: 0,
    wireframe: true,
  });
  const glowMesh = new THREE.Mesh(glowGeo, glowMat);
  glowMesh.position.z = depth / 2 + 0.008;
  group.add(glowMesh);

  // 5. Rotating 3D Priority Gem
  let priorityGeo: THREE.BufferGeometry;
  let priorityColorHex = 0x00c9a9;
  if (task.priority === 'urgent') {
    priorityGeo = new THREE.OctahedronGeometry(0.12);
    priorityColorHex = 0xef4444; // Ruby Red
  } else if (task.priority === 'high') {
    priorityGeo = new THREE.TorusGeometry(0.09, 0.035, 12, 24);
    priorityColorHex = 0xd4af37; // Warm Gold
  } else if (task.priority === 'medium') {
    priorityGeo = new THREE.ConeGeometry(0.1, 0.18, 6);
    priorityColorHex = 0x38bdf8; // Sky Teal
  } else {
    priorityGeo = new THREE.DodecahedronGeometry(0.09);
    priorityColorHex = 0x10b981; // Emerald
  }
  const priorityMat = new THREE.MeshStandardMaterial({
    color: priorityColorHex,
    roughness: 0.15,
    metalness: 0.9,
    emissive: priorityColorHex,
    emissiveIntensity: 0.25,
  });
  const priorityGem = new THREE.Mesh(priorityGeo, priorityMat);
  priorityGem.position.set(width / 2 - 0.22, height / 2 - 0.22, depth / 2 + 0.12);
  group.add(priorityGem);

  // 6. Procedural 3D Role Accent Model (Composite 3-4 part sub-group)
  const roleAccentGroup = new THREE.Group();
  roleAccentGroup.position.set(-width / 2 + 0.25, height / 2 - 0.22, depth / 2 + 0.1);

  if (task.assigneeRole === 'Photographer') {
    // Camera model: body box + lens cylinder + flash pyramid + shutter cylinder
    const camBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.15, 0.1),
      new THREE.MeshStandardMaterial({ color: 0x2e1a47, metalness: 0.7, roughness: 0.3 })
    );
    const camLens = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.05, 0.08, 16),
      new THREE.MeshStandardMaterial({ color: 0x00c9a9, metalness: 0.9, roughness: 0.1 })
    );
    camLens.rotation.x = Math.PI / 2;
    camLens.position.z = 0.06;
    const camFlash = new THREE.Mesh(
      new THREE.ConeGeometry(0.04, 0.05, 4),
      new THREE.MeshStandardMaterial({ color: 0xd4af37, emissive: 0xd4af37, emissiveIntensity: 0.4 })
    );
    camFlash.position.set(0.07, 0.09, 0.02);
    roleAccentGroup.add(camBody, camLens, camFlash);
  } else if (task.assigneeRole === 'Writer') {
    // Quill / Scroll model: scroll cylinder + quill shaft + nib
    const scroll = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 0.22, 12),
      new THREE.MeshStandardMaterial({ color: 0xf5f3ea, roughness: 0.5 })
    );
    scroll.rotation.z = Math.PI / 4;
    const quillNib = new THREE.Mesh(
      new THREE.ConeGeometry(0.02, 0.06, 6),
      new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.9, roughness: 0.1 })
    );
    quillNib.position.set(-0.09, -0.09, 0.02);
    quillNib.rotation.z = Math.PI / 4;
    roleAccentGroup.add(scroll, quillNib);
  } else if (task.assigneeRole === 'Graphic Designer') {
    // Holographic Palette / Prism: prism cylinder + 3 colored orb satellites
    const prism = new THREE.Mesh(
      new THREE.CylinderGeometry(0.1, 0.1, 0.04, 6),
      new THREE.MeshStandardMaterial({ color: 0x00c9a9, metalness: 0.8, roughness: 0.2 })
    );
    const orb1 = new THREE.Mesh(
      new THREE.SphereGeometry(0.03),
      new THREE.MeshBasicMaterial({ color: 0x00c9a9 })
    );
    orb1.position.set(0.06, 0.04, 0.03);
    const orb2 = new THREE.Mesh(
      new THREE.SphereGeometry(0.03),
      new THREE.MeshBasicMaterial({ color: 0xd4af37 })
    );
    orb2.position.set(-0.06, 0.04, 0.03);
    roleAccentGroup.add(prism, orb1, orb2);
  } else if (task.assigneeRole === 'Manager') {
    // Gear & Clipboard: cylinder gear with notches + metal clip
    const gear = new THREE.Mesh(
      new THREE.CylinderGeometry(0.1, 0.1, 0.03, 8),
      new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.85, roughness: 0.2 })
    );
    const centerPin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 0.05, 12),
      new THREE.MeshStandardMaterial({ color: 0x00c9a9, metalness: 0.5 })
    );
    roleAccentGroup.add(gear, centerPin);
  } else {
    // President / Coordinator: Star Emblem & Crest
    const crest = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.09),
      new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.9, roughness: 0.15 })
    );
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.12, 0.02, 8, 16),
      new THREE.MeshStandardMaterial({ color: 0x00c9a9, metalness: 0.8, roughness: 0.3 })
    );
    roleAccentGroup.add(crest, ring);
  }
  group.add(roleAccentGroup);

  // 7. Soft Radial Contact Shadow Ground Disc (on Y = 0 ground level)
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 128;
  shadowCanvas.height = 128;
  const sCtx = shadowCanvas.getContext('2d')!;
  const sGrad = sCtx.createRadialGradient(64, 64, 0, 64, 64, 64);
  sGrad.addColorStop(0, 'rgba(0, 0, 0, 0.45)');
  sGrad.addColorStop(0.5, 'rgba(0, 0, 0, 0.2)');
  sGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  sCtx.fillStyle = sGrad;
  sCtx.fillRect(0, 0, 128, 128);
  const shadowTexture = new THREE.CanvasTexture(shadowCanvas);

  const shadowGeo = new THREE.PlaneGeometry(width * 1.1, depth * 4);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTexture,
    transparent: true,
    opacity: task.status === 'completed' ? 0.2 : 0.45,
    depthWrite: false,
  });
  const shadowDisc = new THREE.Mesh(shadowGeo, shadowMat);
  shadowDisc.rotation.x = -Math.PI / 2;
  // Position flush relative to parent card
  shadowDisc.position.set(0, -height / 2 - 0.3, 0);
  group.add(shadowDisc);

  // Completed task transparency styling
  if (task.status === 'completed') {
    slabMat.opacity = 0.55;
    slabMat.transparent = true;
    faceMat.opacity = 0.65;
  }

  // Target coordinates for damped physics / nudging
  const targetPos = new THREE.Vector3(task.position3D.x, task.position3D.y, task.position3D.z);
  const targetRotY = task.position3D.rotY || 0;

  const result: TaskCardMeshObject = {
    group,
    task,
    cardFaceMesh,
    glowMesh,
    roleAccentGroup,
    priorityGem,
    shadowDisc,
    isHovered: false,
    isSelected: false,
    targetPos,
    targetRotY,
    update: (delta: number, elapsed: number) => {
      // Rotate priority gem
      priorityGem.rotation.y += delta * 1.5;
      priorityGem.rotation.x += delta * 0.8;

      // Photographer camera animated rotation when shoot ready
      if (task.assigneeRole === 'Photographer' && task.isShootReady) {
        roleAccentGroup.rotation.y = Math.sin(elapsed * 2.5) * 0.3;
        roleAccentGroup.position.z = depth / 2 + 0.1 + Math.sin(elapsed * 4) * 0.02;
      }

      // Writer quill pulse when review needed
      if (task.assigneeRole === 'Writer' && task.needsDraftReview) {
        const pulse = 1 + Math.sin(elapsed * 3) * 0.15;
        roleAccentGroup.scale.set(pulse, pulse, pulse);
      } else {
        roleAccentGroup.rotation.y += delta * 0.4;
      }

      // Hover / Selection micro-interactions
      if (result.isSelected) {
        glowMat.opacity = 0.95;
        glowMesh.scale.set(1.05, 1.05, 1);
        group.rotation.x = THREE.MathUtils.damp(group.rotation.x, 0.05, 8, delta);
      } else if (result.isHovered) {
        glowMat.opacity = 0.55;
        glowMesh.scale.set(1.02, 1.02, 1);
        // Micro 3D tilt 2-5 degrees (approx 0.05 to 0.08 rad)
        group.rotation.x = THREE.MathUtils.damp(group.rotation.x, -0.06, 10, delta);
        group.rotation.y = THREE.MathUtils.damp(group.rotation.y, targetRotY + 0.08, 10, delta);
      } else {
        glowMat.opacity = 0;
        group.rotation.x = THREE.MathUtils.damp(group.rotation.x, 0, 8, delta);
        group.rotation.y = THREE.MathUtils.damp(group.rotation.y, targetRotY, 8, delta);
      }

      // Exponential damping towards target position (nudging / dragging)
      group.position.x = THREE.MathUtils.damp(group.position.x, targetPos.x, 8, delta);
      group.position.y = THREE.MathUtils.damp(group.position.y, targetPos.y, 8, delta);
      group.position.z = THREE.MathUtils.damp(group.position.z, targetPos.z, 8, delta);
    },
    dispose: () => {
      faceTexture.dispose();
      shadowTexture.dispose();
      slabGeo.dispose();
      slabMat.dispose();
      frameGeo.dispose();
      frameMat.dispose();
      faceGeo.dispose();
      faceMat.dispose();
      glowGeo.dispose();
      glowMat.dispose();
      priorityGeo.dispose();
      priorityMat.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
    },
  };

  return result;
}
