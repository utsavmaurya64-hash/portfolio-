import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Calendar } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      role: "Java Full Stack Developer Intern",
      company: "CRIS (Centre for Railway Information Systems)",
      period: "2024",
      type: "Internship",
      description: "Worked on developing and integrating backend services with frontend modules using Java, Spring Boot, Angular, and MySQL. Gained hands-on experience in enterprise-level application development.",
      technologies: ["Java", "Spring Boot", "Angular", "MySQL"],
      achievements: [
        "Developed backend services with Spring Boot",
        "Integrated frontend modules with backend APIs",
        "Worked with enterprise-level database systems",
        "Collaborated with cross-functional teams"
      ]
    },
    {
      role: "Web Development Intern",
      company: "Motion Cut",
      period: "2024",
      type: "Internship",
      description: "Contributed to building responsive web applications using HTML, CSS, JavaScript, and PHP. Enhanced UI/UX design and improved application performance.",
      technologies: ["HTML", "CSS", "JavaScript", "PHP"],
      achievements: [
        "Built responsive web applications",
        "Enhanced UI/UX design and user experience",
        "Improved application performance and optimization",
        "Implemented modern web development practices"
      ]
    }
  ];

  const certifications = [
    {
      title: "Java and Web Development Certification",
      issuer: "GeeksforGeeks",
      description: "Comprehensive certification demonstrating proficiency in full stack development, including object-oriented programming, REST API design, front-end development with Angular, and hands-on implementation of real-world projects."
    }
  ];

  const achievements = [
    "🏆 2nd Rank in Coding Competition at Babu Banarasi Das Engineering College",
    "✅ Successfully delivered multiple academic and internship projects within deadlines",
    "🤝 Demonstrated strong problem-solving and teamwork abilities"
  ];

  return (
    <section id="experience" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Experience & <span className="text-primary">Achievements</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-8" />
        </div>

        {/* Experience Timeline */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold mb-8 text-center">
            Professional <span className="text-accent">Experience</span>
          </h3>
          
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Card key={index} className="bg-card-gradient border-border shadow-elegant hover:shadow-glow transition-all duration-300">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <CardTitle className="text-xl text-primary mb-2">{exp.role}</CardTitle>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Building2 className="w-4 h-4" />
                        <span className="font-medium">{exp.company}</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <Badge variant="outline" className="border-accent/30 text-accent">
                        {exp.type}
                      </Badge>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        {exp.period}
                      </div>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  <p className="text-muted-foreground leading-relaxed">
                    {exp.description}
                  </p>

                  <div>
                    <h4 className="font-semibold text-accent mb-3">Key Achievements:</h4>
                    <div className="grid gap-2">
                      {exp.achievements.map((achievement, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                          <span className="text-muted-foreground text-sm">{achievement}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Technologies:</h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <Badge 
                          key={techIndex} 
                          variant="secondary" 
                          className="bg-muted text-foreground"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold mb-8 text-center">
            <span className="text-primary">Certifications</span>
          </h3>
          
          <div className="grid gap-6">
            {certifications.map((cert, index) => (
              <Card key={index} className="bg-card-gradient border-border shadow-elegant">
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1">
                      <h4 className="text-xl font-semibold text-primary mb-2">{cert.title}</h4>
                      <p className="text-accent font-medium mb-3">Issued by {cert.issuer}</p>
                      <p className="text-muted-foreground leading-relaxed">{cert.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div>
          <h3 className="text-2xl font-semibold mb-8 text-center">
            Key <span className="text-accent">Achievements</span>
          </h3>
          
          <Card className="bg-card-gradient border-border shadow-elegant">
            <CardContent className="p-8">
              <div className="grid gap-4">
                {achievements.map((achievement, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 rounded-lg bg-muted/30">
                    <span className="text-2xl">{achievement.split(' ')[0]}</span>
                    <span className="text-muted-foreground">{achievement.substring(achievement.indexOf(' ') + 1)}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Experience;