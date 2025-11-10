
// ✅ Supabase setup
// const supabase = createClient(
//     process.env.VITE_SUPABASE_URL || "https://erszxspokbefyckpoukj.supabase.co",
//     process.env.VITE_SUPABASE_ANON_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVyc3p4c3Bva2JlZnlja3BvdWtqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI1OTMxNzAsImV4cCI6MjA3ODE2OTE3MH0.6OETq-E-RfHnOmMJgRNyQ_crvbUokuuYjhCRTL2Qdg8"
// );

import { createClient } from "@supabase/supabase-js";


const supabase = createClient(
    process.env.VITE_SUPABASE_URL || "https://erszxspokbefyckpoukj.supabase.co",
    process.env.VITE_SUPABASE_ANON_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVyc3p4c3Bva2JlZnlja3BvdWtqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI1OTMxNzAsImV4cCI6MjA3ODE2OTE3MH0.6OETq-E-RfHnOmMJgRNyQ_crvbUokuuYjhCRTL2Qdg8"
);

const bucket = "abstract";

const adjectives = [
  "Golden",
  "Silent",
  "Vibrant",
  "Crimson",
  "Hidden",
  "Eternal",
  "Soft",
  "Neon",
  "Misty",
  "Velvet",
];
const nouns = [
  "Journey",
  "Echo",
  "Drift",
  "Bloom",
  "Signal",
  "Pattern",
  "Memory",
  "Sky",
  "Pulse",
  "Horizon",
];
const artists = [
  "Nader Studio",
  "Ava Lumen",
  "Rafi Cole",
  "Mara Sol",
  "Noor Hale",
  "Jun Park",
];

const categories = [
  "Painting",
  "Photography",
  "Abstract",
  "Modern",
  "Minimalist",
];

function randomTitle() {
  return `${
    adjectives[Math.floor(Math.random() * adjectives.length)]
  } ${nouns[Math.floor(Math.random() * nouns.length)]}`;
}

function randomArtist() {
  return artists[Math.floor(Math.random() * artists.length)];
}

function randomCategory() {
  return categories[Math.floor(Math.random() * categories.length)];
}

function randomPrice() {
  return Math.floor(Math.random() * 600) + 150;
}

async function seedArtworks() {
  console.log("🎨 Fetching images from storage...");

  const { data: files, error } = await supabase.storage
    .from(bucket)
    .list("", { limit: 200 });

  if (error) {
    console.error("❌ Error listing files:", error.message);
    return;
  }

  if (!files || files.length === 0) {
    console.warn("⚠️ No files found in bucket.");
    return;
  }

  console.log(`📸 Found ${files.length} files.`);

  let inserted = 0;

  for (const file of files) {
    // ✅ Use Supabase helper for correct URL (handles spaces, (), etc.)
    const {
      data: { publicUrl },
    } = supabase.storage.from(bucket).getPublicUrl(file.name);

    // ✅ Optional: avoid duplicates if you ever re-run
    const { data: existing } = await supabase
      .from("abstract")
      .select("id")
      .eq("image_url", publicUrl)
      .maybeSingle();

    if (existing) {
      console.log(`↪️ Skipping (already exists): ${file.name}`);
      continue;
    }

    const row = {
      title: randomTitle(),
      artist: randomArtist(),
      category: randomCategory(),
      price: randomPrice(),
      image_url: publicUrl,
      medium: "Mixed media on archival paper",
      dimensions: "40 × 50 cm",
      credit: "Cultured Kid Collection",
      featured: Math.random() > 0.75,
    };

    const { error: insertError } = await supabase
      .from("abstract")
      .insert(row);

    if (insertError) {
      console.error(`❌ Insert failed for ${file.name}:`, insertError.message);
    } else {
      console.log(`✅ Inserted ${file.name} → ${row.title}`);
      inserted++;
    }
  }

  console.log(`✨ Done. Inserted ${inserted} abstract.`);
}

seedArtworks();
