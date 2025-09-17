import { FileText, Wand2, Gift } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const steps = [
  {
    icon: <FileText className="h-10 w-10 text-primary" />,
    title: '1. Send Your Brief',
    description: 'Tell us exactly what you need. Upload brand guidelines, product images, or just describe your vision.',
  },
  {
    icon: <Wand2 className="h-10 w-10 text-primary" />,
    title: '2. We Create',
    description: 'Our custom AI gets to work, generating a batch of images that are perfectly aligned with your requirements.',
  },
  {
    icon: <Gift className="h-10 w-10 text-primary" />,
    title: '3. You Receive',
    description: 'Get a gallery of high-resolution, on-brand images delivered to you, ready for use in your campaigns.',
  },
];

export function HowItWorks() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32">
      <div className="container">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">How It Works</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Three simple steps to unique, brand-aligned imagery.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <Card key={index} className="flex flex-col items-center text-center p-8 border-2 border-transparent hover:border-primary hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 bg-secondary/50">
              <CardHeader>
                <div className="mx-auto bg-primary/10 p-4 rounded-full mb-4">
                  {step.icon}
                </div>
                <CardTitle className="font-headline text-2xl">{step.title}</CardTitle>
              </CardHeader>
              <CardDescription className="text-base text-muted-foreground">
                {step.description}
              </CardDescription>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
