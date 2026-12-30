// Replace with verified Google / TripAdvisor guest reviews before launching ads.
export interface GuestReview {
  id: string;
  trip: string;
  quote: string;
  author: string;
  location: string;
  rating: number;
}

export const GUEST_REVIEWS: GuestReview[] = [
  {
    id: 'serengeti-family',
    trip: 'Serengeti & Ngorongoro Safari',
    quote:
      'Our Arusha guide knew every track in the Serengeti. The branded Land Cruiser was spotless, comfortable, and we saw lions right off the main trail on our first afternoon.',
    author: 'Sarah & Mark T.',
    location: 'United Kingdom',
    rating: 5,
  },
  {
    id: 'kilimanjaro-lemosho',
    trip: 'Lemosho Route Kilimanjaro Climb',
    quote:
      'From the first WhatsApp message to summit day, the pacing and acclimatisation plan felt thoughtful and calm. Every camp was ready when we arrived.',
    author: 'Daniel K.',
    location: 'Germany',
    rating: 5,
  },
  {
    id: 'honeymoon-zanzibar',
    trip: 'Safari & Zanzibar Honeymoon',
    quote:
      'Seamless handoff from our Serengeti camp straight onto our flight to Zanzibar. Clear pricing from the start and personal support throughout.',
    author: 'Maya & Lucas R.',
    location: 'Netherlands',
    rating: 5,
  },
];
