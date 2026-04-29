-- Chạy file này trong Supabase SQL Editor

DROP TABLE IF EXISTS submissions;

CREATE TABLE submissions (
  id        BIGSERIAL PRIMARY KEY,
  student_name TEXT NOT NULL,
  problem_id   INT  NOT NULL CHECK (problem_id BETWEEN 1 AND 6),
  score        INT  NOT NULL CHECK (score BETWEEN 0 AND 100),
  submitted_at TIMESTAMPTZ DEFAULT now()
);

-- Cho phép học sinh nộp bài không cần đăng nhập
ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "allow_insert" ON submissions FOR INSERT WITH CHECK (true);
CREATE POLICY "allow_select" ON submissions FOR SELECT USING (true);
