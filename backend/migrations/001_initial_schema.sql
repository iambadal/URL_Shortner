CREATE TABLE users (
    id VARCHAR(24) PRIMARY KEY,
    name TEXT NOT NULL,
    email VARCHAR(320) NOT NULL UNIQUE,
    plan TEXT NOT NULL DEFAULT 'free'
        CHECK (plan IN ('free', 'premium')),
    password TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE urls (
    id VARCHAR(24) PRIMARY KEY,
    user_id VARCHAR(24) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    actual_url TEXT NOT NULL,
    short_code TEXT NOT NULL UNIQUE,
    total_click INTEGER NOT NULL DEFAULT 0 CHECK (total_click >= 0),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    expired_at TIMESTAMPTZ
);

CREATE INDEX idx_urls_user_created
    ON urls (user_id, created_at DESC);

CREATE TABLE daily_analytics (
    id VARCHAR(24) PRIMARY KEY,
    url_id VARCHAR(24) NOT NULL REFERENCES urls(id) ON DELETE CASCADE,
    user_id VARCHAR(24) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    clicks INTEGER NOT NULL DEFAULT 0 CHECK (clicks >= 0),
    CONSTRAINT daily_analytics_url_date_key UNIQUE (url_id, date)
);

CREATE INDEX idx_daily_analytics_user ON daily_analytics (user_id);
