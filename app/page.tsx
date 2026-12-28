import Motion from "@/components/finbrix/Motion";
import Header from "@/components/finbrix/Header";
import Benefits from "@/components/finbrix/Benefits";
import Features from "@/components/finbrix/Features";
import HowItWorks from "@/components/finbrix/HowItWorks";
import Why from "@/components/finbrix/Why";
import Testimonials from "@/components/finbrix/Testimonials";
import Pricing from "@/components/finbrix/Pricing";
import Integrations from "@/components/finbrix/Integrations";
import Resources from "@/components/finbrix/Resources";
import Footer from "@/components/finbrix/Footer";
export default function Home() { return (<Motion><Header /><main>
<Benefits />
<Features />
<HowItWorks />
<Why />
<Testimonials />
<Pricing />
<Integrations />
<Resources />
</main><Footer /></Motion>); }
