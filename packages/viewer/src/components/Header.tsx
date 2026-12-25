import { Link } from '@tanstack/react-router';
import { logoUrl } from 'fidelity-kit/paths';
// oxlint-disable-next-line typescript/no-deprecated -- lucide has no replacement for its brand icons.
import { Github } from 'lucide-react';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '#/components/ui/breadcrumb';
import type { ViewSearch } from '#/lib/view';

/** Top nav: suite title › scene path, carrying the current view search; page controls go in `children`. */
export default function Header({
  title,
  logo,
  scenePath,
  search,
  children,
}: {
  title: string;
  logo?: string;
  scenePath?: string;
  search?: ViewSearch;
  children?: React.ReactNode;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/95 py-3 shadow-sm backdrop-blur">
      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-2 px-4 sm:px-6 md:flex-row md:items-center">
        <Breadcrumb>
          <BreadcrumbList className="text-base sm:text-lg">
            <BreadcrumbItem>
              {scenePath ? (
                <BreadcrumbLink asChild>
                  <Link
                    search={{
                      ...search,
                      view: search?.view === 'temporal' || search?.view === 'dynamic' ? 'temporal' : 'fidelity',
                      scene: undefined,
                      renderer: undefined,
                    }}
                    to="/"
                  >
                    {title}
                  </Link>
                </BreadcrumbLink>
              ) : (
                <BreadcrumbPage className="font-semibold">{title}</BreadcrumbPage>
              )}
            </BreadcrumbItem>
            {scenePath ? (
              <>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{scenePath.split('/').join(' / ')}</BreadcrumbPage>
                </BreadcrumbItem>
              </>
            ) : null}
          </BreadcrumbList>
        </Breadcrumb>
        <div className="flex flex-wrap items-center gap-2 md:ml-auto">
          {children}
          <a
            aria-label="fidelity-kit repository"
            className="ml-1 inline-flex items-center text-muted-foreground transition-colors hover:text-foreground"
            href="https://github.com/bhouston/fidelity-kit"
            rel="noopener noreferrer"
            target="_blank"
          >
            {/* oxlint-disable-next-line typescript/no-deprecated -- lucide has no replacement for its brand icons. */}
            <Github className="size-4" />
          </a>
          {logo ? <img alt={`${title} logo`} className="ml-2 h-8 max-w-32 object-contain" src={logoUrl(logo)} /> : null}
        </div>
      </div>
    </header>
  );
}
