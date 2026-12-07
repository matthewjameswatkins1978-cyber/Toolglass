CREATE TABLE heart_articles (
  article TEXT PRIMARY KEY NOT NULL,
  total INTEGER NOT NULL DEFAULT 0 CHECK(total >= 0)
) WITHOUT ROWID;

CREATE TABLE article_hearts (
  article TEXT NOT NULL REFERENCES heart_articles(article),
  browser TEXT NOT NULL,
  PRIMARY KEY (article, browser)
) WITHOUT ROWID;

CREATE TRIGGER count_heart AFTER INSERT ON article_hearts
BEGIN
  UPDATE heart_articles SET total = total + 1 WHERE article = NEW.article;
END;

CREATE TRIGGER uncount_heart AFTER DELETE ON article_hearts
BEGIN
  UPDATE heart_articles SET total = total - 1 WHERE article = OLD.article;
END;
