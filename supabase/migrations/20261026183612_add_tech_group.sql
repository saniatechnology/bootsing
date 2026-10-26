update public.categories
set groups = array['tech'], color = '#2563EB'
where key = 'TECH';

update public.app_settings
set group_labels = group_labels || '{"tech":"Tech"}'::jsonb,
    group_colors = group_colors || '{"tech":"#2563EB"}'::jsonb;

update public.preferences p
set sections = (
  select jsonb_agg(
    case when jsonb_typeof(section->'items') = 'array' then
      jsonb_set(section, '{items}', (
        select coalesce(jsonb_agg(
          case when item->>'label' = 'Tech & software' then
            item || jsonb_build_object('detail',
              'In-person Barcelona congresses, conferences, talks, workshops, developer meetups, community gatherings, hackathons and startup or software events. Include relevant tech congresses even when large; exclude online-only sessions, webinars, job listings, grants and application deadlines.')
          else item end order by item_position
        ), '[]'::jsonb)
        from jsonb_array_elements(section->'items') with ordinality as items(item, item_position)
      ))
    else section end order by section_position
  )
  from jsonb_array_elements(p.sections) with ordinality as sections(section, section_position)
)
where exists (
  select 1
  from jsonb_array_elements(p.sections) as section,
       jsonb_array_elements(
         case when jsonb_typeof(section->'items') = 'array' then section->'items' else '[]'::jsonb end
       ) as item
  where item->>'label' = 'Tech & software'
);
