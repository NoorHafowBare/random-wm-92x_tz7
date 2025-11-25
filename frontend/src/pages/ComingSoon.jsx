import { motion } from "framer-motion";
import { Construction } from "lucide-react";

const ComingSoon = ({ title, description }: { title; description }) => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-2xl mx-auto px-4"
      >
        <div className="bg-card border border-border rounded-3xl p-12 shadow-[var(--shadow-large)]">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-24 h-24 bg-cmme-light-orange rounded-full flex items-center justify-center mx-auto mb-8"
          >
            <Construction className="w-12 h-12 text-cmme-orange" />
          </motion.div>
          
          <h1 className="text-4xl font-bold text-primary mb-6">{title}</h1>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            {description}
          </p>
          
          <div className="bg-gradient-to-r from-cmme-light-blue to-cmme-light-orange rounded-xl p-6 mb-8">
            <p className="text-sm font-medium text-primary">
              🚧 This page is currently under development. We're working hard to bring you 
              comprehensive content about our programs and initiatives. Check back soon!
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.history.back()}
              className="btn-primary"
            >
              ← Go Back
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = '/'}
              className="btn-accent"
            >
              🏠 Home
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// Programs pages
export const Programs = () => (
  <ComingSoon 
    title="Programs & Impact" 
    description="Discover our comprehensive programs and their transformative impact on marginalized communities across Somalia."
  />
);

export const Achievements = () => (
  <ComingSoon 
    title="Key Achievements" 
    description="Explore our major milestones, success stories, and measurable impact since 2011."
  />
);

export const TargetGroups = () => (
  <ComingSoon 
    title="Target Groups" 
    description="Learn about the specific communities and populations we serve through our targeted interventions."
  />
);

export const Locations = () => (
  <ComingSoon 
    title="Where We Work" 
    description="Discover our operational areas and regional presence across Somalia."
  />
);

// Get Involved pages
export const GetInvolved = () => (
  <ComingSoon 
    title="Get Involved" 
    description="Join our mission to empower marginalized communities through various engagement opportunities."
  />
);

export const Partner = () => (
  <ComingSoon 
    title="Partner With Us" 
    description="Learn about partnership opportunities and how we can collaborate for greater impact."
  />
);

export const Donate = () => (
  <ComingSoon 
    title="Donate" 
    description="Support our mission through financial contributions that directly benefit marginalized communities."
  />
);

export const Volunteer = () => (
  <ComingSoon 
    title="Volunteer" 
    description="Discover volunteer opportunities and how you can contribute your skills and time to our cause."
  />
);

// News and Contact pages
export const News = () => (
  <ComingSoon 
    title="News & Updates" 
    description="Stay informed about our latest activities, achievements, and community impact stories."
  />
);

export const Contact = () => (
  <ComingSoon 
    title="Contact Us" 
    description="Get in touch with our team for inquiries, partnerships, or any information about our work."
  />
);