'use client';
import { cn } from '@/lib/utils';
import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

type DottedSurfaceProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'ref'>;

export function DottedSurface({ className, ...props }: DottedSurfaceProps) {
	const containerRef = useRef<HTMLDivElement>(null);
	const [isReady, setIsReady] = useState(false);

	useEffect(() => {
		// Wait for DOM to be ready
		const timer = setTimeout(() => setIsReady(true), 100);
		return () => clearTimeout(timer);
	}, []);

	useEffect(() => {
		if (!containerRef.current || !isReady) return;

		const container = containerRef.current;
		const rect = container.getBoundingClientRect();
		const width = rect.width || window.innerWidth;
		const height = rect.height || 600;

		if (width === 0 || height === 0) return;

		const SEPARATION = 100;
		const AMOUNTX = 40;
		const AMOUNTY = 40;

		// Scene setup
		const scene = new THREE.Scene();

		const camera = new THREE.PerspectiveCamera(
			75,
			width / height,
			1,
			10000,
		);
		camera.position.set(0, 300, 600);
		camera.lookAt(0, 0, 0);

		const renderer = new THREE.WebGLRenderer({
			alpha: true,
			antialias: true,
		});
		renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
		renderer.setSize(width, height);
		renderer.setClearColor(0x000000, 0);

		container.appendChild(renderer.domElement);

		// Create particles
		const positions: number[] = [];
		const geometry = new THREE.BufferGeometry();

		for (let ix = 0; ix < AMOUNTX; ix++) {
			for (let iy = 0; iy < AMOUNTY; iy++) {
				const x = ix * SEPARATION - (AMOUNTX * SEPARATION) / 2;
				const y = 0;
				const z = iy * SEPARATION - (AMOUNTY * SEPARATION) / 2;
				positions.push(x, y, z);
			}
		}

		geometry.setAttribute(
			'position',
			new THREE.Float32BufferAttribute(positions, 3),
		);

		// Create material with white/cyan color
		const material = new THREE.PointsMaterial({
			size: 6,
			color: 0x66cccc,
			transparent: true,
			opacity: 0.8,
			sizeAttenuation: true,
		});

		const points = new THREE.Points(geometry, material);
		scene.add(points);

		let count = 0;
		let animationId: number;

		const animate = () => {
			animationId = requestAnimationFrame(animate);

			const positionAttribute = geometry.attributes.position;
			const positionsArray = positionAttribute.array as Float32Array;

			let i = 0;
			for (let ix = 0; ix < AMOUNTX; ix++) {
				for (let iy = 0; iy < AMOUNTY; iy++) {
					const index = i * 3;
					positionsArray[index + 1] =
						Math.sin((ix + count) * 0.3) * 40 +
						Math.sin((iy + count) * 0.5) * 40;
					i++;
				}
			}

			positionAttribute.needsUpdate = true;
			renderer.render(scene, camera);
			count += 0.03;
		};

		const handleResize = () => {
			const newRect = container.getBoundingClientRect();
			const newWidth = newRect.width || window.innerWidth;
			const newHeight = newRect.height || 600;
			camera.aspect = newWidth / newHeight;
			camera.updateProjectionMatrix();
			renderer.setSize(newWidth, newHeight);
		};

		window.addEventListener('resize', handleResize);
		animate();

		return () => {
			window.removeEventListener('resize', handleResize);
			cancelAnimationFrame(animationId);

			scene.traverse((object) => {
				if (object instanceof THREE.Points) {
					object.geometry.dispose();
					if (Array.isArray(object.material)) {
						object.material.forEach((mat) => mat.dispose());
					} else {
						object.material.dispose();
					}
				}
			});

			renderer.dispose();

			if (container && renderer.domElement && container.contains(renderer.domElement)) {
				container.removeChild(renderer.domElement);
			}
		};
	}, [isReady]);

	return (
		<div
			ref={containerRef}
			className={cn('absolute inset-0 z-0 overflow-hidden pointer-events-none', className)}
			style={{ minHeight: '100%' }}
			{...props}
		/>
	);
}
