import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import data from "../../data/index.json";

export default function MySkills() {
  const [stackOpen, setStackOpen] = useState(false);
  const [cards, setCards] = useState([]);

  // Define different stacks for each original card by index or id
  const stacksByCard = {
    0: [
      { id: "0-1", title: "Family/My Sister", description: "A lifelong companion" },
      { id: "0-2", title: "Surroundings", description: "A blend of two cultures" },
      { id: "0-3", title: "Music", description: "A love-hate relationship... sorta" },
      { id: "0-4", title: "Technology", description: "An up-and-down journey" },
    ],
    1: [
      { id: "1-1", title: "Passion", description: "What do I genuinely want to do?" },
      { id: "1-2", title: "Perspective", description: "Trying to understand both sides of a story" },
      { id: "1-3", title: "Potential", description: "What more is out there?" }
    ],
    2: [
      { id: "2-1", title: "Confidence", description: "..." },
      { id: "2-2", title: "Discipline", description: "I'll figure it out sometime?" },
      // { id: "2-3", title: "", description: "Details about C3" },
      // { id: "2-4", title: "Card 3 Stack D", description: "Details about C4" },
    ],
    3: [
      { id: "3-1", title: "Teaching", description: "CS-related education <3" },
      { id: "3-2", title: "Tech?", description: "Honestly... have so much I still need to learn" },
      { id: "3-3", title: "Some type of intersection?", description: "Connecting with my beginnings" }
    ],
  };

  const openStack = (cardIndex) => {
    setCards(stacksByCard[cardIndex] || []);
    setStackOpen(true);
  };

  const closeStack = () => setStackOpen(false);

  const removeTopCard = () => {
    setCards((prev) => {
      const newCards = prev.slice(1);
      if (newCards.length === 0) closeStack();
      return newCards;
    });
  };

  const handleDragEnd = (event, info) => {
    const offsetY = info.offset.y;
    const velocityY = info.velocity.y;

    if (offsetY < -150 || velocityY < -500) {
      removeTopCard();
    }
  };

  // Keyboard discard support
  useEffect(() => {
    if (!stackOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Delete") {
        removeTopCard();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [stackOpen]);

  return (
    <>
      <section className="skills--section" id="mySkills">
        <div className="portfolio--container">
          <p className="section--title">Influences, Values, Qualities, Difference</p>
          <h2 className="skills--section--heading">Breakdown</h2>
        </div>

        <div
          className="skills--section--container"
          style={{ display: "flex", gap: "20px", justifyContent: "center" }}
        >
          {data.skills?.map((item, index) => (
            <div
              key={index}
              className="skills--section--card"
              style={{ cursor: "pointer" }}
              onClick={() => openStack(index)}
            >
              <div className="skills--section--img">
                <img src={item.src} alt={item.title} />
              </div>
              <div className="skills--section--card--content">
                <h3 className="skills--section--title">{item.title}</h3>
                <p className="skills--section--description">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {stackOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: "rgba(0,0,0,0.6)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 9999,
            }}
            onClick={closeStack}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{ position: "relative", width: 320, height: 280 }}
            >
              <button
                onClick={closeStack}
                style={{
                  position: "absolute",
                  top: 10,
                  right: 10,
                  background: "transparent",
                  border: "none",
                  fontSize: 28,
                  cursor: "pointer",
                  fontWeight: "bold",
                  color: "#333",
                  zIndex: 10,
                }}
                aria-label="Close stack"
              >
                ×
              </button>

              <AnimatePresence>
                {cards
                  .slice(0)
                  .reverse()
                  .map((card, i) => {
                    const isTop = i === cards.length - 1;
                    return (
                      <motion.div
                        key={card.id}
                        initial={{
                          scale: 1 - i * 0.05,
                          y: i * 20,
                          opacity: 1,
                        }}
                        animate={{
                          scale: 1 - i * 0.05,
                          y: i * 20,
                          opacity: 1,
                        }}
                        exit={{
                          opacity: 0,
                          scale: 0.8,
                          y: -500,
                          x: 0,
                          transition: { duration: 0.5 },
                        }}
                        drag={isTop}
                        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                        dragElastic={0.2}
                        onDragEnd={isTop ? handleDragEnd : undefined}
                        style={{
                          position: "absolute",
                          width: 280,
                          height: 220,
                          background: "#fff",
                          borderRadius: 16,
                          boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
                          cursor: isTop ? "grab" : "default",
                          userSelect: "none",
                          padding: 20,
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          opacity: 1,
                        }}
                        whileDrag={{ scale: 1.05, cursor: "grabbing" }}
                      >
                        <h3 className="skills--section--title">{card.title}</h3>
                        <p className="skills--section--description">{card.description}</p>
                      </motion.div>
                    );
                  })}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
