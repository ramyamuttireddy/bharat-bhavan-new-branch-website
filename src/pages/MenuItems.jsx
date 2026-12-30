
import menuData from "../data/menuData";
import Reveal from "../components/Animations/Reveal";

export default function MenuItems() {
  return (
    <main className="min-h-screen bg-[#F8F0DF]">

      <section className="bg-[#062B18] px-6 py-20 text-center">

        <p className="text-xs font-bold uppercase tracking-[0.4em] text-[#E7B94F]">
          Bharat Bhavan Specialities
        </p>

        <h1 className="mt-4 font-hero text-5xl font-bold text-[#FFF3DC] md:text-6xl">
          Explore Our Menu
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/70">
          Discover delicious Indian specialities prepared
          with authentic flavours and carefully selected spices.
        </p>

      </section>

      <div className="mx-auto max-w-[1200px] space-y-20 px-6 py-16">

        {menuData.map((category) => (
          <Reveal key={category.title}>
          <section
            id={category.link.split("#")[1]}
            className="scroll-mt-28"
          >

            <div className="grid items-center gap-10 md:grid-cols-2">

              <div className="h-[300px] overflow-hidden rounded-xl shadow-lg">

                <img
                  src={category.image}
                  alt={category.title}
                  className="h-full w-full object-cover"
                />

              </div>

              <div>

                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#A13D12]">
                  Bharat Bhavan
                </p>

                <h2 className="mt-3 font-hero text-4xl font-bold text-[#062B18]">
                  {category.title}
                </h2>

                <p className="mt-3 text-sm text-[#062B18]/65">
                  {category.description}
                </p>

                <div className="mt-7 space-y-5">

                  {category.items.map((item) => (
                    <div
                      key={item}
                      className="flex items-center justify-between border-b border-[#A13D12]/20 pb-4"
                    >
                      <h3 className="font-hero text-lg font-semibold text-[#062B18]">
                        {item}
                      </h3>

                      <span className="text-[#A13D12]">
                        ✦
                      </span>
                    </div>
                  ))}

                </div>

              </div>

            </div>

          </section>
          </Reveal>
        ))}

      </div>
    </main>
  );
}
