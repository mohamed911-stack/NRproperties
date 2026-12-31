import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { FloatingWidgets } from '@/components/FloatingWidgets';
import { PageTransition } from '@/components/PageTransition';
import { getPublishedProjects } from '@/lib/data';

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const projects = await getPublishedProjects();

  return (
    <>
      <PageTransition />
      <SiteHeader />
      <main className="flex-1 pb-12 sm:pb-0">{children}</main>
      <SiteFooter topProjects={projects} />
      <FloatingWidgets />
    </>
  );
}

