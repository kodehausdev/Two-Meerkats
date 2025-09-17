'use server'

import { z } from 'zod'

export interface OrderState {
  message: string | null
  errors: Record<string, string[] | undefined>
  success: boolean
  checkoutUrl?: string
}

const orderSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Valid email is required'),
  plan: z.string().min(1, 'Plan selection is required'),
  brief: z.string().min(10, 'Brief must be at least 10 characters'),
  file: z.instanceof(File).optional(),
})

// Add these valid variant IDs for validation
const validVariantIds = ['1000635', '1000732', '1000734'];

export async function handleOrderSubmit(
  prevState: OrderState,
  formData: FormData
): Promise<OrderState> {
  console.log('=== Form submission started ===');
  console.log('Form data entries:', Object.fromEntries(formData.entries()));

  try {
    // Extract raw form data
    const rawData = {
      name: formData.get('name'),
      email: formData.get('email'),
      plan: formData.get('plan'),
      brief: formData.get('brief'),
      file: formData.get('file') as File | null,
    }

    console.log('Raw form data:', rawData);

    // Validate the plan is a valid variant ID
    if (rawData.plan && !validVariantIds.includes(rawData.plan as string)) {
      console.error('Invalid variant ID:', rawData.plan);
      return {
        message: 'Invalid plan selected',
        errors: { plan: ['Please select a valid plan'] },
        success: false
      }
    }

    // Parse and validate with Zod
    const validationResult = orderSchema.safeParse(rawData);

    if (!validationResult.success) {
      console.log('Validation errors:', validationResult.error.flatten().fieldErrors);
      return {
        message: 'Please check your form inputs',
        errors: validationResult.error.flatten().fieldErrors,
        success: false
      }
    }

    const { name, email, plan, brief } = validationResult.data;

    console.log('Validation successful, creating checkout...');

    // Create LemonSqueezy checkout
    const checkoutUrl = await createLemonSqueezyCheckout({
      variantId: plan,
      customerEmail: email,
      customerName: name,
      customData: {
        brief: brief,
      }
    })

    console.log('Checkout created successfully:', checkoutUrl);

    return {
      message: 'Order created successfully! Redirecting to payment...',
      errors: {},
      success: true,
      checkoutUrl
    }

  } catch (error) {
    console.error('Order submission error:', error);

    // Handle specific error types
    if (error instanceof z.ZodError) {
      return {
        message: 'Validation failed',
        errors: error.flatten().fieldErrors,
        success: false
      }
    }

    // Handle network/API errors
    if (error instanceof Error) {
      return {
        message: `Failed to create order: ${error.message}`,
        errors: {},
        success: false
      }
    }

    // Generic error fallback
    return {
      message: 'An unexpected error occurred. Please try again.',
      errors: {},
      success: false
    }
  }
}

async function createLemonSqueezyCheckout({
  variantId,
  customerEmail,
  customerName,
  customData
}: {
  variantId: string
  customerEmail: string
  customerName: string
  customData: any
}) {
  console.log('Creating LemonSqueezy checkout with:', { variantId, customerEmail, customerName });

  // Check environment variables
  if (!process.env.LEMONSQUEEZY_API_KEY) {
    throw new Error('LEMONSQUEEZY_API_KEY is not configured');
  }
  
  if (!process.env.LEMONSQUEEZY_STORE_ID) {
    throw new Error('LEMONSQUEEZY_STORE_ID is not configured');
  }

  const requestBody = {
    data: {
      type: 'checkouts',
      attributes: {
        checkout_options: {
          embed: false,
          media: false,
          logo: true,
        },
        checkout_data: {
          email: customerEmail,
          name: customerName,
          custom: customData,
        },
        expires_at: null,
        product_options: {
          redirect_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/success`,
        }
      },
      relationships: {
        store: {
          data: {
            type: 'stores',
            id: process.env.LEMONSQUEEZY_STORE_ID,
          },
        },
        variant: {
          data: {
            type: 'variants',
            id: variantId,
          },
        },
      },
    },
  };

  console.log('LemonSqueezy request body:', JSON.stringify(requestBody, null, 2));

  const response = await fetch('https://api.lemonsqueezy.com/v1/checkouts', {
    method: 'POST',
    headers: {
      'Accept': 'application/vnd.api+json',
      'Content-Type': 'application/vnd.api+json',
      'Authorization': `Bearer ${process.env.LEMONSQUEEZY_API_KEY}`,
    },
    body: JSON.stringify(requestBody),
  });

  console.log('LemonSqueezy response status:', response.status);

  if (!response.ok) {
    const errorBody = await response.text();
    console.error(`LemonSqueezy API error: ${response.status} ${response.statusText}`, errorBody);
    
    // Try to parse error details
    try {
      const errorData = JSON.parse(errorBody);
      if (errorData.errors && errorData.errors[0]) {
        throw new Error(`LemonSqueezy: ${errorData.errors[0].detail || errorData.errors[0].title}`);
      }
    } catch (parseError) {
      // If we can't parse the error, use the raw response
      throw new Error(`LemonSqueezy API error: ${response.status} ${response.statusText}`);
    }
    
    throw new Error(`LemonSqueezy API error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  console.log('LemonSqueezy response data:', data);
  
  const checkoutUrl = data.data.attributes.url;
  
  if (!checkoutUrl) {
    throw new Error('No checkout URL returned from LemonSqueezy');
  }
  
  return checkoutUrl;
}