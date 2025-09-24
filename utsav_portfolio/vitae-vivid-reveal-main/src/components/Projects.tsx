import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Hospital Management System",
      description: "A comprehensive healthcare management solution built with Java, Angular, MySQL, and Spring Boot. Features patient management, appointment scheduling, medical records, and staff coordination.",
      technologies: ["Java", "Spring Boot", "Angular", "MySQL", "REST API"],
      category: "Full Stack Web Application",
      highlights: ["Patient Management", "Appointment Scheduling", "Medical Records", "Staff Portal"]
    },
    {
      title: "HRMS Portal",
      description: "A web-based Human Resource Management System designed to automate and streamline HR operations including employee management, attendance tracking, leave requests, and payroll processing.",
      technologies: ["Spring Boot", "Java", "Angular", "MySQL", "REST API"],
      category: "Enterprise Application",
      highlights: ["Employee Management", "Attendance Tracking", "Leave Management", "Payroll Processing", "Role-based Access"]
    }
  ];

  return (
    <section id="projects" className="py-20 px-6 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-primary">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-8" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Here are some of the key projects I've worked on, showcasing my full-stack development skills
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={index} 
              className="bg-card-gradient border-border shadow-elegant hover:shadow-glow transition-all duration-500 hover:scale-[1.02] group"
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <Badge variant="outline" className="border-primary/30 text-primary mb-2">
                      {project.category}
                    </Badge>
                    <CardTitle className="text-2xl mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </CardTitle>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>

                {/* Key highlights */}
                <div>
                  <h4 className="font-semibold text-accent mb-2">Key Features:</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {project.highlights.map((highlight, idx) => (
                      <div key={idx} className="text-sm text-muted-foreground flex items-center">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full mr-2" />
                        {highlight}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div>
                  <h4 className="font-semibold mb-2">Technologies Used:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge 
                        key={techIndex} 
                        variant="secondary" 
                        className="bg-muted text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex gap-3 pt-4">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    disabled
                  >
                    <Github className="w-4 h-4 mr-2" />
                    View Code
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="border-accent text-accent hover:bg-accent hover:text-accent-foreground"
                    disabled
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Live Demo
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Want to see more of my work or collaborate on a project?
          </p>
          <Button 
            className="bg-primary hover:bg-primary/80 text-primary-foreground shadow-glow"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Get In Touch
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;