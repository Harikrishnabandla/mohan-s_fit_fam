import { Dumbbell, Heart, Target, Zap, User, Move, Users, Timer, TrendingUp, FileText, Activity } from 'lucide-react'

const services = [
  { icon: Dumbbell, title: 'Strength & Conditioning Programs', description: 'Build power and endurance with structured training' },
  { icon: Heart, title: 'Endurance Training', description: 'Improve cardiovascular fitness and stamina' },
  { icon: Target, title: 'Resistance Training', description: 'Progressive overload for muscle development' },
  { icon: Zap, title: 'Cardio Exercises', description: 'High-intensity cardiovascular workouts' },
  { icon: User, title: 'Personal Training', description: 'One-on-one coaching tailored to your goals' },
  { icon: Move, title: 'Core & Flexibility Classes', description: 'Strengthen core and improve mobility' },
  { icon: Users, title: 'Fitness Classes for All Ages', description: 'Group fitness programs designed for every age group' },
  { icon: Timer, title: 'HIIT', description: 'High-Intensity Interval Training for maximum results' },
  { icon: TrendingUp, title: 'Weight Loss/Gain Coaching', description: 'Achieve your ideal body composition' },
  { icon: FileText, title: 'Customized Workout Plans', description: 'Personalized programs for your lifestyle' },
  { icon: Activity, title: 'Health Improvement Programs', description: 'Exercise programs to enhance overall health and wellness' }
]

const Services = () => {
  return (
    <section id="services" className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black text-center mb-16 text-primary">
          OUR SERVICES
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-card p-6 sm:p-8 rounded-lg border border-gray-800 card-hover transition-all duration-300 min-h-[200px] flex flex-col"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-warning rounded-lg flex items-center justify-center mb-4 icon-hover transition-all duration-300">
                <service.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">
                {service.title}
              </h3>
              <p className="text-foreground/70">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services