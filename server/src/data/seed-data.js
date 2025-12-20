const db = require('../services/database');
const fs = require('fs');
const path = require('path');

/**
 * Seed the database with initial data
 * Checks for existing data to avoid duplicates
 */
function seedDatabase() {
  console.log('🌱 Starting database seeding...\n');

  seedPolicies();
  seedNews();
  seedRecognitions();
  seedWellbeingTips();
  seedWellbeingResources();
  createPoliciesJsonFile();
  createWellbeingJsonFile();

  console.log('\n✅ Database seeding complete!');
}

// ============================================
// Policies (Feature 3)
// ============================================
function seedPolicies() {
  const count = db.prepare('SELECT COUNT(*) as count FROM policies').get();
  
  if (count.count > 0) {
    console.log('📋 Policies already seeded, skipping...');
    return;
  }

  const policies = [
    {
      title: 'Emergency Accommodation Protocol',
      category: 'protocols',
      content: `When a family is refused emergency accommodation, staff must follow these steps: 1) Document the refusal details including time, location, and reason given by the accommodation provider. 2) Contact the Dublin Regional Homeless Executive (DRHE) duty manager immediately at the designated number. 3) If outside office hours (after 5pm or weekends), use the emergency out-of-hours service. 4) Ensure the family has access to emergency supplies (food vouchers, blankets) if they will be rough sleeping. 5) Log all interactions in the case management system within 24 hours. 6) Follow up with the family within 48 hours to reassess their situation.`,
      summary: 'Steps to follow when emergency accommodation is refused',
      last_updated: '2024-09-15',
      version: '2.1'
    },
    {
      title: 'Client Confidentiality Policy',
      category: 'guidelines',
      content: `All client information must be treated as strictly confidential in accordance with GDPR and organizational policy. Staff may only share client details in the following circumstances: 1) With other Focus Ireland staff directly involved in the client's case and who need the information to provide services. 2) With external agencies (HSE, Tusla, local authorities) only with explicit written client consent, except where there is a safeguarding concern. 3) With statutory authorities when legally required (court orders, Garda requests with proper authorization). 4) In anonymized form for research or reporting purposes. Breaches of confidentiality may result in disciplinary action up to and including dismissal. If in doubt about sharing information, consult your line manager first.`,
      summary: 'Rules governing client data protection and information sharing',
      last_updated: '2024-06-01',
      version: '3.0'
    },
    {
      title: 'Volunteer Safeguarding Guidelines',
      category: 'guidelines',
      content: `All volunteers working with Focus Ireland must adhere to these safeguarding requirements: 1) Complete Garda vetting before any client contact - no exceptions. 2) Attend mandatory safeguarding training within first month of volunteering. 3) Never be alone with vulnerable clients, especially children or young people. 4) All interactions with clients must be logged in the volunteer activity sheet. 5) Report any safeguarding concerns immediately to your volunteer coordinator or any staff member, regardless of how minor they may seem. 6) Do not share personal contact details with clients. 7) Maintain professional boundaries at all times. Concerns can also be reported anonymously through the staff feedback system.`,
      summary: 'Safety requirements and protocols for volunteers',
      last_updated: '2024-08-20',
      version: '1.5'
    },
    {
      title: 'Mental Health Crisis Response',
      category: 'protocols',
      content: `When a client presents in mental health crisis: 1) Ensure immediate safety - move to a quiet, private space if possible. 2) Stay calm and use a reassuring tone. Do not leave the person alone if there is risk of self-harm. 3) Listen without judgment and acknowledge their distress. 4) Ask directly if they are thinking of harming themselves - this does not increase risk. 5) Contact the mental health crisis team on the emergency number displayed in all offices. 6) If there is immediate danger, call emergency services (999/112). 7) Document the incident in the case file and notify your line manager within 2 hours. 8) Offer to follow up with the client within 24 hours. 9) Access peer support or supervision if you need to debrief after the incident.`,
      summary: 'Responding to clients experiencing mental health emergencies',
      last_updated: '2024-10-01',
      version: '2.0'
    },
    {
      title: 'Expenses and Mileage Claims',
      category: 'procedures',
      content: `Staff may claim reimbursement for work-related expenses: 1) Mileage is reimbursed at €0.59 per kilometer for the first 1,500km annually, then €0.38 per km thereafter. 2) Submit claims monthly via the HR portal by the 5th of the following month. 3) All claims must include receipts for expenses over €10. 4) Pre-approval is required for expenses over €50 - email your line manager before incurring the cost. 5) Public transport should be used where practical and economical. 6) Accommodation claims for overnight stays require prior approval from your department head. 7) Claims submitted more than 3 months after the expense was incurred may not be reimbursed.`,
      summary: 'How to claim reimbursement for work-related travel and expenses',
      last_updated: '2024-01-15',
      version: '4.2'
    }
  ];

  const stmt = db.prepare(`
    INSERT INTO policies (title, category, content, summary, last_updated, version)
    VALUES (@title, @category, @content, @summary, @last_updated, @version)
  `);

  const insertMany = db.transaction((items) => {
    for (const item of items) {
      stmt.run(item);
    }
  });

  insertMany(policies);
  console.log(`📋 Seeded ${policies.length} policies`);
}

// ============================================
// News Items (Feature 1)
// ============================================
function seedNews() {
  const count = db.prepare('SELECT COUNT(*) as count FROM news').get();
  
  if (count.count > 0) {
    console.log('📰 News already seeded, skipping...');
    return;
  }

  const newsItems = [
    {
      title: 'Focus Ireland Announces New Cork City Hub',
      content: `We are thrilled to announce the opening of our new Cork City Hub, which will expand our services to support an additional 200 families annually. The hub, located on Oliver Plunkett Street, will offer comprehensive housing support, family services, and a dedicated youth program. This expansion is made possible through generous funding from Cork City Council and our corporate partners. The hub will officially open on March 1st, with a ribbon-cutting ceremony attended by the Lord Mayor. All Cork-based staff are invited to attend the opening event.`,
      summary: 'New Cork facility to support 200 additional families annually',
      category: 'announcements',
      location: 'cork',
      author: 'Pat Dennigan, CEO',
      is_pinned: 1
    },
    {
      title: 'Updated Safeguarding Training Now Mandatory',
      content: `Following recent updates to national safeguarding guidelines, all staff and volunteers must complete the new online safeguarding training module by the end of this quarter. The updated training includes new sections on online safety, trauma-informed practice, and reporting procedures. The module takes approximately 2 hours to complete and can be accessed through the HR portal. Please speak with your line manager if you need dedicated time to complete this training. Certificates of completion will be automatically added to your personnel file.`,
      summary: 'All staff must complete new safeguarding module by end of quarter',
      category: 'policy',
      location: 'all',
      author: 'HR Department',
      is_pinned: 0
    },
    {
      title: 'Christmas Fundraising Campaign Exceeds Target',
      content: `Thank you to everyone who supported our Christmas fundraising campaign! We are delighted to announce that we exceeded our €500,000 target, raising a total of €587,000. These funds will directly support our emergency accommodation services and family support programs throughout 2025. Special thanks to our volunteer fundraisers who braved the December weather at collection points across the country, and to the communications team for the successful social media campaign. Your dedication makes a real difference to families experiencing homelessness.`,
      summary: 'Campaign raised €587,000 for emergency services',
      category: 'general',
      location: 'all',
      author: 'Fundraising Team',
      is_pinned: 0
    },
    {
      title: 'Limerick Office Moving to New Location',
      content: `The Limerick regional office will be relocating to a new, larger premises at 45 Henry Street on February 15th. The new office offers improved accessibility, more meeting rooms for client consultations, and better facilities for staff. During the move (February 12-14), please direct urgent queries to the Cork office. Updated contact details and directions will be circulated next week. We are excited about this upgrade which will help us better serve our clients in the Mid-West region.`,
      summary: 'Limerick office relocating to Henry Street on February 15th',
      category: 'regional',
      location: 'limerick',
      author: 'Regional Operations',
      is_pinned: 0
    }
  ];

  const stmt = db.prepare(`
    INSERT INTO news (title, content, summary, category, location, author, is_pinned)
    VALUES (@title, @content, @summary, @category, @location, @author, @is_pinned)
  `);

  const insertMany = db.transaction((items) => {
    for (const item of items) {
      stmt.run(item);
    }
  });

  insertMany(newsItems);
  console.log(`📰 Seeded ${newsItems.length} news items`);
}

// ============================================
// Recognitions (Feature 4)
// ============================================
function seedRecognitions() {
  const count = db.prepare('SELECT COUNT(*) as count FROM recognitions').get();
  
  if (count.count > 0) {
    console.log('🌟 Recognitions already seeded, skipping...');
    return;
  }

  const recognitions = [
    {
      recipient_name: 'Marie O\'Sullivan',
      giver_name: 'David Chen',
      value: 'dignity',
      message: 'Marie went above and beyond last week when she spent extra time with a distressed family, ensuring they felt heard and respected during a very difficult housing assessment. Her compassionate approach made a real difference.',
      is_public: 1
    },
    {
      recipient_name: 'James Murphy',
      giver_name: 'Sarah Walsh',
      value: 'quality',
      message: 'James completely redesigned our client intake process, reducing wait times by 40%. His attention to detail and commitment to improving our services is inspiring. The new system is already making a difference for families.',
      is_public: 1
    },
    {
      recipient_name: 'Aoife Brennan',
      giver_name: 'A colleague',
      value: 'social_justice',
      message: 'Aoife\'s advocacy work on the new housing legislation has been outstanding. She spent countless hours preparing briefing documents and meeting with TDs to ensure the voices of people experiencing homelessness were heard in the Dáil.',
      is_public: 1
    },
    {
      recipient_name: 'Cork Outreach Team',
      giver_name: 'Michael O\'Brien',
      value: 'empowerment',
      message: 'The Cork team\'s new peer support program is transforming lives. They\'ve trained 12 people with lived experience to support others, creating pathways out of homelessness while building confidence and skills.',
      is_public: 1
    }
  ];

  const stmt = db.prepare(`
    INSERT INTO recognitions (recipient_name, giver_name, value, message, is_public)
    VALUES (@recipient_name, @giver_name, @value, @message, @is_public)
  `);

  const insertMany = db.transaction((items) => {
    for (const item of items) {
      stmt.run(item);
    }
  });

  insertMany(recognitions);
  console.log(`🌟 Seeded ${recognitions.length} recognitions`);
}

// ============================================
// Wellbeing Tips (Feature 5)
// ============================================
function seedWellbeingTips() {
  const count = db.prepare('SELECT COUNT(*) as count FROM wellbeing_tips').get();
  
  if (count.count > 0) {
    console.log('💚 Wellbeing tips already seeded, skipping...');
    return;
  }

  const tips = [
    'Take a 5-minute break between difficult client interactions. Your wellbeing matters.',
    'Remember: you can\'t pour from an empty cup. Self-care isn\'t selfish.',
    'Connect with a colleague today. Shared experiences build resilience.',
    'Step outside for fresh air if you can. Even 2 minutes helps reset.',
    'It\'s okay to set boundaries. You don\'t have to solve everything today.',
    'Celebrate small wins. Progress matters, even when it feels slow.',
    'Use the EAP - it\'s free, confidential, and there for you.'
  ];

  const stmt = db.prepare('INSERT INTO wellbeing_tips (tip) VALUES (?)');

  const insertMany = db.transaction((items) => {
    for (const item of items) {
      stmt.run(item);
    }
  });

  insertMany(tips);
  console.log(`💚 Seeded ${tips.length} wellbeing tips`);
}

// ============================================
// Wellbeing Resources (Feature 5)
// ============================================
function seedWellbeingResources() {
  const count = db.prepare('SELECT COUNT(*) as count FROM wellbeing_resources').get();
  
  if (count.count > 0) {
    console.log('💚 Wellbeing resources already seeded, skipping...');
    return;
  }

  const resources = [
    // EAP Category
    {
      category_id: 'eap',
      category_title: 'Employee Assistance Program',
      category_description: 'Free, confidential counseling and support for all staff',
      category_icon: 'phone',
      title: 'EAP Helpline',
      description: '24/7 confidential support line',
      contact: '1800 123 456',
      resource_type: 'phone'
    },
    {
      category_id: 'eap',
      category_title: 'Employee Assistance Program',
      category_description: 'Free, confidential counseling and support for all staff',
      category_icon: 'phone',
      title: 'Online Counseling',
      description: 'Book video sessions with qualified counselors',
      url: 'https://eap-provider.example.com',
      resource_type: 'link'
    },
    // Crisis Support Category
    {
      category_id: 'crisis',
      category_title: 'Crisis Support',
      category_description: 'Immediate help for urgent situations',
      category_icon: 'alert',
      title: 'Samaritans Ireland',
      description: '24-hour emotional support',
      contact: '116 123',
      resource_type: 'phone'
    },
    {
      category_id: 'crisis',
      category_title: 'Crisis Support',
      category_description: 'Immediate help for urgent situations',
      category_icon: 'alert',
      title: 'Text Support',
      description: 'Text HELP to 51444',
      contact: '51444',
      resource_type: 'sms'
    },
    // Self-Care Category
    {
      category_id: 'selfcare',
      category_title: 'Self-Care Resources',
      category_description: 'Tools and techniques for daily wellbeing',
      category_icon: 'heart',
      title: 'Mindfulness Exercises',
      description: '5-minute guided exercises for stressful moments',
      resource_type: 'internal',
      resource_path: '/wellbeing/mindfulness'
    },
    {
      category_id: 'selfcare',
      category_title: 'Self-Care Resources',
      category_description: 'Tools and techniques for daily wellbeing',
      category_icon: 'heart',
      title: 'Burnout Prevention Guide',
      description: 'Recognize signs and take action early',
      resource_type: 'document',
      resource_path: '/documents/burnout-guide.pdf'
    },
    // Peer Support Category
    {
      category_id: 'peer',
      category_title: 'Peer Support',
      category_description: 'Connect with trained peer supporters',
      category_icon: 'users',
      title: 'Peer Support Network',
      description: 'Talk to a trained colleague who understands',
      resource_type: 'internal',
      resource_path: '/wellbeing/peer-support'
    }
  ];

  const stmt = db.prepare(`
    INSERT INTO wellbeing_resources 
    (category_id, category_title, category_description, category_icon, title, description, contact, url, resource_type, resource_path)
    VALUES (@category_id, @category_title, @category_description, @category_icon, @title, @description, @contact, @url, @resource_type, @resource_path)
  `);

  const insertMany = db.transaction((items) => {
    for (const item of items) {
      stmt.run({
        category_id: item.category_id,
        category_title: item.category_title,
        category_description: item.category_description,
        category_icon: item.category_icon,
        title: item.title,
        description: item.description || null,
        contact: item.contact || null,
        url: item.url || null,
        resource_type: item.resource_type || null,
        resource_path: item.resource_path || null
      });
    }
  });

  insertMany(resources);
  console.log(`💚 Seeded ${resources.length} wellbeing resources`);
}

// ============================================
// Create policies.json for AI Feature
// ============================================
function createPoliciesJsonFile() {
  const filePath = path.join(__dirname, 'policies.json');
  
  if (fs.existsSync(filePath)) {
    console.log('📄 policies.json already exists, skipping...');
    return;
  }

  const policies = db.prepare('SELECT * FROM policies').all();
  
  const policiesJson = policies.map(p => ({
    id: p.id,
    title: p.title,
    category: p.category,
    content: p.content,
    summary: p.summary,
    last_updated: p.last_updated,
    version: p.version
  }));

  fs.writeFileSync(filePath, JSON.stringify(policiesJson, null, 2));
  console.log('📄 Created policies.json for AI feature');
}

// ============================================
// Create wellbeing.json for API
// ============================================
function createWellbeingJsonFile() {
  const filePath = path.join(__dirname, 'wellbeing.json');
  
  if (fs.existsSync(filePath)) {
    console.log('📄 wellbeing.json already exists, skipping...');
    return;
  }

  const wellbeingData = {
    categories: [
      {
        id: 'eap',
        title: 'Employee Assistance Program',
        description: 'Free, confidential counseling and support for all staff',
        icon: 'phone',
        resources: [
          {
            title: 'EAP Helpline',
            description: '24/7 confidential support line',
            contact: '1800 123 456',
            type: 'phone'
          },
          {
            title: 'Online Counseling',
            description: 'Book video sessions with qualified counselors',
            url: 'https://eap-provider.example.com',
            type: 'link'
          }
        ]
      },
      {
        id: 'crisis',
        title: 'Crisis Support',
        description: 'Immediate help for urgent situations',
        icon: 'alert',
        resources: [
          {
            title: 'Samaritans Ireland',
            description: '24-hour emotional support',
            contact: '116 123',
            type: 'phone'
          },
          {
            title: 'Text Support',
            description: 'Text HELP to 51444',
            contact: '51444',
            type: 'sms'
          }
        ]
      },
      {
        id: 'selfcare',
        title: 'Self-Care Resources',
        description: 'Tools and techniques for daily wellbeing',
        icon: 'heart',
        resources: [
          {
            title: 'Mindfulness Exercises',
            description: '5-minute guided exercises for stressful moments',
            type: 'internal',
            path: '/wellbeing/mindfulness'
          },
          {
            title: 'Burnout Prevention Guide',
            description: 'Recognize signs and take action early',
            type: 'document',
            path: '/documents/burnout-guide.pdf'
          }
        ]
      },
      {
        id: 'peer',
        title: 'Peer Support',
        description: 'Connect with trained peer supporters',
        icon: 'users',
        resources: [
          {
            title: 'Peer Support Network',
            description: 'Talk to a trained colleague who understands',
            type: 'internal',
            path: '/wellbeing/peer-support'
          }
        ]
      }
    ],
    dailyTips: [
      'Take a 5-minute break between difficult client interactions. Your wellbeing matters.',
      'Remember: you can\'t pour from an empty cup. Self-care isn\'t selfish.',
      'Connect with a colleague today. Shared experiences build resilience.',
      'Step outside for fresh air if you can. Even 2 minutes helps reset.',
      'It\'s okay to set boundaries. You don\'t have to solve everything today.',
      'Celebrate small wins. Progress matters, even when it feels slow.',
      'Use the EAP - it\'s free, confidential, and there for you.'
    ]
  };

  fs.writeFileSync(filePath, JSON.stringify(wellbeingData, null, 2));
  console.log('📄 Created wellbeing.json for Wellbeing API');
}

// Run seeding if this file is executed directly
if (require.main === module) {
  seedDatabase();
}

module.exports = { seedDatabase };