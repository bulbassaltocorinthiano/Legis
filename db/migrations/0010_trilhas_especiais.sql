-- Trilhas especiais: roteiros montados para uma prova (ex.: CGU 2026). O conteúdo (conceitos, itens do
-- edital) fica no código, identificado por "preset"; o banco guarda o plano e o progresso.
ALTER TABLE reading_trails ADD COLUMN IF NOT EXISTS preset text;
ALTER TABLE reading_trails ADD COLUMN IF NOT EXISTS exam_date date;
ALTER TABLE trail_days ADD COLUMN IF NOT EXISTS title text;
ALTER TABLE trail_days ADD COLUMN IF NOT EXISTS target_date date;
