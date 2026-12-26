-- Apprendre rangé par thème (Moutahabina) : les 4 leçons publiées changent de catégorie. Le site change.

update public.sites s
set quiz = jsonb_set(s.quiz, '{themes}', (
  select jsonb_agg(case when c.nom is null then t else jsonb_set(t, '{category}', to_jsonb(c.nom)) end order by n)
  from jsonb_array_elements(s.quiz->'themes') with ordinality x(t, n)
  left join (values ('farata-ndiapp', 'Set · La pureté'), ('sunna-ndiapp', 'Set · La pureté'), ('farata-diouli', 'Diouli · La prière'), ('sunna-diouli', 'Diouli · La prière')) c(id, nom) on c.id = t->>'id'
))
where s.adresse = 'moutahabina';
