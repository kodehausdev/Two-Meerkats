import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Gallery } from "@/components/landing/gallery";
import { WhyChooseUs } from "@/components/landing/why-choose-us";
import { Pricing } from "@/components/landing/pricing";
import { Faq } from "@/components/landing/faq";
import { OrderForm } from "@/components/landing/order-form";
import { Footer } from "@/components/landing/footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <Hero />
        <HowItWorks />
        <Gallery />
        <WhyChooseUs />
        <Pricing />
        <Faq />
        <OrderForm />
      </main>
      <Footer />
    </div>
  );
}
