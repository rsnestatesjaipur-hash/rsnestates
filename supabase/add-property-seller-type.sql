ALTER TABLE public.properties
ADD COLUMN IF NOT EXISTS seller_type TEXT;

ALTER TABLE public.properties
DROP CONSTRAINT IF EXISTS properties_seller_type_check;

ALTER TABLE public.properties
ADD CONSTRAINT properties_seller_type_check
CHECK (
  seller_type IS NULL
  OR seller_type IN ('Owner', 'Broker')
);

COMMENT ON COLUMN public.properties.seller_type
IS 'Internal classification of whether a property listing was submitted by an Owner or Broker.';