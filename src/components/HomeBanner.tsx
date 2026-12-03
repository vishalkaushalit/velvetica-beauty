import ReactSlick, { type Settings } from "react-slick";
import { Link } from "react-router-dom";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import banner_1 from "../assets/images/banners/hero-banner.webp";
import banner_2 from "../assets/images/banners/sale-flat-lay.webp";
import mobileBanner1 from "../assets/images/banners/mobileBanner1.webp";
import mobileBanner2 from "../assets/images/banners/mobileBanner2.webp";

// react-slick is an older package. With Vite, its component sometimes
// arrives wrapped inside { default: ... }. This line unwraps it.
const Slider =
    (ReactSlick as unknown as { default?: typeof ReactSlick }).default ?? ReactSlick;

const banners = [
    {   
        id: 1,
        name: "Skincare",
        desktopImage: banner_1,
        mobileImage: mobileBanner1,
        label: "New in",
        heading: "Radiant Skin.\nReal Confidence.", // \n = new line
        description: "Clean beauty that nourishes, enhances and empowers you.",
        buttonText: "Shop Now",
        buttonLink: "#"
    },
    {
        id: 2,
        name: "Body Lotion",
        desktopImage: banner_2,
        mobileImage: mobileBanner2,
        label: "Limited time offer",
        heading: "Up to 30% Off\non Best Sellers",
        description: "Glow more, spend less. Treat your skin today!",
        buttonText: "Shop the Sale",
        buttonLink: "#"
    },
];

// ---------- Arrow buttons ----------
// react-slick gives each arrow an "onClick" that moves the slider.
type ArrowProps = { onClick?: () => void };

const arrowStyle =
    "absolute top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/80 p-2 text-dark-pink shadow-md transition hover:bg-white hidden lg:block";

const PrevArrow = ({ onClick }: ArrowProps) => (
    <button type="button" aria-label="Previous slide" onClick={onClick} className={`${arrowStyle} left-4`}>
        <LuChevronLeft size={24} />
    </button>
);

const NextArrow = ({ onClick }: ArrowProps) => (
    <button type="button" aria-label="Next slide" onClick={onClick} className={`${arrowStyle} right-4`}>
        <LuChevronRight size={24} />
    </button>
);

// ---------- Slider settings ----------
const settings: Settings = {
    slidesToShow: 1, // one banner at a time
    slidesToScroll: 1,
    infinite: true, // after the last slide, go back to the first
    arrows: true,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    dots: true, // small dots to jump to a slide
    // "bottom-4!" places the dots inside the banner, near the bottom.
    // "md:hidden!" hides them from 768px up (desktop has arrows instead).
    // The "!" is needed because the slider's own CSS would otherwise win.
    dotsClass: "slick-dots bottom-4! lg:hidden!",
    speed: 500,
};

const HomeBanner = () => {
    return (
        <section aria-label="Featured banners" className="mx-auto w-full">
            {/* "mb-0!" removes the 30px space the slider adds below itself when dots are on */}
            <Slider {...settings} className="mb-0!">
                {banners.map(({ id, name, desktopImage, mobileImage, label, heading, description, buttonText, buttonLink }) => (
                    <div key={id} className="relative">
                        {/* Text on top of the image: covers the whole banner, content sits on the left, centred top-to-bottom */}
                        <div className="absolute inset-0 z-10 sm:flex items-center sm:px-4 lg:px-20">
                            <div className="text-center sm:text-left pt-4 sm:pt-0">
                                {/* Small label, e.g. "NEW IN" */}
                                <span className="font-text text-[12px] font-medium uppercase tracking-wide text-[#2b1a1a] lg:text-base">
                                    {label}
                                </span>

                                {/* Big heading. "whitespace-pre-line" makes the \n in the text start a new line */}
                                <h2 className="whitespace-pre-line font-heading text-4xl font-semibold leading-[1.2] tracking-tight text-[#140a08] lg:text-5xl xl:text-7xl">
                                    {heading}
                                </h2>

                                {/* Short description, kept narrow so it wraps onto 2 lines */}
                                <p className="mt-4 max-w-sm font-text text-base leading-relaxed text-[#2b1a1a]">
                                    {description}
                                </p>

                                <Link
                                    to={buttonLink}
                                    className="mt-4 inline-block rounded-sm bg-dark-pink px-6 py-2 font-text text-xs font-medium uppercase text-white transition hover:bg-purple lg:px-8 lg:py-3 lg:text-base"
                                >
                                    {buttonText}
                                </Link>
                            </div>
                        </div>
                        <div className="overflow-hidden bg-neutral-100">
                            {/* <picture> chooses the image by screen width:
                                - 768px (md) and wider → desktopImage
                                - smaller screens      → mobileImage (the <img> fallback)
                                On mobile: fixed height, so part of the picture gets cropped.
                                "object-[center_70%]" chooses which part stays visible:
                                0% = show the top, 50% = middle, 100% = show the bottom.
                                Raise the number to move the picture up, lower it to move it down.
                                On desktop (md:): normal height, nothing cropped. */}
                            <picture>
                                <source media="(min-width: 575px)" srcSet={desktopImage} />
                                <img
                                    src={mobileImage}
                                    alt={name}
                                    className="w-full object-cover object-[center_70%] h-[calc(100dvh-143px)] sm:h-auto md:object-center"
                                />
                            </picture>
                        </div>
                    </div>
                ))}
            </Slider>
        </section>
    );
}

export default HomeBanner;