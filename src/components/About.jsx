import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="min-h-screen bg-neutral-50 text-neutral-800 overflow-hidden"
    >
      {/* Hero */}
      <div className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <img
          src="https://erszxspokbefyckpoukj.supabase.co/storage/v1/object/public/artworks/1%20(226).jpg"
          alt="Art studio background"
          className="absolute inset-0 w-full h-full object-cover brightness-[0.6]"
        />
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-6xl font-light tracking-tight text-white">
            Celebrating Art. Honoring Culture.
          </h1>
          <p className="mt-6 text-white/90 text-lg max-w-2xl mx-auto leading-relaxed">
            Kulture is where emotion, craftsmanship, and culture converge — an
            online sanctuary for timeless art and the stories behind it.
          </p>
        </div>
      </div>

      {/* Story */}
      <section className="max-w-6xl mx-auto px-2 py-24 grid md:grid-cols-2 gap-16 items-center">
        <motion.img
          src="https://erszxspokbefyckpoukj.supabase.co/storage/v1/object/public/abstract/1%20(13).jpg"
          alt="Artist painting in studio"
          className="rounded-2xl shadow-lg object-cover h-80 w-full"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        />
        <div>
          <h2 className="text-3xl font-medium mb-6">Our Story</h2>
          <p className="text-neutral-600 leading-relaxed mb-4">
            Kulture was founded by a collective of curators and creators who
            believe that art is not a product — it’s an experience. We exist to
            make art accessible, meaningful, and enduring.
          </p>
          <p className="text-neutral-600 leading-relaxed">
            Each piece we feature is hand-selected for its emotional depth,
            cultural significance, and aesthetic power. We don’t chase trends —
            we curate legacies.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="bg-neutral-100 py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 text-center">
          {[
            {
              title: "Authenticity",
              desc: "Every artwork is sourced directly from verified artists and collectors.",
              img: "https://erszxspokbefyckpoukj.supabase.co/storage/v1/object/public/abstract/1%20(146).jpg",
            },
            {
              title: "Curation Over Volume",
              desc: "We value meaning and craftsmanship over quantity — only timeless pieces make the cut.",
              img: "https://erszxspokbefyckpoukj.supabase.co/storage/v1/object/public/artworks/1%20(224).jpg",
            },
            {
              title: "Cultural Impact",
              desc: "Our mission is to preserve and promote culture through art that moves generations.",
              img: "https://erszxspokbefyckpoukj.supabase.co/storage/v1/object/public/abstract/1%20(7).jpg",
            },
          ].map((val, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition"
            >
              <img
                src={val.img}
                alt={val.title}
                className="w-full h-52 object-cover"
              />
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-2">{val.title}</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {val.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Promise */}
      <section className="max-w-4xl mx-auto text-center px-6 py-24">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-light mb-6"
        >
          Our Promise
        </motion.h2>
        <p className="text-neutral-600 leading-relaxed text-lg max-w-3xl mx-auto mb-10">
          At Kulture, we don’t just sell art — we connect creativity with
          collectors. Each acquisition is a story, a dialogue, a legacy.
        </p>
        <motion.img
          src="https://erszxspokbefyckpoukj.supabase.co/storage/v1/object/public/abstract/1%20(5).jpg"
          alt="Studio interior"
          className="rounded-2xl shadow-lg object-cover w-full max-h-[480px]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        />
      </section>

      {/* CTA */}
      <section className="bg-black text-white py-24 px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-light mb-6">
          Join the Movement. Own a Piece of Culture.
        </h2>
        <p className="text-white/70 max-w-2xl mx-auto mb-8">
          Explore our curated collections and discover artwork that reflects who
          you are.
        </p>
        <a
          href="/gallery"
          className="inline-block bg-white text-black px-8 py-3 rounded-full font-medium hover:bg-neutral-200 transition"
        >
          Explore Collections
        </a>
      </section>
    </motion.section>
  );
}
