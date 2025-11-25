import { motion } from "framer-motion";
import { BarChart3, FileText, TrendingUp, Leaf, Award, Shield, Calendar, Download, Eye, Users, Globe, CheckCircle, PieChart, LineChart, Activity } from "lucide-react";
import VideoBackground from "../../components/ui/VideoBackground";

const Reports = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Hero Section */}
      <div className="relative h-[80vh] overflow-hidden flex items-center justify-center">
        <VideoBackground
          videoSrc="/lovable-uploads/video-banner.mp4"
          fallbackImage="/lovable-uploads/hero5.jpg"
          overlay={true}
          overlayOpacity={0.6}
          controls={false}
          autoPlay={true}
          loop={true}
          muted={true}
          className="absolute inset-0"
        />
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative text-center text-white px-4 max-w-6xl mx-auto"
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6"
          >
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-white via-white to-white/80 bg-clip-text text-transparent">
              Smart Analytics
            </h1>
            <div className="text-2xl md:text-3xl font-light text-white/90 mb-8">
              Transform Data into Environmental Impact
            </div>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl font-light max-w-4xl mx-auto mb-12 text-white/80 leading-relaxed"
          >
            Comprehensive reporting platform that turns your waste management data into actionable insights, 
            compliance documentation, and environmental impact measurements
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <button className="bg-card text-recycle-green px-8 py-4 rounded-full font-semibold text-lg hover:bg-card/90 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 border border-border">
              View Demo Report
            </button>
            <button className="border-2 border-primary-foreground/50 text-primary-foreground px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary-foreground/10 transition-all duration-300 backdrop-blur-sm">
              Schedule Demo
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Key Statistics */}
      <div className="bg-card py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: "99.2%", label: "Report Accuracy", icon: <CheckCircle className="w-6 h-6" /> },
              { number: "50K+", label: "Reports Generated", icon: <FileText className="w-6 h-6" /> },
              { number: "24/7", label: "Real-time Updates", icon: <Activity className="w-6 h-6" /> },
              { number: "15+", label: "Report Types", icon: <PieChart className="w-6 h-6" /> }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-recycle-green mb-2 flex justify-center">
                  {stat.icon}
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-foreground mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Report Features */}
      <div className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-bold text-foreground mb-6">Comprehensive Reporting Suite</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Advanced analytics and reporting tools designed to transform your waste management data 
              into actionable insights and regulatory compliance documentation
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: <BarChart3 className="w-10 h-10" />,
                title: "Advanced Analytics",
                description: "Deep dive into waste patterns, seasonal trends, and operational efficiency metrics with interactive charts and graphs",
                features: ["Real-time data visualization", "Predictive analytics", "Custom date ranges", "Export capabilities"]
              },
              {
                icon: <Leaf className="w-10 h-10" />,
                title: "Environmental Impact",
                description: "Comprehensive carbon footprint analysis and sustainability metrics to track your environmental contribution",
                features: ["CO₂ emissions tracking", "Water savings calculation", "Energy impact analysis", "Biodiversity metrics"]
              },
              {
                icon: <Shield className="w-10 h-10" />,
                title: "Compliance & Audit",
                description: "Automated compliance reporting for environmental regulations and audit-ready documentation",
                features: ["Regulatory compliance", "Audit trail reports", "Chain of custody", "Certification support"]
              },
              {
                icon: <TrendingUp className="w-10 h-10" />,
                title: "Performance Tracking",
                description: "Monitor KPIs, set sustainability goals, and track progress with comprehensive performance metrics",
                features: ["Goal setting & tracking", "Benchmark comparison", "ROI calculations", "Performance alerts"]
              },
              {
                icon: <Globe className="w-10 h-10" />,
                title: "Multi-Location Reporting",
                description: "Centralized reporting for multiple facilities with location-specific insights and consolidated views",
                features: ["Cross-location analysis", "Regional comparisons", "Centralized dashboard", "Location hierarchy"]
              },
              {
                icon: <Users className="w-10 h-10" />,
                title: "Stakeholder Reports",
                description: "Customizable reports for different stakeholders including executives, sustainability teams, and regulators",
                features: ["Role-based access", "Custom templates", "Automated distribution", "White-label options"]
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card rounded-3xl p-8 shadow-[var(--shadow-large)] hover:shadow-[var(--shadow-extra-large)] transition-all duration-500 group hover:-translate-y-2 border border-border"
              >
                <div className="text-recycle-green mb-6 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {feature.description}
                </p>
                <ul className="space-y-2">
                  {feature.features.map((item, i) => (
                    <li key={i} className="flex items-center text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-recycle-green mr-2 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Dashboard Preview */}
      <div className="bg-gradient-to-br from-muted/30 via-background to-muted/20 py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold text-foreground mb-6">Live Dashboard Preview</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              See how our advanced analytics platform transforms your data into actionable insights
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Column - Features */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="bg-card rounded-3xl p-8 shadow-[var(--shadow-large)] border border-border">
                <h3 className="text-3xl font-bold text-foreground mb-6">
                  Real-Time Analytics
                </h3>
                <div className="space-y-6">
                  {[
                    {
                      title: "Waste Stream Analysis",
                      value: "2,847 kg",
                      change: "+12%",
                      description: "Total waste processed this month",
                      icon: <BarChart3 className="w-5 h-5" />
                    },
                    {
                      title: "Carbon Impact",
                      value: "1.2 tonnes",
                      change: "+24%",
                      description: "CO₂ emissions prevented",
                      icon: <Leaf className="w-5 h-5" />
                    },
                    {
                      title: "Diversion Rate",
                      value: "94.2%",
                      change: "+3%",
                      description: "Waste diverted from landfills",
                      icon: <TrendingUp className="w-5 h-5" />
                    },
                    {
                      title: "Cost Savings",
                      value: "$8,420",
                      change: "+18%",
                      description: "Monthly operational savings",
                      icon: <Award className="w-5 h-5" />
                    }
                  ].map((metric, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center justify-between p-4 bg-muted/30 rounded-xl hover:bg-muted/50 transition-colors duration-300"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="text-recycle-green">
                          {metric.icon}
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground">{metric.title}</h4>
                          <p className="text-sm text-muted-foreground">{metric.description}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-foreground">{metric.value}</div>
                        <div className="text-sm text-recycle-green font-medium">{metric.change}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="bg-card rounded-3xl p-8 shadow-[var(--shadow-large)] border border-border">
                <h4 className="text-xl font-bold text-foreground mb-4">Key Benefits</h4>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    "Real-time monitoring",
                    "Automated reports",
                    "Compliance tracking",
                    "Cost optimization",
                    "Carbon footprinting",
                    "Predictive analytics"
                  ].map((benefit, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center space-x-2 text-sm"
                    >
                      <CheckCircle className="w-4 h-4 text-recycle-green flex-shrink-0" />
                      <span className="text-muted-foreground">{benefit}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Column - Dashboard */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 shadow-[var(--shadow-extra-large)]"
            >
              <div className="flex items-center justify-between mb-6">
                <h4 className="text-2xl font-bold text-foreground">Environmental Dashboard</h4>
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm text-muted-foreground">Live</span>
                </div>
              </div>
              
              {/* Waste Composition Chart */}
              <div className="mb-8">
                <h5 className="font-semibold text-foreground mb-4">Waste Composition</h5>
                <div className="space-y-3">
                  {[
                    { type: "Organic", percentage: 45, color: "bg-recycle-green", amount: "1,280 kg" },
                    { type: "Recyclables", percentage: 35, color: "bg-recycle-goldfish", amount: "996 kg" },
                    { type: "Paper & Cardboard", percentage: 15, color: "bg-blue-500", amount: "427 kg" },
                    { type: "Other", percentage: 5, color: "bg-gray-400", amount: "142 kg" }
                  ].map((item, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center text-sm">
                        <span className="font-medium">{item.type}</span>
                        <div className="flex space-x-2">
                          <span className="text-muted-foreground">{item.amount}</span>
                          <span className="font-medium">{item.percentage}%</span>
                        </div>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.percentage}%` }}
                          transition={{ duration: 1.2, delay: index * 0.2 }}
                          className={`${item.color} h-2 rounded-full`}
                        ></motion.div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Monthly Trend */}
              <div className="mb-8">
                <h5 className="font-semibold text-foreground mb-4">Monthly Trend</h5>
                <div className="h-32 flex items-end justify-between space-x-2">
                  {[40, 65, 55, 80, 70, 85, 75, 90].map((height, index) => (
                    <motion.div
                      key={index}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${height}%` }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className="bg-gradient-to-t from-recycle-green to-recycle-light-green rounded-t-sm flex-1"
                    ></motion.div>
                  ))}
                </div>
                <div className="flex justify-between text-xs text-muted-foreground mt-2">
                  {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'].map(month => (
                    <span key={month}>{month}</span>
                  ))}
                </div>
              </div>

              {/* Impact Summary */}
              <div className="bg-gradient-to-r from-recycle-light-green to-recycle-light-green/50 rounded-2xl p-6">
                <h5 className="font-semibold text-recycle-green mb-3">This Month's Impact</h5>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-2xl font-bold text-recycle-green">1.2T</div>
                    <div className="text-muted-foreground">CO₂ Prevented</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-recycle-green">94%</div>
                    <div className="text-muted-foreground">Diversion Rate</div>
                  </div>
                </div>
                <div className="mt-4 text-xs text-muted-foreground">
                  Equivalent to planting 54 trees or powering 2 homes for a month
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="bg-white py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold text-foreground mb-6">Why Choose Our Reporting Platform</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Transform your waste management strategy with data-driven insights and comprehensive analytics
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Calendar className="w-12 h-12" />,
                title: "Save 40+ Hours Monthly",
                description: "Automated reporting eliminates manual data collection and report generation, freeing up your team for strategic initiatives",
                stats: "40+ hours saved per month"
              },
              {
                icon: <Shield className="w-12 h-12" />,
                title: "100% Compliance Ready",
                description: "Always audit-ready with comprehensive documentation and regulatory compliance tracking built into every report",
                stats: "Zero compliance violations"
              },
              {
                icon: <TrendingUp className="w-12 h-12" />,
                title: "25% Cost Reduction",
                description: "Identify optimization opportunities and track cost savings through intelligent waste stream analysis and recommendations",
                stats: "Average 25% cost savings"
              },
              {
                icon: <Leaf className="w-12 h-12" />,
                title: "Measurable Impact",
                description: "Quantify your environmental contribution with precise carbon footprint calculations and sustainability metrics",
                stats: "Track every kg of CO₂ saved"
              },
              {
                icon: <Eye className="w-12 h-12" />,
                title: "Real-Time Visibility",
                description: "Monitor operations as they happen with live dashboards and instant alerts for any deviations or opportunities",
                stats: "24/7 monitoring coverage"
              },
              {
                icon: <Download className="w-12 h-12" />,
                title: "Instant Export",
                description: "Generate professional reports in multiple formats (PDF, Excel, CSV) with one-click export for stakeholders",
                stats: "15+ export formats"
              }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group p-8 rounded-3xl border border-muted hover:border-recycle-green/30 transition-all duration-500 hover:shadow-[var(--shadow-large)] hover:-translate-y-2"
              >
                <div className="text-recycle-green mb-6 group-hover:scale-110 transition-transform duration-300">
                  {benefit.icon}
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {benefit.description}
                </p>
                <div className="text-sm font-semibold text-recycle-green bg-recycle-light-green/20 px-3 py-1 rounded-full inline-block">
                  {benefit.stats}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="bg-gradient-to-br from-muted/50 to-background py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold text-foreground mb-6">Success Stories</h2>
            <p className="text-xl text-muted-foreground">
              See how organizations are transforming their waste management with our reporting platform
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                quote: "The reporting platform has revolutionized how we track our sustainability goals. We've reduced waste by 35% and our compliance reporting now takes minutes instead of days.",
                author: "Sarah Chen",
                role: "Sustainability Director",
                company: "EcoTech Manufacturing",
                impact: "35% waste reduction",
                avatar: "S"
              },
              {
                quote: "Real-time analytics helped us identify $50K in annual savings. The automated compliance reports have made our audits seamless and stress-free.",
                author: "Michael Rodriguez",
                role: "Operations Manager", 
                company: "GreenBuild Construction",
                impact: "$50K annual savings",
                avatar: "M"
              },
              {
                quote: "The carbon footprint tracking has been instrumental in achieving our net-zero goals. The detailed analytics provide insights we never had before.",
                author: "Dr. Emily Watson",
                role: "Environmental Manager",
                company: "BioPharm Solutions",
                impact: "Net-zero achieved",
                avatar: "E"
              },
              {
                quote: "Multi-location reporting has given us unprecedented visibility across all our facilities. We can now benchmark performance and share best practices effectively.",
                author: "James Park",
                role: "Regional Director",
                company: "RetailChain Corp",
                impact: "20 locations optimized",
                avatar: "J"
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl p-8 shadow-[var(--shadow-large)] hover:shadow-[var(--shadow-extra-large)] transition-all duration-300"
              >
                <div className="mb-6">
                  <div className="text-recycle-green text-4xl mb-4">"</div>
                  <p className="text-muted-foreground text-lg leading-relaxed italic">
                    {testimonial.quote}
                  </p>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-recycle-green rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg">
                    {testimonial.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-foreground">{testimonial.author}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    <div className="text-sm font-medium text-recycle-green">{testimonial.company}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-recycle-green bg-recycle-light-green/20 px-3 py-1 rounded-full">
                      {testimonial.impact}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Report Types Showcase */}
      <div className="bg-white py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold text-foreground mb-6">Complete Report Library</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Access over 15 specialized report types designed for different stakeholders and use cases
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Executive Summary", frequency: "Monthly", description: "High-level overview for leadership" },
              { name: "Compliance Audit", frequency: "Quarterly", description: "Regulatory compliance documentation" },
              { name: "Carbon Footprint", frequency: "Ongoing", description: "Environmental impact analysis" },
              { name: "Cost Analysis", frequency: "Monthly", description: "Financial performance tracking" },
              { name: "Waste Stream", frequency: "Weekly", description: "Detailed waste composition data" },
              { name: "Performance KPIs", frequency: "Real-time", description: "Key performance indicators" },
              { name: "Sustainability Goals", frequency: "Quarterly", description: "Progress against targets" },
              { name: "Vendor Performance", frequency: "Monthly", description: "Service provider evaluation" },
              { name: "Location Comparison", frequency: "Monthly", description: "Multi-site benchmarking" }
            ].map((report, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 border border-muted rounded-2xl hover:border-recycle-green/30 transition-all duration-300 hover:shadow-md group"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-semibold text-foreground group-hover:text-recycle-green transition-colors">
                    {report.name}
                  </h3>
                  <FileText className="w-5 h-5 text-recycle-green" />
                </div>
                <p className="text-sm text-muted-foreground mb-2">{report.description}</p>
                <div className="text-xs text-recycle-green font-medium bg-recycle-light-green/20 px-2 py-1 rounded-md inline-block">
                  {report.frequency}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-recycle-green to-recycle-dark-green py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 bg-card rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-card rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-8">
              Ready to Transform Your Reporting?
            </h2>
            <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
              Join hundreds of organizations already using our platform to drive sustainability, 
              ensure compliance, and optimize costs through intelligent reporting
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-recycle-green px-10 py-4 rounded-full font-bold text-lg hover:bg-white/90 transition-all duration-300 shadow-xl hover:shadow-2xl"
              >
                Start Free Trial
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white/50 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
              >
                Schedule Demo
              </motion.button>
            </div>
            
            <div className="mt-12 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-white">14 Days</div>
                <div className="text-white/80">Free Trial</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">No Setup</div>
                <div className="text-white/80">Fees</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">24/7</div>
                <div className="text-white/80">Support</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Reports;