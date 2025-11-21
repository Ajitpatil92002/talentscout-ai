import { Job, Application } from './types';

const JOBS_KEY = 'talentscout_jobs';
const APPS_KEY = 'talentscout_apps';

// Helper to delay for realism
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const Store = {
  getJobs: (): Job[] => {
    const data = localStorage.getItem(JOBS_KEY);
    return data ? JSON.parse(data) : [];
  },

  getJob: (id: string): Job | undefined => {
    const jobs = Store.getJobs();
    return jobs.find(j => j.id === id);
  },

  saveJob: (job: Job): void => {
    const jobs = Store.getJobs();
    jobs.push(job);
    localStorage.setItem(JOBS_KEY, JSON.stringify(jobs));
  },

  deleteJob: (id: string): void => {
    const jobs = Store.getJobs().filter(j => j.id !== id);
    localStorage.setItem(JOBS_KEY, JSON.stringify(jobs));
  },

  getApplications: (jobId?: string): Application[] => {
    const data = localStorage.getItem(APPS_KEY);
    const apps: Application[] = data ? JSON.parse(data) : [];
    if (jobId) {
      return apps.filter(a => a.jobId === jobId);
    }
    return apps;
  },

  saveApplication: async (app: Application): Promise<void> => {
    await delay(500); // Simulate network
    const apps = Store.getApplications();
    apps.push(app);
    localStorage.setItem(APPS_KEY, JSON.stringify(apps));
  },

  updateApplication: (app: Application): void => {
    const apps = Store.getApplications();
    const index = apps.findIndex(a => a.id === app.id);
    if (index !== -1) {
      apps[index] = app;
      localStorage.setItem(APPS_KEY, JSON.stringify(apps));
    }
  },
  
  // Seed data for demo purposes if empty
  init: () => {
    if (!localStorage.getItem(JOBS_KEY)) {
      const seedJobs: Job[] = [
        {
          id: 'job-123',
          title: 'Senior React Engineer',
          department: 'Engineering',
          description: 'We are looking for a React expert to build our SaaS platform.',
          requirements: '5+ years React, TypeScript, Tailwind, Node.js experience. Experience with AI APIs is a plus.',
          createdAt: new Date().toISOString(),
          fields: [
            { id: 'f1', label: 'Portfolio URL', type: 'TEXT' as any, required: true },
            { id: 'f2', label: 'Years of Experience', type: 'NUMBER' as any, required: true }
          ]
        }
      ];
      localStorage.setItem(JOBS_KEY, JSON.stringify(seedJobs));
    }
  }
};

Store.init();
