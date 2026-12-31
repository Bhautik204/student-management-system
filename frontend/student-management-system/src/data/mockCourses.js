/**
 * Mock course data extracted from Stitch design screens:
 *  - course-catalog-list-view.html  (List View screen)
 *  - course-catalog-grid-view.html  (Grid View screen)
 *
 * Stitch project: student-course-management-system (9268309948563160247)
 */

export const DEPARTMENTS = [
    'All Departments',
    'Computer Science',
    'Business',
    'Arts & Humanities',
    'Mathematics',
    'Life Sciences',
    'Psychology',
    'English Literature',
    'Chemistry',
    'Economics',
];

export const COURSE_STATUS = {
    ACTIVE: { label: 'Active', classes: 'bg-emerald-100 text-emerald-800' },
    FULL: { label: 'Full', classes: 'bg-amber-100 text-amber-800' },
    UPCOMING: { label: 'Upcoming', classes: 'bg-blue-100 text-blue-800' },
    ARCHIVED: { label: 'Archived', classes: 'bg-slate-100 text-slate-500' },
};

const courses = [
    {
        id: 'CS-101',
        title: 'Intro to Computer Science',
        subtitle: 'Core Curriculum • Lab Included',
        department: 'Computer Science',
        instructor: 'Dr. Emily Chen',
        instructorInitials: 'EC',
        credits: 4.0,
        status: 'ACTIVE',
        enrolled: 128,
        capacity: 150,
        schedule: 'Mon, Wed, Fri • 10:00 – 11:30 AM',
        location: 'Building 4, Room 102',
        description:
            'Fundamental concepts of programming and computational thinking using high-level languages. Covering loops, recursion, and basic data structures.',
        // Gradient color for grid card banner (replaces external image)
        bannerGradient: 'from-blue-500 to-primary',
        updatedDaysAgo: 2,
    },
    {
        id: 'BIO-205',
        title: 'Molecular Biology',
        subtitle: 'Advanced Elective',
        department: 'Life Sciences',
        instructor: 'Prof. Alan Grant',
        instructorInitials: 'AG',
        credits: 3.0,
        status: 'FULL',
        enrolled: 50,
        capacity: 50,
        schedule: 'Tue, Thu • 1:00 – 2:30 PM',
        location: 'Science Wing, Room B14',
        description:
            'In-depth study of molecular mechanisms of gene expression, protein synthesis, and cellular regulation.',
        bannerGradient: 'from-emerald-400 to-teal-600',
        updatedDaysAgo: 5,
    },
    {
        id: 'MATH-310',
        title: 'Abstract Algebra',
        subtitle: 'Major Requirement',
        department: 'Mathematics',
        instructor: 'Dr. Sarah Connor',
        instructorInitials: 'SC',
        credits: 3.0,
        status: 'UPCOMING',
        enrolled: 0,
        capacity: 30,
        schedule: 'Mon, Wed • 2:00 – 3:30 PM',
        location: 'Math Hall, Room 201',
        description:
            'Groups, rings, fields and their applications. Proof-based course for mathematics majors.',
        bannerGradient: 'from-violet-500 to-purple-700',
        updatedDaysAgo: 1,
    },
    {
        id: 'ENG-102',
        title: 'Creative Writing II',
        subtitle: 'General Education',
        department: 'English Literature',
        instructor: 'Dr. James Wilson',
        instructorInitials: 'JW',
        credits: 3.0,
        status: 'ACTIVE',
        enrolled: 22,
        capacity: 25,
        schedule: 'Tue, Thu • 10:00 – 11:30 AM',
        location: 'Humanities Building, Room 305',
        description:
            'Advanced workshop in fiction and creative nonfiction. Students will develop their unique voice through sustained writing projects.',
        bannerGradient: 'from-rose-400 to-pink-600',
        updatedDaysAgo: 3,
    },
    {
        id: 'PSY-400',
        title: 'Cognitive Neuroscience',
        subtitle: 'Senior Seminar',
        department: 'Psychology',
        instructor: 'Dr. Gregory House',
        instructorInitials: 'GH',
        credits: 4.0,
        status: 'ACTIVE',
        enrolled: 18,
        capacity: 20,
        schedule: 'Mon, Wed, Fri • 3:00 – 4:00 PM',
        location: 'Psychology Dept., Room 110',
        description:
            'Neural basis of perception, attention, memory, language, and executive functions. Combines theory with current research.',
        bannerGradient: 'from-amber-400 to-orange-600',
        updatedDaysAgo: 7,
    },
    {
        id: 'CS-402',
        title: 'Advanced Web Development',
        subtitle: 'CS Elective',
        department: 'Computer Science',
        instructor: 'Dr. Sarah Jenkins',
        instructorInitials: 'SJ',
        credits: 3.0,
        status: 'ACTIVE',
        enrolled: 42,
        capacity: 50,
        schedule: 'Tue, Thu • 4:00 – 5:30 PM',
        location: 'Engineering Hall, Room 402',
        description:
            'Modern frontend frameworks, REST APIs, and full-stack development patterns. Project-based learning.',
        bannerGradient: 'from-sky-400 to-blue-600',
        updatedDaysAgo: 1,
    },
    {
        id: 'ECON-101',
        title: 'Intro to Macroeconomics',
        subtitle: 'General Education',
        department: 'Economics',
        instructor: 'Prof. Robert Smith',
        instructorInitials: 'RS',
        credits: 3.0,
        status: 'ACTIVE',
        enrolled: 120,
        capacity: 150,
        schedule: 'Mon, Wed, Fri • 11:00 AM – 12:00 PM',
        location: 'Social Science Hall, Room 101',
        description:
            'Introduction to macroeconomic principles: GDP, unemployment, monetary policy, and international trade.',
        bannerGradient: 'from-green-400 to-emerald-600',
        updatedDaysAgo: 4,
    },
    {
        id: 'BUS-450',
        title: 'Corporate Finance',
        subtitle: 'Business Core',
        department: 'Business',
        instructor: 'Dr. Michael Chen',
        instructorInitials: 'MC',
        credits: 4.0,
        status: 'ACTIVE',
        enrolled: 55,
        capacity: 60,
        schedule: 'Tue, Thu • 8:00 – 9:30 AM',
        location: 'Business School, Room 220',
        description:
            'Capital budgeting, risk and return, valuation, corporate governance, and financial strategy.',
        bannerGradient: 'from-indigo-400 to-blue-700',
        updatedDaysAgo: 2,
    },
];

export default courses;
