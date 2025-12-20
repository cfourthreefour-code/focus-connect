const Database = require('better-sqlite3');
const path = require('path');

// initialise database - file will be created in server root
const dbPath = path.join(__dirname, '..', '..', 'database.sqlite');
const db = new Database(dbPath);

// enable WAL mode for better performance
db.pragma('journal_mode = WAL');

function initializeTables() {

// --- 1. Create the wellbeing tables, something I forgot to do, 
// and kept getting an error
// it took me a while to understand debug and understand what the issue is

  db.exec(`
    CREATE TABLE IF NOT EXISTS wellbeing_resources (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category_id TEXT NOT NULL,
      category_title TEXT NOT NULL,
      category_description TEXT,
      category_icon TEXT,
      title TEXT NOT NULL,
      description TEXT,
      contact TEXT,
      url TEXT,
      resource_type TEXT
    );

    CREATE TABLE IF NOT EXISTS wellbeing_tips (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      tip TEXT NOT NULL,
      is_active INTEGER DEFAULT 1
    );
  `);
  // --------------------=---


  // feature 1: news feed
  db.exec(`
    CREATE TABLE IF NOT EXISTS news (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      summary TEXT,
      category TEXT DEFAULT 'general',
      location TEXT,
      author TEXT,
      image_url TEXT,
      is_pinned INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // feature 2: frontline voice (feedback)
  db.exec(`
    CREATE TABLE IF NOT EXISTS feedback (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category TEXT NOT NULL,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      submitted_by TEXT,
      is_anonymous INTEGER DEFAULT 0,
      status TEXT DEFAULT 'new',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // feature 3: knowledge hub (policies)
  db.exec(`
    CREATE TABLE IF NOT EXISTS policies (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      category TEXT,
      content TEXT NOT NULL,
      summary TEXT,
      last_updated DATE,
      version TEXT DEFAULT '1.0',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  db.exec(`
    CREATE TABLE IF NOT EXISTS policy_queries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      question TEXT NOT NULL,
      answer TEXT,
      response_time_ms INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // feature 4: values in action (honours)
  db.exec(`
    CREATE TABLE IF NOT EXISTS honours (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      senderName TEXT NOT NULL,
      receiverName TEXT NOT NULL,
      valueTag TEXT NOT NULL,
      message TEXT NOT NULL,
      date TEXT DEFAULT CURRENT_TIMESTAMP
    )


  `);
// seed wellbeing resources if empty
  const wellbeingCount = db.prepare('SELECT COUNT(*) as count FROM wellbeing_resources').get();
  if (wellbeingCount.count === 0) {
    const seedResource = db.prepare(`
      INSERT INTO wellbeing_resources (category_id, category_title, category_description, category_icon, title, description, contact, url, resource_type)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    
    // mental health resources
    seedResource.run('mental', 'Mental Health', 'Support for your mental wellbeing', 'brain',
      'Employee Assistance Programme', 'Free confidential counselling for all staff', '1800 555 123', null, 'phone');
    

    seedResource.run('mental', 'Mental Health', 'Support for your mental wellbeing', 'brain',
      'Headspace App', 'Free premium access for Focus Ireland staff', null, 'https://headspace.com', 'link');
    
    // physical health
    seedResource.run('physical', 'Physical Health', 'Look after your body', 'heart',
      'Cycle to Work Scheme', 'Save up to 52% on a new bike', null, 'https://bikescheme.ie', 'link');
    
    seedResource.run('physical', 'Physical Health', 'Look after your body', 'heart',
      'Gym Membership Discount', '20% off at selected gyms nationwide', null, null, 'info');
    
    // work-life balance
    seedResource.run('worklife', 'Work-Life Balance', 'Flexible options for staff', 'clock',
      'Flexible Working Policy', 'Options for remote and hybrid working', null, null, 'document');
    
    seedResource.run('worklife', 'Work-Life Balance', 'Flexible options for staff', 'clock',
      'Annual Leave Calculator', 'Check your leave balance', null, 'https://hr.focusireland.ie/leave', 'link');
  }

  // seed wellbeing tips if empty
  const tipsCount = db.prepare('SELECT COUNT(*) as count FROM wellbeing_tips').get();
  if (tipsCount.count === 0) {
    const seedTip = db.prepare('INSERT INTO wellbeing_tips (tip) VALUES (?)');
    
    seedTip.run('Take a 5-minute break every hour. Your mind will thank you.');
    seedTip.run('Stay hydrated - keep a water bottle at your desk.');
    seedTip.run('A short walk outside can boost your mood and creativity.');
    seedTip.run('It\'s okay to say no. Boundaries protect your energy.');
    seedTip.run('Celebrate small wins. Progress is progress.');
    seedTip.run('Talk to a colleague today. Connection matters.');
  }



  // seed sample honours if empty
  const honoursCount = db.prepare('SELECT COUNT(*) as count FROM honours').get();
  if (honoursCount.count === 0) {
    const seedHonour = db.prepare(`
      INSERT INTO honours (senderName, receiverName, valueTag, message, date)
      VALUES (?, ?, ?, ?, ?)
    `);
    
    seedHonour.run('Siobhán Ní Bhriain', 'Oisín Mac Cárthaigh', 'dignity', 
      'Oisín showed incredible patience with a distressed family yesterday.', 
      '2025-12-14 09:30:00');



    seedHonour.run('Ciarán Ó Súilleabháin', 'Cork Outreach Team', 'empowerment', 
      'The team\'s new peer support programme is helping people build real skills.', 
      '2025-12-13 14:15:00');
    

    seedHonour.run('A colleague', 'Niamh Ní Chonaill', 'quality', 
      'Niamh redesigned the intake forms and it\'s made such a difference!', 
      '2025-12-12 11:00:00');
  }




  // feature 5: wellbeing center
  db.exec(`
    CREATE TABLE IF NOT EXISTS wellbeing_resources (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category_id TEXT NOT NULL,
      category_title TEXT NOT NULL,
      category_description TEXT,
      category_icon TEXT,
      title TEXT NOT NULL,
      description TEXT,
      contact TEXT,
      url TEXT,
      resource_type TEXT,
      resource_path TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  db.exec(`
    CREATE TABLE IF NOT EXISTS wellbeing_tips (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      tip TEXT NOT NULL,
      is_active INTEGER DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // feature 6: organisation map
  db.exec(`
    CREATE TABLE IF NOT EXISTS departments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      entity TEXT NOT NULL,
      parent_id INTEGER,
      description TEXT,
      FOREIGN KEY (parent_id) REFERENCES departments(id)
    )
  `);

  db.exec(`
    CREATE TABLE IF NOT EXISTS employees (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      role TEXT NOT NULL,
      department_id INTEGER NOT NULL,
      email TEXT,
      phone TEXT,
      location TEXT,
      expertise TEXT,
      avatar_url TEXT,
      FOREIGN KEY (department_id) REFERENCES departments(id)
    )
  `);

  console.log('✅ All database tables initialized successfully');
}

// initialise tables on module load
initializeTables();

module.exports = db;