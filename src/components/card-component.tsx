'use client' // This makes it a client component for interactivity

import { useState } from 'react';

type CardData = {
  cardNumber: string;
  holderName: string;
  expiryDate: string;
  cvv: string;
  cardType: string;
  bankName: string;
};

interface CardComponentProps {
  cardnum: string;
  cardcvc:string;
  cardexp:string;
  user:string;
}

const CardComponent = ({ cardnum , cardcvc, cardexp, user }: CardComponentProps) => {
  const [isFlipped, setIsFlipped] = useState(false);
  // TODO: If you need loading state, add it here (e.g., for client-side fetching if required)
  // const [loading, setLoading] = useState(true);

  const handleCardClick = () => {
    setIsFlipped(!isFlipped);
  };

  const formatCardNumber = (number: string | undefined) => {
    if (!number) return '•••• •••• •••• ••••';
    // Add spaces every 4 digits for better formatting (common for card numbers)
    return number.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim();
  };

  // if (loading) {
  //   return (
  //     <div className="flex items-center justify-center min-h-screen bg-gradient-to-br ">
  //       <div className="text-white text-xl">Loading card data...</div>
  //     </div>
  //   );
  // }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br p-8">
      <div style={{ perspective: 1000 }}>
        <div
          className="relative w-96 h-60 cursor-pointer transition-transform duration-700"
          onClick={handleCardClick}
          style={{
            transformStyle: 'preserve-3d',
            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
          }}
        >
          {/* Front Side */}
          <div
            className="absolute inset-0 w-full h-full rounded-2xl shadow-2xl bg-gradient-to-br from-gray-800 via-gray-900 to-black border border-gray-700 p-6 text-white"
            style={{
              backfaceVisibility: 'hidden',
            }}
          >
            {/* Card Type Logo */}
            <div className="flex justify-between items-start mb-8">
              <div className="w-12 h-8 bg-yellow-400 rounded flex items-center justify-center">
                <div className="w-8 h-6 bg-yellow-300 rounded-sm"></div>
              </div>
              <div className="text-xl font-bold tracking-wider">
                
              </div>
            </div>
            {/* Card Number */}
            <div className="mb-6">
              <div className="text-2xl font-mono tracking-wider">
                {cardnum}
              </div>
            </div>
            {/* Cardholder Info */}
            <div className="flex justify-between items-end">
              <div>
                <div className="text-xs text-gray-400 mb-1">CARDHOLDER</div>
                <div className="text-lg font-semibold tracking-wide">
                  {user}
                </div>
              </div>
              <div>
                <div className="text-xs text-gray-400 mb-1">EXPIRES</div>
                <div className="text-lg font-semibold">
                  {cardexp}
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute top-4 right-4 w-16 h-16 rounded-full bg-white opacity-10"></div>
            <div className="absolute bottom-4 left-4 w-8 h-8 rounded-full bg-white opacity-5"></div>
          </div>
          {/* Back Side */}
          <div
            className="absolute inset-0 w-full h-full rounded-2xl shadow-2xl bg-gradient-to-br from-gray-800 via-gray-900 to-black border border-gray-700 text-white"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
          >
            {/* Magnetic Stripe */}
            <div className="w-full h-12 bg-gray-600 mt-6"></div>
            {/* CVV Area */}
            <div className="px-6 mt-6">
              <div className="bg-white h-10 rounded flex items-center justify-end px-4 mb-4">
                <span className="text-black font-mono text-lg">{cardcvc}</span>
              </div>
              <div className="text-xs text-gray-400 mb-2">
                This card is property of Somrat
              </div>
              <div className="text-xs text-gray-400 leading-relaxed">
                If found, please return to any Somrat branch or call customer service.
                This card remains the property of the issuing bank and must be surrendered upon demand.
              </div>
            </div>
            {/* Bank Logo */}
            <div className="absolute bottom-6 right-6">
              <div className="text-sm font-bold opacity-70">
                
              </div>
            </div>
          </div>
        </div>
        {/* Instructions */}
        <div className="text-center text-white mt-8">
          <p className="text-lg mb-2">Click the card to flip it!</p>
          <p className="text-sm opacity-70">
            {isFlipped ? 'Showing back side' : 'Showing front side'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CardComponent;