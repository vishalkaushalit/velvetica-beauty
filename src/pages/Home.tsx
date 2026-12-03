import HomeBanner from "../components/HomeBanner";
import BeautyBenefits from "../components/BeautyBenefits";
import CategorySlider from "../components/CategorySlider";
import Offers from "../components/Offers";
import TrustBadges from "../components/TrustBadges";
import BestSellers from "../components/BestSellers";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";

const Home = () => {
    return (
        <>
            <HomeBanner />
            <BeautyBenefits />
            <CategorySlider />
            <Offers />
            <BestSellers />
            <Testimonials />
            <TrustBadges />
            <Footer />
        </>
    );
};

export default Home;