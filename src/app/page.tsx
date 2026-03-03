"use client";

import HeroSection from "@/components/HeroSection";
import RoyalDeclaration from "@/components/RoyalDeclaration";
import WakeUpCall from "@/components/WakeUpCall";
import CourseraCourt from "@/components/CourseraCourt";
import PharmacyOfChaos from "@/components/PharmacyOfChaos";
import CriminalRecord from "@/components/CriminalRecord";
import DelusionalJobs from "@/components/DelusionalJobs";
import RecoveryProgress from "@/components/RecoveryProgress";
import RaccoonMessage from "@/components/RaccoonMessage";
import FinalCall from "@/components/FinalCall";
import ParticleBackground from "@/components/ParticleBackground";
import HoliClouds from "@/components/HoliClouds";
import RaccoonMascot from "@/components/RaccoonMascot";
import Header from "@/components/Header";
import PaintSplatter from "@/components/PaintSplatter";
import CustomCursor from "@/components/CustomCursor";
import HoliOracle from "@/components/HoliOracle";
import CritiqueNotes from "@/components/CritiqueNotes";

export default function Home() {
  return (
    <div className="w-full flex flex-col items-center bg-[#fdf6f9] relative min-h-screen selection:bg-[#ff1a75] selection:text-white">
      {/* Fixed Overlays */}
      <CustomCursor />
      <Header />
      <CritiqueNotes />
      <RaccoonMascot />

      {/* Cinematic Background Layer */}
      <HoliClouds />

      <div className="texture-grain pointer-events-none fixed inset-0 z-[100] opacity-15" />

      {/* Scrollable Content Layers */}
      <div className="w-full relative min-h-screen">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <ParticleBackground />
        </div>

        <PaintSplatter />

        <div className="w-full relative z-10 space-y-0 text-[#1a1a1a]">
          <HeroSection />
          <div id="crimes"><RoyalDeclaration /></div>
          <WakeUpCall />
          <div id="verdict"><CourseraCourt /></div>
          <div id="oracle"><HoliOracle /></div>
          <div id="career"><DelusionalJobs /></div>
          <PharmacyOfChaos />
          <div id="criminal-record"><CriminalRecord /></div>
          <div id="recovery-progress"><RecoveryProgress /></div>
          <RaccoonMessage />
          <FinalCall />
        </div>
      </div>
    </div>
  );
}
