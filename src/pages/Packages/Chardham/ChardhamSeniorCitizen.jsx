import React, { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";

import { MapPin, Clock, ArrowLeft, Plane, AlertCircle, ChevronDown, ChevronUp, CalendarDays } from "lucide-react";

import packages from "@/data/packages";
import attractions from "@/data/attractions";

import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

import FAQAccordion from "@/components/FAQAccordion";
import OrderSummary from "@/components/OrderSummary";
import TravelModeCustomizationPanel from "@/components/TravelModeCustomizationPanel";
import VehicleSelector from "@/components/VehicleSelector";
import AttractionSelector from "@/components/AttractionSelector";

import { useTravelMode } from "@/contexts/TravelModeContext";

export default function ChardhamPackagePage() {

  const { toast } = useToast();

  const { currentMode, selectedCustomizations, availableCustomizations } = useTravelMode();

  const [selectedVehicle, setSelectedVehicle] = useState({ id: "sedan", name: "Comfort Sedan", surcharge: 0 });
  const [selectedAttractions, setSelectedAttractions] = useState([]);

  const packageData = packages.find(pkg => pkg.id === "chardham-yatra");

  const relatedAttractions = attractions
    ? attractions.filter(attr => attr.destinationId === "chardham-yatra")
    : [];

  if (!packageData) return <div>Package Not Found</div>;

  const toggleAttraction = (id) => {
    setSelectedAttractions(prev =>
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    );
  };

  const getCustomizationCost = () => {
    return selectedCustomizations.reduce((total, id) => {
      const option = availableCustomizations.find(opt => opt.id === id);
      return total + (option ? option.price : 0);
    }, 0);
  };

  const getAttractionsCost = () => {
    return selectedAttractions.reduce((total, id) => {
      const attr = relatedAttractions.find(a => a.id === id);
      return total + (attr ? attr.additionalCost : 0);
    }, 0);
  };

  const totalPrice = useMemo(() => {

    const base = packageData.price;
    const customizations = getCustomizationCost();
    const vehicleCost = selectedVehicle.surcharge;
    const attractionsCost = getAttractionsCost();

    return (base + customizations + vehicleCost + attractionsCost) * currentMode.multiplier;

  }, [packageData, currentMode, selectedCustomizations, selectedVehicle, selectedAttractions]);

  const selectedAttractionsInfo = relatedAttractions.filter(a =>
    selectedAttractions.includes(a.id)
  );

  const faqs = [
    {
      question: "What is the best time for Char Dham Yatra?",
      answer:
        "The Char Dham Yatra season usually begins in May and continues until October. The best months for comfortable travel are May, June and September."
    },
    {
      question: "How many days are required for Char Dham Yatra?",
      answer:
        "Most Char Dham Yatra packages take around 9 to 11 days depending on the travel route and transportation method."
    },
    {
      question: "Is helicopter service available for Char Dham?",
      answer:
        "Yes, helicopter services are available for Kedarnath and complete Char Dham packages depending on weather conditions and availability."
    },
    {
      question: "Where does Char Dham Yatra start?",
      answer:
        "Most Char Dham Yatra journeys begin from Haridwar, Rishikesh or Dehradun."
    },
    {
      question: "Can senior citizens undertake Char Dham Yatra?",
      answer:
        "Yes. With proper planning, helicopter services and assistance like pony or palki, senior citizens can comfortably complete the pilgrimage."
    }
  ];

  const BASE_URL = "https://freakytourz.com";
  const PAGE_URL = "/packages/chardham-yatra/";

  return (
    <>
      <Helmet>

        <title>
          Char Dham Yatra Package 2026 | Kedarnath Badrinath Gangotri Yamunotri Tour
        </title>

        <meta
          name="description"
          content="Book Char Dham Yatra Package 2026 with taxi, helicopter and hotel options. Visit Kedarnath, Badrinath, Gangotri and Yamunotri comfortably with FreakyTourz."
        />

        <link rel="canonical" href={`${BASE_URL}${PAGE_URL}`} />

      </Helmet>

      <div className="min-h-screen bg-background pb-20">
        <div className="bg-white border-b sticky top-0 z-30 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <Button onClick={() => navigate('/packages')} variant="ghost">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Packages
            </Button>
            <div className="font-bold text-[#b8336a] truncate max-w-[200px] md:max-w-md">
                {packageData.name} ({packageData.duration})
            </div>
          </div>
        </div>

        {/* HERO */}

        <div className="relative h-[40vh] overflow-hidden">
          <img
            src={packageData.images?.[0]}
            alt={packageData.name}
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/40"></div>

          <div className="absolute bottom-0 left-0 p-8 text-white w-full">

            <div className="max-w-7xl mx-auto">

              <h1 className="text-3xl md:text-5xl font-bold mb-2">
                {packageData.name}
              </h1>

              <div className="flex flex-wrap gap-6 text-lg">

                <span className="flex items-center">
                  <MapPin className="w-5 h-5 mr-2 text-[#b8336a]" />
                  {packageData.destination}
                </span>

                <span className="flex items-center">
                  <Clock className="w-5 h-5 mr-2 text-[#b8336a]" />
                  {packageData.duration}
                </span>

              </div>

            </div>

          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">

          <div className="lg:col-span-2 space-y-8">

            {/* VEHICLE */}

            <div className="bg-white p-6 rounded-xl shadow-sm border">

              <VehicleSelector
                selectedVehicle={selectedVehicle}
                onSelect={setSelectedVehicle}
              />

            </div>

            {/* ATTRACTIONS */}

            <div className="bg-white p-6 rounded-xl shadow-sm border">

              <AttractionSelector
                attractions={relatedAttractions}
                selectedAttractions={selectedAttractions}
                onToggle={toggleAttraction}
              />

            </div>

            {/* CUSTOMIZATION */}

            <div className="bg-white p-6 rounded-xl shadow-sm border">

              <TravelModeCustomizationPanel />

            </div>

            {/* CONTENT */}

            <div className="bg-white p-6 rounded-xl shadow-sm border">

              <p className="mb-4 text-gray-700">
                Char Dham Yatra is one of the most sacred pilgrimages in India.
                Located in the Garhwal Himalayas of Uttarakhand, the journey
                covers four important temples: Yamunotri, Gangotri, Kedarnath
                and Badrinath.
              </p>

              <p className="mb-4 text-gray-700">
                Thousands of devotees travel every year to complete this
                spiritual circuit. The yatra is believed to cleanse the soul
                and bring spiritual enlightenment.
              </p>

              <p className="mb-4 text-gray-700">
                Apart from religious importance, the journey offers stunning
                Himalayan landscapes, rivers, forests and ancient temple towns.
              </p>

              <p className="mb-4 text-gray-700">
                Our Char Dham packages include comfortable hotels, reliable
                transportation and experienced drivers who are familiar with
                mountain routes.
              </p>

              <p className="text-gray-700">
                Travelers can customize their journey with different travel
                modes, vehicle options and optional attractions to make the
                pilgrimage smooth and memorable.
              </p>

            </div>

            {/* FAQ */}

            <FAQAccordion faqs={faqs} />

          </div>

          {/* ORDER SUMMARY */}

          <div>

            <OrderSummary
              basePackage={packageData}
              packageType="full"
              totalPrice={totalPrice}
              onProceed={() => {}}
              includeTransport={false}
              selectedVehicle={selectedVehicle}
              selectedAttractionsInfo={selectedAttractionsInfo}
              customizationCost={getCustomizationCost()}
            />

          </div>

        </div>

      </div>
    </>
  );
}