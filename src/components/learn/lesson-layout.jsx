import { ArrowLeft, BookOpen, FlaskConical, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  categories,
  categoryHref,
  lessons,
  lessonHref,
} from "@/content/lessons";

export function LessonLayout({ lesson, children }) {
  return (
    <div className="grid items-start gap-8 py-6 lg:grid-cols-[206px_minmax(0,1fr)] lg:gap-10 lg:py-9">
      <aside className="hidden lg:sticky lg:top-24 lg:block">
        <nav aria-label="Lessons" className="space-y-6">
          <Button variant="ghost" className="justify-start px-2" asChild>
            <a href="#learn">
              <ArrowLeft />
              All lessons
            </a>
          </Button>
          {categories.map((category) => (
            <div key={category} className="space-y-1.5">
              <a
                className="eyebrow block px-2 py-1 hover:text-foreground"
                href={categoryHref(category)}
              >
                {category}
              </a>
              {lessons
                .filter((item) => item.category === category)
                .map((item) => {
                  const Icon = item.kind === "lab" ? FlaskConical : BookOpen;
                  const active = item.slug === lesson.slug;
                  return (
                    <Button
                      key={item.slug}
                      variant={active ? "secondary" : "ghost"}
                      className="h-auto w-full justify-start px-2 py-2.5 text-left whitespace-normal aria-[current]:bg-blue-500/10 aria-[current]:text-blue-700 dark:aria-[current]:text-blue-300"
                      asChild
                    >
                      <a
                        href={lessonHref(item.slug)}
                        aria-current={active ? "page" : undefined}
                      >
                        <Icon className="size-4 shrink-0" />
                        {item.title}
                      </a>
                    </Button>
                  );
                })}
            </div>
          ))}
        </nav>
      </aside>
      <div className="min-w-0">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 text-xs text-muted-foreground [&_a]:py-1 hover:[&_a]:text-foreground"
        >
          <a href="#learn">Learn</a>
          <ChevronRight className="size-3" />
          <a href={categoryHref(lesson.category)}>{lesson.category}</a>
          <ChevronRight className="size-3" />
          <span aria-current="page" className="text-foreground">
            {lesson.title}
          </span>
        </nav>
        {children}
      </div>
    </div>
  );
}
