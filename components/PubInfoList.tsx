
import React, { useState } from 'react';

interface MenuItem {
  name: string;
  price: string;
}

interface InfoItemProps {
  title: string;
  desc: string;
  num: string;
  items: MenuItem[];
  isOpen: boolean;
  onClick: () => void;
}

const InfoItem: React.FC<InfoItemProps> = ({ title, desc, num, items, isOpen, onClick }) => (
  <div className={`group relative border-b-2 border-[#2D2D2D] transition-all duration-300 ${isOpen ? 'bg-white/40' : 'hover:bg-white/20'}`}>
    <button 
      onClick={onClick}
      className="flex w-full text-left items-center py-8 px-6 md:px-10 focus:outline-none"
    >
      <div className="flex-1">
        <div className="flex items-center gap-6">
          <span className="font-mono text-[11px] font-bold text-[#C46E52]">{num}</span>
          <h3 className="font-mono text-2xl md:text-3xl group-hover:text-[#C46E52] transition-colors font-bold uppercase tracking-tight">{title}</h3>
        </div>
      </div>
      <div className={`w-10 h-10 border-2 border-[#2D2D2D] flex items-center justify-center font-bold text-xl transition-all duration-300 ${isOpen ? 'bg-[#2D2D2D] text-white rotate-45' : 'group-hover:bg-[#C46E52] group-hover:border-[#C46E52] group-hover:text-white'}`}>
        +
      </div>
    </button>

    <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[1200px] opacity-100' : 'max-h-0 opacity-0'}`}>
      <div className="px-6 md:px-10 pb-12">
        <p className="text-sm font-medium mb-8 opacity-70 max-w-2xl">
          {desc}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-1 md:gap-y-4">
          {items.map((item, idx) => (
            <div key={idx} className="flex justify-between items-center border-b border-[#2D2D2D]/10 py-4 md:py-3 gap-4">
              <span className="font-bold text-sm uppercase tracking-tight leading-tight">{item.name}</span>
              <span className="font-mono text-[11px] font-bold bg-[#2D2D2D] text-white px-2 py-0.5 whitespace-nowrap">{item.price}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const PubInfoList: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const menuData = [
    {
      num: "01",
      title: "PÅ TAPP",
      desc: "Øl og sider på tapp. Utvalet skiftar. Der det står to prisar: 0,4 L / 0,6 L.",
      items: [
        { name: "Frydenlund Pilsner", price: "109,- / 149,-" },
        { name: "Schous Pilsner (0,4 L)", price: "119,-" },
        { name: "Frydenlund Juicy IPA", price: "119,- / 159,-" },
        { name: "Brooklyn Stonewall Inn IPA", price: "119,- / 159,-" },
        { name: "Crowmoor Extra Dry Apple Cider (0,4 L)", price: "139,-" },
        { name: "Šumava – mørk tsjekkisk lager, Haandbryggeriet (5 %)", price: "129,- / 169,-" },
        { name: "Oregonian – American Pale Ale, Voss Fellesbryggeri (6 %)", price: "129,- / 169,-" },
        { name: "Humlepung – hardangersider, Aga Sideri (7 %, 0,15 L)", price: "89,-" },
        { name: "Rustene – amber ale, eige brygg (5,5 %)", price: "109,- / 149,-" }
      ]
    },
    {
      num: "02",
      title: "ØL PÅ FLASKE & BOKS",
      desc: "Øl på flaske og boks.",
      items: [
        { name: "Carlsberg Pilsner (flaske)", price: "109,-" },
        { name: "Brooklyn Lager (flaske)", price: "139,-" },
        { name: "1664 Blanc (flaske)", price: "129,-" },
        { name: "Guinness (boks)", price: "149,-" },
        { name: "Hansa (boks)", price: "119,-" },
        { name: "Schous Pilsner Lite (boks)", price: "129,-" },
        { name: "Hansa Lite (boks)", price: "129,-" }
      ]
    },
    {
      num: "03",
      title: "VIN & BOBLER",
      desc: "Kvitvin, raudvin, rosé og bobler. Glas eller flaske.",
      items: [
        { name: "Husets kvitvin: Philipp Kuhn Riesling Trocken Tradition (glas/flaske)", price: "119,- / 499,-" },
        { name: "Soalheiro Vinho Verde Alvarinho (flaske)", price: "599,-" },
        { name: "Husets raudvin: Rosso di Toscana Piccini (glas/flaske)", price: "119,- / 479,-" },
        { name: "Barbera d'Asti Selezione Luca Roagna (flaske)", price: "699,-" },
        { name: "Husets rosé: Villa Wolf Pinot Noir Rosé (glas/flaske)", price: "119,- / 499,-" },
        { name: "Weing. Knewitz Rosé Trocken 2024 (flaske)", price: "699,-" },
        { name: "Husets bobler: Mionetto Treviso Prosecco Brut (glas/flaske)", price: "129,- / 549,-" },
        { name: "Castellblanc Cava Organic Brut Nature (flaske)", price: "499,-" },
        { name: "Marcel Pierre Brut Champagne (flaske)", price: "999,-" }
      ]
    },
    {
      num: "04",
      title: "FRÅ HARDANGER",
      desc: "Lokale smakar frå Hardanger.",
      items: [
        { name: "1808 Kvestad (flaske, 8 %)", price: "449,-" },
        { name: "Eplejuice (20 cl)", price: "79,-" }
      ]
    },
    {
      num: "05",
      title: "DRINKAR",
      desc: "Klassiske drinkar.",
      items: [
        { name: "Gin & Tonic (Bareksten gin, Fever-Tree Mediterranean tonic, appelsinskal)", price: "139,-" },
        { name: "Aperol Spritz (Aperol, bobler og soda)", price: "139,-" }
      ]
    },
    {
      num: "06",
      title: "SØTT & FRISKT",
      desc: "Cider, rusbrus og seltzer.",
      items: [
        { name: "Schous Hard Seltzer", price: "119,-" },
        { name: "Sommersby Cider", price: "109,-" },
        { name: "Ginger Joe Ingefærøl", price: "109,-" },
        { name: "Breezer Lime", price: "109,-" },
        { name: "Bulmers Red Berries & Lime", price: "159,-" }
      ]
    },
    {
      num: "07",
      title: "ALKOHOLFRITT",
      desc: "Brus, vatn og alkoholfritt øl.",
      items: [
        { name: "Sparkling Grapefruit", price: "49,-" },
        { name: "Munkholm Radler", price: "69,-" },
        { name: "Ginger Joe u/alkohol", price: "79,-" },
        { name: "Brus frå Safteriet (økologisk brus laga med ekte råvarer)", price: "79,-" },
        { name: "7 Up Zero / Solo Super / Pepsi Max / Coca-Cola / Farris", price: "49,-" },
        { name: "Brooklyn Special Effects (33 cl)", price: "69,-" },
        { name: "Carlsberg Non-Alcoholic (30 cl)", price: "59,-" },
        { name: "Erdinger alkoholfri", price: "89,-" }
      ]
    },
    {
      num: "08",
      title: "KAFFI & TE",
      desc: "Noko varmt (eller kaldt) i koppen.",
      items: [
        { name: "Svart traktekaffi (med påfyll)", price: "35,-" },
        { name: "Iskaffi", price: "59,-" },
        { name: "Yogi te", price: "35,-" },
        { name: "Kakao", price: "35,-" }
      ]
    },
    {
      num: "09",
      title: "BRENNEVIN & LIKØR",
      desc: "Brennevin og likør.",
      items: [
        { name: "Konjakk (Hennessy VS)", price: "119,-" },
        { name: "Whisky (The Famous Grouse)", price: "119,-" },
        { name: "Akevitt (Gammel Reserve)", price: "119,-" },
        { name: "Baileys", price: "99,-" }
      ]
    },
    {
      num: "10",
      title: "PORTVIN",
      desc: "Klassisk og fyldig portvin.",
      items: [
        { name: "Fiin Gammel Portvin (8 cl)", price: "109,-" }
      ]
    },
    {
      num: "11",
      title: "SNACKS",
      desc: "Noko salt eller søtt å bite i attåt drikka.",
      items: [
        { name: "Chips (Sørlandschips salt)", price: "49,-" },
        { name: "Nøtter (chilli/peanøtter)", price: "39,-" },
        { name: "Vaffel", price: "29,-" },
        { name: "Lefse", price: "10,-" },
        { name: "Lindt-sjokolade (pr. stk)", price: "5,-" }
      ]
    }
  ];

  return (
    <section id="meny" className="py-24 md:py-48 px-6 bg-[#C9BBAF] relative section-divider scroll-mt-24">
      <div className="max-w-5xl mx-auto">
        <div className="mb-20">
          <div className="inline-block bg-[#2D2D2D] text-white px-3 py-1 font-mono text-[10px] uppercase mb-4">
            LOG_03_MENU
          </div>
          <h2 className="font-heading text-6xl md:text-8xl text-[#2D2D2D] leading-[0.9]">
            DRIKKE<br/><span className="text-[#C46E52]">LISTA</span>
          </h2>
          <div className="flex flex-wrap items-center gap-3 mt-6">
            <span className="inline-flex items-center gap-2 bg-[#2D2D2D] text-white px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C46E52]"></span>
              20+ ALDERSGRENSE ETTER KL. 19:00
            </span>
            <span className="font-mono text-xs text-[#2D2D2D]/70 uppercase tracking-wide">
              (Alle aldrar velkomne før kl. 19:00)
            </span>
          </div>
        </div>

        <div className="border-t-2 border-[#2D2D2D]">
          {menuData.map((category, index) => (
            <InfoItem 
              key={category.num}
              num={category.num} 
              title={category.title} 
              desc={category.desc}
              items={category.items}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>

        {/* Feedback Button */}
        <div className="mt-16 flex justify-center">
          <a 
            href="https://forms.gle/dhDn5eDLUfYJTbSn8"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-transparent border-2 border-[#2D2D2D] text-[#2D2D2D] font-mono text-sm md:text-base font-bold uppercase transition-all hover:bg-[#2D2D2D] hover:text-white"
          >
            <span>Saknar du noko i menyen?</span>
            <span className="text-xl transition-transform group-hover:translate-x-1">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default PubInfoList;
