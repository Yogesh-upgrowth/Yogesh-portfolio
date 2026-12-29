import AnalyticsChoice from "@/components/AnalyticsChoice";
import { Switch, Route } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import { Suspense, lazy } from "react";

import { resources } from "@shared/resources";
const ResourcePage = lazy(() => import("@/pages/resource"));

// Lazy load pages for performance
const Home = lazy(() => import("@/pages/home"));
const Blog = lazy(() => import("@/pages/blog"));
const CaseStudies = lazy(() => import("@/pages/case-studies"));
const CaseStudyTopic = lazy(() => import("@/pages/case-study-topic"));
const ServicePage = lazy(() => import("@/pages/service"));
const GrowthScore = lazy(() => import("@/pages/growth-score"));
const About = lazy(() => import("@/pages/about"));
const BenchmarksIndex = lazy(() => import("@/pages/benchmarks-index"));
const BenchmarkPage = lazy(() => import("@/pages/benchmark"));
const CaseStudyDetail = lazy(() => import("@/pages/case-study"));
const ContactPage = lazy(() => import("@/pages/contact"));
const Work = lazy(() => import("@/pages/work"));
const BlogPost = lazy(() => import("@/pages/blog-post"));
const CompanyStory = lazy(() => import("@/pages/company-story"));

// Minimal loading fallback
function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="h-8 w-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={() => <Suspense fallback={<PageLoader />}><Home /></Suspense>} />
      <Route path="/blog" component={() => <Suspense fallback={<PageLoader />}><Blog /></Suspense>} />
      <Route path="/blog/:slug" component={() => <Suspense fallback={<PageLoader />}><BlogPost /></Suspense>} />
      <Route path="/case-studies" component={() => <Suspense fallback={<PageLoader />}><CaseStudies /></Suspense>} />
      <Route path="/case-studies/:category" component={() => <Suspense fallback={<PageLoader />}><CaseStudyTopic /></Suspense>} />
      <Route path="/case-study/:slug" component={() => <Suspense fallback={<PageLoader />}><CaseStudyDetail /></Suspense>} />
      <Route path="/contact" component={() => <Suspense fallback={<PageLoader />}><ContactPage /></Suspense>} />
      <Route path="/work" component={() => <Suspense fallback={<PageLoader />}><Work /></Suspense>} />
      <Route path="/work/:slug" component={() => <Suspense fallback={<PageLoader />}><CompanyStory /></Suspense>} />
      <Route path="/benchmarks" component={() => <Suspense fallback={<PageLoader />}><BenchmarksIndex /></Suspense>} />
      <Route path="/benchmarks/:metric/:industry" component={() => <Suspense fallback={<PageLoader />}><BenchmarkPage /></Suspense>} />
      <Route path="/about-yogesh-yadav" component={() => <Suspense fallback={<PageLoader />}><About /></Suspense>} />
      <Route path="/product-growth-score" component={() => <Suspense fallback={<PageLoader />}><GrowthScore /></Suspense>} />
      <Route path="/consulting/:slug" component={() => <Suspense fallback={<PageLoader />}><ServicePage /></Suspense>} />
      {resources.map(r => (
        <Route key={r.path} path={r.path}>
          <Suspense fallback={<PageLoader />}><ResourcePage resource={r} /></Suspense>
        </Route>
      ))}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <>
      <Toaster />
      <Router />
      <AnalyticsChoice />
    </>
  );
}

export default App;
