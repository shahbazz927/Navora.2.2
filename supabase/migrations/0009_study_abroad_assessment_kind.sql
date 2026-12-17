-- Migration: Add 'study_abroad' to assessments check constraint
alter table public.assessments drop constraint if exists assessments_kind_check;
alter table public.assessments add constraint assessments_kind_check check (kind in ('degree', 'stream', 'parent', 'study_abroad'));
