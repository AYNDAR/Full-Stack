-- seed_menu.sql — Seed data for Aromo Coffee House
-- Run after migrations

INSERT INTO menu_items (name, description, price, category, tags, featured) VALUES
  ('Ethiopian Yirgacheffe',  'Bright, floral single-origin pour-over with notes of jasmine and bergamot',                  5.50, 'filter',    '{"single-origin","pour-over","floral"}',     TRUE),
  ('Classic Espresso',       'Double shot of our house blend with a rich golden crema',                                     3.50, 'espresso',  '{"bold","classic","intense"}',               TRUE),
  ('Honey Lavender Latte',   'Silky steamed oat milk, house lavender syrup and local wildflower honey',                     6.50, 'specialty', '{"oat-milk","lavender","honey"}',            TRUE),
  ('Cold Brew Tonic',        '18-hour cold brew over sparkling tonic water with orange peel',                               6.00, 'specialty', '{"cold","sparkling","citrus"}',               FALSE),
  ('Flat White',             'Microfoam milk over a ristretto double shot — velvety and intense',                           4.50, 'espresso',  '{"classic","milk","velvety"}',               FALSE),
  ('Matcha Ceremonial Latte','Grade-A ceremonial matcha whisked to perfection with steamed oat milk',                       6.00, 'tea',       '{"matcha","oat-milk","ceremonial"}',         TRUE),
  ('Colombia Huila Filter',  'Medium-bodied with caramel sweetness and a clean citrus finish',                             5.00, 'filter',    '{"single-origin","filter","caramel"}',       FALSE),
  ('Almond Croissant',       'Twice-baked with house frangipane cream and toasted almonds',                                 4.50, 'pastry',    '{"baked","almond","buttery"}',               FALSE),
  ('Cardamom Rose Cappuccino','Seasonal blend of rose water, cardamom and velvety espresso foam',                          6.50, 'seasonal',  '{"seasonal","spiced","rose"}',               TRUE),
  ('Lemon Ricotta Cake',     'House-baked with fresh ricotta, lemon zest and poppy seeds',                                  5.00, 'pastry',    '{"baked","lemon","fresh"}',                  FALSE),
  ('Cortado',                'Equal parts espresso and warm milk in a traditional Gibraltar glass',                          4.00, 'espresso',  '{"classic","small","balanced"}',             FALSE),
  ('Chamomile Bloom Tea',    'Whole-flower chamomile steeped in water filtered to 85°C',                                    4.50, 'tea',       '{"herbal","calming","floral"}',              FALSE),
  ('Oat Milk Cappuccino',    'Our house espresso blend with perfectly steamed oat milk — creamy and bold',                  5.00, 'espresso',  '{"oat-milk","vegan","classic"}',             FALSE),
  ('Kenya AA Pour Over',     'Complex and wine-like with blackcurrant, tomato and brown sugar notes',                       5.50, 'filter',    '{"single-origin","complex","african"}',      FALSE),
  ('Butterfly Pea Lemonade', 'House lemonade infused with butterfly pea flower — colour-changing magic',                    5.50, 'specialty', '{"caffeine-free","vegan","colorful"}',       FALSE)
ON CONFLICT DO NOTHING;

INSERT INTO gallery_images (title, description, url, category, sort_order) VALUES
  ('Golden Hour Interior',  'Warm afternoon light streaming through our arched windows',      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800', 'interior', 1),
  ('The Brew Bar',          'Our hand-crafted wooden brew bar with copper fittings',          'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800', 'interior', 2),
  ('Pour Over Ritual',      'Precision brewing — every gram, every second counted',           'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800', 'coffee',   3),
  ('Latte Art',             'Rosetta poured by our head barista',                             'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=800', 'coffee',   4),
  ('Morning Pastries',      'Fresh from the oven at 6am daily',                              'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800', 'food',     5),
  ('Cupping Event',         'Monthly coffee tasting with our sourcing partners',              'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800', 'events',   6),
  ('Reading Corner',        'Our beloved corner nook with floor-to-ceiling bookshelves',      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800', 'interior', 7),
  ('Espresso Pull',         'The perfect 28-second extraction',                               'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=800', 'coffee',   8),
  ('Team Portrait',         'The people behind every perfect cup',                            'https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=800', 'team',     9),
  ('Garden Terrace',        'Our shaded outdoor terrace for morning sips',                    'https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=800', 'interior', 10)
ON CONFLICT DO NOTHING;
