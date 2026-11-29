alter table public.bakery_photo_labels
  drop constraint if exists bakery_photo_labels_filename_check;

alter table public.bakery_photo_labels
  add constraint bakery_photo_labels_filename_check
  check (filename ~ '^repo-(0[1-9]|[1-4][0-9]|5[0-2])\.jpg$');
