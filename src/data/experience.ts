/**
 * Work history, taken from the sample resume (public/david-kayne-resume.pdf).
 * Every bullet and figure is David's own resume wording; keep them in sync.
 */
export interface Role {
  title: string;
  dates: string;
  points: string[];
}

export interface Employer {
  org: string;
  note?: string;
  place?: string;
  roles: Role[];
}

export const experience: Employer[] = [
  {
    org: 'Agility Robotics',
    roles: [
      {
        title: 'Technical Support Specialist',
        dates: 'December 2026 to present',
        points: [],
      },
    ],
  },
  {
    org: 'Meta, Reality Labs',
    note: 'Contract through Insight Global',
    place: 'Pittsburgh, PA',
    roles: [
      {
        title: 'Field Calibration Specialist, Systems Integrator 2',
        dates: 'October 2025 to December 2026',
        points: [
          'Reduced system preparation and calibration time by 76% by removing redundant steps and adding early validation logic',
          'Led the refactor of a calibration software system of more than 10,000 lines of code, improving modularity, maintainability and extensibility',
          'Built AI-driven automation that runs calibration software offline, handling up to ~200 calibrations a day and saving ~10 min per calibration',
          'Built a web dashboard (TypeScript and SQL, developed with AI) that shows calibration results live for customer viewing',
          'Used agentic AI systems to isolate changes that caused drift over time and judge whether each change helped or should pause a new deployment',
          'Developed automation playbooks and standard operating procedures for consistent deployment across specialized environments',
          'Collaborated across teams to improve calibration accuracy and operational reliability at scale',
        ],
      },
      {
        title: 'System Analyst',
        dates: 'July 2024 to October 2025',
        points: [
          'Subject matter expert on remote site networking, decreasing troubleshooting time by 40%',
          'Reduced repeat issues and automated repetitive tasks, increasing KPIs by 26%',
          'Rebuilt remote site upkeep and management processes, resulting in a 120% increase in production',
          'Streamlined system integration and troubleshooting processes, reducing implementation time by 50%',
        ],
      },
    ],
  },
  {
    org: 'NetActuate',
    roles: [
      {
        title: 'NOC Technician',
        dates: 'April 2024 to June 2024',
        points: [
          'Supported one of the world’s largest edge networks, working with BGP and Anycast',
          'Streamlined Jira ticketing with universal templates, increasing labor tracked by 50%',
          'Rebuilt onboarding documentation with 30/60/90 day goals',
        ],
      },
    ],
  },
  {
    org: 'Geek Squad',
    place: 'Santa Clarita, CA',
    roles: [
      {
        title: 'Computer Repair Technician',
        dates: 'June 2023 to June 2024',
        points: [
          'Handled diagnostics and escalations; GSX escalations increased department reviews by 13.5%',
          'Improved ticketing, increasing tracked labor hours by 30%, while maintaining SOP compliance',
        ],
      },
    ],
  },
];

export const earlier =
  'Sales Advisor, Best Buy (August 2022 to June 2023); STEM Instructor, KidzToPros (November 2022 to March 2023)';
