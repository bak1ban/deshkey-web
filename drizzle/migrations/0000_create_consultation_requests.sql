CREATE TABLE public.consultation_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL CHECK (char_length(full_name) BETWEEN 2 AND 100),
  email text NOT NULL CHECK (char_length(email) <= 255),
  whatsapp_country_code text NOT NULL CHECK (char_length(whatsapp_country_code) <= 6),
  whatsapp_number text NOT NULL CHECK (char_length(whatsapp_number) BETWEEN 6 AND 20),
  country text NOT NULL CHECK (char_length(country) <= 50),
  property_location text NOT NULL CHECK (char_length(property_location) <= 50),
  property_type text NOT NULL CHECK (char_length(property_type) <= 30),
  current_status text NOT NULL CHECK (char_length(current_status) <= 60),
  interested_in text NOT NULL CHECK (char_length(interested_in) <= 40),
  preferred_call_time text NOT NULL CHECK (char_length(preferred_call_time) <= 100),
  message text CHECK (char_length(message) <= 1000),
  consent boolean NOT NULL CHECK (consent = true),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.consultation_requests TO anon, authenticated;
GRANT ALL ON public.consultation_requests TO service_role;
ALTER TABLE public.consultation_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit a consultation request" ON public.consultation_requests
FOR INSERT TO anon, authenticated WITH CHECK (consent = true);