import { Phone, MessageCircle } from 'lucide-react'

const Contact = () => {
  const handleWhatsApp = () => {
    window.open('https://wa.me/917702830371?text=Hi! I\'m interested in your training programs.', '_blank')
  }

  return (
    <section id="contact" className="py-20 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black text-center mb-16 text-primary">
          CONTACT NOW
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12">
          <div className="bg-card p-8 rounded-lg border border-gray-800 card-hover cursor-pointer" onClick={() => window.open('tel:+917702830371', '_self')}>
            <Phone className="w-12 h-12 text-secondary mb-4" />
            <h3 className="text-xl font-bold mb-2 text-foreground">Phone</h3>
            <p className="text-foreground/80">+91 7702830371</p>
          </div>
          
          <div className="bg-card p-8 rounded-lg border border-gray-800 card-hover cursor-pointer" onClick={() => window.open('https://maps.google.com/?q=Gachibowli,+Hitechcity,+Hyderabad', '_blank')}>
            <svg className="w-12 h-12 text-success mb-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
            <h3 className="text-xl font-bold mb-2 text-foreground">Location</h3>
            <p className="text-foreground/80">Gachibowli, Hitechcity, Hyderabad</p>
          </div>

          <div className="bg-card p-8 rounded-lg border border-gray-800 card-hover cursor-pointer" onClick={() => window.open('https://www.instagram.com/_mohan_s_fit_fam?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==', '_blank')}>
            <svg className="w-12 h-12 mb-4" viewBox="0 0 24 24">
              <defs>
                <linearGradient id="instagram-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f09433" />
                  <stop offset="25%" stopColor="#e6683c" />
                  <stop offset="50%" stopColor="#dc2743" />
                  <stop offset="75%" stopColor="#cc2366" />
                  <stop offset="100%" stopColor="#bc1888" />
                </linearGradient>
              </defs>
              <path fill="url(#instagram-gradient)" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            <h3 className="text-xl font-bold mb-2 text-foreground">Instagram</h3>
            <p className="text-foreground/80">@mohan_s_fit_fam</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-primary/5 to-accent/10 p-8 rounded-lg border border-primary/20 text-center card-hover">
          <MessageCircle className="w-16 h-16 text-accent mx-auto mb-6" />
          <h3 className="text-2xl font-bold mb-4 text-foreground">
            Ready to Start Your Journey?
          </h3>
          <p className="text-foreground/80 mb-8 max-w-2xl mx-auto">
            Get in touch with us today and start your fitness journey, regardless of your age or fitness level. 
            We'll create a personalized program to improve your health and achieve your goals.
          </p>
          <button 
            onClick={handleWhatsApp}
            className="w-full sm:w-auto px-8 sm:px-12 py-4 text-primary-foreground font-bold rounded-lg text-lg button-primary glow-hover relative z-10"
          >
            START TRAINING TODAY
          </button>
        </div>
      </div>
    </section>
  )
}

export default Contact