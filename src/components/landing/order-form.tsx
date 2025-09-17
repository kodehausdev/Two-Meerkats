"use client";

import * as React from "react";
import { useEffect, useRef, Suspense } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { handleOrderSubmit, OrderState } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const packages = [
    { name: 'Starter', variantId: '1000635' },
    { name: 'Standard', variantId: '1000732' },
    { name: 'Premium', variantId: '1000734' },
];

function SubmitButton() {
    const { pending } = useFormStatus();
  
    return (
      <Button type="submit" className="w-full" size="lg" disabled={pending}>
        {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
        {pending ? 'Submitting...' : 'Proceed to Payment'}
      </Button>
    );
}

function OrderFormContent() {
  const initialState: OrderState = { message: null, errors: {}, success: false };
  const [state, formAction] = useFormState(handleOrderSubmit, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormForm>(null);
  const searchParams = useSearchParams();
  const planFromUrl = searchParams.get('plan');
  
  // Initialize with the variant ID from URL or empty string
  const [selectedPlan, setSelectedPlan] = React.useState(() => {
    return planFromUrl || '';
  });

  useEffect(() => {
    if (planFromUrl) {
      setSelectedPlan(planFromUrl);
    }
  }, [planFromUrl]);

  useEffect(() => {
    if (state.success && state.checkoutUrl) {
      toast({
        title: "Success!",
        description: state.message,
      });
      // Use window.location.replace to prevent back button issues
      window.location.replace(state.checkoutUrl);
    } else if (state.success === false && state.message) {
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: state.message,
      });
    }
  }, [state, toast]);

  // Get the package name for display purposes
  const getPackageName = (variantId: string) => {
    const pkg = packages.find(p => p.variantId === variantId);
    return pkg ? pkg.name : '';
  };

  return (
    <Card className="max-w-2xl mx-auto shadow-2xl">
      <CardHeader>
        <CardTitle className="font-headline text-3xl">Place Your Order</CardTitle>
        <CardDescription>Fill out the form below to get started. We'll get back to you within 24 hours.</CardDescription>
      </CardHeader>
      <CardContent>
        <form ref={formRef} action={formAction} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" name="name" placeholder="Your Name" required />
            {state.errors?.name && <p className="text-sm font-medium text-destructive">{state.errors.name[0]}</p>}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" placeholder="your@email.com" required />
            {state.errors?.email && <p className="text-sm font-medium text-destructive">{state.errors.email[0]}</p>}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="plan">Choose Your Plan</Label>
            <Select name="plan" value={selectedPlan} onValueChange={setSelectedPlan} required>
              <SelectTrigger>
                <SelectValue placeholder="Select a package...">
                  {selectedPlan ? getPackageName(selectedPlan) : "Select a package..."}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {packages.map((p) => (
                  <SelectItem key={p.variantId} value={p.variantId}>
                    {p.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {state.errors?.plan && <p className="text-sm font-medium text-destructive">{state.errors.plan[0]}</p>}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="brief">Image Brief</Label>
            <Textarea 
              id="brief" 
              name="brief" 
              placeholder="Describe the images you need, your brand style, and any other requirements." 
              rows={6} 
              required 
            />
            {state.errors?.brief && <p className="text-sm font-medium text-destructive">{state.errors.brief[0]}</p>}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="file">Reference File (optional)</Label>
            <Input 
              id="file" 
              name="file" 
              type="file" 
              className="file:text-primary file:font-semibold"
              accept="image/*,.pdf,.doc,.docx"
            />
            <p className="text-sm text-muted-foreground">Upload product images, brand guidelines, or inspiration.</p>
            {state.errors?.file && <p className="text-sm font-medium text-destructive">{state.errors.file[0]}</p>}
          </div>
          
          <SubmitButton />
        </form>
      </CardContent>
    </Card>
  )
}

export function OrderForm() {
  return (
    <section id="order" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container">
        <Suspense fallback={<div>Loading...</div>}>
          <OrderFormContent />
        </Suspense>
      </div>
    </section>
  );
}