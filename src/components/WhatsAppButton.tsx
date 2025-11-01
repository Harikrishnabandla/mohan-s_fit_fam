import { MessageCircle } from 'lucide-react'

const WhatsAppButton = () => {
  const handleWhatsApp = () => {
    window.open('https://wa.me/917702830371?text=Hi! I\'m interested in your training programs.', '_blank')
  }

  return (
    <button
      onClick={handleWhatsApp}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 w-14 h-14 sm:w-16 sm:h-16 bg-green-500 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300 z-50 border-2 border-white"
      aria-label="Contact via WhatsApp"
    >
      <MessageCircle className="w-6 h-6 sm:w-8 sm:h-8" />
    </button>
  )
}

export default WhatsAppButton