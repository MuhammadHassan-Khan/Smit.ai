import Link from 'next/link';
import { GraduationCap, Upload, BarChart3, FileSearch, ArrowRight, Sparkles, CheckCircle2, Code, BookOpen, Users, Star, Brain, Zap, Shield, Gem } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const features = [
  {
    icon: Gem,
    title: 'Upload Assignments',
    description: 'Submit your JavaScript code files for instant AI-powered evaluation with pristine precision.',
  },
  {
    icon: FileSearch,
    title: 'Smart Code Review',
    description: 'Get detailed analysis of syntax, logic, naming, and best practices from our advanced AI.',
  },
  {
    icon: BarChart3,
    title: 'Grade & Feedback',
    description: 'Receive scores, Roman Urdu explanations, and personalized improvement tips tailored to you.',
  },
];

const stats = [
  { icon: Code, value: '100+', label: 'Assignments Evaluated' },
  { icon: Users, value: '50+', label: 'Active Students' },
  { icon: Sparkles, value: '95%', label: 'Accuracy Rate' },
  { icon: BookOpen, value: 'Urdu', label: 'Bilingual Support' },
];

const steps = [
  { title: 'Upload Code', desc: 'Submit your .js files', icon: Upload },
  { title: 'AI Analysis', desc: 'Multi-agent review system', icon: Brain },
  { title: 'Get Report', desc: 'Detailed evaluation', icon: FileSearch },
  { title: 'Learn & Improve', desc: 'Personalized feedback', icon: CheckCircle2 },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <section className="relative min-h-[90vh] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.03] via-transparent to-background" />
        <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[1000px] h-[600px] rounded-full bg-gradient-to-b from-primary/[0.08] to-secondary/[0.04] blur-[120px]" />
        <div className="absolute right-0 top-1/4 w-72 h-72 rounded-full bg-info/[0.04] blur-[100px]" />
        <div className="absolute left-0 top-1/3 w-56 h-56 rounded-full bg-success/[0.03] blur-[80px]" />

        <div className="container relative mx-auto max-w-7xl px-4 pt-36 pb-24 md:pt-44 md:pb-32">
          <div className="mx-auto max-w-4xl text-center animate-fade-in-up">
            <div className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/[0.03] px-5 py-2 text-sm font-medium text-primary shadow-sm backdrop-blur-sm">
              <GraduationCap className="h-4 w-4" />
              SMIT Programming Classes
            </div>

            <h1 className="text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[1.05] tracking-tight">
              AI Teaching Assistant
              <span className="mt-4 block bg-gradient-to-r from-primary via-secondary to-info bg-clip-text text-transparent animate-gradient">
                for Programming Students
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Upload your JavaScript assignments and get instant AI-powered code review,
              grading, and personalized feedback in <strong>English</strong> and <strong>Roman Urdu</strong>.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" className="group relative h-12 overflow-hidden px-8 text-base shadow-2xl shadow-primary/25 transition-all duration-300 hover:shadow-primary/40 hover:-translate-y-0.5">
                <span className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-secondary opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <Link href="/dashboard/student" className="relative flex items-center gap-2">
                  Get Started <ArrowRight className="h-4 w-4 transition-all duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="h-12 border-primary/20 px-8 text-base transition-all duration-300 hover:bg-primary/[0.04] hover:border-primary/30 hover:-translate-y-0.5" asChild>
                <Link href="/dashboard/instructor">
                  Instructor View
                </Link>
              </Button>
            </div>

            <div className="mt-12 flex items-center justify-center gap-2 text-sm text-muted-foreground animate-fade-in">
              <Star className="h-4 w-4 fill-warning text-warning" />
              <span>Trusted by SMIT students</span>
            </div>
          </div>
        </div>
      </section>

      <section className="relative border-y bg-gradient-to-r from-primary/[0.02] via-transparent to-secondary/[0.02] py-16">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
            {stats.map((stat, i) => (
              <div key={stat.label} className="group text-center animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/[0.08] to-primary/[0.02] ring-1 ring-primary/10 transition-all duration-300 group-hover:ring-primary/25 group-hover:shadow-lg group-hover:shadow-primary/10 group-hover:scale-110">
                  <stat.icon className="h-5 w-5 text-primary" />
                </div>
                <p className="text-2xl font-bold tracking-tight">{stat.value}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 md:py-36">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Everything you need to{' '}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">master coding</span>
            </h2>
            <p className="mt-4 text-balance text-muted-foreground text-lg">
              From submission to detailed feedback, our AI assistant handles the entire evaluation pipeline.
            </p>
          </div>
          <div className="grid gap-6 md:gap-8 lg:grid-cols-3">
            {features.map((feature, i) => (
              <Card key={feature.title} className="group relative overflow-hidden border-0 bg-card shadow-sm transition-all duration-500 hover:shadow-2xl hover:shadow-primary/[0.08] hover:-translate-y-1" style={{ animationDelay: `${i * 150}ms` }}>
                <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.02] via-transparent to-secondary/[0.02] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute -inset-1 bg-gradient-to-r from-primary/10 via-secondary/10 to-transparent opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />
                <CardHeader className="pb-2">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/[0.08] to-primary/[0.02] ring-1 ring-primary/10 transition-all duration-300 group-hover:ring-primary/25 group-hover:shadow-lg group-hover:shadow-primary/10">
                    <feature.icon className="h-7 w-7 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="relative border-t bg-gradient-to-b from-primary/[0.02] via-secondary/[0.01] to-transparent py-28 md:py-36 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/[0.03] via-transparent to-transparent" />
        <div className="container relative mx-auto max-w-7xl px-4">
          <div className="mx-auto mb-16 max-w-xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Simple{' '}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">4-step</span>{' '}
              workflow
            </h2>
            <p className="mt-4 text-balance text-muted-foreground text-lg">
              From upload to mastery — get your code evaluated in minutes.
            </p>
          </div>
          <div className="grid gap-10 md:grid-cols-4">
            {steps.map((item, i) => (
              <div key={item.title} className="group relative text-center animate-fade-in-up" style={{ animationDelay: `${i * 150}ms` }}>
                {i < steps.length - 1 && (
                  <div className="absolute left-[calc(50%+2rem)] top-7 hidden h-0.5 w-[calc(100%-4rem)] bg-gradient-to-r from-primary/40 via-secondary/30 to-transparent md:block" />
                )}
                <div className="relative mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary shadow-2xl shadow-primary/25 transition-all duration-500 group-hover:shadow-primary/40 group-hover:-translate-y-1 group-hover:scale-105">
                  <item.icon className="h-7 w-7 text-primary-foreground" />
                  <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-background text-xs font-bold text-foreground ring-1 ring-border/50 shadow-sm">
                    {i + 1}
                  </span>
                </div>
                <h3 className="font-semibold text-lg">{item.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative border-t py-28 md:py-36">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="relative mx-auto max-w-2xl overflow-hidden rounded-3xl bg-gradient-to-br from-primary/[0.04] via-secondary/[0.02] to-transparent p-10 text-center ring-1 ring-primary/10 shadow-2xl shadow-primary/5 sm:p-14">
            <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-primary/[0.06] blur-[60px]" />
            <div className="absolute -left-10 -bottom-10 h-36 w-36 rounded-full bg-secondary/[0.04] blur-[50px]" />
            <div className="relative">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Ready to transform your coding assignments?
              </h2>
              <p className="relative mx-auto mt-4 max-w-md text-balance text-muted-foreground text-lg">
                Join SMIT students who are already getting instant, detailed feedback on their code.
              </p>
              <div className="relative mt-10 flex items-center justify-center gap-4">
                <Button size="lg" className="h-12 px-8 text-base shadow-2xl shadow-primary/25 transition-all duration-300 hover:shadow-primary/40 hover:-translate-y-0.5" asChild>
                  <Link href="/dashboard/student">
                    Start Now <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
