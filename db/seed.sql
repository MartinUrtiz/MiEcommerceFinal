INSERT OR IGNORE INTO products
  (id, name, price, category, description, image, featured)
VALUES
  (1, 'Whiskey Jack Daniel''s Honey 750ml', 19900, 'Bebidas',
   'Un licor de whisky con mezcla de ricas especias y suave miel. Aroma de caramelo y roble carbonizado, con notas de vainilla y miel de manuka.',
   'https://http2.mlstatic.com/D_NQ_NP_881207-MLA77928266957_072024-O.webp', 0),
  (2, 'Coca Cola Lata 220mL Pack x8', 760, 'Bebidas',
   'Pack de 8 latas de Coca-Cola sabor original de 220mL cada una. Ideal para compartir.',
   '/assets/coca_cola_lata_220_mL_pack_x8.jpg', 1),
  (3, 'Combo Hamburguesa', 5000, 'Alimentos',
   'Combo hamburguesa completo con papas fritas y bebida. La mejor opcion para una comida rapida y deliciosa.',
   '/assets/combo_hamburguesa.jpeg', 1),
  (4, 'Pc Gamer', 600000, 'Electronica',
   'La PC gamer mas potente del mercado.', '/assets/pcGamer.jpg', 1),
  (5, 'Suscripcion HBO Max', 7200, 'Otros',
   'Acceso completo a HBO Max con todas las series, peliculas y documentales exclusivos.',
   '/assets/promo_hbo.webp', 1),
  (6, 'Camiseta River Plate', 80000, 'Indumentaria',
   'Camiseta titular 2026 de River Plate.', '/assets/camisetaRiver.webp', 0),
  (7, 'Camiseta Argentina 2026', 86000, 'Indumentaria',
   'Camiseta titular 2026 de Argentina.', '/assets/argentina2026.webp', 1),
  (8, 'Fiat 147', 1200000, 'Automotor',
   'Auto Fiat 147 usado.', NULL, 0),
  (9, 'Camiseta Boca Juniors 2026', 80000, 'Indumentaria',
   'Camiseta suplente 2026 de Boca Juniors.', '/assets/bocaSuplente.webp', 0);

INSERT OR IGNORE INTO categories (name)
SELECT DISTINCT category
FROM products
WHERE category IS NOT NULL;
