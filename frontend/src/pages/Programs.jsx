import { useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Trophy, 
  Target, 
  MapPin, 
  Users, 
  Heart, 
  TrendingUp, 
  Building2, 
  Droplets, 
  GraduationCap, 
  Shield,
  ArrowRight,
  Calendar,
  Globe
} from "lucide-react";

const Programs = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const impactStats = [
    { number: "50,000+", label: "Lives Impacted", icon: Users, color: "text-blue-600" },
    { number: "200+", label: "Communities Served", icon: MapPin, color: "text-green-600" },
    { number: "85%", label: "Success Rate", icon: TrendingUp, color: "text-purple-600" },
    { number: "12", label: "Years of Service", icon: Calendar, color: "text-orange-600" }
  ];

  const programAreas = [
    {
      icon: Shield,
      title: "Minority Rights Protection",
      description: "Advocating for equal rights and protection of marginalized communities",
      beneficiaries: "15,000+ individuals",
      projects: 25,
      color: "bg-red-50 border-red-200",
      iconColor: "text-red-600"
    },
    {
      icon: Heart,
      title: "Community Protection",
      description: "Safeguarding vulnerable populations from violence and exploitation",
      beneficiaries: "8,500+ people",
      projects: 18,
      color: "bg-pink-50 border-pink-200",
      iconColor: "text-pink-600"
    },
    {
      icon: Building2,
      title: "Livelihood Development",
      description: "Creating sustainable income opportunities and economic empowerment",
      beneficiaries: "12,000+ families",
      projects: 32,
      color: "bg-green-50 border-green-200",
      iconColor: "text-green-600"
    },
    {
      icon: Droplets,
      title: "WASH Programs",
      description: "Providing clean water, sanitation, and hygiene education",
      beneficiaries: "20,000+ people",
      projects: 45,
      color: "bg-blue-50 border-blue-200",
      iconColor: "text-blue-600"
    },
    {
      icon: GraduationCap,
      title: "Education Initiatives",
      description: "Promoting inclusive education and literacy programs",
      beneficiaries: "6,800+ students",
      projects: 28,
      color: "bg-indigo-50 border-indigo-200",
      iconColor: "text-indigo-600"
    },
    {
      icon: Heart,
      title: "Health Services",
      description: "Delivering essential healthcare and health education",
      beneficiaries: "18,000+ patients",
      projects: 22,
      color: "bg-purple-50 border-purple-200",
      iconColor: "text-purple-600"
    }
  ];

  const achievements = [
    {
      year: "2023",
      title: "Largest Community Outreach",
      description: "Reached over 15,000 individuals through our comprehensive protection programs"
    },
    {
      year: "2022",
      title: "WASH Infrastructure",
      description: "Completed 25 water points and sanitation facilities serving 10,000+ people"
    },
    {
      year: "2021",
      title: "Education Milestone",
      description: "Graduated 500+ students from vocational training programs"
    },
    {
      year: "2020",
      title: "Emergency Response",
      description: "Provided critical support to 8,000+ families during the COVID-19 pandemic"
    }
  ];

  const locations = [
    { region: "Banadir", projects: 45, population: "18,000+" },
    { region: "Lower Shabelle", projects: 32, population: "12,500+" },
    { region: "Middle Shabelle", projects: 28, population: "9,800+" },
    { region: "Hiraan", projects: 22, population: "7,200+" },
    { region: "Gedo", projects: 18, population: "5,500+" },
    { region: "Bay", projects: 15, population: "4,000+" }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Programs & Impact
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Discover our comprehensive programs and their transformative impact on marginalized communities across Somalia. 
              Together, we're building a more inclusive and equitable society.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" className="group">
                View Our Impact
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg">
                Partner With Us
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Our Impact at a Glance</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Measurable results that demonstrate our commitment to creating lasting change
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {impactStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center h-full hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <stat.icon className={`h-8 w-8 mx-auto mb-4 ${stat.color}`} />
                    <div className="text-3xl font-bold mb-2">{stat.number}</div>
                    <div className="text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Areas */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Our Program Areas</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive programs addressing the most critical needs of marginalized communities
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {programAreas.map((program, index) => (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className={`h-full hover:shadow-lg transition-all duration-300 ${program.color}`}>
                  
                    <program.icon className={`h-10 w-10 mb-4 ${program.iconColor}`} />
                    <CardTitle className="text-xl">{program.title}</CardTitle>
                    <CardDescription className="text-sm">
                      {program.description}
                    </CardDescription>
                  </CardHeader>
                  
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Beneficiaries:</span>
                        <Badge variant="secondary">{program.beneficiaries}</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Active Projects:</span>
                        <Badge variant="outline">{program.projects}</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Achievements Timeline */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Key Achievements</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Major milestones that showcase our progress and commitment to sustainable impact
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  
                    <div className="flex items-center gap-3">
                      <Badge variant="default" className="text-sm">
                        {achievement.year}
                      </Badge>
                      <Trophy className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{achievement.title}</CardTitle>
                  </CardHeader>
                  
                    <p className="text-muted-foreground">{achievement.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Geographic Coverage */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Where We Work</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our programs span across multiple regions in Somalia, reaching the most vulnerable communities
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {locations.map((location, index) => (
              <motion.div
                key={location.region}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center h-full hover:shadow-lg transition-shadow">
                  
                    <Globe className="h-8 w-8 mx-auto mb-2 text-primary" />
                    <CardTitle className="text-xl">{location.region}</CardTitle>
                  </CardHeader>
                  
                    <div className="space-y-3">
                      <div>
                        <div className="text-2xl font-bold text-primary">{location.projects}</div>
                        <div className="text-sm text-muted-foreground">Active Projects</div>
                      </div>
                      <div>
                        <div className="text-lg font-semibold">{location.population}</div>
                        <div className="text-sm text-muted-foreground">People Served</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6">Join Our Mission</h2>
            <p className="text-xl mb-8 opacity-90">
              Together, we can create lasting change and build a more inclusive Somalia. 
              Your support makes our programs possible.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button variant="secondary" size="lg" className="group">
                Partner With Us
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" className="bg-transparent border-white text-white hover:bg-white hover:text-primary">
                Donate Now
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Programs;