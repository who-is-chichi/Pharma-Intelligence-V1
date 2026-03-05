// Set before any module imports the database so better-sqlite3 uses in-memory DB
process.env.DB_PATH = ":memory:";
process.env.FIREBASE_PROJECT_ID = "test-project";
