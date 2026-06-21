// VibeAI Three.js Woven Light Particle Background

function initBackground() {
    const container = document.getElementById('woven-background');
    if (!container) return;

    const scene = new THREE.Scene();
    
    // Camera
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5.2;

    // Renderer (with transparent alpha channel)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const mouse = new THREE.Vector2(0, 0);
    const clock = new THREE.Clock();

    // Woven Silk Particles
    const particleCount = 45000;
    const positions = new Float32Array(particleCount * 3);
    const originalPositions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);

    const geometry = new THREE.BufferGeometry();
    const torusKnot = new THREE.TorusKnotGeometry(1.0, 0.32, 200, 32);

    const posAttr = torusKnot.attributes.position;
    const vertexCount = posAttr.count;

    for (let i = 0; i < particleCount; i++) {
        const vertexIndex = i % vertexCount;
        const x = posAttr.getX(vertexIndex);
        const y = posAttr.getY(vertexIndex);
        const z = posAttr.getZ(vertexIndex);
        
        // Add subtle noise/jitter to create a woven texture
        const jitter = 0.06;
        const nx = x + (Math.random() - 0.5) * jitter;
        const ny = y + (Math.random() - 0.5) * jitter;
        const nz = z + (Math.random() - 0.5) * jitter;

        positions[i * 3] = nx;
        positions[i * 3 + 1] = ny;
        positions[i * 3 + 2] = nz;
        
        originalPositions[i * 3] = nx;
        originalPositions[i * 3 + 1] = ny;
        originalPositions[i * 3 + 2] = nz;

        // Custom theme color gradient (Cyan and Purple)
        const color = new THREE.Color();
        const isCyan = Math.random() > 0.5;
        if (isCyan) {
            // Neon Cyan
            color.setHSL(0.5 + Math.random() * 0.05, 1.0, 0.5);
        } else {
            // Neon Purple
            color.setHSL(0.75 + Math.random() * 0.05, 1.0, 0.6);
        }
        
        colors[i * 3] = color.r;
        colors[i * 3 + 1] = color.g;
        colors[i * 3 + 2] = color.b;
        
        velocities[i * 3] = 0;
        velocities[i * 3 + 1] = 0;
        velocities[i * 3 + 2] = 0;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Points Material using Additive Blending for a glowing effect
    const material = new THREE.PointsMaterial({
        size: 0.015,
        vertexColors: true,
        blending: THREE.AdditiveBlending,
        transparent: true,
        opacity: 0.7,
    });

    const points = new THREE.Points(geometry, material);
    points.position.y = 0.4;
    scene.add(points);

    // Track mouse movements
    const handleMouseMove = (event) => {
        mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Animation loop
    const animate = () => {
        requestAnimationFrame(animate);
        const elapsedTime = clock.getElapsedTime();
        
        // Map mouse position to world coordinates
        const mouseWorld = new THREE.Vector3(mouse.x * 3.8, mouse.y * 3.8, 0);

        const currentPosAttr = geometry.attributes.position;
        const posArray = currentPosAttr.array;

        for (let i = 0; i < particleCount; i++) {
            const ix = i * 3;
            const iy = i * 3 + 1;
            const iz = i * 3 + 2;

            const cx = posArray[ix];
            const cy = posArray[iy];
            const cz = posArray[iz];

            const ox = originalPositions[ix];
            const oy = originalPositions[iy];
            const oz = originalPositions[iz];

            const vx = velocities[ix];
            const vy = velocities[iy];
            const vz = velocities[iz];

            // Distance calculation
            const dx = cx - mouseWorld.x;
            const dy = cy - mouseWorld.y;
            const dz = cz - mouseWorld.z;
            const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

            let nvx = vx;
            let nvy = vy;
            let nvz = vz;

            // Repulsion force
            if (dist < 1.3) {
                const force = (1.3 - dist) * 0.08;
                const dirX = dx / (dist || 0.001);
                const dirY = dy / (dist || 0.001);
                const dirZ = dz / (dist || 0.001);
                
                nvx += dirX * force;
                nvy += dirY * force;
                nvz += dirZ * force;
            }

            // Return-to-origin force
            const rx = ox - cx;
            const ry = oy - cy;
            const rz = oz - cz;

            nvx += rx * 0.015;
            nvy += ry * 0.015;
            nvz += rz * 0.015;

            // Damping (friction)
            nvx *= 0.92;
            nvy *= 0.92;
            nvz *= 0.92;

            // Update positions
            posArray[ix] += nvx;
            posArray[iy] += nvy;
            posArray[iz] += nvz;

            // Update velocities
            velocities[ix] = nvx;
            velocities[iy] = nvy;
            velocities[iz] = nvz;
        }
        currentPosAttr.needsUpdate = true;

        // Gentle rotations
        points.rotation.y = elapsedTime * 0.03;
        points.rotation.x = elapsedTime * 0.01;
        
        renderer.render(scene, camera);
    };
    animate();

    // Responsive screen resizing
    const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);
}

document.addEventListener('DOMContentLoaded', initBackground);
if (document.readyState === 'interactive' || document.readyState === 'complete') {
    initBackground();
}
