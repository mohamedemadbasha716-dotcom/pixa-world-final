-- Give the active catalog label the book's lessons, beyond the gate.
--
-- Why: adventure_access_allowed looks a lesson up under the ACTIVE label only, and u1l1 is
-- not there, so the preview's lesson has nothing to render. The book's 73 rows exist under
-- their own label; these are the same ids under the active one.
--
-- ord is the access order as well as an identifier: the active label already holds 1..175,
-- so the book's lessons are appended at 176..248. Nothing below them moves, so nothing a
-- child can reach changes; the owner bypasses the ord gate and can open them tonight.
--
-- No existing row is modified or deleted, no label moves, no function changes. One column of
-- one row is updated after the insert: the active version's content_sha256, because the
-- integrity hash covers the version's whole row set and would otherwise stop matching, which
-- would make adventure_catalog_verified false and lock every lesson on the platform.
--
-- Rollback hash before this ran: 94706c1e892795c80c0f73256d09a1d3edd92017b0a52d3a1032ed92c3236862
begin;

insert into public.adventure_catalog(catalog_version,language,lesson_id,ord,map_no,lesson_no) values
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g1u10l1',176,1,10),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g1u11l1',177,1,11),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g1u12l1',178,1,12),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g1u1l1',179,1,13),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g1u2l1',180,1,2),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g1u3l1',181,1,3),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g1u4l1',182,1,4),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g1u5l1',183,1,5),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g1u6l1',184,1,6),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g1u7l1',185,1,7),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g1u8l1',186,1,8),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g1u9l1',187,1,9),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g2u10l1',188,2,10),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g2u11l1',189,2,11),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g2u12l1',190,2,12),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g2u1l1',191,2,1),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g2u2l1',192,2,2),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g2u3l1',193,2,3),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g2u4l1',194,2,4),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g2u5l1',195,2,5),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g2u6l1',196,2,6),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g2u7l1',197,2,7),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g2u8l1',198,2,8),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g2u9l1',199,2,9),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g3u10l1',200,3,10),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g3u11l1',201,3,11),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g3u12l1',202,3,12),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g3u1l1',203,3,1),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g3u2l1',204,3,2),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g3u3l1',205,3,3),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g3u4l1',206,3,4),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g3u5l1',207,3,5),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g3u6l1',208,3,6),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g3u7l1',209,3,7),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g3u8l1',210,3,8),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g3u9l1',211,3,9),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g4u10l1',212,4,10),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g4u11l1',213,4,11),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g4u12l1',214,4,12),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g4u1l1',215,4,1),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g4u2l1',216,4,2),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g4u3l1',217,4,3),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g4u4l1',218,4,4),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g4u5l1',219,4,5),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g4u6l1',220,4,6),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g4u7l1',221,4,7),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g4u8l1',222,4,8),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g4u9l1',223,4,9),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g5u10l1',224,5,10),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g5u11l1',225,5,11),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g5u12l1',226,5,12),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g5u1l1',227,5,1),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g5u2l1',228,5,2),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g5u3l1',229,5,3),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g5u4l1',230,5,4),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g5u5l1',231,5,5),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g5u6l1',232,5,6),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g5u7l1',233,5,7),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g5u8l1',234,5,8),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g5u9l1',235,5,9),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g6u10l1',236,6,10),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g6u11l1',237,6,11),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g6u12l1',238,6,12),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g6u1l1',239,6,1),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g6u2l1',240,6,2),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g6u3l1',241,6,3),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g6u4l1',242,6,4),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g6u5l1',243,6,5),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g6u6l1',244,6,6),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g6u7l1',245,6,7),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g6u8l1',246,6,8),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','g6u9l1',247,6,9),
('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3','en','u1l1',248,1,1)
on conflict (catalog_version,language,lesson_id) do nothing;

update public.adventure_catalog_versions v
   set content_sha256 = public.adventure_catalog_hash('adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3')
 where v.catalog_version = 'adventure-09116f57ab3baab26efa1e75c9ca070a084f66d48343c0846fbde7808b61e7c3';

commit;
