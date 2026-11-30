import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProjectById, parseProjectId, type Project } from '@/lib/projects-db';

type Props = {
  params: Promise<{ id: string }>;
};

async function findProject(params: Props['params']): Promise<Project | null> {
  const id = parseProjectId((await params).id);
  return id === null ? null : getProjectById(id);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await findProject(params);

  if (!project) {
    return {
      title: 'Project Not Found',
      description: 'The requested portfolio project could not be found.',
    };
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: ['/opengraph-image.png'],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = await findProject(params);
  if (!project) notFound();

  return (
    <article>
      <h1 className="text-3xl font-bold mb-4">{project.title}</h1>
      <p className="text-lg text-gray-700 mb-4">{project.description}</p>
      <p className="text-gray-700">
        <strong>Technologies:</strong> {project.technologies.join(', ')}
      </p>
      {project.yearCompleted && (
        <p className="text-gray-700">
          <strong>Completed:</strong> {project.yearCompleted}
        </p>
      )}
      <p className="mt-6 flex flex-wrap gap-6">
        {project.link && (
          <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">
            View {project.title} project
          </a>
        )}
        <Link href="/projects" className="text-blue-700 hover:underline">
          Back to Projects
        </Link>
      </p>
    </article>
  );
}
