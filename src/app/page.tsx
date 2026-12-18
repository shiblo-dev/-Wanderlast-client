import Banner from "@/components/banner";
import ExploreDestinations from "@/components/explore-destinations";
import StartJourney from "@/components/start-journey";
import TravelersSay from "@/components/travelers-say";
import WhyChoose from "@/components/why-choose";

export default function Home() {
  return (
    <>
      <Banner />
      <ExploreDestinations />
      <WhyChoose />
      <TravelersSay />
      <StartJourney />
    </>
  );
}
