import { z } from "zod";

export const COUNTRIES = ["USA", "UK", "UAE", "Singapore", "Australia", "Canada", "Germany", "Other"] as const;
export const AREAS = ["Hebbal", "Yelahanka", "Thanisandra", "Whitefield", "Sarjapur Road", "KR Puram", "Electronic City", "Kanakapura Road", "JP Nagar", "Other"] as const;
export const PROPERTY_TYPES = ["Apartment", "Villa", "Plot", "Other"] as const;
export const STATUSES = ["Vacant", "Tenanted", "Under construction / handover pending"] as const;
export const INTERESTS = ["Guardian", "Rent Assured Lite", "Complete NRI", "Compliance only", "Not sure"] as const;
export const DIAL_CODES = ["+1", "+44", "+971", "+65", "+61", "+49", "+91", "+974", "+966", "+64"] as const;

const pick = <T extends readonly [string, ...string[]]>(values: T, msg: string) =>
  z.enum(values, { message: msg });

export const leadSchema = z.object({
  full_name: z.string().trim().min(2, "Please enter your full name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  whatsapp_country_code: pick(DIAL_CODES, "Choose a code"),
  whatsapp_number: z.string().trim().regex(/^[0-9 ]{6,20}$/, "Digits only, 6–15 numbers"),
  country: pick(COUNTRIES, "Choose your country"),
  property_location: pick(AREAS, "Choose an area"),
  property_type: pick(PROPERTY_TYPES, "Choose a property type"),
  current_status: pick(STATUSES, "Choose the current status"),
  interested_in: pick(INTERESTS, "Choose an option"),
  preferred_call_time: z.string().trim().min(2, "Tell us a convenient time").max(100),
  message: z.string().trim().max(1000, "Keep it under 1000 characters").optional(),
  consent: z.literal(true, { message: "Please agree so we can contact you" }),
});

export type LeadInput = z.infer<typeof leadSchema>;
