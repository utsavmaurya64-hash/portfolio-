import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const About = () => {
  const skills = [
    { category: "Frontend", technologies: ["HTML", "CSS", "JavaScript", "Angular"] },
    { category: "Backend", technologies: ["Java", "Spring Boot", "REST API", ".NET", "PHP"] },
    { category: "Database", technologies: ["MySQL", "SQL"] },
    { category: "Other", technologies: ["Kotlin", "WordPress"] },
  ];

  return (
    <section id="about" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-primary">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-8" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* About content */}
          <div className="space-y-6">
            <Card className="bg-card-gradient border-border shadow-elegant">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-4 text-primary">Career Objective</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Aspiring Full Stack Developer with strong expertise in Java, Spring Boot, Angular, and MySQL. 
                  Proficient in both front-end and back-end development with hands-on project experience. 
                  Quick learner with problem-solving skills, eager to contribute to dynamic teams and grow 
                  in a forward-looking organization.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card-gradient border-border shadow-elegant">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-4 text-accent">Education</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">B.Tech (Pursuing)</span>
                    <Badge variant="secondary">Current</Badge>
                  </div>
                  <p className="text-muted-foreground">Babu Banarasi Das Engineering College</p>
                  
                  <div className="pt-4 border-t border-border">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium">12th:</span>
                        <p className="text-muted-foreground">Uttar Pradesh Board, 2022</p>
                      </div>
                      <div>
                        <span className="font-medium">10th:</span>
                        <p className="text-muted-foreground">CBSE Board, 2019</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Skills */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-center lg:text-left">
              Technical <span className="text-accent">Skills</span>
            </h3>
            
            <div className="space-y-4">
              {skills.map((skillGroup, index) => (
                <Card key={index} className="bg-card-gradient border-border shadow-elegant hover:shadow-glow transition-all duration-300">
                  <CardContent className="p-6">
                    <h4 className="font-semibold text-primary mb-3">{skillGroup.category}</h4>
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.technologies.map((tech, techIndex) => (
                        <Badge 
                          key={techIndex} 
                          variant="outline" 
                          className="border-accent/30 text-accent hover:bg-accent/10 transition-colors"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;