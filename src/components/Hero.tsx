import { ChevronDown } from 'lucide-react'

const Hero = () => {
  const handleWhatsApp = () => {
    window.open('https://wa.me/917702830371?text=Hi! I\'m interested in your training programs.', '_blank')
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-card hero-gradient">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3')] bg-cover bg-center opacity-20"></div>
      
      <div className="relative z-10 text-center px-4 animate-fade-in">
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-4 hero-title leading-tight">
          MOHAN&#39;S_FIT_FAM
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl mb-6 text-foreground/80">
          START HERE
        </p>
        <p className="text-base sm:text-lg mb-8 max-w-2xl mx-auto px-4">
          Fitness for all ages - Train like an athlete, live like a champion
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 px-4">
          <button 
            onClick={handleWhatsApp}
            className="w-full sm:w-auto px-8 py-4 text-primary-foreground font-bold rounded-lg text-lg button-primary glow-hover relative z-10"
          >
            CONTACT NOW
          </button>
          <button 
            onClick={() => document.getElementById('services')?.scrollIntoView()}
            className="w-full sm:w-auto px-8 py-4 text-primary font-bold rounded-lg text-lg button-secondary relative z-10"
          >
            OUR SERVICES
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-success rounded-full animate-pulse"></div>
            <span className="text-sm font-semibold">10+ Years Experience</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-secondary rounded-full animate-pulse"></div>
            <span className="text-sm font-semibold">ASCA Certified</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-primary animate-bounce" />
      </div>
    </section>
  )
}

export default Hero