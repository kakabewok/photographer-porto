export const metadata = {
  title: "Contact | Studio",
  description: "Get in touch for projects, collaborations, or general inquiries.",
};

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24 container mx-auto px-6 md:px-12 max-w-4xl">
      <div className="text-center mb-16 md:mb-24 animate-fade-in-up">
        <h1 className="text-5xl md:text-7xl font-serif tracking-tight mb-6">
          Let's talk.
        </h1>
        <p className="text-lg opacity-60 max-w-2xl mx-auto">
          Available for freelance opportunities. Please allow 1-2 business days for a response.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-12 md:gap-8 animate-fade-in-up animation-delay-200">
        <div className="md:col-span-2 space-y-8">
          <div>
            <h3 className="text-sm uppercase tracking-widest opacity-60 mb-2">Email</h3>
            <a href="mailto:hello@studio.com" className="font-serif text-2xl hover:opacity-70 transition-opacity">
              hello@studio.com
            </a>
          </div>
          <div>
            <h3 className="text-sm uppercase tracking-widest opacity-60 mb-2">Phone</h3>
            <a href="tel:+1234567890" className="font-serif text-2xl hover:opacity-70 transition-opacity">
              +1 (234) 567-890
            </a>
          </div>
          <div>
            <h3 className="text-sm uppercase tracking-widest opacity-60 mb-2">Social</h3>
            <div className="flex flex-col gap-2">
              <a href="#" className="font-serif text-xl hover:opacity-70 transition-opacity">Instagram</a>
              <a href="#" className="font-serif text-xl hover:opacity-70 transition-opacity">Twitter</a>
              <a href="#" className="font-serif text-xl hover:opacity-70 transition-opacity">Behance</a>
            </div>
          </div>
        </div>

        <div className="md:col-span-3">
          <form className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm uppercase tracking-widest opacity-80 block">Name</label>
              <input 
                type="text" 
                id="name"
                className="w-full bg-transparent border-b border-accent py-3 px-0 focus:outline-none focus:border-foreground transition-colors font-light"
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm uppercase tracking-widest opacity-80 block">Email</label>
              <input 
                type="email" 
                id="email"
                className="w-full bg-transparent border-b border-accent py-3 px-0 focus:outline-none focus:border-foreground transition-colors font-light"
                placeholder="john@example.com"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm uppercase tracking-widest opacity-80 block">Message</label>
              <textarea 
                id="message"
                rows={4}
                className="w-full bg-transparent border-b border-accent py-3 px-0 focus:outline-none focus:border-foreground transition-colors font-light resize-none"
                placeholder="Tell me about your project..."
              />
            </div>
            <button 
              type="button"
              className="mt-8 bg-foreground text-background px-8 py-4 text-sm uppercase tracking-widest hover:bg-opacity-90 transition-all w-full md:w-auto"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
