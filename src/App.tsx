import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, ChevronRight, ArrowRight, ShieldCheck, ShoppingCart } from 'lucide-react';

const questions = [
  {
    id: 'q1',
    title: 'Como você vende hoje?',
    options: [
      'Já tenho uma maquininha, mas quero trocar.',
      'Estou começando agora e preciso da minha primeira maquininha.',
      'Vendo apenas online/link de pagamento.'
    ]
  },
  {
    id: 'q2',
    title: 'Qual é a sua média de faturamento mensal no cartão?',
    options: [
      'Até R$ 2.000 por mês',
      'De R$ 2.000 a R$ 5.000 por mês',
      'De R$ 5.000 por mês a R$ 20.000,00/mês',
      'De R$ 20.000 para cima'
    ]
  },
  {
    id: 'q3',
    title: 'Você vai cadastrar a maquininha no CPF ou CNPJ?',
    options: [
      'CPF (Pessoa Física)',
      'CNPJ (Pessoa Jurídica)'
    ]
  },
  {
    id: 'q4',
    title: 'Qual é a sua maior urgência hoje?',
    options: [
      'Pagar taxas menores.',
      'Receber o dinheiro mais rápido (1 dia útil).',
      'Ter uma maquininha que não trava e tem bateria boa.',
      'Apenas pesquisando preços por enquanto.'
    ]
  }
];

export default function App() {
  const [hasStarted, setHasStarted] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const handleOptionSelect = (option: string) => {
    const currentQuestion = questions[currentStep];
    const newAnswers = { ...answers, [currentQuestion.id]: option };
    setAnswers(newAnswers);

    if (currentStep < questions.length - 1) {
      setTimeout(() => {
        setCurrentStep(currentStep + 1);
      }, 300);
    } else {
      // Finished
      setIsAnalyzing(true);
      setTimeout(() => {
        setIsAnalyzing(false);
        setShowResult(true);
      }, 2000);
    }
  };

  const isQualified = answers['q4'] !== 'Apenas pesquisando preços por enquanto.';

  const handleRestart = () => {
    setHasStarted(false);
    setCurrentStep(0);
    setAnswers({});
    setShowResult(false);
  };

  const whatsappLink = `https://wa.me/5592984560239?text=${encodeURIComponent("Olá, Loja Ton Manaus. Vim do formulário e fui pré-qualificado...!")}`;

  return (
    <>
      {/* Top Banner Exclusivo para Manaus */}
      <div className="w-full bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 py-3 text-center overflow-hidden relative shadow-md z-50">
        <motion.div
           animate={{
              left: ["-20%", "120%"],
           }}
           transition={{
              repeat: Infinity,
              duration: 2.5,
              ease: "linear",
           }}
           className="absolute top-0 bottom-0 w-24 bg-white/40 -skew-x-12 blur-[2px]"
        />
        <div className="flex items-center justify-center gap-2 text-yellow-900 font-extrabold text-sm md:text-base uppercase tracking-wider animate-pulse">
          <ShoppingCart className="w-5 h-5" />
          <span>Exclusivo para Manaus! Maquininhas a pronta entrega!</span>
        </div>
      </div>

      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 font-sans relative">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="flex items-center justify-center mb-8 pt-4">
          <div className="w-12 h-12 bg-[#00B233] rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg">
            T
          </div>
          <span className="ml-3 text-2xl font-bold text-gray-800 tracking-tight">Ton Parceiros</span>
        </div>

        <AnimatePresence mode="wait">
          {!hasStarted && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-xl p-6 md:p-8 text-center"
            >
              <div className="w-20 h-20 bg-[#00B233]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShieldCheck className="w-10 h-10 text-[#00B233]" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                Descubra a maquininha ideal para o seu negócio
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Responda a 4 perguntas rápidas e descubra se você se qualifica para uma <strong>oferta exclusiva abaixo do valor de mercado</strong> com as menores taxas.
              </p>
              <button 
                onClick={() => setHasStarted(true)}
                className="w-full bg-[#00B233] hover:bg-[#00992b] text-white font-bold py-4 px-6 rounded-xl transition-colors duration-200 flex items-center justify-center text-lg shadow-lg shadow-[#00B233]/30"
              >
                Começar agora
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </motion.div>
          )}

          {hasStarted && !isAnalyzing && !showResult && (
            <motion.div
              key={`step-${currentStep}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-xl p-6 md:p-8"
            >
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
                    Pergunta {currentStep + 1} de {questions.length}
                  </span>
                  <span className="text-sm font-bold text-[#00B233]">
                    {Math.round(((currentStep) / questions.length) * 100)}%
                  </span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2 mb-6">
                  <div
                    className="bg-[#00B233] h-2 rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${((currentStep) / questions.length) * 100}%` }}
                  ></div>
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-gray-800 leading-tight">
                  {questions[currentStep].title}
                </h2>
              </div>

              <div className="space-y-3">
                {questions[currentStep].options.map((option, index) => {
                  const isSelected = answers[questions[currentStep].id] === option;
                  return (
                    <button
                      key={index}
                      onClick={() => handleOptionSelect(option)}
                      className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-center justify-between group ${
                        isSelected
                          ? 'border-[#00B233] bg-[#00B233]/5'
                          : 'border-gray-200 hover:border-[#00B233] hover:bg-gray-50'
                      }`}
                    >
                      <span className={`font-medium ${isSelected ? 'text-[#00B233]' : 'text-gray-700 group-hover:text-gray-900'}`}>
                        {option}
                      </span>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        isSelected ? 'border-[#00B233] bg-[#00B233]' : 'border-gray-300'
                      }`}>
                        {isSelected && <div className="w-2 h-2 bg-white rounded-full" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {isAnalyzing && (
            <motion.div
              key="analyzing"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-2xl shadow-xl p-8 text-center flex flex-col items-center justify-center min-h-[400px]"
            >
              <div className="w-16 h-16 border-4 border-gray-100 border-t-[#00B233] rounded-full animate-spin mb-6"></div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Analisando seu perfil...</h2>
              <p className="text-gray-500">Buscando a melhor oferta para o seu negócio.</p>
            </motion.div>
          )}

          {showResult && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-xl p-6 md:p-8 text-center overflow-hidden relative"
            >
              {isQualified ? (
                <>
                  <div className="absolute top-0 left-0 w-full h-2 bg-[#00B233]"></div>
                  <div className="w-20 h-20 bg-[#00B233]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10 text-[#00B233]" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                    Parabéns! Você foi pré-qualificado.
                  </h2>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Com base nas suas respostas, liberamos uma <strong>oferta exclusiva abaixo do valor de mercado</strong> para você alavancar suas vendas com as menores taxas.
                  </p>
                  
                  <div className="bg-gray-50 rounded-xl p-4 mb-8 text-left border border-gray-100">
                    <div className="flex items-start mb-3">
                      <ShieldCheck className="w-5 h-5 text-[#00B233] mt-0.5 mr-3 flex-shrink-0" />
                      <p className="text-sm text-gray-700">Taxas reduzidas para o seu volume de vendas.</p>
                    </div>
                    <div className="flex items-start">
                      <ShieldCheck className="w-5 h-5 text-[#00B233] mt-0.5 mr-3 flex-shrink-0" />
                      <p className="text-sm text-gray-700">Garantia vitalícia e troca grátis.</p>
                    </div>
                  </div>

                  <button 
                    onClick={() => window.open(whatsappLink, "_blank")}
                    className="w-full bg-[#00B233] hover:bg-[#00992b] text-white font-bold py-4 px-6 rounded-xl transition-colors duration-200 flex items-center justify-center text-lg shadow-lg shadow-[#00B233]/30"
                  >
                    Pedir maquininha no WhatsApp
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </button>
                </>
              ) : (
                <>
                  <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <XCircle className="w-10 h-10 text-gray-400" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">
                    Obrigado pelo interesse!
                  </h2>
                  <p className="text-gray-600 mb-8 leading-relaxed">
                    No momento, nossa oferta especial é direcionada para quem já está pronto para começar a vender. Mas você pode conferir nossos planos padrão no site oficial.
                  </p>
                  <button 
                    onClick={handleRestart}
                    className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-4 px-6 rounded-xl transition-colors duration-200"
                  >
                    Refazer questionário
                  </button>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Footer */}
        <div className="mt-8 text-center pb-8">
          <p className="text-xs text-gray-400">
            Ambiente seguro. Seus dados estão protegidos.
          </p>
        </div>
      </div>
    </div>
    </>
  );
}
