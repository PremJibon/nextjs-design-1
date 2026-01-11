import Image from "next/image";
import { Navbar } from "./components/navbar";
import { Hero } from "./components/hero";
import { Featureex } from "./components/featureex";
import { Jackpot } from "./components/jackpot";
import { Exiting } from "./components/exiting";
import { SmartJackport } from "./components/smartJackport";
import { HowWorks } from "./components/howWorks";
import { ClientSatisfaction } from "./components/clientSatisfaction";
import { SecurePayment } from "./components/securePayment";
import { WorkHow } from "./components/workHow";
import { FrequentlyAskQuestion } from "./components/frequentlyAskQuestion";

export default function Home() {
  return (
   <div>
    <Navbar />
    <Hero />
    <Featureex />
    <Jackpot />
    <Exiting />
    <SmartJackport />
    <HowWorks />
    <ClientSatisfaction />
    <SecurePayment />
    <WorkHow />
    <FrequentlyAskQuestion />
   </div>
  );
}
