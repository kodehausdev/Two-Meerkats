import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'What kind of images can you generate?',
    answer: 'Our AI can generate a wide variety of images, from photorealistic scenes to abstract art, product mockups, character designs, and more. We specialize in tailoring the output to your specific brand aesthetic.',
  },
  {
    question: 'How does the "brand consistency" feature work?',
    answer: 'You provide us with your brand guidelines, existing assets, or style examples. We use this information to fine-tune a custom AI model that understands and replicates your visual identity, ensuring all generated images are on-brand.',
  },
  {
    question: 'What if I\'m not happy with the generated images?',
    answer: 'Each package includes a number of concepts or revisions. We\'ll work with you to refine the prompts and settings until you get the images you love. Our goal is your complete satisfaction.',
  },
  {
    question: 'How long does it take to get my images?',
    answer: 'Our process is incredibly fast. Typically, you can expect to receive your first batch of images within 24-48 hours after submitting your brief, depending on the complexity of the request.',
  },
];

export function Faq() {
  return (
    <section id="faq" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">Frequently Asked Questions</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Have questions? We have answers.
          </p>
        </div>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-lg font-headline text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
