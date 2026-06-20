import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Flower, Mail, Sparkles } from 'lucide-react'

function App() {
  const [isOpen, setIsOpen] = useState(false)
  const [showLetter, setShowLetter] = useState(false)
  const [typedText, setTypedText] = useState('')
  const [showParticles, setShowParticles] = useState(true)
  
  const apologyText = "Pia,\n\naku mau minta maaf ya.\n\nAku sadar tadi bercandaan aku mungkin kelewatan dan bikin kamu kesel. Jujur aku ga ada maksud buat bikin kamu marah atau ngerasa ga enak, aku cuma kebawa bercanda aja.\n\nTapi aku ngerti, kadang yang menurut aku cuma bercanda belum tentu kerasa sama buat kamu. Aku bakal lebih hati-hati lagi kedepannya, lebih mikirin perasaan kamu sebelum ngomong.\n\nMakasih ya udah sabar sama aku. Maaf kalau aku bikin kamu kesel gara-gara hal yang sebenernya ga aku maksud.\n\nJangan marah lama-lama ya Pia :)\n\n- Japran"

  useEffect(() => {
    if (showLetter) {
      let index = 0
      const timer = setInterval(() => {
        if (index < apologyText.length) {
          setTypedText(apologyText.slice(0, index + 1))
          index++
        } else {
          clearInterval(timer)
        }
      }, 50)
      return () => clearInterval(timer)
    }
  }, [showLetter])

  const handleOpen = () => {
    setIsOpen(true)
    setTimeout(() => {
      setShowLetter(true)
    }, 1500)
  }

  const FloatingParticle = ({ delay, x, y }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ 
        opacity: [0, 0.6, 0],
        scale: [0, 1, 0],
        y: [0, -100, -200]
      }}
      transition={{
        duration: 8,
        delay,
        repeat: Infinity,
        repeatDelay: 2
      }}
      className="absolute w-2 h-2 bg-warm-pink rounded-full"
      style={{ left: `${x}%`, top: `${y}%` }}
    />
  )

  const FloatingFlower = ({ delay, x, y }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ 
        opacity: [0, 0.4, 0],
        scale: [0, 1, 0.5],
        y: [0, -80, -150]
      }}
      transition={{
        duration: 6,
        delay,
        repeat: Infinity,
        repeatDelay: 3
      }}
      className="absolute"
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      <Flower size={12} className="text-warm-pink fill-current" />
    </motion.div>
  )

  return (
    <div className="min-h-screen flex items-center justify-center p-4 overflow-hidden relative">
      {/* Floating Particles Background */}
      {showParticles && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <FloatingParticle 
              key={`particle-${i}`}
              delay={i * 0.5}
              x={Math.random() * 100}
              y={50 + Math.random() * 50}
            />
          ))}
          {[...Array(8)].map((_, i) => (
            <FloatingFlower 
              key={`flower-${i}`}
              delay={i * 0.8}
              x={Math.random() * 100}
              y={60 + Math.random() * 40}
            />
          ))}
        </div>
      )}

      <div className="max-w-md w-full relative z-10">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="opening"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              {/* Envelope */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="mb-8"
              >
                <motion.div
                  animate={{ 
                    y: [0, -10, 0],
                    rotate: [0, 2, -2, 0]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="relative inline-block"
                >
                  <div className="w-48 h-32 bg-white rounded-2xl shadow-2xl shadow-warm-pink/30 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-warm-pink/20 to-transparent" />
                    <Mail className="w-16 h-16 text-warm-pink relative z-10" />
                    <motion.div
                      animate={{ 
                        scale: [1, 1.1, 1],
                        opacity: [0.5, 0.8, 0.5]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity
                      }}
                      className="absolute inset-0 bg-warm-pink/10"
                    />
                  </div>
                  {/* Glow effect */}
                  <motion.div
                    animate={{ 
                      scale: [1, 1.2, 1],
                      opacity: [0.3, 0.5, 0.3]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity
                    }}
                    className="absolute inset-0 bg-warm-pink/20 blur-2xl rounded-2xl -z-10"
                  />
                </motion.div>
              </motion.div>

              {/* Text */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="text-text-medium text-lg mb-6 font-serif"
              >
                aku punya sesuatu untuk kamu...
              </motion.p>

              {/* Button */}
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.8 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleOpen}
                className="px-8 py-4 bg-gradient-to-r from-warm-pink to-warm-pinkLight text-text-dark rounded-full font-semibold shadow-lg shadow-warm-pink/30 hover:shadow-xl hover:shadow-warm-pink/40 transition-all duration-300"
              >
                Buka
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="letter"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="bg-white rounded-3xl shadow-2xl shadow-warm-pink/20 p-8 md:p-12 relative overflow-hidden"
            >
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-warm-pink/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-warm-beige/50 rounded-full translate-y-1/2 -translate-x-1/2" />
              
              {/* Header */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="text-center mb-8 relative z-10"
              >
                <motion.div
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-warm-pink to-warm-pinkLight rounded-full mb-4 shadow-lg shadow-warm-pink/30"
                >
                  <Flower className="w-8 h-8 text-white fill-current" />
                </motion.div>
                <h2 className="text-2xl font-bold text-text-dark font-serif">
                  Untuk Piaa
                </h2>
              </motion.div>

              {/* Letter Content */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="relative z-10"
              >
                <div className="bg-warm-beigeLight/50 rounded-2xl p-6 mb-6">
                  <p className="text-text-medium leading-relaxed whitespace-pre-wrap font-serif text-base">
                    {typedText}
                    <motion.span
                      animate={{ opacity: [1, 0] }}
                      transition={{ duration: 0.5, repeat: Infinity }}
                      className="inline-block w-2 h-5 bg-text-medium ml-1"
                    />
                  </p>
                </div>

                {/* Action Button */}
                {typedText === apologyText && (
                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setShowLetter(false)
                      setIsOpen(false)
                      setTypedText('')
                    }}
                    className="w-full py-4 bg-gradient-to-r from-warm-pink to-warm-pinkLight text-text-dark rounded-2xl font-semibold shadow-lg shadow-warm-pink/30 hover:shadow-xl hover:shadow-warm-pink/40 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-5 h-5" />
                    Terima kasih sudah baca
                  </motion.button>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default App
