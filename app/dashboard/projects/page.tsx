import type { Metadata } from 'next';
import Link from 'next/link';
import ProjectList from '@/components/ProjectList';
import { getProjects } from '@/lib/projects-db';

export const metadata: Metadata = {
  title: 'Manage Projects',
};

export default async function DashboardProjectsPage() {
  const projects = await getProjects();

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="text-3xl font-bold">Manage Projects</h1>
        <Link
          href="/dashboard/projects/new"
          className="rounded bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800"
        >
          Add Project
        </Link>
      </div>
      {projects.length === 0 ? (
        <p className="text-gray-700">No projects to show yet.</p>
      ) : (
        <ProjectList projects={projects} showActions />
      )}
    </section>
  );
}
