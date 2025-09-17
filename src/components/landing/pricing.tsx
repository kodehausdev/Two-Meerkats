import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Check } from 'lucide-react';

const packages = [
  {
    name: 'Starter',
    price: 25,
    variantId: '1000635',
    images: 10,
    features: ['1 concept', 'Basic brand alignment', 'Standard resolution'],
    popular: false,
  },
  {
    name: 'Standard',
    price: 75,
    variantId: '1000732',
    images: 50,
    features: ['Up to 5 concepts', 'Deep brand alignment', 'High resolution', 'Basic retouching'],
    popular: true,
  },
  {
    name: 'Premium',
    price: 150,
    variantId: '1000734',
    images: 100,
    features: ['Unlimited concepts', 'Custom AI model tuning', '4K+ resolution', 'Advanced editing'],
    popular: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">Packages & Pricing</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Choose a plan that fits your creative needs. All plans include AI-powered brand review.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto items-start">
          {packages.map((pkg) => (
            <Card key={pkg.name} className={`flex flex-col ${pkg.popular ? 'border-primary border-2 shadow-2xl shadow-primary/20 -translate-y-4' : 'border-border'}`}>
              {pkg.popular && <div className="bg-primary text-primary-foreground text-center py-1.5 text-sm font-semibold rounded-t-lg -mt-px">Most Popular</div>}
              <CardHeader className="text-center pt-8">
                <CardTitle className="font-headline text-3xl">{pkg.name}</CardTitle>
                <CardDescription className="pt-2">
                    <span className="text-4xl font-bold text-foreground">${pkg.price}</span>
                    <span className="text-muted-foreground"> / {pkg.images} images</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-4">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <Check className="h-5 w-5 text-primary flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="p-6">
                <Button asChild className="w-full" size="lg" variant={pkg.popular ? 'default' : 'outline'}>
                  <a href={`#order?plan=${pkg.variantId}`}>Order Now</a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
