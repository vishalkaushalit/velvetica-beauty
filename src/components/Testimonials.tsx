import { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";
import { LuArrowLeft, LuArrowRight } from "react-icons/lu";

// Dummy testimonials: replace with your real customers and photos.
const testimonials = [
  {
    id: 1,
    name: "Ananya Sharma",
    designation: "Bought: 10% Niacinamide Face Serum",
    rating: 4.5,
    date: "12 August 2026",
    image: "https://i.pravatar.cc/400?img=47",
    text: "My skin has never looked this even. The serum absorbs quickly, doesn't feel sticky, and after three weeks my dark spots have visibly faded. I've already recommended it to all my friends.",
  },
  {
    id: 2,
    name: "Priya Mehta",
    designation: "Bought: Velvet Matte Lipstick",
    rating: 5,
    date: "28 July 2026",
    image: "https://i.pravatar.cc/400?img=45",
    text: "The colour is gorgeous and it really stays on all day without drying my lips. The packaging feels so luxurious too. It's become my everyday lipstick.",
  },
  {
    id: 3,
    name: "Riya Kapoor",
    designation: "Bought: Hydra Intense Gel Moisturizer",
    rating: 4,
    date: "15 July 2026",
    image: "https://i.pravatar.cc/400?img=44",
    text: "Light, cooling and perfect for humid weather. My skin stays hydrated the whole day and my makeup sits better on top of it.",
  },
  {
    id: 4,
    name: "Sneha Iyer",
    designation: "Bought: Oil Control Face Wash",
    rating: 4.5,
    date: "02 July 2026",
    image: "https://i.pravatar.cc/400?img=49",
    text: "Finally a face wash that controls oil without stripping my skin. Fewer breakouts in just two weeks. Lovely gentle fragrance as well.",
  },
  {
    id: 5,
    name: "Kavya Reddy",
    designation: "Bought: Gift Set",
    rating: 5,
    date: "21 June 2026",
    image: "https://i.pravatar.cc/400?img=32",
    text: "I gifted this set to my sister and she loved it. Beautifully packed, arrived on time, and every product inside is genuinely good.",
  },
  {
    id: 6,
    name: "Meera Nair",
    designation: "Bought: Sun Care SPF 50",
    rating: 4.5,
    date: "09 June 2026",
    image: "https://i.pravatar.cc/400?img=26",
    text: "No white cast at all, even on my skin tone. It works great under makeup and doesn't make me look oily by afternoon.",
  },
  {
    id: 7,
    name: "Isha Verma",
    designation: "Bought: Haircare Combo",
    rating: 4,
    date: "30 May 2026",
    image: "https://i.pravatar.cc/400?img=20",
    text: "My hair feels softer and less frizzy after the first wash. The smell is amazing and it lasts the whole day.",
  },
  {
    id: 8,
    name: "Tanya Singh",
    designation: "Bought: Bodycare Lotion",
    rating: 4.5,
    date: "18 May 2026",
    image: "https://i.pravatar.cc/400?img=16",
    text: "Rich but not greasy. My dry elbows and knees are finally smooth. I love that it's cruelty free too.",
  },
];

const total = testimonials.length;

// ---------- Where each circle sits ----------
// "offset" = how many places a person is away from the active one.
//   0  = the big circle in the centre
//  -1, -2, -3 = small circles on the left      +1, +2, +3 = small circles on the right
//  -4 = hidden (waiting to come back in)
const getOffset = (index: number, active: number) => {
  let offset = (index - active + total) % total; // 0 .. total-1
  if (offset > total / 2 - 1) offset -= total; // turn it into -4 .. 3
  return offset;
};

// Sizes change with the screen width, so they live in CSS variables set on the container
// (see "[--big:...]" further down):
//   --big  = size of the centre circle
//   --drop = how far the small row sits below the centre of the big circle
const SMALL_SCALE = 0.34; // small circles are 34% of the big one

const circleStyle = (offset: number, jumped: boolean): React.CSSProperties => {
  const side = Math.sign(offset);
  const distance = Math.abs(offset);
  // Distance from the centre as a % of the container width: 21%, 31%, 41%.
  // Using % (not px) keeps all circles inside the box on every screen size.
  const x = offset === 0 ? 0 : side * (21 + (distance - 1) * 10);

  return {
    width: "var(--big)",
    height: "var(--big)",
    left: `calc(50% + ${x}%)`,
    transform:
      offset === 0
        ? "translateX(-50%)"
        : `translateX(-50%) translateY(var(--drop)) scale(${SMALL_SCALE})`,
    opacity: distance > 3 ? 0 : 1,
    zIndex: offset === 0 ? 10 : 1,
    // A circle that wraps round from one end to the other should NOT fly across the screen,
    // so it only fades instead of sliding.
    transition: jumped
      ? "opacity 0.6s ease"
      : "left 0.6s ease, transform 0.6s ease, opacity 0.6s ease",
  };
};

const Testimonials = () => {
  // "active" = the person in the centre. "previous" = who was there before (used for the wrap-around fix).
  const [{ active, previous }, setPosition] = useState({
    active: 0,
    previous: 0,
  });

  const go = (step: number) =>
    setPosition((p) => ({
      previous: p.active,
      active: (p.active + step + total) % total,
    }));

  // ---------- Autoplay ----------
  // "paused" is true while the mouse is over the section, so people can read in peace.
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    // Move to the next person every 4 seconds.
    const timer = setTimeout(() => go(1), 3000);
    // Runs before the next effect: cancels the old timer. Because "active" is in the list below,
    // clicking an arrow also restarts the 4-second countdown.
    return () => clearTimeout(timer);
  }, [active, paused]);

  const current = testimonials[active];

  return (
    <section
      className="py-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container mx-auto px-4">
        <h2 className="section-heading relative text-center mb-5 text-2xl font-medium font-heading uppercase">
          Loved by our customers,
          <br />
          trusted for every glow
        </h2>
        {/* ---------- Mobile (below 768px): simple stacked layout ---------- */}
        <div className="flex flex-col items-center gap-5 text-center md:hidden">
          <img
            src={current.image}
            alt={current.name}
            className="size-48 rounded-full object-cover shadow-lg"
          />
          <TestimonialText key={current.id} {...current} />
          <PersonInfo key={`info-${current.id}`} {...current} />
          <Arrows onPrev={() => go(-1)} onNext={() => go(1)} />
        </div>

        {/* ---------- 768px and up: the layout from the design ----------
            The [--big:...] [--drop:...] classes set the CSS variables used by circleStyle above.
            Tablets get a smaller circle and the small row further down (the text column is narrow there). */}
        <div className="relative mx-auto hidden h-[350px] max-w-6xl [--big:200px] [--drop:200px] md:block lg:h-[300px] lg:[--big:240px] lg:[--drop:94px] xl:h-[320px] xl:[--big:280px] xl:[--drop:110px]">
          {/* Big faded quote mark behind the text */}
          <span
            aria-hidden="true"
            className="absolute -top-10 left-0 font-heading text-[160px] leading-none text-dark-pink/10"
          >
            &ldquo;
          </span>

          {/* Left: what the active person said */}
          <div className="absolute left-0 top-4 w-[30%]">
            <TestimonialText key={current.id} {...current} />
          </div>

          {/* Right: name, designation, rating + arrows */}
          <div className="absolute right-0 top-4 flex w-[30%] flex-col items-start gap-4 lg:flex-row lg:justify-between lg:gap-6">
            <PersonInfo key={`info-${current.id}`} {...current} />
            <div className="lg:border-l lg:border-dark-pink/20 lg:pl-6">
              <Arrows onPrev={() => go(-1)} onNext={() => go(1)} />
            </div>
          </div>

          {/* All the circles. Each one is placed by its offset from the active person. */}
          {testimonials.map((person, index) => {
            const offset = getOffset(index, active);
            const before = getOffset(index, previous);
            const jumped = Math.abs(offset - before) > 1;

            return (
              <button
                key={person.id}
                type="button"
                aria-label={`Show ${person.name}'s review`}
                onClick={() => go(offset)}
                disabled={offset === 0 || Math.abs(offset) > 3}
                className="absolute top-0 origin-center overflow-hidden rounded-full border-4 border-white shadow-lg enabled:hover:cursor-pointer"
                style={circleStyle(offset, jumped)}
              >
                <img
                  src={person.image}
                  alt={person.name}
                  className="size-full object-cover"
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// ---------- Small pieces ----------
type Person = (typeof testimonials)[number];

// The review text + date. "key" changes with the active person, so the fade-in plays again.
const TestimonialText = ({ text, date }: Person) => (
  <div className="fade-in">
    <p className="font-text text-sm leading-relaxed text-gray-700">{text}</p>
    <p className="mt-4 font-text text-xs text-gray">{date}</p>
  </div>
);

const PersonInfo = ({ name, designation, rating }: Person) => (
  <div className="fade-in">
    <h3 className="font-heading text-2xl text-purple">{name}</h3>
    <p className="mt-1 font-text text-xs text-gray">{designation}</p>
    <p className="mt-3 flex items-center gap-2 font-text text-sm text-gray-700 md:justify-start justify-center">
      <FaStar className="text-xl text-dark-pink" aria-hidden="true" />
      {rating} <span className="sr-only">out of 5</span>
    </p>
  </div>
);

const arrowBase =
  "flex size-11 items-center justify-center rounded-full border border-dark-pink text-dark-pink transition-colors duration-300 hover:cursor-pointer hover:bg-dark-pink hover:text-white outline-none focus:outline-none focus-visible:outline-none [-webkit-tap-highlight-color:transparent] focus-visible:ring-2 focus-visible:ring-dark-pink focus-visible:ring-offset-2";

const Arrows = ({
  onPrev,
  onNext,
}: {
  onPrev: () => void;
  onNext: () => void;
}) => (
  <div className="flex gap-3">
    <button
      type="button"
      aria-label="Previous review"
      onClick={onPrev}
      className={arrowBase}
    >
      <LuArrowLeft size={18} />
    </button>
    <button
      type="button"
      aria-label="Next review"
      onClick={onNext}
      className={arrowBase}
    >
      <LuArrowRight size={18} />
    </button>
  </div>
);

export default Testimonials;
