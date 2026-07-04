import { useState } from 'react';
import { Wheat, Milk, Fish, Nut, Egg, Bean, Droplets, Cookie, Leaf, Shell, CircleAlert, Cherry } from 'lucide-react';

// ─── Types ───────────────────────────────────────────────────────────
interface MenuItem {
  name: string;
  description?: string;
  price: string;
  allergens?: number[];
  boldName?: boolean;
}

interface MenuSectionProps {
  title: string;
  items: MenuItem[];
  variant: 'gold' | 'salmon' | 'green' | 'pink';
  className?: string;
}

// ─── Allergen Legend ─────────────────────────────────────────────────
const allergenMap: Record<number, { icon: React.ReactNode; color: string; label: string }> = {
  1: { icon: <Wheat size={10} />, color: '#8B6914', label: 'Gluten' },
  2: { icon: <Shell size={10} />, color: '#D4A574', label: 'Crustáceos' },
  3: { icon: <Egg size={10} />, color: '#C9A84C', label: 'Huevos' },
  4: { icon: <Fish size={10} />, color: '#4A7C59', label: 'Pescado' },
  5: { icon: <Nut size={10} />, color: '#8B4513', label: 'Frutos secos' },
  6: { icon: <Bean size={10} />, color: '#6B8E23', label: 'Soja' },
  7: { icon: <Milk size={10} />, color: '#4682B4', label: 'Lácteos' },
  8: { icon: <Cherry size={10} />, color: '#CD853F', label: 'Frutos cáscara' },
  9: { icon: <Leaf size={10} />, color: '#2E8B57', label: 'Apio' },
  10: { icon: <Droplets size={10} />, color: '#DAA520', label: 'Mostaza' },
  11: { icon: <Cookie size={10} />, color: '#D2691E', label: 'Sésamo' },
  12: { icon: <Bean size={10} />, color: '#B8860B', label: 'Altramuces' },
  13: { icon: <Shell size={10} />, color: '#FF6347', label: 'Moluscos' },
  14: { icon: <CircleAlert size={10} />, color: '#4169E1', label: 'Sulfitos' },
};

// ─── Menu Item Component ─────────────────────────────────────────────
function MenuItemRow({ item }: { item: MenuItem }) {
  return (
    <div className="flex flex-col py-1">
      <div className="flex items-baseline justify-between gap-2">
        <div className="flex items-center gap-1.5 flex-wrap flex-1 min-w-0">
          <span className={`text-[13px] leading-tight ${item.boldName !== false ? 'font-bold' : ''} text-[#3D2B1F]`}>
            {item.name}
          </span>
          {item.allergens?.map((a) => (
            <span
              key={a}
              title={allergenMap[a]?.label || `Alergeno ${a}`}
              className="inline-flex items-center justify-center w-4 h-4 rounded-full text-white text-[8px] flex-shrink-0"
              style={{ backgroundColor: allergenMap[a]?.color || '#666' }}
            >
              {allergenMap[a]?.icon}
            </span>
          ))}
        </div>
        <span className="text-[13px] font-bold text-[#3D2B1F] flex-shrink-0">{item.price}</span>
      </div>
      {item.description && (
        <span className="text-[11px] text-[#5C4033] italic leading-tight pl-0">
          {item.description}
        </span>
      )}
    </div>
  );
}

// ─── Menu Section Component ──────────────────────────────────────────
function MenuSection({ title, items, variant, className = '' }: MenuSectionProps) {
  const bgMap = {
    gold: 'bg-[#C9A84C]',
    salmon: 'bg-[#D4A574]',
    green: 'bg-[#8FA68E]',
    pink: 'bg-[#C9A0A0]',
  };

  return (
    <div className={`border-[3px] border-[#3D2B1F] p-3 ${bgMap[variant]} ${className}`}>
      <div className="flex items-center gap-2 mb-2">
        <h2 className="menu-title text-[16px] text-[#3D2B1F] uppercase tracking-wider">{title}</h2>
        <div className="flex-1 border-b-2 border-dotted border-[#3D2B1F]" />
      </div>
      <div className="divide-y divide-[#3D2B1F]/20">
        {items.map((item, i) => (
          <MenuItemRow key={i} item={item} />
        ))}
      </div>
    </div>
  );
}

// ─── Allergen Legend Sidebar ─────────────────────────────────────────
function AllergenLegend() {
  const items = [
    { num: 1, label: 'GLUTEN', color: '#8B6914' },
    { num: 2, label: 'CRUSTÁCEOS', color: '#D4A574' },
    { num: 3, label: 'HUEVOS', color: '#C9A84C' },
    { num: 4, label: 'PESCADO', color: '#4A7C59' },
    { num: 5, label: 'FRUTOS SECOS', color: '#8B4513' },
    { num: 6, label: 'SOJA', color: '#6B8E23' },
    { num: 7, label: 'LÁCTEOS', color: '#4682B4' },
    { num: 8, label: 'FRUTOS CÁSCARA', color: '#CD853F' },
    { num: 9, label: 'APIO', color: '#2E8B57' },
    { num: 10, label: 'MOSTAZA', color: '#DAA520' },
    { num: 11, label: 'SÉSAMO', color: '#D2691E' },
    { num: 12, label: 'ALTRAMUCES', color: '#B8860B' },
    { num: 13, label: 'MOLUSCOS', color: '#FF6347' },
    { num: 14, label: 'SULFITOS', color: '#4169E1' },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 py-3 border-t-2 border-b-2 border-[#3D2B1F]">
      {items.map((a) => (
        <div key={a.num} className="flex items-center gap-1">
          <span
            className="inline-flex items-center justify-center w-4 h-4 rounded-full text-white text-[8px]"
            style={{ backgroundColor: a.color }}
          >
            {allergenMap[a.num]?.icon}
          </span>
          <span className="text-[10px] font-semibold text-[#3D2B1F]">{a.label}</span>
        </div>
      ))}
    </div>
  );
}

// ─── Main App ────────────────────────────────────────────────────────
function App() {
  const [activeTab, setActiveTab] = useState<'carta' | 'alergenos'>('carta');

  // ─── PAGE 1 DATA ─────────────────────────────────────────────────
  const entrantes: MenuItem[] = [
    { name: 'CHORIZO CRIOLLO', price: '3,00 €', allergens: [7] },
    { name: 'MORCILLA', price: '3,00 €', allergens: [7] },
    { name: 'EMPANADILLA ARGENTINA', price: '3,50 €', allergens: [1, 7] },
    { name: 'PROVOLONE', price: '10,00 €', allergens: [7, 10] },
    { name: 'PROVOLONE PRESIDENTE', description: '(con chorizo)', price: '11,00 €', allergens: [7, 10] },
    { name: 'BRUSQUETA', description: '(tomate y mozzarella)', price: '6,00 €', allergens: [1, 7] },
    { name: 'BRUSQUETA SERRANA', description: '(tomate, mozzarella y jamón serrano)', price: '7,00 €', allergens: [1, 7] },
  ];

  const huerta: MenuItem[] = [
    { name: 'ENSALADA CÉSAR', description: '(lechuga, pollo asado, crutones, parmesano, aderezado con salsa César)', price: '12,00 €', allergens: [1, 3, 7] },
    { name: 'ENSALADA DE QUESO DE CABRA', description: '(lechuga, queso de cabra, tomate cherry y nueces, aderezada con vinagre balsámico de Módena)', price: '12,00 €', allergens: [1, 5, 7] },
    { name: 'ENSALADA TEMPLADA DE GULAS', description: '(rúcula y gulas, aderezada con vinagre de Jerez)', price: '12,00 €', allergens: [1, 3, 4] },
    { name: 'CARPACHO DE CALABACÍN', description: '(calabacín, tomate cherry y parmesano, aderezado con salsa de pesto)', price: '10,00 €', allergens: [5, 7] },
  ];

  const pizzasLeft: MenuItem[] = [
    { name: 'MARGARITA', price: '11,50 €' },
    { name: 'PROSCIUTTO', description: '(jamón york)', price: '12,50 €', allergens: [7] },
    { name: 'ROMANA', description: '(jamón serrano y parmesano)', price: '13,00 €', allergens: [7] },
    { name: 'SERRANA', description: '(jamón serrano y tomate natural)', price: '13,00 €', allergens: [7] },
    { name: 'PISCINA', description: '(salchichas y beicon)', price: '12,50 €', allergens: [7] },
    { name: 'MARINERA', description: '(gambas, atún y palometa)', price: '13,50 €', allergens: [2, 4, 14] },
    { name: 'HORTOLANA', description: '(calabacín y berenjena)', price: '12,50 €' },
    { name: 'B&R', description: '(beicon y roquefort)', price: '12,50 €', allergens: [7] },
    { name: 'CAPRICHOSA', description: '(jamón serrano, aceitunas negras, alcaparras y anchoas)', price: '13,50 €', allergens: [4, 7] },
    { name: 'CAMPERA', description: '(beicon, chorizo, jamón serrano y anchoas)', price: '13,50 €', allergens: [4, 7] },
    { name: 'RUSTICA', description: '(beicon y cebolla)', price: '12,50 €', allergens: [7] },
    { name: 'TUNA', description: '(atún y cebolla)', price: '12,50 €', allergens: [4] },
    { name: 'CUATRO QUESOS', description: '(parmesano, roquefort y emmental)', price: '13,00 €', allergens: [7] },
    { name: 'PRESIDENTE', description: '(chorizo picante)', price: '12,50 €', allergens: [7] },
    { name: 'PRESIDENTE ESPECIAL', description: '(chorizo picante y cebolla roja)', price: '13,00 €', allergens: [7] },
  ];

  const pizzasRight: MenuItem[] = [
    { name: 'CUATRO ESTACIONES', description: '(jamón york, alcachofas, aceitunas y champiñones)', price: '13,50 €', allergens: [7] },
    { name: 'CARBONARA', description: '(nata y beicon)', price: '12,50 €', allergens: [3, 7] },
    { name: 'GAMBERETTI', description: '(gambas y ajo)', price: '13,50 €', allergens: [2, 7] },
    { name: 'BIANCA', description: '(base sin tomate, parmesano y emmental)', price: '12,50 €', allergens: [7] },
    { name: 'MARIACHI', description: '(base sin tomate, parmesano, emmental y guindillas)', price: '13,00 €', allergens: [7] },
    { name: 'ANCHOAS', description: '(anchoas)', price: '13,00 €', allergens: [4] },
    { name: 'SICILIANA', description: '(anchoas, aceitunas y alcaparras)', price: '13,50 €', allergens: [4, 14] },
    { name: 'DULCINEA', description: '(jamón york y cebolla blanca)', price: '12,50 €', allergens: [7] },
    { name: 'HAWAIANA', description: '(jamón york y piña)', price: '12,50 €', allergens: [7, 14] },
    { name: 'DIABLO', description: '(chorizo picante y guindilla)', price: '13,00 €', allergens: [7] },
    { name: 'RÚCULA', description: '(queso de cabra, rúcula y nueces)', price: '13,50 €', allergens: [5, 7] },
    { name: 'BARBACOA', description: '(carne picada y salsa barbacoa)', price: '13,50 €', allergens: [7, 10, 14] },
    { name: 'PRIMAVERA', description: '(pimiento, cebolla, chorizo y jamón york)', price: '13,50 €', allergens: [7] },
    { name: 'ROCHE', description: '(jamón york, chorizo, champiñones y huevo)', price: '13,50 €', allergens: [3, 7] },
  ];

  // ─── PAGE 2 DATA ─────────────────────────────────────────────────
  const pasta: MenuItem[] = [
    { name: 'ESPAGUETI CARBONARA', price: '12,00 €', allergens: [1, 3, 7] },
    { name: 'ESPAGUETI BOLOÑESA', price: '12,00 €', allergens: [7] },
    { name: 'PENNE AL PESTO', price: '11,50 €', allergens: [1, 5, 7] },
    { name: 'TORTELINI CUATRO QUESOS', price: '11,50 €', allergens: [1, 3, 7] },
  ];

  const lasanas: MenuItem[] = [
    { name: 'LASAÑA CASERA DE CARNE', price: '13,50 €', allergens: [1, 7, 3, 10] },
    { name: 'LASAÑA CASERA DE VERDURAS', description: '(berenjenas, calabacines, queso de cabra y pesto)', price: '12,50 €', allergens: [1, 5, 7] },
  ];

  const carnes: MenuItem[] = [
    { name: 'TERNERA', price: '', boldName: false },
    { name: 'ENTRECOT DE TERNERA', price: '18,00 €' },
    { name: 'TECLAS', description: '(tomate, cebolla, pimiento y beicon)', price: '15,00 €', allergens: [7] },
    { name: 'CERDO IBÉRICO', price: '', boldName: false },
    { name: 'COSTILLAR CON SALSA BARBACOA', price: '16,00 €', allergens: [1, 7, 10, 14] },
    { name: 'SECRETO', price: '16,00 €' },
    { name: 'SOLOMILLO ACOMPAÑADO', description: 'DE UNA DE NUESTRAS SALSAS', price: '15,00 €', allergens: [7] },
    { name: 'BROCHETA', description: '(tomate, cebolla, pimiento y beicon)', price: '' },
    { name: 'POLLO', price: '', boldName: false },
    { name: 'PECHUGA ACOMPAÑADA', description: '(contramuslo) CON UNA DE NUESTRAS SALSAS', price: '11,50 €', allergens: [7] },
    { name: 'BROCHETA', description: '(tomate, cebolla, pimiento y beicon)', price: '13,50 €' },
  ];

  const parrilladas: MenuItem[] = [
    { name: 'PARRILLADA DE CERDO IBÉRICO', price: '34,50 €' },
    { name: 'PARRILLADA DE VERDURAS', description: '(berenjena, calabacín, champiñón, tomate, espárrago, zanahoria, cebolla, pimiento y patata)', price: '15,50 €' },
  ];

  const hamburguesas: MenuItem[] = [
    { name: 'CAMPERA', description: '(beicon, tomate natural, cebolla a la parrilla, lechuga y salsa casera de mostaza a la antigua)', price: '', allergens: [3, 7, 10] },
    { name: 'TEX-MEX', description: '(queso, guacamole, picadillo de pimiento, maíz, tomate y jalapeños)', price: '', allergens: [7] },
    { name: 'TENNESSEE', description: '(tomate, aros de cebolla, cebolla crispi, beicon y salsa barbacoa)', price: '', allergens: [1, 3, 7, 10, 14] },
    { name: 'CASTIZA', description: '(queso de cabra, rúcula y cebolla caramelizada)', price: '', allergens: [5, 7] },
    { name: 'ROCHE', description: '(queso, lechuga, tomate, cebolla y beicon)', price: '', allergens: [3, 7] },
  ];

  const postres: MenuItem[] = [
    { name: 'ARROZ CON LECHE', price: '4,50 €', allergens: [7] },
    { name: 'TARTA DE CHOCOLATE BLANCO/NEGRO CON GALLETAS', price: '4,50 €', allergens: [1, 3, 5, 7] },
    { name: 'MOUSSE DE CHOCOLATE NEGRO', price: '4,50 €', allergens: [3, 7] },
    { name: 'NATILLAS CON GALLETAS', price: '4,50 €', allergens: [1, 3, 7] },
    { name: 'FLAN DE HUEVO', price: '4,50 €', allergens: [3] },
  ];

  return (
    <div className="min-h-screen bg-[#F5F0E1]">
      {/* ─── Header ──────────────────────────────────────────────── */}
      <header className="relative overflow-hidden border-b-4 border-[#3D2B1F]">
        <div className="absolute inset-0 bg-[#3D2B1F]" />
        <div className="relative max-w-4xl mx-auto px-4 py-6 flex flex-col items-center">
          <img
            src="/images/roche-logo.png"
            alt="ROCHE Pizzeria Parrilla"
            className="w-48 h-auto mb-2 drop-shadow-lg"
          />
          <p className="text-[#D4B96A] font-display text-sm tracking-[0.3em] uppercase">
            Carta Digital
          </p>
        </div>
      </header>

      {/* ─── Navigation ──────────────────────────────────────────── */}
      <nav className="sticky top-0 z-50 bg-[#3D2B1F] border-b-2 border-[#C9A84C]">
        <div className="max-w-4xl mx-auto flex justify-center">
          <button
            onClick={() => setActiveTab('carta')}
            className={`px-6 py-2 font-display text-sm tracking-wider uppercase transition-colors ${
              activeTab === 'carta'
                ? 'text-[#C9A84C] border-b-2 border-[#C9A84C]'
                : 'text-[#E8DFC8] hover:text-[#C9A84C]'
            }`}
          >
            La Carta
          </button>
          <button
            onClick={() => setActiveTab('alergenos')}
            className={`px-6 py-2 font-display text-sm tracking-wider uppercase transition-colors ${
              activeTab === 'alergenos'
                ? 'text-[#C9A84C] border-b-2 border-[#C9A84C]'
                : 'text-[#E8DFC8] hover:text-[#C9A84C]'
            }`}
          >
            Alérgenos
          </button>
        </div>
      </nav>

      {/* ─── Content ─────────────────────────────────────────────── */}
      <main className="max-w-4xl mx-auto px-4 py-6">
        {activeTab === 'carta' ? (
          <div className="space-y-6">
            {/* ─── PAGE 1 ────────────────────────────────────────── */}
            {/* Row 1: Entrantes + De la Huerta */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <MenuSection title="Entrantes" items={entrantes} variant="gold" />
              <MenuSection title="De la Huerta" items={huerta} variant="green" />
            </div>

            {/* ─── PIZZAS ────────────────────────────────────────── */}
            <div className="border-[3px] border-[#3D2B1F] bg-[#C9A84C] p-3 relative">
              <div className="flex items-center gap-2 mb-3">
                <h2 className="menu-title text-[18px] text-[#3D2B1F] uppercase tracking-wider">
                  Las Pizzas
                </h2>
                <div className="flex-1 border-b-2 border-dotted border-[#3D2B1F]" />
                <img
                  src="/images/pizza-illustration.png"
                  alt="Pizza"
                  className="w-16 h-16 object-contain absolute -top-3 -right-2 rotate-12"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
                <div className="divide-y divide-[#3D2B1F]/20">
                  {pizzasLeft.map((item, i) => (
                    <MenuItemRow key={i} item={item} />
                  ))}
                </div>
                <div className="divide-y divide-[#3D2B1F]/20">
                  {pizzasRight.map((item, i) => (
                    <MenuItemRow key={i} item={item} />
                  ))}
                </div>
              </div>
              <div className="mt-3 pt-2 border-t border-[#3D2B1F]/30 text-[11px] text-[#3D2B1F] italic text-center">
                *Nuestras pizzas están hechas con masa casera, base de tomate natural y mozzarella.
                <br />
                Ingrediente extra 1,00€
              </div>
            </div>

            {/* ─── PAGE 2 ────────────────────────────────────────── */}
            {/* Row: Pasta + Lasañas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <MenuSection title="Un Poco de Pasta" items={pasta} variant="gold" />
              <MenuSection title="Lasañas" items={lasanas} variant="green" />
            </div>

            {/* Carnes */}
            <div className="border-[3px] border-[#3D2B1F] bg-[#C9A84C] p-3">
              <div className="flex items-center gap-2 mb-2">
                <h2 className="menu-title text-[16px] text-[#3D2B1F] uppercase tracking-wider">Carnes</h2>
                <div className="flex-1 border-b-2 border-dotted border-[#3D2B1F]" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
                <div className="divide-y divide-[#3D2B1F]/20">
                  {carnes.map((item, i) => (
                    <MenuItemRow key={i} item={item} />
                  ))}
                </div>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-display font-bold text-[13px] text-[#3D2B1F] uppercase tracking-wide">
                        Parrilladas para Dos
                      </h3>
                      <div className="flex-1 border-b border-dotted border-[#3D2B1F]" />
                    </div>
                    <div className="divide-y divide-[#3D2B1F]/20">
                      {parrilladas.map((item, i) => (
                        <MenuItemRow key={i} item={item} />
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-display font-bold text-[13px] text-[#3D2B1F] uppercase tracking-wide">
                        Hamburguesas de Buey
                      </h3>
                      <span className="bg-[#3D2B1F] text-[#C9A84C] text-[10px] px-2 py-0.5 font-bold">13,00 €</span>
                    </div>
                    <div className="divide-y divide-[#3D2B1F]/20">
                      {hamburguesas.map((item, i) => (
                        <MenuItemRow key={i} item={item} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-3 pt-2 border-t border-[#3D2B1F]/30 text-[11px] text-[#3D2B1F] italic">
                *Todas nuestras hamburguesas van acompañadas de patatas fritas.
                <br />
                Ración Extra de patatas fritas 3,00€
                <br />
                Acompaña nuestros platos con salsas de mostaza a la antigua, pimienta o roquefort por 1,50€
              </div>
            </div>

            {/* ─── POSTRES ───────────────────────────────────────── */}
            <MenuSection title="Postres" items={postres} variant="pink" />

            {/* ─── Allergen Legend ───────────────────────────────── */}
            <AllergenLegend />

            {/* ─── Footer info ───────────────────────────────────── */}
            <div className="text-center text-[11px] text-[#5C4033] space-y-1 pb-4">
              <p>Alérgenos según lo establecido en el reglamento 1169/2011.</p>
              <p>Si tiene alguna alergia no recogida en esta carta, por favor indíquenoslo.</p>
              <p className="font-bold">Pan y Picos 2,00€ — IVA Incluido</p>
            </div>
          </div>
        ) : (
          /* ─── ALLERGEN INFO TAB ──────────────────────────────── */
          <div className="border-[3px] border-[#3D2B1F] bg-[#E8DFC8] p-6 space-y-4">
            <h2 className="menu-title text-xl text-center text-[#3D2B1F] mb-4">
              Información sobre Alérgenos
            </h2>
            <p className="text-sm text-[#5C4033] leading-relaxed text-center">
              De conformidad con el Reglamento (UE) nº 1169/2011 del Parlamento Europeo,
              le informamos sobre los alérgenos presentes en nuestros platos.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
              {Object.entries(allergenMap).map(([num, data]) => (
                <div
                  key={num}
                  className="flex items-center gap-3 p-2 bg-[#F5F0E1] border border-[#3D2B1F]/20"
                >
                  <span
                    className="inline-flex items-center justify-center w-8 h-8 rounded-full text-white"
                    style={{ backgroundColor: data.color }}
                  >
                    {data.icon}
                  </span>
                  <div>
                    <p className="font-bold text-[#3D2B1F] text-sm">{num}. {data.label}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-[#5C4033] text-center mt-4 italic">
              Si padece alguna alergia o intolerancia alimentaria, no dude en consultar con nuestro personal.
            </p>
          </div>
        )}
      </main>

      {/* ─── Footer ──────────────────────────────────────────────── */}
      <footer className="bg-[#3D2B1F] text-[#D4B96A] py-6 mt-8">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-2">
          <img
            src="/images/roche-logo.png"
            alt="ROCHE"
            className="w-24 h-auto mx-auto opacity-80"
          />
          <p className="font-display text-xs tracking-wider uppercase">
            Pizzeria · Parrilla
          </p>
          <p className="text-[10px] text-[#E8DFC8]/60">
            © 2024 ROCHE. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
