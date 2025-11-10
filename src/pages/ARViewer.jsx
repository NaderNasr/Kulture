/* eslint-disable react/no-unknown-property */
import { useParams } from "react-router-dom";
import "@google/model-viewer";
import { useEffect, useState } from "react";
import * as THREE from "three";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";
import { supabase } from "../lib/supabaseClient";

export default function ARViewer() {
  const { id } = useParams();
  const [fileUrl, setFileUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(null);
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);

  useEffect(() => {
    async function generateAndUpload() {
      try {
        setProgress(10);

        // ✅ Basic scene
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(512, 512);
        camera.position.z = 2;

        // 🖼️ simple test geometry
        const textureLoader = new THREE.TextureLoader();
        const texture = await new Promise((resolve, reject) => {
          textureLoader.load(
            "https://picsum.photos/800/600",
            resolve,
            undefined,
            reject
          );
        });

        const plane = new THREE.Mesh(
          new THREE.PlaneGeometry(1.5, 1),
          new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide })
        );
        plane.position.z = -0.05;
        plane.position.y = 1;
        scene.add(plane);

        // 💡 Lighting
        const light = new THREE.DirectionalLight(0xffffff, 1);
        light.position.set(2, 3, 5);
        scene.add(light);
        scene.add(new THREE.AmbientLight(0xffffff, 0.5));

        renderer.render(scene, camera);
        setProgress(40);

        // 🧱 Export to GLB
        const exporter = new GLTFExporter();
        exporter.parse(
          scene,
          async (result) => {
            const blob = new Blob([result], { type: "model/gltf-binary" });
            setProgress(70);

            // For now just show locally without upload
            const localUrl = URL.createObjectURL(blob);
            setFileUrl(localUrl);

            setProgress(100);
            setLoading(false);
          },
          { binary: true }
        );
      } catch (err) {
        console.error(err);
        setError(err.message);
        setLoading(false);
      }
    }

    generateAndUpload();
  }, [id]);

  // ---- UI states ----
  if (loading)
    return (
      <section className="flex flex-col items-center justify-center h-screen bg-neutral-900 text-white">
        <p className="mb-4 text-sm text-neutral-400">Generating AR model…</p>
        <div className="w-64 h-2 bg-neutral-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-white transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-neutral-400">{progress}%</p>
      </section>
    );

  if (error || !fileUrl)
    return (
      <section className="flex flex-col items-center justify-center h-screen bg-neutral-900 text-white">
        <p className="mb-2">Failed to create AR model.</p>
        <p className="text-xs text-neutral-400">{error}</p>
      </section>
    );

  // ---- Success ----
  return (
    <section className="flex flex-col items-center justify-center h-screen bg-neutral-900 text-white">
      <h1 className="text-lg mb-4">View this painting in your space</h1>
      <model-viewer
        src={fileUrl}
        alt="Artwork AR"
        ar
        ar-modes="webxr scene-viewer quick-look"
        ar-placement="wall"
        ar-scale="fixed"
        camera-controls
        environment-image="neutral"
        shadow-intensity="1"
        style={{ width: "100%", height: "80vh" }}
      ></model-viewer>
    </section>
  );
}
