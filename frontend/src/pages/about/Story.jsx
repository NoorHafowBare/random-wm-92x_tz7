import { motion } from "framer-motion";
import { Calendar, MapPin, Users, Award } from "lucide-react";

const Story = () => {
  const milestones = [
    {
      year: "2020",
      title: "The Vision Begins",
      description: "Founded by environmental engineers who witnessed the waste crisis across African cities",
      icon: <MapPin className="w-6 h-6" />
    },
    {
      year: "2021",
      title: "First Pilot Program",
      description: "Launched our first smart waste collection pilot in Lagos, Nigeria",
      icon: <Users className="w-6 h-6" />
    },
    {
      year: "2022",
      title: "Technology Integration",
      description: "Developed our proprietary tracking and optimization platform",
      icon: <Award className="w-6 h-6" />
    },
    {
      year: "2023",
      title: "Regional Expansion",
      description: "Extended services to 5 major African cities with over 10,000 users",
      icon: <Calendar className="w-6 h-6" />
    },
    {
      year: "2024",
      title: "Sustainable Impact",
      description: "Achieved carbon neutrality and diverted 50,000 tons of waste from landfills",
      icon: <Award className="w-6 h-6" />
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Hero Section */}
      <div className="relative h-[60vh] bg-[url('/lovable-uploads/story.jpg')] bg-cover bg-center flex items-center justify-center">
        <div className="absolute inset-0 bg-black/50"></div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative text-center text-white px-4"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Story</h1>
          <p className="text-xl md:text-2xl font-light max-w-3xl mx-auto">
            From Idea to Impact: Building Africa's Smart Waste Future
          </p>
        </motion.div>
      </div>

      {/* Story Content */}
      <div className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-12 shadow-[var(--shadow-large)] mb-16"
          >
            <h2 className="text-3xl font-bold text-foreground mb-8">How It All Started</h2>
            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p className="mb-6">
                RecycleSmart was born from a simple observation: Africa's cities were drowning in waste, 
                but the solutions being offered were outdated and inefficient. Our founders, a team of 
                environmental engineers and technology enthusiasts, saw an opportunity to revolutionize 
                waste management using smart technology.
              </p>
              <p className="mb-6">
                Walking through the streets of Lagos in 2020, they witnessed overflowing dumps, 
                irregular collection schedules, and communities struggling with waste-related health 
                issues. They knew there had to be a better way – a smarter way.
              </p>
              <p>
                That's when RecycleSmart was conceived: a platform that would bring efficiency, 
                transparency, and environmental responsibility to waste management across Africa.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Timeline */}
      <div className="bg-muted/30 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-4">Our Journey</h2>
            <p className="text-xl text-muted-foreground">
              Key milestones in our mission to transform waste management
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-recycle-green"></div>

            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative flex items-center mb-12 ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}
              >
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                  <div className="bg-white rounded-xl p-6 shadow-[var(--shadow-medium)]">
                    <div className="flex items-center mb-3">
                      <div className="text-recycle-green mr-3">
                        {milestone.icon}
                      </div>
                      <span className="text-2xl font-bold text-recycle-green">
                        {milestone.year}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {milestone.description}
                    </p>
                  </div>
                </div>

                {/* Timeline dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-recycle-green rounded-full border-4 border-white shadow-lg"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Story;