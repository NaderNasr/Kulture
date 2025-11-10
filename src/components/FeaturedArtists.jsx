const artists = [
  {
    name: "Mike Lambert",
    role: "Painter, Texas",
    image:
      "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&w=100&q=80",
  },
  {
    name: "Eugenia Cohen",
    role: "Painter, Amsterdam",
    image:
      "https://images.unsplash.com/photo-1614288486569-90e84f9f8370?auto=format&w=100&q=80",
  },
  {
    name: "Jenny Hubbard",
    role: "Painter, California",
    image:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&w=100&q=80",
  },
];

export default function FeaturedArtists() {
  return (
    <section className="bg-neutral-50 py-20 border-t border-neutral-200">
      <div className="max-w-4xl mx-auto text-center px-6">
        <h3 className="uppercase text-xs font-semibold tracking-widest mb-10 text-neutral-500">
          Featured Artists
        </h3>

        <div className="flex flex-wrap justify-center gap-8">
          {artists.map((artist, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-3 p-4 rounded-lg border border-neutral-200 bg-white hover:shadow-sm transition w-[160px]"
            >
              <img
                src={artist.image}
                alt={artist.name}
                className="w-14 h-14 rounded-full object-cover"
              />
              <div>
                <p className="font-medium text-sm">{artist.name}</p>
                <p className="text-xs text-neutral-500">{artist.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
