export default function RandHealingWebsite() {
  return (
    <div className="min-h-screen bg-[#f5f1eb] text-[#4f5d57] font-sans">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#dfe7df] via-[#edf2ec] to-[#f5f1eb] px-6 py-24">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="uppercase tracking-[0.3em] text-sm text-[#6b7c72] mb-4">
              Calm • Healing • Balance
            </p>

            <p className="text-sm italic text-[#7b8b83] mb-4 max-w-md leading-relaxed">
              “Rand” represents inner peace, spiritual balance, and the gentle
              flow of healing energy — a calm space to reconnect mind, body,
              and soul.
            </p>
            <h1 className="text-5xl md:text-6xl font-light leading-tight text-[#3d4b45] mb-6">
              Rand
            </h1>
            <p className="text-lg leading-relaxed text-[#5f6d66] mb-8 max-w-xl">
              A peaceful home-based healing space offering energy healing,
              aura cleansing, and relaxing massage treatments designed to
              restore balance, reduce stress, and support emotional wellbeing.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#booking"
                className="bg-[#73877b] hover:bg-[#62756a] transition text-white px-6 py-3 rounded-full shadow-md"
              >
                Book Appointment
              </a>

              <a
                href="#services"
                className="border border-[#73877b] text-[#73877b] hover:bg-[#e4ebe5] transition px-6 py-3 rounded-full"
              >
                View Services
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[2rem] bg-[#e7ede8] p-8 shadow-2xl border border-[#d6ded7]">
              <img
                src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1200&auto=format&fit=crop"
                alt="Relaxing healing massage environment"
                className="rounded-[1.5rem] object-cover h-[500px] w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="px-6 py-24 bg-[#f8f6f2]">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-light text-[#3d4b45] mb-8">
            About Rand
          </h2>

          <p className="text-lg leading-relaxed text-[#5f6d66] max-w-4xl mx-auto">
            Rand Healing provides calming wellness experiences in a peaceful
            home setting. Our treatments are designed to help release stress,
            rebalance energy, and encourage deep relaxation. Whether you are
            feeling emotionally drained, physically tense, or simply in need of
            quiet healing time, each session is tailored to support your
            wellbeing.
          </p>
        </div>
      </section>

      {/* Services */}
      <section
        id="services"
        className="px-6 py-24 bg-gradient-to-b from-[#edf2ec] to-[#f7f5f0]"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light text-[#3d4b45] mb-4">
              Healing Services
            </h2>
            <p className="text-[#5f6d66] text-lg max-w-2xl mx-auto">
              Gentle treatments created to relax the body, clear the mind, and
              support spiritual balance.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/80 backdrop-blur rounded-[2rem] p-8 shadow-lg border border-[#e3e7e1]">
              <h3 className="text-2xl font-light mb-4 text-[#4a5a52]">
                Energy Healing
              </h3>
              <p className="text-[#66736d] leading-relaxed mb-6">
                Energy healing focuses on restoring balance throughout the body
                and mind. Sessions aim to reduce emotional stress, encourage
                relaxation, and help you feel more grounded and aligned.
              </p>
              <div className="text-3xl font-light text-[#73877b]">£70</div>
            </div>

            <div className="bg-white/80 backdrop-blur rounded-[2rem] p-8 shadow-lg border border-[#e3e7e1]">
              <h3 className="text-2xl font-light mb-4 text-[#4a5a52]">
                Aura Cleansing
              </h3>
              <p className="text-[#66736d] leading-relaxed mb-6">
                Aura cleansing is designed to clear away negative energy and
                create a sense of emotional lightness and calm. Ideal for those
                feeling overwhelmed, emotionally heavy, or mentally drained.
              </p>
              <div className="text-3xl font-light text-[#73877b]">£60</div>
            </div>

            <div className="bg-white/80 backdrop-blur rounded-[2rem] p-8 shadow-lg border border-[#e3e7e1]">
              <h3 className="text-2xl font-light mb-4 text-[#4a5a52]">
                Relaxing Massage
              </h3>
              <p className="text-[#66736d] leading-relaxed mb-6">
                A calming massage treatment to ease tension, support muscle
                relaxation, and help you fully unwind in a peaceful atmosphere.
              </p>
              <div className="text-3xl font-light text-[#73877b]">£50</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="px-6 py-24 bg-[#f8f6f2]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=1200&auto=format&fit=crop"
              alt="Calm healing environment"
              className="rounded-[2rem] shadow-xl object-cover h-[500px] w-full"
            />
          </div>

          <div>
            <h2 className="text-4xl font-light text-[#3d4b45] mb-6">
              A Calm & Safe Healing Space
            </h2>

            <div className="space-y-6 text-[#5f6d66] leading-relaxed text-lg">
              <p>
                Every session at Rand is focused on comfort,
                relaxation, and positive energy.
              </p>

              <p>
                Soft lighting, calming scents, and peaceful surroundings help
                create an atmosphere where you can truly disconnect from stress
                and reconnect with yourself.
              </p>

              <p>
                Treatments are personalised to suit your energy and wellbeing
                needs, helping you leave feeling lighter, calmer, and refreshed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section
        id="booking"
        className="px-6 py-24 bg-gradient-to-b from-[#e7ede8] to-[#f5f1eb]"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-light text-[#3d4b45] mb-4">
              Book an Appointment
            </h2>
            <p className="text-[#5f6d66] text-lg">
              Fill out the form below and your booking request will be sent
              directly by email.
            </p>
          </div>

          <form
            action="https://formsubmit.co/randhealing2025@gmail.com"
            method="POST"
            className="bg-white rounded-[2rem] p-8 md:p-12 shadow-2xl border border-[#dde4de] space-y-6"
          >
            <input
              type="hidden"
              name="_subject"
              value="New Rand Healing Appointment Request"
            />

            <input type="hidden" name="_captcha" value="false" />

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block mb-2 text-[#4f5d57]">Full Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full rounded-xl border border-[#d5ddd7] px-4 py-3 bg-[#fafaf8] focus:outline-none focus:ring-2 focus:ring-[#b7c5bb]"
                />
              </div>

              <div>
                <label className="block mb-2 text-[#4f5d57]">Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full rounded-xl border border-[#d5ddd7] px-4 py-3 bg-[#fafaf8] focus:outline-none focus:ring-2 focus:ring-[#b7c5bb]"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block mb-2 text-[#4f5d57]">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  className="w-full rounded-xl border border-[#d5ddd7] px-4 py-3 bg-[#fafaf8] focus:outline-none focus:ring-2 focus:ring-[#b7c5bb]"
                />
              </div>

              <div>
                <label className="block mb-2 text-[#4f5d57]">Select Service</label>
                <select
                  name="service"
                  required
                  className="w-full rounded-xl border border-[#d5ddd7] px-4 py-3 bg-[#fafaf8] focus:outline-none focus:ring-2 focus:ring-[#b7c5bb]"
                >
                  <option value="">Choose a Service</option>
                  <option>Energy Healing - £70</option>
                  <option>Aura Cleansing - £60</option>
                  <option>Relaxing Massage - £50</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block mb-2 text-[#4f5d57]">
                Preferred Date & Time
              </label>
              <input
                type="text"
                name="preferred_time"
                placeholder="Example: Friday 4PM"
                className="w-full rounded-xl border border-[#d5ddd7] px-4 py-3 bg-[#fafaf8] focus:outline-none focus:ring-2 focus:ring-[#b7c5bb]"
              />
            </div>

            <div>
              <label className="block mb-2 text-[#4f5d57]">Message</label>
              <textarea
                name="message"
                rows="5"
                placeholder="Tell us anything you'd like us to know before your session"
                className="w-full rounded-xl border border-[#d5ddd7] px-4 py-3 bg-[#fafaf8] focus:outline-none focus:ring-2 focus:ring-[#b7c5bb]"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-[#73877b] hover:bg-[#62756a] transition text-white py-4 rounded-xl text-lg shadow-md"
            >
              Send Booking Request
            </button>
          </form>
        </div>
      </section>

      {/* Contact */}
      <footer className="px-6 py-16 bg-[#dde5de] border-t border-[#d1d9d2]">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-3xl font-light text-[#3d4b45] mb-6">
            Contact Rand
          </h3>

          <div className="space-y-3 text-lg text-[#5f6d66]">
            <p>Email: randhealing2025@gmail.com</p>
            <p>Phone: 07366426373</p>
          </div>

          <div className="mt-10 text-sm text-[#708077]">
            © {new Date().getFullYear()} Rand. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
