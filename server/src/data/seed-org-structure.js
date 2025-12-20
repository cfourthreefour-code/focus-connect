// add this to your existing seed-data.js or run separately

function seedOrgStructure(db) {
    // create tables if they don't exist
    db.exec(`
        CREATE TABLE IF NOT EXISTS departments (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            entity TEXT NOT NULL,
            parent_id INTEGER,
            description TEXT,
            FOREIGN KEY (parent_id) REFERENCES departments(id)
        );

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
        );
    `)

    // clear existing data
    db.exec(`DELETE FROM employees; DELETE FROM departments;`)

    // insert departments
    const insertDept = db.prepare(`
        INSERT INTO departments (id, name, entity, parent_id, description) 
        VALUES (?, ?, ?, ?, ?)
    `)

    const departments = [
        // Focus Ireland CLG - top level
        [1, 'Client Services', 'clg', null, 'Direct support services for people experiencing homelessness'],
        [2, 'Research & Advocacy', 'clg', null, 'Policy research and campaigning for systemic change'],
        [3, 'Fundraising & Communications', 'clg', null, 'Donor relations, marketing, and public engagement'],
        [4, 'Corporate Services', 'clg', null, 'HR, Finance, IT and operational support'],
        
        // Client Services subdepartments
        [5, 'Dublin Services', 'clg', 1, 'All Dublin-based client services'],
        [6, 'Regional Services', 'clg', 1, 'Cork, Limerick, and other regional offices'],
        [7, 'Youth Services', 'clg', 1, 'Specialized services for young people aged 16-25'],
        
        // Research & Advocacy subdepartments
        [8, 'Research', 'clg', 2, 'Data collection, analysis, and policy research'],
        [9, 'Policy & Campaigns', 'clg', 2, 'Government engagement and public campaigns'],
        
        // Focus Housing Association CLG
        [10, 'Property Management', 'housing', null, 'Building maintenance and property operations'],
        [11, 'Tenancy Support', 'housing', null, 'Supporting tenants to maintain successful tenancies'],
        [12, 'Housing Development', 'housing', null, 'New housing acquisition and development projects'],
    ]

    departments.forEach(d => insertDept.run(...d))

    // insert employees
    const insertEmp = db.prepare(`
        INSERT INTO employees (name, role, department_id, email, phone, location, expertise, avatar_url)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `)

    const employees = [
        // Leadership
        ['Pat Dennigan', 'CEO', 4, 'pat.dennigan@focusireland.ie', '01 881 5900', 'dublin', 'strategic leadership, nonprofit management', null],
        
        // Client Services
        ['Aoife Murphy', 'Director of Services', 1, 'aoife.murphy@focusireland.ie', '01 881 5901', 'dublin', 'service delivery, case management, crisis intervention', null],
        ['Ciaran Walsh', 'Dublin Services Manager', 5, 'ciaran.walsh@focusireland.ie', '01 881 5910', 'dublin', 'emergency accommodation, family support', null],
        ['Sinead Byrne', 'Regional Services Manager', 6, 'sinead.byrne@focusireland.ie', '021 234 5678', 'cork', 'regional coordination, partnership building', null],
        ['Declan O\'Brien', 'Youth Services Coordinator', 7, 'declan.obrien@focusireland.ie', '01 881 5915', 'dublin', 'youth homelessness, education support', null],
        
        // Dublin Services team
        ['Sarah Kelly', 'Senior Case Worker', 5, 'sarah.kelly@focusireland.ie', '01 881 5911', 'dublin', 'family support, housing applications', null],
        ['Michael Ryan', 'Outreach Worker', 5, 'michael.ryan@focusireland.ie', '01 881 5912', 'dublin', 'rough sleeping, street outreach', null],
        ['Emma Fitzgerald', 'Family Support Worker', 5, 'emma.fitzgerald@focusireland.ie', '01 881 5913', 'dublin', 'parenting support, child welfare', null],
        
        // Regional Services team
        ['John McCarthy', 'Cork Office Lead', 6, 'john.mccarthy@focusireland.ie', '021 234 5679', 'cork', 'local authority liaison, HAP applications', null],
        ['Lisa O\'Sullivan', 'Limerick Office Lead', 6, 'lisa.osullivan@focusireland.ie', '061 456 7890', 'limerick', 'midwest services, emergency response', null],
        ['Mark Nolan', 'Case Worker', 6, 'mark.nolan@focusireland.ie', '021 234 5680', 'cork', 'tenancy sustainment, budgeting support', null],
        
        // Youth Services team
        ['Karen Doyle', 'Youth Worker', 7, 'karen.doyle@focusireland.ie', '01 881 5916', 'dublin', 'under-25s, education pathways', null],
        ['James Connolly', 'Youth Outreach Worker', 7, 'james.connolly@focusireland.ie', '01 881 5917', 'dublin', 'couch surfing, hidden homelessness', null],
        
        // Research & Advocacy
        ['Dr. Niamh Brennan', 'Director of Research & Advocacy', 2, 'niamh.brennan@focusireland.ie', '01 881 5920', 'dublin', 'housing policy, research methodology', null],
        ['Sean O\'Malley', 'Senior Researcher', 8, 'sean.omalley@focusireland.ie', '01 881 5921', 'dublin', 'data analysis, homelessness statistics', null],
        ['Claire Higgins', 'Policy Officer', 9, 'claire.higgins@focusireland.ie', '01 881 5922', 'dublin', 'government relations, legislative analysis', null],
        ['Roisin Duffy', 'Campaigns Manager', 9, 'roisin.duffy@focusireland.ie', '01 881 5923', 'dublin', 'public advocacy, media relations', null],
        
        // Fundraising & Communications
        ['Brendan Quinn', 'Head of Fundraising', 3, 'brendan.quinn@focusireland.ie', '01 881 5930', 'dublin', 'donor relations, corporate partnerships', null],
        ['Aisling Murray', 'Digital Marketing Manager', 3, 'aisling.murray@focusireland.ie', '01 881 5931', 'dublin', 'social media, email campaigns', null],
        ['Conor Daly', 'Events Coordinator', 3, 'conor.daly@focusireland.ie', '01 881 5932', 'dublin', 'fundraising events, volunteer coordination', null],
        
        // Corporate Services
        ['Helen Burke', 'HR Manager', 4, 'helen.burke@focusireland.ie', '01 881 5940', 'dublin', 'recruitment, employee wellbeing, training', null],
        ['Tom Gallagher', 'Finance Manager', 4, 'tom.gallagher@focusireland.ie', '01 881 5941', 'dublin', 'budgeting, grant management, compliance', null],
        ['Brian Murphy', 'IT Administrator', 4, 'brian.murphy@focusireland.ie', '01 881 5942', 'dublin', 'systems support, data security', null],
        
        // Focus Housing Association
        ['Orla Keane', 'Director of Housing', 10, 'orla.keane@focushousing.ie', '01 881 5950', 'dublin', 'housing management, AHB compliance', null],
        ['David Lynch', 'Property Manager', 10, 'david.lynch@focushousing.ie', '01 881 5951', 'dublin', 'maintenance, building inspections', null],
        ['Catherine Reilly', 'Housing Officer', 10, 'catherine.reilly@focushousing.ie', '01 881 5952', 'dublin', 'allocations, rent management', null],
        ['Shane Dunne', 'Maintenance Coordinator', 10, 'shane.dunne@focushousing.ie', '01 881 5953', 'dublin', 'repairs, contractor management', null],
        
        ['Marie Whelan', 'Tenancy Services Manager', 11, 'marie.whelan@focushousing.ie', '01 881 5960', 'dublin', 'tenancy sustainment, resident engagement', null],
        ['Paul Kearns', 'Tenancy Support Officer', 11, 'paul.kearns@focushousing.ie', '01 881 5961', 'dublin', 'welfare advice, community integration', null],
        ['Fiona McGuire', 'Tenancy Support Officer', 11, 'fiona.mcguire@focushousing.ie', '01 881 5962', 'cork', 'regional tenancy support', null],
        
        ['Gerard Molloy', 'Development Manager', 12, 'gerard.molloy@focushousing.ie', '01 881 5970', 'dublin', 'new builds, property acquisition', null],
        ['Siobhan Clarke', 'Development Officer', 12, 'siobhan.clarke@focushousing.ie', '01 881 5971', 'dublin', 'planning applications, project management', null],
    ]

    employees.forEach(e => insertEmp.run(...e))

    console.log('✓ Seeded org structure: departments and employees')
}

module.exports = { seedOrgStructure }
