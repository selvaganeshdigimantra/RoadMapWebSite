// Edit Profile Screen Constants

// Profile form initial data
//TODO Remove the static data when edit profile API is implemented
const EDIT_PROFILE_INITIAL_FORM_DATA = {
  fullName: 'John Doe',
  bio: 'Software Engineer @ Dunout',
  aboutYourself:
    'I have been working in the field for the past 10 years. I have a passion for developing mobile applications and websites. I also have dabbled with Django, Pandas, Fuzzywuzzy and Scrapy. I am a tech enthusiast and love to play table tennis and badminton in my free time!',
  location: 'Jodhpur, Rajasthan',
};

// Profile work experiences initial data
const EDIT_PROFILE_INITIAL_WORK_EXPERIENCES = [
  {
    id: 1,
    role: 'Software Engineer',
    company: 'Software Engineer',
    startMonth: 'September',
    startYear: '2021',
    isCurrentWork: true,
    endMonth: '',
    endYear: '',
  },
  {
    id: 2,
    role: 'Software Engineer',
    company: 'Zappo Inc. Ltd.',
    startMonth: 'June',
    startYear: '2013',
    isCurrentWork: false,
    endMonth: 'August',
    endYear: '2021',
  },
  {
    id: 3,
    role: 'System Analyst',
    company: 'Zappo Inc. Ltd.',
    startMonth: 'June',
    startYear: '2020',
    isCurrentWork: false,
    endMonth: 'May',
    endYear: '2013',
  },
];

// Profile educations initial data
const EDIT_PROFILE_INITIAL_EDUCATIONS = [
  {
    id: 1,
    institute: 'Indian Institute of Technology',
    degree: 'Master of Technology (M.Tech)',
    major: 'Machine Learning',
    startYear: '2006',
    endYear: '2008',
  },
  {
    id: 2,
    institute: 'Indian Institute of Technology',
    degree: 'Bachelor of Technology (B.Tech)',
    major: 'Computer Science and Engineering',
    startYear: '2004',
    endYear: '2006',
  },
];

// Profile date/time constants
const EDIT_PROFILE_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

// Profile word count settings
const EDIT_PROFILE_WORD_COUNT_LIMIT = 2000;
const EDIT_PROFILE_WORD_COUNT_DISPLAY = '2000/2000 words';

// Profile year range settings
const EDIT_PROFILE_YEAR_RANGE_START = 1940;

// Profile dropdown types
const EDIT_PROFILE_DROPDOWN_TYPES = {
  START_MONTH: 'startMonth',
  START_YEAR: 'startYear',
  END_MONTH: 'endMonth',
  END_YEAR: 'endYear',
};

// Profile item types
const EDIT_PROFILE_ITEM_TYPES = {
  EXPERIENCE: 'experience',
  EDUCATION: 'education',
};

// Profile form field names
const EDIT_PROFILE_FORM_FIELDS = {
  FULL_NAME: 'fullName',
  BIO: 'bio',
  ABOUT_YOURSELF: 'aboutYourself',
  LOCATION: 'location',
};

// Profile experience field names
const EDIT_PROFILE_EXPERIENCE_FIELDS = {
  ROLE: 'role',
  COMPANY: 'company',
  START_MONTH: 'startMonth',
  START_YEAR: 'startYear',
  END_MONTH: 'endMonth',
  END_YEAR: 'endYear',
  IS_CURRENT_WORK: 'isCurrentWork',
};

// Profile education field names
const EDIT_PROFILE_EDUCATION_FIELDS = {
  INSTITUTE: 'institute',
  DEGREE: 'degree',
  MAJOR: 'major',
  START_YEAR: 'startYear',
  END_YEAR: 'endYear',
};

// Profile default interests
const EDIT_PROFILE_DEFAULT_INTERESTS = ['Engineering', 'Technology'];

// Profile empty work experience template
const EDIT_PROFILE_EMPTY_WORK_EXPERIENCE = {
  role: '',
  company: '',
  startMonth: '',
  startYear: '',
  isCurrentWork: false,
  endMonth: '',
  endYear: '',
};

// Profile empty education template
const EDIT_PROFILE_EMPTY_EDUCATION = {
  institute: '',
  degree: '',
  major: '',
  startYear: '',
  endYear: '',
};

// Profile years array generator function
const generateEditProfileYearsArray = () => {
  const currentYear = new Date()?.getFullYear();
  const yearsList = [];
  for (let year = currentYear; year >= EDIT_PROFILE_YEAR_RANGE_START; year--) {
    yearsList?.push(year?.toString());
  }
  return yearsList;
};

export {
  EDIT_PROFILE_INITIAL_FORM_DATA,
  EDIT_PROFILE_INITIAL_WORK_EXPERIENCES,
  EDIT_PROFILE_INITIAL_EDUCATIONS,
  EDIT_PROFILE_MONTHS,
  EDIT_PROFILE_WORD_COUNT_LIMIT,
  EDIT_PROFILE_WORD_COUNT_DISPLAY,
  EDIT_PROFILE_DROPDOWN_TYPES,
  EDIT_PROFILE_ITEM_TYPES,
  EDIT_PROFILE_FORM_FIELDS,
  EDIT_PROFILE_EXPERIENCE_FIELDS,
  EDIT_PROFILE_EDUCATION_FIELDS,
  EDIT_PROFILE_DEFAULT_INTERESTS,
  EDIT_PROFILE_EMPTY_WORK_EXPERIENCE,
  EDIT_PROFILE_EMPTY_EDUCATION,
  generateEditProfileYearsArray,
};
