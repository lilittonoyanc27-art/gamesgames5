import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Hash, 
  User, 
  FileText, 
  Sparkles, 
  ChevronRight, 
  RotateCcw, 
  Trophy, 
  Home,
  CheckCircle2,
  XCircle,
  BookOpen
} from 'lucide-react';

// --- Types & Data ---

type GameType = 'numbers' | 'gender' | 'articles' | 'accents' | null;

interface Question {
  id: number;
  prompt: string;
  options: string[];
  correct: string;
  explanation: string;
}

const NUMBERS_DATA: Question[] = [
  { id: 1, prompt: "15", options: ["quince", "cinco", "diez"], correct: "quince", explanation: "15-ը իսպաներեն 'quince' է:" },
  { id: 2, prompt: "22", options: ["veintidós", "veinte", "dos"], correct: "veintidós", explanation: "22-ը 'veintidós' է (շեշտով):" },
  { id: 3, prompt: "100", options: ["cien", "ciento", "mil"], correct: "cien", explanation: "100-ը առանձին 'cien' է:" },
  { id: 4, prompt: "500", options: ["quinientos", "cincocientos", "cinco mil"], correct: "quinientos", explanation: "500-ը բացառություն է՝ 'quinientos':" },
  { id: 5, prompt: "11", options: ["once", "doce", "trece"], correct: "once", explanation: "11-ը 'once' է:" },
  { id: 6, prompt: "30", options: ["treinta", "trece", "treinta y uno"], correct: "treinta", explanation: "30-ը 'treinta' է:" },
  { id: 7, prompt: "16", options: ["dieciséis", "diez y seis", "diez y seis"], correct: "dieciséis", explanation: "16-ը 'dieciséis' է (մեկ բառով):" },
  { id: 8, prompt: "70", options: ["setenta", "sesenta", "setenta y uno"], correct: "setenta", explanation: "70-ը 'setenta' է (մի շփոթեք sesenta-ի հետ):" },
  { id: 9, prompt: "900", options: ["novecientos", "nuevecientos", "nueve mil"], correct: "novecientos", explanation: "900-ը 'novecientos' է:" },
  { id: 10, prompt: "21", options: ["veintiuno", "veinte y uno", "veintiun"], correct: "veintiuno", explanation: "21-ը 'veintiuno' է:" },
  { id: 11, prompt: "40", options: ["cuarenta", "cuatro", "cuarenta y cinco"], correct: "cuarenta", explanation: "40-ը 'cuarenta' է:" },
  { id: 12, prompt: "13", options: ["trece", "tres", "trenta"], correct: "trece", explanation: "13-ը 'trece' է:" },
  { id: 13, prompt: "50", options: ["cincuenta", "cinco", "cinco y diez"], correct: "cincuenta", explanation: "50-ը 'cincuenta' է:" },
  { id: 14, prompt: "80", options: ["ochenta", "ocho", "ochenta y uno"], correct: "ochenta", explanation: "80-ը 'ochenta' է:" },
  { id: 15, prompt: "60", options: ["sesenta", "setenta", "seis"], correct: "sesenta", explanation: "60-ը 'sesenta' է:" },
  { id: 16, prompt: "200", options: ["doscientos", "dos cientos", "dos mil"], correct: "doscientos", explanation: "200-ը 'doscientos' է:" },
  { id: 17, prompt: "12", options: ["doce", "diez", "dos"], correct: "doce", explanation: "12-ը 'doce' է:" },
  { id: 18, prompt: "1000", options: ["mil", "un mil", "cien"], correct: "mil", explanation: "1000-ը 'mil' է:" },
  { id: 19, prompt: "14", options: ["catorce", "cuatro", "cuarenta"], correct: "catorce", explanation: "14-ը 'catorce' է:" },
  { id: 20, prompt: "31", options: ["treinta y uno", "treintauno", "veintiuno"], correct: "treinta y uno", explanation: "31-ը 'treinta y uno' է:" },
];

const GENDER_DATA: Question[] = [
  { id: 1, prompt: "Libro (Գիրք)", options: ["Masculino", "Femenino"], correct: "Masculino", explanation: "-o -ով ավարտվող բառերը սովորաբար արական են:" },
  { id: 2, prompt: "Mesa (Սեղան)", options: ["Masculino", "Femenino"], correct: "Femenino", explanation: "-a -ով ավարտվող բառերը սովորաբար իգական են:" },
  { id: 3, prompt: "Problema (Խնդիր)", options: ["Masculino", "Femenino"], correct: "Masculino", explanation: "-ma -ով ավարտվող հունական արմատով բառերը արական են:" },
  { id: 4, prompt: "Canción (Երգ)", options: ["Masculino", "Femenino"], correct: "Femenino", explanation: "-ción -ով ավարտվող բառերը իգական են:" },
  { id: 5, prompt: "Día (Օր)", options: ["Masculino", "Femenino"], correct: "Masculino", explanation: "Día-ն բացառություն է, այն արական է:" },
  { id: 6, prompt: "Mano (Ձեռք)", options: ["Masculino", "Femenino"], correct: "Femenino", explanation: "Mano-ն բացառություն է, այն իգական է (la mano):" },
  { id: 7, prompt: "Ciudad (Քաղաք)", options: ["Masculino", "Femenino"], correct: "Femenino", explanation: "-dad -ով ավարտվող բառերը իգական են:" },
  { id: 8, prompt: "Coche (Մեքենա)", options: ["Masculino", "Femenino"], correct: "Masculino", explanation: "Coche (մեքենա) բառը արական է:" },
  { id: 9, prompt: "Flor (Ծաղիկ)", options: ["Masculino", "Femenino"], correct: "Femenino", explanation: "Flor-ը իգական է:" },
  { id: 10, prompt: "Sofá (Բազմոց)", options: ["Masculino", "Femenino"], correct: "Masculino", explanation: "Sofá-ն արական է:" },
  { id: 11, prompt: "Leche (Կաթ)", options: ["Masculino", "Femenino"], correct: "Femenino", explanation: "Leche-ն իգական է:" },
  { id: 12, prompt: "Avión (Ինքնաթիռ)", options: ["Masculino", "Femenino"], correct: "Masculino", explanation: "Avión-ը արական է:" },
  { id: 13, prompt: "Radio (Ռադիո)", options: ["Masculino", "Femenino"], correct: "Femenino", explanation: "Radio-ն սովորաբար իգական է (la radio):" },
  { id: 14, prompt: "Luz (Լույս)", options: ["Masculino", "Femenino"], correct: "Femenino", explanation: "Luz-ը իգական է:" },
  { id: 15, prompt: "Mapa (Քարտեզ)", options: ["Masculino", "Femenino"], correct: "Masculino", explanation: "Mapa-ն բացառություն է, այն արական է:" },
  { id: 16, prompt: "Pared (Պատ)", options: ["Masculino", "Femenino"], correct: "Femenino", explanation: "Pared-ը իգական է:" },
  { id: 17, prompt: "Hombre (Տղամարդ)", options: ["Masculino", "Femenino"], correct: "Masculino", explanation: "Իհարկե արական է:" },
  { id: 18, prompt: "Mujer (Կին)", options: ["Masculino", "Femenino"], correct: "Femenino", explanation: "Իհարկե իգական է:" },
  { id: 19, prompt: "Tema (Թեմա)", options: ["Masculino", "Femenino"], correct: "Masculino", explanation: "-ma -ով ավարտվող բառերը արական են:" },
  { id: 20, prompt: "Clase (Դասարան)", options: ["Masculino", "Femenino"], correct: "Femenino", explanation: "Clase-ն իգական է:" },
];

const ARTICLES_DATA: Question[] = [
  { id: 1, prompt: "___ chico (որոշյալ)", options: ["El", "La", "Los"], correct: "El", explanation: "Արական եզակի որոշյալ արտիկլը 'El' է:" },
  { id: 2, prompt: "___ chicas (որոշյալ)", options: ["Las", "La", "Los"], correct: "Las", explanation: "Իգական հոգնակի որոշյալ արտիկլը 'Las' է:" },
  { id: 3, prompt: "___ casa (անորոշ)", options: ["Una", "Un", "Unas"], correct: "Una", explanation: "Իգական եզակի անորոշ արտիկլը 'Una' է:" },
  { id: 4, prompt: "___ amigos (անորոշ)", options: ["Unos", "Un", "Los"], correct: "Unos", explanation: "Արական հոգնակի անորոշ արտիկլը 'Unos' է:" },
  { id: 5, prompt: "___ libro (որոշյալ)", options: ["El", "Un", "La"], correct: "El", explanation: "Libro-ն արական է, որոշյալը՝ 'El':" },
  { id: 6, prompt: "___ mesa (անորոշ)", options: ["Una", "Un", "La"], correct: "Una", explanation: "Mesa-ն իգական է, անորոշը՝ 'Una':" },
  { id: 7, prompt: "___ coches (որոշյալ)", options: ["Los", "El", "Las"], correct: "Los", explanation: "Coches-ը արական հոգնակի է, որոշյալը՝ 'Los':" },
  { id: 8, prompt: "___ ventana (որոշյալ)", options: ["La", "El", "Una"], correct: "La", explanation: "Ventana-ն իգական է, որոշյալը՝ 'La':" },
  { id: 9, prompt: "___ hombres (անորոշ)", options: ["Unos", "Un", "Los"], correct: "Unos", explanation: "Hombres-ը հոգնակի արական է, անորոշը՝ 'Unos':" },
  { id: 10, prompt: "___ mujer (որոշյալ)", options: ["La", "El", "Una"], correct: "La", explanation: "Mujer-ը իգական է, որոշյալը՝ 'La':" },
  { id: 11, prompt: "___ gatos (որոշյալ)", options: ["Los", "Las", "Unos"], correct: "Los", explanation: "Gatos-ը արական հոգնակի է, որոշյալը՝ 'Los':" },
  { id: 12, prompt: "___ flor (անորոշ)", options: ["Una", "Un", "La"], correct: "Una", explanation: "Flor-ը իգական է, անորոշը՝ 'Una':" },
  { id: 13, prompt: "___ sillas (որոշյալ)", options: ["Las", "Los", "Unas"], correct: "Las", explanation: "Sillas-ը իգական հոգնակի է, որոշյալը՝ 'Las':" },
  { id: 14, prompt: "___ manos (որոշյալ)", options: ["Las", "Los", "La"], correct: "Las", explanation: "Mano-ն իգական է, հոգնակին՝ 'Las manos':" },
  { id: 15, prompt: "___ problema (որոշյալ)", options: ["El", "La", "Los"], correct: "El", explanation: "Problema-ն արական է, որոշյալը՝ 'El':" },
  { id: 16, prompt: "___ aviones (անորոշ)", options: ["Unos", "Unas", "Los"], correct: "Unos", explanation: "Aviones-ը արական հոգնակի է, անորոշը՝ 'Unos':" },
  { id: 17, prompt: "___ luz (որոշյալ)", options: ["La", "El", "Las"], correct: "La", explanation: "Luz-ը իգական է, որոշյալը՝ 'La':" },
  { id: 18, prompt: "___ mapas (անորոշ)", options: ["Unos", "Unas", "Los"], correct: "Unos", explanation: "Mapas-ը արական է, անորոշը՝ 'Unos':" },
  { id: 19, prompt: "___ canción (անորոշ)", options: ["Una", "Un", "La"], correct: "Una", explanation: "Canción-ը իգական է, անորոշը՝ 'Una':" },
  { id: 20, prompt: "___ ciudad (որոշյալ)", options: ["La", "El", "Una"], correct: "La", explanation: "Ciudad-ը իգական է, որոշյալը՝ 'La':" },
];

const ACCENTS_DATA: Question[] = [
  { id: 1, prompt: "Cancion", options: ["Canción", "Cáncion", "Cancion"], correct: "Canción", explanation: "Aguda բառ, որն ավարտվում է 'n'-ով: Պետք է tilde դնել վերջին վանկի վրա:" },
  { id: 2, prompt: "Arbol", options: ["Árbol", "Arból", "Arbol"], correct: "Árbol", explanation: "Llana բառ, որն ավարտվում է 'l'-ով: Պետք է tilde դնել նախավերջին վանկի վրա:" },
  { id: 3, prompt: "Ingles", options: ["Inglés", "Íngles", "Ingles"], correct: "Inglés", explanation: "Aguda բառ, որն ավարտվում է 's'-ով: Պետք է tilde դնել վերջին վանկի վրա:" },
  { id: 4, prompt: "Lapiz", options: ["Lápiz", "Lapíz", "Lapiz"], correct: "Lápiz", explanation: "Llana բառ, որն ավարտվում է 'z'-ով: Պետք է tilde դնել նախավերջին վանկի վրա:" },
  { id: 5, prompt: "Cafe", options: ["Café", "Cáfe", "Cafe"], correct: "Café", explanation: "Aguda բառ, որն ավարտվում է ձայնավորով: Պետք է tilde դնել վերջին վանկի վրա:" },
  { id: 6, prompt: "Facil", options: ["Fácil", "Facíl", "Facil"], correct: "Fácil", explanation: "Llana բառ, որն ավարտվում է 'l'-ով: Պետք է tilde դնել նախավերջին վանկի վրա:" },
  { id: 7, prompt: "Avion", options: ["Avión", "Ávion", "Avion"], correct: "Avión", explanation: "Aguda բառ, որն ավարտվում է 'n'-ով: Պետք է tilde դնել վերջին վանկի վրա:" },
  { id: 8, prompt: "Util", options: ["Útil", "Utíl", "Util"], correct: "Útil", explanation: "Llana բառ, որն ավարտվում է 'l'-ով: Պետք է tilde դնել նախավերջին վանկի վրա:" },
  { id: 9, prompt: "Hablo (Անցյալ)", options: ["Habló", "Háblo", "Hablo"], correct: "Habló", explanation: "Երրորդ դեմք անցյալի դեպքում շեշտը վերջում է:" },
  { id: 10, prompt: "Jamas", options: ["Jamás", "Jámas", "Jamas"], correct: "Jamás", explanation: "Aguda բառ, որն ավարտվում է 's'-ով: Պետք է tilde դնել վերջին վանկի վրա:" },
  { id: 11, prompt: "Dificil", options: ["Difícil", "Dificíl", "Dificil"], correct: "Difícil", explanation: "Llana բառ, որն ավարտվում է 'l'-ով: Պետք է tilde դնել նախավերջին վանկի վրա:" },
  { id: 12, prompt: "Exito", options: ["Éxito", "Exíto", "Exito"], correct: "Éxito", explanation: "Esdrújula բառերը միշտ շեշտվում են երրորդ վերջին վանկի վրա:" },
  { id: 13, prompt: "Telefono", options: ["Teléfono", "Telefóno", "Telefono"], correct: "Teléfono", explanation: "Esdrújula բառերը միշտ շեշտվում են:" },
  { id: 14, prompt: "Carcel", options: ["Cárcel", "Carcél", "Carcel"], correct: "Cárcel", explanation: "Llana բառ, որն ավարտվում է 'l'-ով: Պետք է tilde դնել նախավերջին վանկի վրա:" },
  { id: 15, prompt: "Musica", options: ["Música", "Musíca", "Musica"], correct: "Música", explanation: "Esdrújula բառերը միշտ շեշտվում են:" },
  { id: 16, prompt: "Azucar", options: ["Azúcar", "Azucár", "Azucar"], correct: "Azúcar", explanation: "Llana բառ, որն ավարտվում է 'r'-ով: Պետք է tilde դնել նախավերջին վանկի վրա:" },
  { id: 17, prompt: "Grafico", options: ["Gráfico", "Grafíco", "Grafico"], correct: "Gráfico", explanation: "Esdrújula բառերը միշտ շեշտվում են:" },
  { id: 18, prompt: "Comio", options: ["Comió", "Cómio", "Comio"], correct: "Comió", explanation: "Անցյալ ժամանակի շեշտը վերջին վանկի վրա է:" },
  { id: 19, prompt: "Angel", options: ["Ángel", "Angél", "Angel"], correct: "Ángel", explanation: "Llana բառ, որն ավարտվում է 'l'-ով: Պետք է tilde դնել նախավերջին վանկի վրա:" },
  { id: 20, prompt: "Pajaro", options: ["Pájaro", "Pajáro", "Pajaro"], correct: "Pájaro", explanation: "Esdrújula բառերը միշտ շեշտվում են:" },
];

// --- Main Components ---

export default function SpanishGamesSuite() {
  const [activeGame, setActiveGame] = useState<GameType>(null);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [isAnswering, setIsAnswering] = useState(false);

  const games = {
    numbers: { title: 'Թվեր', icon: Hash, data: NUMBERS_DATA, color: 'from-blue-600 to-sky-400' },
    gender: { title: 'Սեռ', icon: User, data: GENDER_DATA, color: 'from-purple-600 to-pink-400' },
    articles: { title: 'Արտիկլներ', icon: FileText, data: ARTICLES_DATA, color: 'from-emerald-600 to-teal-400' },
    accents: { title: 'Շեշտադրություն', icon: Sparkles, data: ACCENTS_DATA, color: 'from-orange-600 to-yellow-400' },
  };

  const startGame = (game: GameType) => {
    setActiveGame(game);
    setStep(0);
    setScore(0);
    setFeedback(null);
  };

  const handleAnswer = (option: string) => {
    if (isAnswering || !activeGame) return;
    setIsAnswering(true);

    const data = games[activeGame].data;
    const isCorrect = option === data[step].correct;

    if (isCorrect) {
      setScore(s => s + 1);
      setFeedback('correct');
    } else {
      setFeedback('wrong');
    }

    setTimeout(() => {
      setFeedback(null);
      setIsAnswering(false);
      if (step < data.length - 1) {
        setStep(s => s + 1);
      } else {
        // Handled via state transition in render
      }
    }, isCorrect ? 1500 : 3500);
  };

  const currentQuestions = activeGame ? games[activeGame].data : [];
  const isFinished = activeGame && step === currentQuestions.length - 1 && feedback === null && !isAnswering;

  return (
    <div className="min-h-screen bg-sky-950 text-white font-sans selection:bg-sky-500 selection:text-white">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[800px] h-[800px] bg-blue-600/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[800px] h-[800px] bg-sky-500/10 blur-[150px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-12 min-h-screen flex flex-col">
        <AnimatePresence mode="wait">
          {!activeGame && (
            <motion.div
              key="menu"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="space-y-12 my-auto"
            >
              <div className="text-center space-y-4">
                <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none">
                  Իսպաներենի <br/> <span className="text-sky-400 italic">Վարպետ</span>
                </h1>
                <p className="text-slate-400 font-bold text-xl uppercase tracking-widest">Ընտրեք վարժությունը</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {(Object.keys(games) as GameType[]).map((key) => {
                  if (!key) return null;
                  const game = games[key];
                  const Icon = game.icon;
                  return (
                    <button
                      key={key}
                      onClick={() => startGame(key)}
                      className="group relative p-8 rounded-[2.5rem] bg-white/5 border border-white/10 hover:border-white/20 transition-all hover:scale-[1.02] flex items-center gap-6 text-left"
                    >
                      <div className={`p-5 rounded-3xl bg-gradient-to-br ${game.color} shadow-lg shadow-black/20 group-hover:scale-110 transition-transform`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-black uppercase tracking-tight">{game.title}</h3>
                        <p className="text-slate-500 text-sm font-bold uppercase tracking-widest">20 Հարց</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {activeGame && step < currentQuestions.length && !isFinished && (
            <motion.div
              key="playing"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8 flex-grow flex flex-col justify-center"
            >
              <div className="flex justify-between items-center bg-white/5 backdrop-blur-xl p-6 rounded-[2rem] border border-white/10">
                <div className="flex items-center gap-4">
                  <button onClick={() => setActiveGame(null)} className="p-3 hover:bg-white/10 rounded-full transition-colors">
                    <Home className="w-6 h-6" />
                  </button>
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-widest text-sky-400">Վարժություն</div>
                    <div className="text-lg font-black uppercase italic">{games[activeGame].title}</div>
                  </div>
                </div>
                <div className="text-right">
                   <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">Առաջընթաց</div>
                   <div className="text-2xl font-black">{step + 1} / {currentQuestions.length}</div>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-xl p-10 md:p-16 rounded-[4rem] border border-white/10 shadow-2xl relative overflow-hidden transition-all">
                <div className="space-y-12">
                   <div className="space-y-4 text-center">
                     <div className="text-xs font-black uppercase tracking-[0.5em] text-sky-400">Հարց</div>
                     <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-tight">
                        {currentQuestions[step].prompt}
                     </h2>
                   </div>

                   <div className={`grid gap-4 ${currentQuestions[step].options.length > 2 ? 'grid-cols-1 md:grid-cols-3' : 'grid-cols-1 md:grid-cols-2'}`}>
                     {currentQuestions[step].options.map((opt) => (
                       <button
                         key={opt}
                         disabled={isAnswering}
                         onClick={() => handleAnswer(opt)}
                         className={`p-8 rounded-[2rem] font-black text-2xl transition-all border-b-8 active:translate-y-2 active:border-b-0 flex flex-col items-center justify-center min-h-[120px] ${
                           feedback === 'correct' && opt === currentQuestions[step].correct
                             ? 'bg-emerald-500 border-emerald-700 text-white'
                             : feedback === 'wrong' && opt === currentQuestions[step].correct
                             ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                             : feedback === 'wrong' && opt !== currentQuestions[step].correct
                             ? 'bg-rose-500 border-rose-800 text-white'
                             : 'bg-white/5 border-white/10 hover:bg-white/10 text-white'
                         }`}
                       >
                         {opt}
                       </button>
                     ))}
                   </div>
                </div>

                <AnimatePresence>
                  {feedback && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className={`mt-10 p-8 rounded-[2rem] border-4 flex flex-col gap-3 ${feedback === 'correct' ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-rose-500/10 border-rose-500/30'}`}
                    >
                      <div className={`flex items-center gap-3 text-2xl font-black uppercase tracking-widest italic ${feedback === 'correct' ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {feedback === 'correct' ? <CheckCircle2 className="w-8 h-8" /> : <XCircle className="w-8 h-8" />}
                        {feedback === 'correct' ? 'Ճիշտ է!' : 'Սխալ է'}
                      </div>
                      <p className="text-lg font-bold text-slate-200">
                        {currentQuestions[step].explanation}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden border border-white/5">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${((step + 1) / currentQuestions.length) * 100}%` }}
                  className="h-full bg-sky-400 shadow-[0_0_20px_rgba(56,189,248,0.5)]"
                />
              </div>
            </motion.div>
          )}

          {isFinished && (
             <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white/5 backdrop-blur-xl p-12 md:p-20 rounded-[4rem] border border-white/10 shadow-2xl text-center space-y-12 my-auto"
            >
              <div className="space-y-6">
                 <div className="w-32 h-32 bg-sky-500 rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-sky-500/20">
                    <Trophy className="w-16 h-16 text-white" />
                 </div>
                 <div className="space-y-2">
                    <h2 className="text-6xl font-black tracking-tighter uppercase">Ավարտ!</h2>
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">Արդյունքներ</p>
                 </div>
              </div>

              <div className="p-10 bg-white/5 rounded-[3rem] border border-white/10">
                 <div className="text-8xl font-black text-white tracking-tighter">
                    {score} <span className="text-sky-400 text-3xl">/ {currentQuestions.length}</span>
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <button
                   onClick={() => setActiveGame(null)}
                   className="py-6 bg-white/5 hover:bg-white/10 text-white rounded-3xl font-black text-sm uppercase tracking-widest transition-all"
                 >
                   Գլխավոր էջ
                 </button>
                 <button
                   onClick={() => startGame(activeGame)}
                   className="py-6 bg-sky-500 hover:bg-sky-400 text-white rounded-3xl font-black text-sm uppercase tracking-widest transition-all shadow-xl shadow-sky-500/20 flex items-center justify-center gap-3"
                 >
                   <RotateCcw className="w-5 h-5" /> Կրկնել
                 </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&display=swap');
        
        .font-sans {
          font-family: 'Inter', system-ui, sans-serif;
        }

        h1, h2, h3, button, span, p, div {
          font-family: 'Inter', sans-serif !important;
        }
      `}} />
    </div>
  );
}
