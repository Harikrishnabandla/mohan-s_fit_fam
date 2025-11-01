import { Award, Users, Clock, Headphones } from 'lucide-react'
import { useEffect, useRef } from 'react'

const certifications = [
  { title: 'ASCA Level 1 Certification', description: 'Australian Strength & Conditioning Association' },
  { title: 'NIS Certificate', description: 'National Institute of Sports certification' },
  { title: 'Sports Coaching 6-Week Course', description: 'Advanced coaching methodologies' },
  { title: 'Elite Experience at Pullela Gopichand Academy', description: 'Training with world-class athletes' }
]

const stats = [
  { icon: Clock, value: '10+', label: 'Years' },
  { icon: Users, value: '100+', label: 'Athletes' },
  { icon: Award, value: '4', label: 'Certifications' },
  { icon: Headphones, value: '24/7', label: 'Support' }
]

const About = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && videoRef.current) {
            videoRef.current.play().catch(() => {});
          }
        });
      },
      { threshold: 0.3 }
    );
    
    if (videoRef.current) {
      observer.observe(videoRef.current);
    }
    
    return () => observer.disconnect();
  }, []);
  
  return (
    <section id="about" className="py-20 px-4 bg-card">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black text-center mb-16 text-primary">
          ABOUT US
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3" 
              alt="Training session"
              className="w-full h-96 object-cover rounded-lg"
            />
          </div>
          
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-foreground">
              Elite-Level Training with ASCA Certified Coach
            </h3>
            <p className="text-foreground/80 leading-relaxed">
              With over 10 years of experience in strength and conditioning, we provide world-class training 
              programs for all age groups - from young athletes to seniors. Our ASCA certification 
              and elite experience ensures you receive the highest quality coaching tailored to your life stage.
            </p>
            <p className="text-foreground/80 leading-relaxed">
              We specialize in fitness classes and health improvement programs that enhance your overall wellness. 
              Whether you're 15 or 75, our customized approach helps you achieve better health, increased mobility, 
              and improved quality of life through safe, effective exercise programs.
            </p>
          </div>
        </div>

        <div className="mb-16">
          <div className="max-w-md mx-auto">
            <div className="relative bg-gray-900 rounded-lg overflow-hidden">
              <video 
                ref={videoRef}
                className="w-full aspect-[9/16] object-cover"
                loop
                muted
                playsInline
                preload="metadata"
                controls
              >
                <source src="/video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16">
          {certifications.map((cert, index) => (
            <div key={index} className="bg-background p-6 rounded-lg border border-gray-800 card-hover">
              <Award className="w-8 h-8 text-primary mb-4" />
              <h4 className="font-bold mb-2 text-foreground">{cert.title}</h4>
              <p className="text-sm text-foreground/70">{cert.description}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:flex sm:flex-wrap justify-center gap-6 sm:gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <stat.icon className="w-8 h-8 text-primary mx-auto mb-2" />
              <div className="text-3xl font-black text-primary">{stat.value}</div>
              <div className="text-foreground/70">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About