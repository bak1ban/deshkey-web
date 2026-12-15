import { describe, expect, it } from "vitest";
import { leadSchema } from "@/lib/lead-schema";

const valid = {
  full_name: "Test Owner", email: "a@b.com", whatsapp_country_code: "+1", whatsapp_number: "4155550123",
  country: "USA", property_location: "Hebbal", property_type: "Apartment", current_status: "Vacant",
  interested_in: "Not sure", preferred_call_time: "Weekdays 7pm PST", consent: true,
};

describe("lead form rules", () => {
  it("accepts a complete submission", () => expect(leadSchema.safeParse(valid).success).toBe(true));
  it("requires consent", () => expect(leadSchema.safeParse({ ...valid, consent: false }).success).toBe(false));
  it("rejects an invalid email", () => expect(leadSchema.safeParse({ ...valid, email: "nope" }).success).toBe(false));
});
