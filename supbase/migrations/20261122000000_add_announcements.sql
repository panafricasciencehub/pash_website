CREATE TABLE public.announcements (
  id BOOLEAN PRIMARY KEY DEFAULT true CHECK (id = true),
  image_path TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.announcements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view announcements"
  ON public.announcements FOR SELECT USING (true);

CREATE POLICY "Anyone can publish announcements"
  ON public.announcements FOR INSERT WITH CHECK (id = true);

CREATE POLICY "Anyone can replace announcements"
  ON public.announcements FOR UPDATE USING (id = true) WITH CHECK (id = true);
