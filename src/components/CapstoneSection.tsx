import CapstoneHero from './capstone/CapstoneHero';
import CapstoneOverview from './capstone/CapstoneOverview';
import CapstoneVision from './capstone/CapstoneVision';
import CapstoneRequirements from './capstone/CapstoneRequirements';
import CapstoneArchitecture from './capstone/CapstoneArchitecture';
import CapstoneMockups from './capstone/CapstoneMockups';
import CapstoneImplementation from './capstone/CapstoneImplementation';
import CapstoneTimeline from './capstone/CapstoneTimeline';
import CapstoneSummary from './capstone/CapstoneSummary';

export default function CapstoneSection() {
  return (
    <div className="relative">
      <CapstoneHero />
      <CapstoneOverview />
      <CapstoneVision />
      <CapstoneRequirements />
      <CapstoneArchitecture />
      <CapstoneMockups />
      <CapstoneImplementation />
      <CapstoneTimeline />
      <CapstoneSummary />
    </div>
  );
}
