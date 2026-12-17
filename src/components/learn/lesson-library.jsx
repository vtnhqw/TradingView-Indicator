import {
  ArrowRight,
  BookOpen,
  Check,
  Clock3,
  FlaskConical,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import {
  categories,
  categoryHref,
  lessons,
  lessonHref,
} from "@/content/lessons";
import { LessonArt } from "./lesson-art";

export function LessonLibrary({ category }) {
  const visible = lessons.filter(
    (lesson) => !category || lesson.category === category,
  );
  return (
    <div className="space-y-7 py-8 sm:py-10">
      <header>
        <p className="eyebrow mb-3">Lesson library</p>
        <h1 className="page-title leading-tight">
          Learn the market, one lesson at a time.
        </h1>
        <p className="mt-3 text-base leading-6 text-muted-foreground">
          Pick a topic and try a hands-on example. Each lesson stands on its
          own.
        </p>
      </header>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
        <nav
          aria-label="Lesson categories"
          className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap"
        >
          {[undefined, ...categories].map((topic) => (
            <Button
              key={topic || "all"}
              variant={topic === category ? "default" : "outline"}
              className="h-10 rounded-full px-2 text-[13px] sm:h-9 sm:px-4 sm:text-sm"
              asChild
            >
              <a
                href={categoryHref(topic)}
                aria-current={topic === category ? "page" : undefined}
              >
                {topic || "All lessons"}
              </a>
            </Button>
          ))}
        </nav>
        <span
          className="text-sm text-muted-foreground max-sm:sr-only"
          role="status"
        >
          {visible.length} {visible.length === 1 ? "lesson" : "lessons"}
        </span>
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((lesson) => {
          const Icon = lesson.kind === "lab" ? FlaskConical : BookOpen;
          return (
            <Card
              key={lesson.slug}
              className="group relative min-w-0 gap-0 overflow-hidden py-0 shadow-xs transition-[border-color,box-shadow] hover:border-primary/35 hover:shadow-md focus-within:ring-2 focus-within:ring-ring"
            >
              <LessonArt slug={lesson.slug} />
              <CardHeader className="gap-3 px-5 pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="eyebrow">{lesson.category}</p>
                  <Badge variant="secondary">{lesson.level}</Badge>
                </div>
                <CardTitle>
                  <h2 className="text-xl tracking-tight">
                    <a
                      className="outline-none after:absolute after:inset-0"
                      href={lessonHref(lesson.slug)}
                      aria-label={`${lesson.kind === "lab" ? "Open" : "Read"} ${lesson.title}`}
                    >
                      {lesson.title}
                    </a>
                  </h2>
                </CardTitle>
                <CardDescription className="leading-6">
                  {lesson.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="mt-auto px-5 py-5">
                <ul className="space-y-2">
                  {lesson.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2 text-sm leading-5"
                    >
                      <Check className="bid-text mt-0.5 size-4 shrink-0" />
                      {outcome}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="flex-wrap gap-x-3 gap-y-1 border-t bg-muted/20 px-5 py-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Icon className="size-3.5" />
                  {lesson.format}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock3 className="size-3.5" />
                  {lesson.duration}
                </span>
                <ArrowRight className="ml-auto size-4 text-foreground transition-transform motion-safe:group-hover:translate-x-1" />
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
