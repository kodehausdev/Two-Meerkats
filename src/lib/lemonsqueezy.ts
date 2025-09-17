import { LemonSqueezy } from "@lemonsqueezy/lemonsqueezy.js";

export const lemonSqueezy = new LemonSqueezy(process.env.LEMONSQUEEZY_API_KEY || '');
