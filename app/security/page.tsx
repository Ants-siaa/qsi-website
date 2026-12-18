
import type { Metadata } from "next";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

import SecurityHero from "../../components/security/SecurityHero";
import ThreatStatistics from "../../components/security/ThreatStatistics";
import CyberIncidents from "../../components/security/CyberIncidents";
import BusinessImpact from "../../components/security/BusinessImpact";
import QuantumThreat from "../../components/security/QuantumThreat";
import SecurityReveal from "../../components/security/SecurityReveal";
import SecurityTechnologies from "../../components/security/SecurityTechnologies";
import SecurityArchitecture from "../../components/security/SecurityArchitecture";
import CommercialSolutions from "../../components/security/CommercialSolutions";
import IndustrySolutions from "../../components/security/IndustrySolutions";
import GlobalPartnerships from "../../components/security/GlobalPartnerships";
import ImplementationRoadmap from "../../components/security/ImplementationRoadmap";
import SovereignCapability from "../../components/security/SovereignCapability";
import WhyQSiSecurity from "../../components/security/WhyQSiSecurity";
import SecurityResources from "../../components/security/SecurityResources";
import SecurityContact from "../../components/security/SecurityContact";

export const metadata: Metadata = {
  title: "QSi Security | Securing Australia's Digital Future",
  description:
    "Explore advanced cybersecurity, post-quantum cryptography and semiconductor hardware security for Australian businesses and critical infrastructure.",
};

export default function SecurityPage() {
  return (
    <>
      <Navbar />

      <main>
        <SecurityHero />
        <ThreatStatistics />
        <CyberIncidents />
        <BusinessImpact />
        <QuantumThreat />
        <SecurityReveal />
        <SecurityTechnologies />
        <SecurityArchitecture />
        <CommercialSolutions />
        <IndustrySolutions />
        <GlobalPartnerships />
        <ImplementationRoadmap />
        <SovereignCapability />
        <WhyQSiSecurity />
        <SecurityResources />
        <SecurityContact />
      </main>

      <Footer />
    </>
  );
}
