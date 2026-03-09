import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import '../styles/FondoGalactico.css';

const GenerarParticulasCosmicas = () => {
  const puntos_ref = useRef();
  const material_ref = useRef();
  const conteo_estrellas = 8000; // Más densidad para el efecto de camuflaje

  // 🟢 crear_geometria_vortice
  const posiciones = useMemo(() => {
    const pos = new Float32Array(conteo_estrellas * 3);
    for (let i = 0; i < conteo_estrellas * 3; i++) {
      pos[i] = (Math.random() - 0.5) * 15;
    }
    return pos;
  }, []);

  // 🟢 animar_materia_oscura
  useFrame((state) => {
    const tiempo = state.clock.getElapsedTime();
    
    // Rotación base del sistema
    puntos_ref.current.rotation.y = tiempo * 0.05;
    puntos_ref.current.rotation.z = tiempo * 0.03;

    // Inyectamos el tiempo en el shader para el movimiento fluido
    if (material_ref.current && material_ref.current.userData.shader) {
      material_ref.current.userData.shader.uniforms.uTime.value = tiempo;
    }
  });

  return (
    <points ref={puntos_ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={posiciones.length / 3}
          array={posiciones}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        ref={material_ref}
        size={0.04}
        color="#127e75" // Tu verde pro
        transparent
        opacity={0.8}
        blending={THREE.AdditiveBlending}
        sizeAttenuation={true}
        onBeforeCompile={(shader) => {
          shader.uniforms.uTime = { value: 0 };
          shader.vertexShader = `
            uniform float uTime;
            ${shader.vertexShader}
          `.replace(
            `#include <begin_vertex>`,
            `
            vec3 transformed = vec3(position);
            // 🟢 distorsion_materia_fluida
            float distorsion = sin(transformed.x * 0.5 + uTime) * cos(transformed.y * 0.5 + uTime);
            transformed += normal * distorsion * 0.4;
            `
          );
          material_ref.current.userData.shader = shader;
        }}
      />
    </points>
  );
};

const FondoGalactico = () => {
  return (
    <div className="capa-galactica-fondo">
      <Canvas camera={{ position: [0, 0, 7], fov: 60 }}>
        <color attach="background" args={['#000000']} />
        <GenerarParticulasCosmicas />
      </Canvas>
    </div>
  );
};

export default FondoGalactico;