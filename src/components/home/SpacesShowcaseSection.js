import {
  Crown,
  Music,
  Coffee,
  BookOpen,
  CalendarHeart,
  MessageCircle,
  Briefcase,
  Laptop,
  Gamepad2,
  ArrowRight,
} from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import { ABOUT_TAGLINE, SPACE_ZONES } from "@/lib/data/spaces";

const ZONE_ICONS = {
  chess: Crown,
  music: Music,
  coffee: Coffee,
  library: BookOpen,
  events: CalendarHeart,
  neighbours: MessageCircle,
  meeting: Briefcase,
  coworking: Laptop,
  gaming: Gamepad2,
};

export default function SpacesShowcaseSection() {
  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-cream border-b border-brown/12">
      <Container className="space-y-12 sm:space-y-14">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <FadeIn className="max-w-2xl">
            <SectionHeading
              eyebrow="Our Spaces"
              title="Curated spaces to work, create, and connect."
              description={ABOUT_TAGLINE}
            />
          </FadeIn>
          <FadeIn delay={0.08}>
            <Button href="/space" variant="outline" className="w-full sm:w-auto">
              Explore Our Space
              <ArrowRight className="h-4 w-4" />
            </Button>
          </FadeIn>
        </div>

        {/* Spaces Grid */}
        <StaggerGrid className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SPACE_ZONES.map((zone, idx) => {
            const Icon = ZONE_ICONS[zone.icon] || Coffee;
            const num = String(idx + 1).padStart(2, "0");
            return (
              <StaggerItem key={zone.id}>
                <div className="h-full rounded-2xl bg-surface border border-brown/12 p-6 space-y-3 hover:border-primary/35 hover:shadow-[var(--shadow-soft)] transition-all duration-200">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-sans text-xs font-semibold text-terracotta">
                      {num}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-brown">
                    {zone.title}
                  </h3>
                  <p className="font-sans text-sm leading-relaxed text-brown/75">
                    {zone.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </Container>
    </section>
  );
}
