import { Palette, Zap, Sparkles, Cpu } from 'lucide-react';
import Image from 'next/image';

const benefits = [
    {
        icon: <Palette className="h-8 w-8 text-primary" />,
        title: 'Consistent Branding',
        description: 'Our AI learns your brand style to ensure every image is a perfect fit.',
    },
    {
        icon: <Zap className="h-8 w-8 text-primary" />,
        title: 'Lightning Fast',
        description: 'From brief to final images in record time. No more waiting on designers.',
    },
    {
        icon: <Sparkles className="h-8 w-8 text-primary" />,
        title: 'Bulk Savings',
        description: 'Generate hundreds of images for the price of a few stock photos.',
    },
    {
        icon: <Cpu className="h-8 w-8 text-primary" />,
        title: 'Custom AI Model',
        description: 'We fine-tune a model specifically for your brand\'s aesthetic and needs.',
    },
];

export function WhyChooseUs() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-foreground">Why Choose Us?</div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">More Than a Generator</h2>
            <p className="text-muted-foreground md:text-xl">
              We provide a bespoke image generation service that understands the nuances of your brand, delivering assets that are not just beautiful, but also strategically sound.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-full mt-1">{benefit.icon}</div>
                  <div>
                    <h3 className="font-headline text-lg font-semibold">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative h-full min-h-[400px] md:min-h-[500px] rounded-xl overflow-hidden shadow-2xl">
             <Image src="https://picsum.photos/800/1000" alt="Two Meerkats standing alertly" fill className="object-cover" data-ai-hint="two meerkats" />
             <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
