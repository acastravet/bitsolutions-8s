"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Mail, Phone, MapPin, Calendar } from "lucide-react"

export function ContactForm() {
  const [agreed, setAgreed] = useState(false)

  return (
    <section
      id="contact"
      className="border-t border-border/40 py-24"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-2xl">
          <h2
            id="contact-heading"
            className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl"
          >
            Get a Free Technical Audit
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Tell us about your project and we will respond within 48 hours with a tailored
            proposal and architecture assessment.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-5">
          {/* Form */}
          <form
            className="flex flex-col gap-6 lg:col-span-3"
            onSubmit={(e) => e.preventDefault()}
            aria-label="Contact form"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="Jane Smith" required />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="company">Company</Label>
                <Input id="company" placeholder="Acme Corp" />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="email">Work Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="jane@acmecorp.com"
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="budget">Budget Range</Label>
              <Select>
                <SelectTrigger id="budget">
                  <SelectValue placeholder="Select budget range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5k-15k">$5,000 - $15,000</SelectItem>
                  <SelectItem value="15k-50k">$15,000 - $50,000</SelectItem>
                  <SelectItem value="50k-100k">$50,000 - $100,000</SelectItem>
                  <SelectItem value="100k+">$100,000+</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="brief">Project Brief</Label>
              <Textarea
                id="brief"
                placeholder="Describe your project requirements, tech stack, and timeline..."
                rows={5}
              />
            </div>

            <div className="flex items-start gap-3">
              <Checkbox
                id="gdpr"
                checked={agreed}
                onCheckedChange={(checked) =>
                  setAgreed(checked === true)
                }
              />
              <Label htmlFor="gdpr" className="text-sm leading-relaxed text-muted-foreground">
                I agree to the processing of my personal data in accordance with the
                Privacy Policy. Business & IT Solutions SRL will only use this data
                to respond to my inquiry.
              </Label>
            </div>

            <Button type="submit" size="lg" disabled={!agreed} className="w-full sm:w-auto">
              Get a Quote — 48h Response
            </Button>
          </form>

          {/* Contact info sidebar */}
          <aside className="flex flex-col gap-8 lg:col-span-2" aria-label="Contact details">
            <div className="flex flex-col gap-6 rounded-lg border border-border/40 bg-card p-8">
              <h3 className="text-lg font-semibold text-foreground">
                Direct Contact
              </h3>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium text-foreground">Email</span>
                  <a
                    href="mailto:contact@bitsoluctions.com"
                    className="text-sm text-muted-foreground hover:text-primary"
                  >
                    contact@bitsoluctions.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium text-foreground">Phone</span>
                  <a
                    href="tel:+00-000-000-0000"
                    className="text-sm text-muted-foreground hover:text-primary"
                  >
                    +00-000-000-0000
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium text-foreground">Office</span>
                  <span className="text-sm text-muted-foreground">
                    City, Country
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4 rounded-lg border border-primary/20 bg-primary/5 p-8">
              <Calendar className="h-6 w-6 text-primary" aria-hidden="true" />
              <h3 className="text-lg font-semibold text-foreground">
                Book a 30-min Architecture Call
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Free consultation to discuss your technical requirements and get
                actionable architecture recommendations.
              </p>
              <Button asChild variant="outline" size="sm" className="w-fit">
                <a
                  href="https://calendly.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Schedule via Calendly
                </a>
              </Button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
