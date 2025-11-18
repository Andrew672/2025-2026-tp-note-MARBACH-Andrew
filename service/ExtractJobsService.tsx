import jobs from "../assets/data/jobs.json";
import { Annonce } from "../models/types";

export function getAllJobs(): Annonce[] {
  const jobList = (jobs as Annonce[]) ?? [];
  return jobList;
}

export function searchJob(query: string): Annonce[] {
  const lowerQuery = query.toLowerCase();
  const allJobs = getAllJobs();
  return allJobs.filter(
    (job) =>
      job.poste.toLowerCase().includes(lowerQuery) ||
      job.entreprise.toLowerCase().includes(lowerQuery) ||
      job.ville.toLowerCase().includes(lowerQuery),
  );
}

const ExtractJobsService = {
  getAllJobs,
  searchJob,
};

export default ExtractJobsService;
