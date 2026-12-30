ALTER TABLE public.profiles
ADD COLUMN IF NOT EXISTS seller_type TEXT;

ALTER TABLE public.profiles
DROP CONSTRAINT IF EXISTS profiles_seller_type_check;

ALTER TABLE public.profiles
ADD CONSTRAINT profiles_seller_type_check
CHECK (
  seller_type IS NULL
  OR seller_type IN ('Owner', 'Broker')
);

COMMENT ON COLUMN public.profiles.seller_type
IS 'User-level classification indicating whether the user lists properties as an Owner or Broker.';