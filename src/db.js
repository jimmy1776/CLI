import Database from 'better-sqlite3'
const db = new Database('favorites.db')

const createTable = `
    CREATE TABLE IF NOT EXISTS favorites(
        id INTEGER PRIUMARY KEY,
        name TEXT NOT NULL,
        url TEXT NOT NULL
    )
`;
db.exec(createTable);

//const queryTables = "SELECT name FROM sqlite_master WHERE type='table'"
//const tables = db.prepare(queryTables).all();
//console.log(tables);
const insertData = 'INSERT INTO favorites'
