import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { Process } from "@/components/process"
import { CaseStudies } from "@/components/case-studies"
import { Testimonials } from "@/components/testimonials"
import { ContactForm } from "@/components/contact-form"
import { BlogTeaser } from "@/components/blog-teaser"
import { Footer } from "@/components/footer"
import { SeoContent } from "@/components/seo-content"

export default function Home() {
  return (
    <>
      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Services />
        <Process />
        <CaseStudies />
        <Testimonials />
        <ContactForm />
        <BlogTeaser />
        <SeoContent />
      </main>
      <Footer />
    </>
  )
}
