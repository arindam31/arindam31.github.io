import Header from "../components/Header";
import IntroSection from "../components/IntroSection";
import CoreSkillsSection from "../components/CoreSkillsSection";
import WorkHistorySection from "../components/WorkHistorySection";
import ContactSection from "../components/ContactSection";
import FeaturedWorkSection from "../components/FeaturedWorkSection";

const introText =
  "QA Engineer & Python Developer with 15+ years of experience in test automation, backend development, and DevOps. I build reliable software and the tools to test it.";

export default function HomePage() {
  return (
    <div className="bg-gray-50 dark:bg-gray-900">
      <title>Arindam Roychowdhury — QA Engineer &amp; Python Developer</title>
      <Header />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {/* Intro */}
        <IntroSection
          headerText="Hey, I'm Arindam"
          bodyText={introText}
          location="Vienna, Austria"
          showImage={true}
        />

        {/* Divider */}
        <hr className="my-8 border-gray-200 dark:border-gray-700" />

        {/* Skills */}
        <CoreSkillsSection />

        {/* Featured Work */}
        <FeaturedWorkSection />

        {/* Work History */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">
            Recent Experience
          </h2>
          <WorkHistorySection limit={2} />
        </section>

        {/* Contact */}
        <ContactSection />
      </main>
    </div>
  );
}
