const fs = require('fs');

const path = 'app/routes/[slug]/page.tsx';
let content = fs.readFileSync(path, 'utf8');

if (!content.includes('import Image from "next/image"')) {
    content = content.replace('import Link from "next/link";', 'import Link from "next/link";\nimport Image from "next/image";');
}

const seoBlock = `
      {/* Comprehensive SEO Content Section */}
      <section className="py-16 bg-[#F8FAFC]">
        <div className="container max-w-4xl">
          <div className="prose prose-slate max-w-none prose-headings:text-[#0F172A] prose-a:text-[#FBBF24]">
            <h2 className="text-3xl font-bold mb-6">Comprehensive Guide to Traveling from {route.from} to {route.to}</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-10 mt-8">
              <div>
                <p className="text-slate-600 leading-relaxed">
                  Are you planning a trip from <strong className="text-[#0F172A]">{route.from} to {route.to}</strong>? Whether you are traveling for business, a weekend getaway, or a family vacation, finding the right mode of transportation is essential. Pune City Cab offers a premium, reliable, and comfortable taxi service that ensures you reach your destination safely and on time. Our outstation cab service is designed to provide you with a hassle-free experience from start to finish.
                </p>
                <p className="text-slate-600 leading-relaxed mt-4">
                  The journey from {route.from} to {route.to} is a popular route, and we have years of experience navigating it. With our professional drivers at the helm, you can sit back, relax, and enjoy the scenic views along the way. We take pride in our transparent pricing, ensuring that the fare of <strong className="text-[#0F172A]">₹{route.startingPrice.toLocaleString("en-IN")}</strong> is highly competitive without any hidden charges.
                </p>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-[var(--shadow-card-hover)] h-72 relative">
                <Image src="/carimages/city1.jpeg" alt={\`\${route.from} to \${route.to} cab service\`} fill className="object-cover" />
              </div>
            </div>

            <h3 className="text-2xl font-bold mt-12 mb-4">Distance, Time, and Route Details</h3>
            <p className="text-slate-600 leading-relaxed">
              Understanding the logistics of your journey helps in planning your itinerary perfectly. The total distance from {route.from} to {route.to} is approximately <strong className="text-[#0F172A]">{route.distance}</strong>. Depending on the traffic conditions and the specific route taken, the travel time is usually around <strong className="text-[#0F172A]">{route.duration}</strong>. 
            </p>
            <p className="text-slate-600 leading-relaxed mt-4">
              Our drivers are well-versed with the best and fastest routes, avoiding congested areas whenever possible. We recommend starting your journey early in the morning or during non-peak hours to experience the smoothest ride. Along the highway, there are plenty of excellent dhabas and rest stops where you can take a quick break, grab a meal, and freshen up.
            </p>

            <h3 className="text-2xl font-bold mt-12 mb-4">Why Choose Pune City Cab for this Journey?</h3>
            <p className="text-slate-600 leading-relaxed mb-4">
              When booking a cab from {route.from} to {route.to}, safety, comfort, and reliability are paramount. Here is why thousands of customers trust Pune City Cab for their intercity travel:
            </p>
            <ul className="list-disc pl-6 space-y-3 mt-4 mb-10 text-slate-600">
              <li><strong className="text-[#0F172A]">Well-Maintained Fleet:</strong> Choose from a wide variety of vehicles including comfortable Sedans, spacious SUVs, and premium Innovas. All our cars are regularly serviced, sanitized, and equipped with air conditioning.</li>
              <li><strong className="text-[#0F172A]">Experienced Chauffeurs:</strong> Our drivers are polite, highly experienced, and familiar with the local languages and routes. They prioritize your safety and comfort above all else.</li>
              <li><strong className="text-[#0F172A]">Door-to-Door Service:</strong> We offer convenient doorstep pickup from anywhere in {route.from} and drop-off at your exact destination in {route.to}. No need to worry about dragging luggage to a bus stand or train station.</li>
              <li><strong className="text-[#0F172A]">24/7 Customer Support:</strong> Our dedicated support team is available around the clock to assist you with bookings, modifications, or any queries you might have during your journey.</li>
            </ul>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-10 mt-12">
              <div className="rounded-2xl overflow-hidden shadow-[var(--shadow-card-hover)] h-72 relative order-2 md:order-1">
                <Image src="/carimages/city6.jpeg" alt={\`Travel to \${route.to} by taxi\`} fill className="object-cover" />
              </div>
              <div className="order-1 md:order-2">
                <h3 className="text-2xl font-bold mb-4">Exploring {route.to}: What You Need to Know</h3>
                <p className="text-slate-600 leading-relaxed">
                  Once you arrive in {route.to}, there is plenty to see and do. As a prominent destination, {route.to} attracts travelers from all walks of life. Whether you are visiting for its historical landmarks, bustling business districts, or serene landscapes, having a dedicated cab makes local exploration infinitely easier. 
                </p>
                <p className="text-slate-600 leading-relaxed mt-4">
                  If you need transportation within the city, our cabs can be retained for local sightseeing at highly affordable hourly packages. This gives you the ultimate flexibility to explore {route.to} at your own pace without the stress of navigating public transport.
                </p>
              </div>
            </div>

            <h3 className="text-2xl font-bold mt-12 mb-4">How to Book Your Outstation Taxi</h3>
            <p className="text-slate-600 leading-relaxed">
              Booking your taxi from {route.from} to {route.to} with Pune City Cab is incredibly straightforward. You can give us a call directly at <strong className="text-[#0F172A]">{siteConfig.phone}</strong>, send us a message on WhatsApp, or fill out our online inquiry form. Our team will instantly confirm your booking and share the driver and vehicle details well in advance of your departure.
            </p>
            <p className="text-slate-600 leading-relaxed mt-4">
              Experience the gold standard in outstation travel. Book your ride today and enjoy a seamless, comfortable, and memorable journey from {route.from} to {route.to}.
            </p>
          </div>
        </div>
      </section>
`;

content = content.replace('<CtaBanner />', seoBlock + '\n      <CtaBanner />');

fs.writeFileSync(path, content);
