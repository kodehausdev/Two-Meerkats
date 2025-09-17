# **App Name**: Two Meerkats

## Core Features:

- Image Generation: Accept image prompts via brief or file upload and generate custom images using AI. An LLM tool will be used to review the image against branding and requirements.
- Order Placement: Users can place an order through the main landing page, after reviewing image packages or reading a brief FAQ.
- Brief Submission: Users can submit a brief detailing their image needs, which is then stored and linked to their order.
- Image Gallery: Display a carousel of example AI-generated images to showcase capabilities.
- FAQ Section: Provide a FAQ to give users more information.
- How It Works: Three simple steps with icons (Send Brief → We Create → You Receive).
- Packages & Pricing: Cards for Starter ($25/10 images), Standard ($75/50 images), Premium ($150/100 images). Include 'Order Now' buttons on each.
- Why Choose Us: List benefits with icons (Consistent Branding, Lightning Fast, Bulk Savings, Custom AI Model).
- Contact / Order Form: Simple form (Name, Email, Brief, File Upload for product images). Contact form submission should save to Firestore with document ID = timestamp. Image/file upload should go to Firebase Storage with link stored in Firestore. Pricing cards should trigger scroll to order form. Gallery images should be easy to update from Firestore in the future.

## Style Guidelines:

- Dark theme with primary color: Deep charcoal background (#222222) for a sleek look.
- Accent color: Bright Yellow-Orange (#FFB300) for highlights and call-to-action buttons, reflecting a 'meerkat' theme. Use sparingly to maintain boldness.
- Font pairing: 'Space Grotesk' (sans-serif) for headings to convey a computerized feel and 'Inter' (sans-serif) for body text to ensure readability.
- Hero Section: Headline, tagline, and CTA button with a sleek dark gradient background featuring vibrant meerkat-themed accents.
- Sticky 'Order Now' button at the top right to ensure constant visibility.