import fs from "fs";
import fetch from "node-fetch";
import * as THREE from "three";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";

// ✅ Folder to save GLBs
const OUTPUT_DIR = "./public/models";
if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });

// ✅ Fetch artworks (only paintings with images)
const API_URL =
  "https://api.artic.edu/api/v1/artworks/search?q=painting&fields=id,image_id,title,dimensions,classifications_title&query=classification_title:Painting AND has_image:true&limit=20";

const data = await fetch(API_URL).then((r) => r.json());
const artworks = data.data || [];

const exporter = new GLTFExporter();

for (const art of artworks) {
  const id = art.id;
  const imageUrl = `https://www.artic.edu/iiif/2/${art.image_id}/full/800,/0/default.jpg`;
  const texture = new THREE.TextureLoader().load(imageUrl);

  // Parse dimensions (rough)
  let width = 1;
  let height = 1;
  const match = art.dimensions?.match(/([\d.]+)\s*×\s*([\d.]+)/);
  if (match) {
    width = parseFloat(match[2]) / 100; // cm → meters
    height = parseFloat(match[1]) / 100;
  }

  // ✅ Create a flat rectangular plane
  const geometry = new THREE.PlaneGeometry(width, height);
  const material = new THREE.MeshBasicMaterial({ map: texture });
  const mesh = new THREE.Mesh(geometry, material);

  // ✅ Export to GLB
  exporter.parse(
    mesh,
    (glb) => {
      const arrayBuffer = glb instanceof ArrayBuffer ? glb : new ArrayBuffer(0);
      const buffer = Buffer.from(arrayBuffer);
      fs.writeFileSync(`${OUTPUT_DIR}/${id}.glb`, buffer);
      console.log(`✅ Saved ${id}.glb`);
    },
    { binary: true }
  );
}
