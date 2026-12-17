import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calculator,
  FlaskConical,
  ChartCandlestick,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MarketChart } from "./market-chart";
import { IndicatorArt } from "./indicator-art";
import { lessons, lessonHref } from "@/content/lessons";
import { indicators } from "@/lib/indicators";

export function Overview({ theme }) {
  return (
    <div className="space-y-10 py-8 sm:py-10">
      <section className="grid items-center gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-14">
        <div className="py-3">
          <Badge
            variant="outline"
            className="mb-6 gap-2 rounded-full px-3 py-1 font-normal"
          >
            <span className="size-1.5 rounded-full bg-blue-500" />
            TradingView tools and lessons
          </Badge>
          <h1 className="text-4xl leading-[1.12] font-semibold tracking-[-.045em] sm:text-5xl xl:text-6xl">
            A clearer view
            <br />
            of every move<span className="text-blue-500">.</span>
          </h1>
          <p className="mt-5 max-w-md text-base leading-7 text-muted-foreground">
            Explore open-source TradingView indicators, practice reading an
            order book, or see how options work with an interactive example.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <a href="#indicators">
                Explore indicators
                <ArrowRight />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#learn">
                <BookOpen />
                Explore lessons
              </a>
            </Button>
          </div>
          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Check className="size-3.5" />
              Free to use
            </span>
            <span className="flex items-center gap-1.5">
              <Check className="size-3.5" />
              Readable source
            </span>
            <span className="flex items-center gap-1.5">
              <Check className="size-3.5" />
              Pine Script v6
            </span>
          </div>
        </div>
        <MarketChart theme={theme} />
      </section>
      <section
        aria-label="Lessons and tools"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {[
          ...lessons.map((lesson) => ({
            title: lesson.title,
            href: lessonHref(lesson.slug),
            label: lesson.category,
            icon:
              lesson.kind === "lab"
                ? FlaskConical
                : lesson.slug === "darvas"
                  ? ChartCandlestick
                  : BookOpen,
          })),
          {
            title: "Compound interest",
            label: "Calculator",
            href: "#calculator",
            icon: Calculator,
          },
        ].map(({ title, label, href, icon: Icon }) => (
          <a
            key={href}
            href={href}
            className="group flex items-center gap-3 rounded-xl border bg-card p-4 shadow-xs transition-colors hover:border-primary/35 hover:bg-muted/40 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-blue-500/10 text-blue-700 dark:text-blue-300">
              <Icon className="size-5" />
            </span>
            <div>
              <p className="text-xs text-muted-foreground">{label}</p>
              <h2 className="mt-1 text-sm font-semibold">{title}</h2>
            </div>
            <ArrowRight className="ml-auto size-4 shrink-0 text-muted-foreground transition-transform motion-safe:group-hover:translate-x-0.5" />
          </a>
        ))}
      </section>
      <section>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow mb-2">Pine Script v6</p>
            <h2 className="text-2xl font-semibold tracking-tight">
              Indicator library
            </h2>
          </div>
          <Button variant="ghost" size="sm" asChild>
            <a href="#indicators">
              View all indicators
              <ArrowRight />
            </a>
          </Button>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {indicators.map((item) => (
            <Card
              key={item.key}
              className="relative gap-0 overflow-hidden py-0 shadow-xs transition-shadow hover:shadow-md focus-within:ring-2 focus-within:ring-ring"
            >
              <IndicatorArt kind={item.key} compact />
              <CardHeader className="pt-5">
                <p className="eyebrow">{item.label}</p>
                <CardTitle className="text-lg">{item.title}</CardTitle>
                <CardDescription className="leading-6">
                  {item.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="mt-auto pt-4 pb-5">
                <Button
                  variant="link"
                  className="h-auto p-0 after:absolute after:inset-0"
                  asChild
                >
                  <a
                    href={`#indicators/${item.key}`}
                    aria-label={`Explore ${item.title}`}
                  >
                    Explore indicator
                    <ArrowUpRight />
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
