
import {
  Mail,
  Phone,
  CalendarDays,
  UtensilsCrossed,
  MapPin,
  ArrowRight,
} from "lucide-react";

const contactItems = [
  {
    icon: Mail,
    title: "Email Us",
    description: "Send us your questions and enquiries.",
    value: "Contact us by email",
  },
  {
    icon: Phone,
    title: "Call Us",
    description: "Talk to our team for assistance.",
    value: "Get in touch with our team",
  },
  {
    icon: CalendarDays,
    title: "Book a Table",
    description: "Reserve your dining experience.",
    value: "Plan your next visit",
  },
  {
    icon: UtensilsCrossed,
    title: "Catering Inquiries",
    description: "Make your next event memorable.",
    value: "Ask about catering",
  },
];

export default function ContactDetails() {
  return (
    <section className="overflow-hidden bg-[#FFF8EA] px-4 py-12 sm:px-6 sm:py-16 md:px-8 lg:px-14 lg:py-20">

      <div className="mx-auto grid w-full max-w-[1250px] grid-cols-1 items-start gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-12 xl:gap-16">

        {/* LEFT - Contact Information */}
        <div className="flex min-w-0 flex-col">

          <p className="font-nav text-[10px] font-bold uppercase tracking-[3px] text-[#A13D12] sm:text-xs">
            Get in Touch
          </p>

          <h2 className="mt-3 font-hero text-3xl font-semibold leading-tight text-[#062B18] sm:text-4xl md:text-5xl">
            We'd Love to
            <span className="block italic text-[#A13D12]">
              Hear From You.
            </span>
          </h2>

          <p className="mt-4 max-w-lg font-nav text-sm leading-7 text-[#062B18]/70 sm:mt-5 sm:text-base">
            Whether you have a question about our menu, want to
            reserve a table, or are planning an event, our team
            is here to help.
          </p>

          {/* Contact Items */}
          <div className="mt-7 space-y-6 sm:mt-8 sm:space-y-7">

            {contactItems.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3 sm:gap-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#A13D12] text-[#FFF3DC] sm:h-12 sm:w-12">
                    <Icon size={20} strokeWidth={1.7} />
                  </div>

                  <div className="min-w-0 flex-1 pt-0.5">
                    <h3 className="font-hero text-base font-semibold text-[#062B18] sm:text-lg">
                      {item.title}
                    </h3>

                    <p className="mt-1 font-nav text-xs leading-6 text-[#062B18]/65 sm:text-sm">
                      {item.description}
                    </p>

                    <p className="mt-1 font-nav text-xs font-semibold leading-5 text-[#A13D12] sm:text-sm">
                      {item.value}
                    </p>
                  </div>
                </div>
              );
            })}

          </div>

          {/* Location */}
          <div className="mt-8 flex items-start gap-3 border-t border-[#062B18]/15 pt-6 sm:mt-9">

            <MapPin
              size={20}
              className="mt-1 shrink-0 text-[#A13D12]"
            />

            <div>
              <h3 className="font-hero text-lg font-semibold text-[#062B18]">
                Visit Swach Ahaar
              </h3>

              <p className="mt-1 font-nav text-sm leading-6 text-[#062B18]/70">
                Frisco, Texas, USA
              </p>
            </div>

          </div>

        </div>

        {/* RIGHT - Contact Form */}
        <div className="h-fit min-w-0 border border-[#E8DCC5] bg-[#F8F0DF] p-5 shadow-[0_12px_40px_rgba(48,35,15,0.06)] sm:p-7 md:p-9 lg:p-8 xl:p-10">

          <p className="font-nav text-[10px] font-bold uppercase tracking-[3px] text-[#A13D12]">
            Send an Enquiry
          </p>

          <h2 className="mt-3 font-hero text-2xl font-semibold text-[#062B18] sm:text-3xl md:text-4xl">
            Send a Message
          </h2>

          <p className="mt-3 font-nav text-sm leading-6 text-[#062B18]/65">
            Fill out the form below and let us know how we can help.
          </p>

          <form
            className="mt-6 space-y-5 sm:mt-7"
            onSubmit={(e) => e.preventDefault()}
          >

            {/* Name */}
            <div>
              <label
                htmlFor="contact-name"
                className="mb-2 block font-nav text-xs font-bold text-[#062B18]"
              >
                Your Name
              </label>

              <input
                id="contact-name"
                type="text"
                placeholder="Enter your name"
                required
                className="min-h-12 w-full min-w-0 border border-[#DCCFB9] bg-[#FFFCF5] px-4 py-3 font-nav text-sm text-[#062B18] outline-none transition focus:border-[#A13D12] focus:ring-1 focus:ring-[#A13D12]/20"
              />
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="contact-email"
                className="mb-2 block font-nav text-xs font-bold text-[#062B18]"
              >
                Your Email
              </label>

              <input
                id="contact-email"
                type="email"
                placeholder="Enter your email"
                required
                className="min-h-12 w-full min-w-0 border border-[#DCCFB9] bg-[#FFFCF5] px-4 py-3 font-nav text-sm text-[#062B18] outline-none transition focus:border-[#A13D12] focus:ring-1 focus:ring-[#A13D12]/20"
              />
            </div>

            {/* Phone */}
            <div>
              <label
                htmlFor="contact-phone"
                className="mb-2 block font-nav text-xs font-bold text-[#062B18]"
              >
                Phone Number
              </label>

              <input
                id="contact-phone"
                type="tel"
                placeholder="Enter your phone number"
                className="min-h-12 w-full min-w-0 border border-[#DCCFB9] bg-[#FFFCF5] px-4 py-3 font-nav text-sm text-[#062B18] outline-none transition focus:border-[#A13D12] focus:ring-1 focus:ring-[#A13D12]/20"
              />
            </div>

            {/* Subject */}
            <div>
              <label
                htmlFor="contact-subject"
                className="mb-2 block font-nav text-xs font-bold text-[#062B18]"
              >
                Subject
              </label>

              <select
                id="contact-subject"
                required
                defaultValue=""
                className="min-h-12 w-full min-w-0 border border-[#DCCFB9] bg-[#FFFCF5] px-4 py-3 font-nav text-sm text-[#062B18] outline-none transition focus:border-[#A13D12] focus:ring-1 focus:ring-[#A13D12]/20"
              >
                <option value="" disabled>
                  Select an enquiry
                </option>
                <option value="General Enquiry">General Enquiry</option>
                <option value="Table Reservation">Table Reservation</option>
                <option value="Catering">Catering</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block font-nav text-xs font-bold text-[#062B18]"
              >
                Your Message
              </label>

              <textarea
                id="contact-message"
                rows={5}
                placeholder="Write your message here..."
                required
                className="min-h-[130px] w-full min-w-0 resize-y border border-[#DCCFB9] bg-[#FFFCF5] px-4 py-3 font-nav text-sm text-[#062B18] outline-none transition focus:border-[#A13D12] focus:ring-1 focus:ring-[#A13D12]/20"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="group inline-flex min-h-12 w-full items-center justify-center gap-3 bg-[#A13D12] px-7 py-3.5 font-nav text-sm font-bold text-white transition duration-300 hover:bg-[#C65319] sm:w-auto"
            >
              Send Message

              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}
