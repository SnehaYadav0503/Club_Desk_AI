import * as THREE from 'three';
import { ClubTask } from '../../types';

export function createFloorGridTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  // Dark deep indigo base
  ctx.fillStyle = '#150921';
  ctx.fillRect(0, 0, 1024, 1024);

  // Subtle grid lines with teal & indigo glow
  ctx.strokeStyle = 'rgba(0, 201, 169, 0.15)';
  ctx.lineWidth = 1.5;
  const step = 64;

  for (let x = 0; x <= 1024; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 1024);
    ctx.stroke();
  }

  for (let y = 0; y <= 1024; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  // Major accent grid lines with gold highlights
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.25)';
  ctx.lineWidth = 2.5;
  for (let x = 0; x <= 1024; x += step * 4) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 1024);
    ctx.stroke();
  }
  for (let y = 0; y <= 1024; y += step * 4) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  // Intersection nodes
  ctx.fillStyle = 'rgba(0, 201, 169, 0.4)';
  for (let x = 0; x <= 1024; x += step * 2) {
    for (let y = 0; y <= 1024; y += step * 2) {
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(8, 8);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function createTaskCardTexture(task: ClubTask): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 360;
  const ctx = canvas.getContext('2d')!;

  // Background gradient: Deep Indigo (#2E1A47) to rich midnight
  const bgGrad = ctx.createLinearGradient(0, 0, 512, 360);
  bgGrad.addColorStop(0, '#221237');
  bgGrad.addColorStop(0.5, '#1B0C2D');
  bgGrad.addColorStop(1, '#11051F');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 512, 360);

  // Top header status bar
  const headerColors: Record<string, string> = {
    todo: '#64748B',
    'in-progress': '#00C9A9',
    review: '#F59E0B',
    completed: '#10B981',
  };
  const statusColor = headerColors[task.status] || '#00C9A9';

  ctx.fillStyle = statusColor;
  ctx.fillRect(0, 0, 512, 10);

  // Stage Badge
  ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.beginPath();
  ctx.roundRect(24, 24, 180, 28, 6);
  ctx.fill();

  ctx.fillStyle = '#00C9A9';
  ctx.font = '600 13px "Space Grotesk", sans-serif';
  ctx.fillText(`STAGE ${task.stageIndex + 1}`, 36, 43);

  // Priority Pill
  const priorityColor =
    task.priority === 'urgent'
      ? '#EF4444'
      : task.priority === 'high'
      ? '#F59E0B'
      : task.priority === 'medium'
      ? '#38BDF8'
      : '#10B981';

  ctx.fillStyle = priorityColor;
  ctx.beginPath();
  ctx.roundRect(400, 24, 88, 28, 6);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 12px "Space Grotesk", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(task.priority.toUpperCase(), 444, 43);
  ctx.textAlign = 'left';

  // Task Title
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
  const words = task.title.split(' ');
  let line = '';
  let y = 88;
  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > 464 && n > 0) {
      ctx.fillText(line, 24, y);
      line = words[n] + ' ';
      y += 28;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, 24, y);

  // Description preview
  ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
  ctx.font = '400 14px "Plus Jakarta Sans", sans-serif';
  const desc = task.description.length > 75 ? task.description.slice(0, 72) + '...' : task.description;
  ctx.fillText(desc, 24, y + 34);

  // Divider line
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(24, 255);
  ctx.lineTo(488, 255);
  ctx.stroke();

  // Role & Assignee
  ctx.fillStyle = '#D4AF37'; // Warm Gold
  ctx.font = '700 14px "Space Grotesk", sans-serif';
  ctx.fillText(task.assigneeRole.toUpperCase(), 24, 282);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '500 15px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(task.assigneeName, 24, 304);

  // Due date & progress text
  ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
  ctx.font = '500 13px "Space Grotesk", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(`Due: ${task.dueDate}`, 488, 282);
  ctx.fillText(`Progress: ${task.progress}%`, 488, 304);
  ctx.textAlign = 'left';

  // Progress Bar Track
  ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
  ctx.beginPath();
  ctx.roundRect(24, 324, 464, 8, 4);
  ctx.fill();

  // Progress Bar Fill
  const fillWidth = Math.max(12, (464 * task.progress) / 100);
  const progGrad = ctx.createLinearGradient(24, 0, 488, 0);
  progGrad.addColorStop(0, '#00C9A9');
  progGrad.addColorStop(1, '#D4AF37');
  ctx.fillStyle = progGrad;
  ctx.beginPath();
  ctx.roundRect(24, 324, fillWidth, 8, 4);
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function createParticleSpriteTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;

  const radGrad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  radGrad.addColorStop(0, 'rgba(0, 201, 169, 1)');
  radGrad.addColorStop(0.3, 'rgba(0, 201, 169, 0.6)');
  radGrad.addColorStop(0.7, 'rgba(46, 26, 71, 0.2)');
  radGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = radGrad;
  ctx.fillRect(0, 0, 64, 64);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
