-- FJNNERS OPEN CHAMPION : carte unique + codes promo de l'Open 1v1 du 29/11
-- Idempotent : relançable sans risque (rien n'est créé deux fois).
begin;

-- 1) La carte : copie de la carte FIGHT de jvoupas (même série, même type, même rareté), tirage 1
insert into cards
select (jsonb_populate_record(null::cards, to_jsonb(c) || jsonb_build_object('id','fight-fjnners-open','printed',0))).*
from cards c
where c.id = 'fight-jvouspas'
  and not exists (select 1 from cards where id = 'fight-fjnners-open');

-- 2) Les codes promo (1 utilisation chacun)
insert into promo_codes(code, pts, boosters, card_id, max_uses, expires_at, note)
select v.code, v.pts, v.boosters, v.card_id, v.max_uses, v.expires_at::timestamptz, v.note from (values
  ('CHAMP-TJVQ-KEP3', 10000, 0, 'fight-fjnners-open', 1, null, 'Open 1v1 29/11 - 1er (Fjnners) : carte + 10000 pts'),
  ('OPEN2-ELFC-USDL', 5000, 0, null, 1, null, 'Open 1v1 29/11 - 2eme : 5000 pts'),
  ('OPEN-LQGK-PMK4', 2500, 0, null, 1, null, 'Open 1v1 29/11 - participant 1 : 2500 pts'),
  ('OPEN-C7QM-SA34', 2500, 0, null, 1, null, 'Open 1v1 29/11 - participant 2 : 2500 pts'),
  ('OPEN-TZ2W-LRGH', 2500, 0, null, 1, null, 'Open 1v1 29/11 - participant 3 : 2500 pts'),
  ('OPEN-EJEG-CXB6', 2500, 0, null, 1, null, 'Open 1v1 29/11 - participant 4 : 2500 pts'),
  ('OPEN-BBZ6-CGJ8', 2500, 0, null, 1, null, 'Open 1v1 29/11 - participant 5 : 2500 pts'),
  ('OPEN-J3G5-VU9P', 2500, 0, null, 1, null, 'Open 1v1 29/11 - participant 6 : 2500 pts'),
  ('OPEN-WTTP-ZQEM', 2500, 0, null, 1, null, 'Open 1v1 29/11 - participant 7 : 2500 pts'),
  ('OPEN-ZCXM-JUHR', 2500, 0, null, 1, null, 'Open 1v1 29/11 - participant 8 : 2500 pts')
) as v(code, pts, boosters, card_id, max_uses, expires_at, note)
where not exists (select 1 from promo_codes p where p.code = v.code);

notify pgrst, 'reload schema';
commit;

-- Vérification : carte = 1, codes = 10
select (select count(*) from cards where id = 'fight-fjnners-open') as carte,
       (select count(*) from promo_codes where note like 'Open 1v1 29/11%') as codes,
       (select count(*) from promo_codes where card_id = 'fight-fjnners-open') as code_carte;
