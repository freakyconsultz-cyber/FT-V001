import React, { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';
import { MapPin, Clock, ArrowLeft, Plane, AlertCircle, ChevronDown, ChevronUp, CalendarDays, Calculator } from 'lucide-react';

import packages from '@/data/packages';
import attractions from '@/data/attractions';

import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';

import FAQAccordion from '@/components/FAQAccordion';
import OrderSummary from '@/components/OrderSummary';
import TravelModeCustomizationPanel from '@/components/TravelModeCustomizationPanel';
import VehicleSelector from '@/components/VehicleSelector';
import AttractionSelector from '@/components/AttractionSelector';
import SupportSidebar from "@/components/SupportSidebar";

import { useTravelMode } from '@/contexts/TravelModeContext';

// Icons used in the contact assistance box above OrderSummary (Call, WhatsApp, Email)
import { Phone, Mail, MessageCircle } from "lucide-react";

function ChardhamPackagesPage() {

  const navigate = useNavigate();
  const { toast } = useToast();

  const id = "chardham-yatra";

  const { currentMode, selectedCustomizations, availableCustomizations } = useTravelMode();

  const [showBookingDialog, setShowBookingDialog] = useState(false);
  const [packageType, setPackageType] = useState('full');
  const [includeTransport, setIncludeTransport] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState({ id: 'sedan', name: 'Comfort Sedan', surcharge: 0 });
  const [selectedAttractions, setSelectedAttractions] = useState([]);
  const [openDay, setOpenDay] = useState(null);

  const packageData = packages.find((pkg) => pkg.id === id);

  const relatedAttractions = attractions
    ? attractions.filter(attr => attr.destinationId === id)
    : [];

  const faqs = [
    {
      question: "How many days are required for Char Dham Yatra?",
      answer: "The complete Char Dham Yatra usually takes around 9 to 11 days depending on the route and transportation."
    },
    {
      question: "Where does Char Dham Yatra start?",
      answer: "Most Char Dham tours begin from Haridwar, Rishikesh or Dehradun."
    },
    {
      question: "Is helicopter service available for Char Dham?",
      answer: "Yes, helicopter services are available especially for Kedarnath and full Char Dham tours."
    },
    {
      question: "What is the best time for Char Dham Yatra?",
      answer: "The best time is from May to June and September to October when weather conditions are stable."
    },
    {
      question: "Can senior citizens do Char Dham Yatra?",
      answer: "Yes, with proper planning and options like helicopter services and comfortable vehicles."
    }
  ];

  const toggleAttraction = (id) => {
    setSelectedAttractions(prev =>
      prev.includes(id)
        ? prev.filter(a => a !== id)
        : [...prev, id]
    );
  };

  const getPackageBasePrice = () => {
    if (!packageData) return 0;

    switch (packageType) {
      case 'cab_only':
        return packageData.price * 0.6;
      case 'hotel_only':
        return packageData.price * 0.5;
      default:
        return packageData.price;
    }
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

    if (!packageData) return 0;

    const base = getPackageBasePrice();
    const modeCustomizations = getCustomizationCost();
    const vehicleCost =
      (packageType === 'full' || packageType === 'cab_only')
        ? selectedVehicle.surcharge
        : 0;

    const attractionsCost = getAttractionsCost();

    return (base + modeCustomizations + vehicleCost + attractionsCost)
      * currentMode.multiplier;

  }, [
    packageData,
    packageType,
    currentMode,
    selectedCustomizations,
    selectedVehicle,
    selectedAttractions
  ]);

  if (!packageData) return <div>Package Not Found</div>;

  const handleBookingSubmit = (e) => {

    e.preventDefault();

    toast({
      title: 'Order Confirmed!',
      description: `Thank you for booking. We will contact you shortly.`,
    });

    setShowBookingDialog(false);
  };

  const selectedAttractionsInfo =
    relatedAttractions.filter(a => selectedAttractions.includes(a.id));

  return (
    <>

      <Helmet>

        <title>Char Dham Yatra Package 2026 | Kedarnath Badrinath Gangotri Yamunotri Tour</title>

        <meta
        name="description"
        content="Book Char Dham Yatra Package 2026 with private taxi, hotels and helicopter options. Visit Kedarnath, Badrinath, Gangotri and Yamunotri comfortably with FreakyTourz."
        />

        <meta
        name="keywords"
        content="char dham yatra package 2026, chardham tour package, kedarnath badrinath gangotri yamunotri yatra package, chardham taxi package, chardham helicopter package"
        />

        <meta name="robots" content="index, follow" />

        <link rel="canonical" href="https://freakytourz.com/packages/chardham-yatra" />

        <meta property="og:title" content="Char Dham Yatra Package 2026" />
        <meta property="og:description" content="Complete Char Dham Yatra package covering Yamunotri, Gangotri, Kedarnath and Badrinath." />
        <meta property="og:url" content="https://freakytourz.com/packages/chardham-yatra/" />
        <meta property="og:type" content="freakytourz" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Char Dham Yatra Package 2026" />
        <meta name="twitter:description" content="Book Char Dham Yatra Package 2026 with taxi, hotels and helicopter options." />

        <script type="application/ld+json">
        {JSON.stringify({
        "@context": "https://schema.org",
        "@type": "TouristTrip",
        "name": "Char Dham Yatra Package 2026",
        "description": "Complete Char Dham Yatra covering Yamunotri, Gangotri, Kedarnath and Badrinath.",
        "provider": {
        "@type": "TravelAgency",
        "name": "FreakyTourz",
        "url": "https://freakytourz.com"
        }
        })}
        </script>

      </Helmet>

      <div className="min-h-screen bg-background pb-20">

        <div className="bg-white border-b sticky top-0 z-30 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">

            <Button
              onClick={() => navigate('/packages')}
              variant="ghost"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Packages
            </Button>

            <div className="font-bold text-[#b8336a] truncate max-w-[200px] md:max-w-md">
              {packageData.name} ({packageData.duration})
            </div>

          </div>
        </div>


        {/* HERO */}

        <div className="relative h-[40vh] overflow-hidden">

          <img
            src={packageData.images[0]}
            alt={packageData.name}
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/40"></div>

          <div className="absolute bottom-0 left-0 p-8 text-white w-full">
            <div className="max-w-7xl mx-auto">

              <h1 className="text-3xl md:text-5xl font-bold mb-2">
                Char Dham Yatra Package 2026
              </h1>

              <div className="flex flex-wrap gap-6 text-lg">

                <span className="flex items-center">
                  <MapPin className="w-5 h-5 mr-2 text-[#b8336a]" />
                  Uttarakhand
                </span>

                <span className="flex items-center">
                  <Clock className="w-5 h-5 mr-2 text-[#b8336a]" />
                  {packageData.duration}
                </span>

              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">

          <div className="lg:col-span-2 space-y-8">

            <div className="border rounded-xl p-4 mb-6 bg-white shadow-sm">

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

                <div>
                  <p className="text-sm text-gray-700">
                    Starting from
                    <span className="font-semibold text-[#b8336a] ml-1">
                      ₹{packageData.price.toLocaleString('en-IN')}
                    </span>
                    {" "}per person · {packageData.duration} · Private taxi
                  </p>

                  <p className="text-xs text-gray-500 mt-1">
                    ⭐ 500+ yatras completed · Instant reply guaranteed
                  </p>
                </div>

                <div className="flex items-center gap-2">

                  <button
                    className="px-3 py-1.5 text-xs border border-[#b8336a] text-[#b8336a] bg-white rounded-full flex items-center gap-1 hover:bg-[#b8336a] hover:text-white transition"
                  >
                    <Calculator className="w-3 h-3" />
                    Get Package Price
                  </button>

                  <a
                    href="https://wa.me/919999999999"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 text-xs border border-black text-black bg-white rounded-full flex items-center gap-1 hover:bg-gray-100 transition"
                  >
                    <MessageCircle className="w-3 h-3" />
                    WhatsApp Us
                  </a>

                </div>

              </div>

            </div>

            {/* PACKAGE TYPE */}

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">

              <h3 className="text-lg font-bold mb-4">
                Choose Your Package
              </h3>

              <div className="flex flex-wrap gap-4">

                {[
                  { id: 'full', label: 'Full Package (Best Value)' },
                  { id: 'cab_only', label: 'Cab Package Only' },
                  { id: 'hotel_only', label: 'Hotel Package Only' }
                ].map((type) => (

                  <button
                    key={type.id}
                    onClick={() => setPackageType(type.id)}
                    className={`px-6 py-3 rounded-full font-bold transition-all border-2 text-sm md:text-base ${
                      packageType === type.id
                        ? 'bg-[#b8336a] text-white border-[#b8336a] shadow-lg'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {type.label}
                  </button>

                ))}

              </div>

            </div>

            {(packageType === 'full' || packageType === 'cab_only') && (
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <VehicleSelector
                  selectedVehicle={selectedVehicle}
                  onSelect={setSelectedVehicle}
                />
              </div>
            )}

            {/* Transport Toggle */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
               <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                 <Plane className="w-5 h-5 text-[#b8336a]" />
                 Flight & Train Booking
               </h3>
               
               <div className="flex items-center space-x-3 mb-4">
                 <input 
                   type="checkbox" 
                   id="transport" 
                   checked={includeTransport}
                   onChange={(e) => setIncludeTransport(e.target.checked)}
                   className="w-5 h-5 rounded border-gray-300 focus:ring-[#b8336a] accent-[#b8336a]"
                 />
                 <label htmlFor="transport" className="font-medium text-gray-700 cursor-pointer select-none">
                   Include Flight / Train Booking Assistance
                 </label>
               </div>
               
               {includeTransport && (
                 <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl flex items-start gap-3">
                   <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                   <div>
                      <h4 className="font-bold text-blue-800 text-sm">Note</h4>
                      <p className="text-xs text-blue-600 mt-1">
                        Train/Flight prices are not included in this package. Additional charges will be added via call after booking confirmation.
                      </p>
                   </div>
                 </div>
               )}
            </div>

            {/* ITINERARY */}

            {packageData.itinerary && (

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">

                <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                  <CalendarDays className="w-5 h-5 text-[#b8336a]" />
                  Day-by-Day Itinerary
                </h3>

                <div className="space-y-4">

                  {packageData.itinerary.map((day, index) => (

                    <div
                      key={index}
                      className="border border-gray-200 rounded-lg overflow-hidden"
                    >

                      <button
                        onClick={() => setOpenDay(openDay === index ? null : index)}
                        className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 transition-colors"
                      >

                        <div className="flex items-center gap-4">

                          <span className="bg-[#b8336a] text-white text-xs font-bold px-3 py-1 rounded-full">
                            Day {day.day}
                          </span>

                          <span className="font-semibold text-gray-800">
                            {day.title}
                          </span>

                        </div>

                        {openDay === index
                          ? <ChevronUp className="w-4 h-4"/>
                          : <ChevronDown className="w-4 h-4"/>
                        }

                      </button>

                      {openDay === index && (
                        <div className="p-4 bg-white text-gray-600 text-sm border-t">
                          {day.description}
                        </div>
                      )}

                    </div>

                  ))}

                </div>

              </div>

            )}

            {/* Attractions & Activities Selector */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <AttractionSelector 
                attractions={relatedAttractions}
                selectedAttractions={selectedAttractions}
                onToggle={toggleAttraction}
              />
            </div>

            {/* Solo Traveler Customization */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold mb-4">Solo Traveler Add-ons</h3>
              <TravelModeCustomizationPanel />
            </div>

            {/* SEO CONTENT */}

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">

              <h2 className="text-xl font-bold mb-4">
                Char Dham Yatra Package 2026
              </h2>

              <p className="text-gray-700 mb-4">
                Char Dham Yatra is one of the most sacred pilgrimages in India.
                The journey covers four holy temples located in Uttarakhand —
                Yamunotri, Gangotri, Kedarnath and Badrinath.
              </p>

              <p className="text-gray-700 mb-4">
                Every year thousands of devotees travel to the Himalayas
                seeking spiritual peace and blessings through this pilgrimage.
              </p>

              <p className="text-gray-700 mb-4">
                Our Char Dham Yatra Package 2026 provides a comfortable
                travel experience including hotels, private vehicles,
                experienced drivers and travel support.
              </p>

              <p className="text-gray-700 mb-4">
                Travelers can customize the trip based on hotel type,
                vehicle category and Kedarnath helicopter services.
              </p>

              <p className="text-gray-700">
                With FreakyTourz the Char Dham pilgrimage becomes a smooth,
                safe and memorable spiritual journey through the Himalayas.
              </p>

            </div>

            {/* FAQ section */}
            <FAQAccordion faqs={faqs} />

          </div>

          <div className="lg:col-span-1 space-y-6">

            <div className="sticky top-24 space-y-6">

              {/* Checkout Box */}
              <OrderSummary 
                basePackage={packageData}
                packageType={packageType}
                totalPrice={totalPrice}
                onProceed={() => setShowBookingDialog(true)}
                includeTransport={includeTransport}
                selectedVehicle={selectedVehicle}
                selectedAttractionsInfo={selectedAttractionsInfo}
                customizationCost={getCustomizationCost()}
              />

              {/* Contact Box */}
              <SupportSidebar />

            </div>
            
          </div>

        </div>

      </div>


      <Dialog open={showBookingDialog} onOpenChange={setShowBookingDialog}>

        <DialogContent>

          <DialogHeader>

            <DialogTitle>
              Complete Your Booking
            </DialogTitle>

            <DialogDescription>
              You are booking the <strong>{packageData.name}</strong>
            </DialogDescription>

          </DialogHeader>

          <form onSubmit={handleBookingSubmit} className="space-y-4">

            <div>
              <Label>Full Name</Label>
              <input
                required
                className="w-full border p-2 rounded mt-1"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <Label>Phone Number</Label>
              <input
                required
                className="w-full border p-2 rounded mt-1"
                placeholder="Enter phone number"
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-[#b8336a] text-white h-12 text-lg"
            >
              Confirm Booking
            </Button>

          </form>

        </DialogContent>

      </Dialog>

    </>
  );
}

export default ChardhamPackagesPage;