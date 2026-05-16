import { getAbout } from "@/sanity/lib/fetch";
import Image from "next/image";
import { urlForImage } from "@/sanity/lib/image";

export const metadata = {
  title: "About | Studio",
  description: "Learn more about the photographer and their philosophy.",
};

export default async function AboutPage() {
  const about = await getAbout();

  // Demo fallback image
  const defaultImage = "https://images.unsplash.com/photo-1554046920-90dc20696352?q=80&w=1978&auto=format&fit=crop";
  const profileUrl = about.profileImage ? urlForImage(about.profileImage) : defaultImage;

  return (
    <div className="pt-32 pb-24 container mx-auto px-6 md:px-12 max-w-6xl">
      <div className="flex flex-col md:flex-row gap-16 items-center">
        {/* Image Section */}
        <div className="w-full md:w-1/2 animate-fade-in-up">
          <div className="relative aspect-[3/4] w-full max-w-md mx-auto md:max-w-none overflow-hidden bg-accent">
            <Image
              src={profileUrl}
              alt={about.name || "Profile"}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>

        {/* Text Section */}
        <div className="w-full md:w-1/2 space-y-8 animate-fade-in-up animation-delay-200">
          <h1 className="text-5xl md:text-6xl font-serif tracking-tight">
            {about.name || "About Me"}
          </h1>
          <div className="prose dark:prose-invert prose-lg max-w-none opacity-80 font-light leading-relaxed">
            {about.bio?.split("\n").map((paragraph: string, idx: number) => (
              <p key={idx} className="mb-6">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="pt-8 border-t border-accent flex gap-8">
            <div>
              <p className="text-sm uppercase tracking-widest opacity-60 mb-2">Location</p>
              <p className="font-serif text-xl">New York City</p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-widest opacity-60 mb-2">Experience</p>
              <p className="font-serif text-xl">10+ Years</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
