import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Calendar,
  X,
  Heart,
  Camera,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { birthdayConfig, type PolaroidPhoto } from "../data/birthdayConfig";
import { PatrickSticker } from "./PatrickSticker";

interface PolaroidCardProps {
  photo: PolaroidPhoto;
  index: number;
  onOpen: (photo: PolaroidPhoto, startIndex: number) => void;
}

const PolaroidCard: React.FC<PolaroidCardProps> = ({ photo, index, onOpen }) => {
  const [imgIndex, setImgIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const total = photo.images.length;

  // 超過 5 秒自動切換下一張（同一組內無限循環），滑鼠懸停時暫停避免干擾手動操作
  useEffect(() => {
    if (total <= 1 || isHovered) return;
    const timer = setInterval(() => {
      setImgIndex((prev) => (prev + 1) % total);
    }, 5000);
    return () => clearInterval(timer);
  }, [total, isHovered]);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImgIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImgIndex((prev) => (prev + 1) % total);
  };

  return (
    <motion.div
      role="button"
      tabIndex={0}
      onClick={() => onOpen(photo, imgIndex)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(photo, imgIndex);
        }
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 28, rotate: photo.tiltDeg }}
      whileInView={{ opacity: 1, y: 0, rotate: photo.tiltDeg }}
      viewport={{ once: true, margin: "-40px" }}
      whileHover={{
        rotate: 0,
        scale: 1.04,
        y: -6,
        zIndex: 20,
      }}
      whileTap={{ scale: 0.98 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 20,
        delay: (index % 4) * 0.05,
      }}
      className="group relative flex flex-col rounded-sm bg-[#FFFFFF] p-3.5 pb-5 text-left shadow-[0_10px_28px_rgba(74,59,71,0.12)] ring-1 ring-[#4A3B47]/5 transition-shadow hover:shadow-[0_18px_40px_rgba(255,141,161,0.28)] cursor-pointer focus:outline-none"
    >
      {/* 紙膠帶裝飾 */}
      <div
        className={`absolute -top-2.5 left-1/2 -translate-x-1/2 h-5 w-16 rounded-xs opacity-80 shadow-xs ${
          index % 3 === 0
            ? "bg-[#FF8DA1]/60"
            : index % 3 === 1
            ? "bg-[#BAE6FD]/75"
            : "bg-[#B5E48C]/70"
        }`}
      />

      {/* 照片框（支援多張漸變切換） */}
      <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-xs bg-[#FFEBF0]">
        <AnimatePresence mode="wait">
          <motion.img
            key={`${photo.id}-${imgIndex}`}
            src={photo.images[imgIndex]}
            alt={photo.caption}
            loading="lazy"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="h-full w-full object-cover"
          />
        </AnimatePresence>

        {/* 多張張數角標 */}
        {total > 1 && (
          <div className="absolute top-2 right-2 rounded-full bg-[#4A3B47]/65 px-2 py-0.5 font-display text-[11px] font-semibold text-[#FFFDF9] backdrop-blur-xs">
            {imgIndex + 1} / {total}
          </div>
        )}

        {/* 滑鼠放上去才顯示的左右切換箭頭 */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="上一張照片"
              className="absolute left-2 top-1/2 -translate-y-1/2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFDF9]/85 text-[#4A3B47] shadow-md opacity-0 transition-all duration-200 group-hover:opacity-100 hover:scale-110 hover:bg-[#FFEBF0] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="下一張照片"
              className="absolute right-2 top-1/2 -translate-y-1/2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFDF9]/85 text-[#4A3B47] shadow-md opacity-0 transition-all duration-200 group-hover:opacity-100 hover:scale-110 hover:bg-[#FFEBF0] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}

        {/* 地點標籤 */}
        <div className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-[#FFFDF9]/90 px-2.5 py-0.5 text-[11px] font-bold text-[#4A3B47] shadow-sm backdrop-blur-xs">
          <MapPin className="h-3 w-3 text-[#FF8DA1]" />
          {photo.location}
        </div>

        {/* 多張小圓點指示器 */}
        {total > 1 && (
          <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1 rounded-full bg-[#4A3B47]/35 px-1.5 py-1 backdrop-blur-xs">
            {photo.images.map((_, dotIdx) => (
              <span
                key={dotIdx}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  dotIdx === imgIndex
                    ? "w-3 bg-[#FFFDF9]"
                    : "w-1.5 bg-[#FFFDF9]/55"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* 手寫標題與編號 */}
      <div className="mt-3.5 px-1">
        <p className="font-hand text-xl leading-snug text-[#4A3B47]">
          {photo.caption}
        </p>
        <div className="mt-1.5 flex items-center justify-between text-[11px] font-semibold text-[#4A3B47]/50">
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {photo.date}
          </span>
          <span className="text-[#FF8DA1] opacity-0 transition-opacity group-hover:opacity-100">
            看小故事 →
          </span>
        </div>
      </div>
    </motion.div>
  );
};

interface PolaroidLightboxProps {
  photo: PolaroidPhoto;
  initialIndex: number;
  onClose: () => void;
}

const PolaroidLightbox: React.FC<PolaroidLightboxProps> = ({
  photo,
  initialIndex,
  onClose,
}) => {
  const [imgIndex, setImgIndex] = useState(initialIndex);
  const [isImgHovered, setIsImgHovered] = useState(false);
  const total = photo.images.length;

  // 燈箱內同樣超過 5 秒自動切換下一張（無限循環）
  useEffect(() => {
    if (total <= 1 || isImgHovered) return;
    const timer = setInterval(() => {
      setImgIndex((prev) => (prev + 1) % total);
    }, 5000);
    return () => clearInterval(timer);
  }, [total, isImgHovered]);

  const handlePrev = () => setImgIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setImgIndex((prev) => (prev + 1) % total);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#4A3B47]/55 p-4 backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 15 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
        onClick={(e) => e.stopPropagation()}
        className="relative grid w-full max-w-4xl lg:max-w-5xl grid-cols-1 md:grid-cols-2 overflow-hidden rounded-3xl border-2 border-[#FF8DA1]/30 bg-[#FFFDF9] shadow-2xl"
      >
        {/* 關閉按鈕 */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close photo modal"
          className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFDF9]/90 text-[#4A3B47] shadow-md transition hover:scale-105 hover:bg-[#FFEBF0] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* 左側：多張照片輪播區 */}
        <div
          onMouseEnter={() => setIsImgHovered(true)}
          onMouseLeave={() => setIsImgHovered(false)}
          className="group relative bg-[#FFEBF0]/40 p-4 sm:p-6 flex flex-col items-center justify-center"
        >
          <div className="relative w-full overflow-hidden rounded-2xl bg-white p-2.5 shadow-md">
            <div className="relative h-[320px] sm:h-[390px] w-full overflow-hidden rounded-xl bg-[#FFEBF0]/50">
              <AnimatePresence mode="wait">
                <motion.img
                  key={`modal-${photo.id}-${imgIndex}`}
                  src={photo.images[imgIndex]}
                  alt={photo.caption}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="h-full w-full object-contain sm:object-cover"
                />
              </AnimatePresence>

              {/* 張數顯示 */}
              {total > 1 && (
                <div className="absolute top-2.5 right-2.5 rounded-full bg-[#4A3B47]/65 px-2.5 py-0.5 font-display text-xs font-semibold text-[#FFFDF9] backdrop-blur-xs">
                  {imgIndex + 1} / {total}
                </div>
              )}

              {/* 滑鼠放上去才顯示左右切換箭頭 */}
              {total > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="上一張照片"
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFDF9]/90 text-[#4A3B47] shadow-lg opacity-0 transition-all duration-200 group-hover:opacity-100 hover:scale-110 hover:bg-[#FFEBF0] cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="下一張照片"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFDF9]/90 text-[#4A3B47] shadow-lg opacity-0 transition-all duration-200 group-hover:opacity-100 hover:scale-110 hover:bg-[#FFEBF0] cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* 底部圓點切換器 */}
            {total > 1 && (
              <div className="mt-3 flex items-center justify-center gap-1.5">
                {photo.images.map((_, dotIdx) => (
                  <button
                    key={dotIdx}
                    type="button"
                    onClick={() => setImgIndex(dotIdx)}
                    aria-label={`切換到第 ${dotIdx + 1} 張照片`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      dotIdx === imgIndex
                        ? "w-6 bg-[#FF8DA1]"
                        : "w-2 bg-[#FF8DA1]/30 hover:bg-[#FF8DA1]/60"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 右側：留言小故事 */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lined-paper">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#FF8DA1]">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FFEBF0] px-3 py-1">
                <MapPin className="h-3.5 w-3.5" />
                {photo.location}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#E0F2FE] px-3 py-1 text-[#0369A1]">
                <Calendar className="h-3.5 w-3.5" />
                {photo.date}
              </span>
            </div>

            <h3 className="mt-4 font-hand text-2xl sm:text-3xl font-bold text-[#4A3B47]">
              {photo.caption}
            </h3>

            <p className="mt-4 font-hand text-xl leading-8 text-[#4A3B47]/90">
              {photo.memoryNote}
            </p>
          </div>

          <div className="mt-6 flex items-center gap-2 pt-3 text-xs font-semibold text-[#FF8DA1]">
            <Heart className="h-4 w-4 fill-[#FF8DA1]" />
            <span>永久珍藏在我們的回憶相簿裡</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export const PolaroidWall: React.FC = () => {
  const [selectedState, setSelectedState] = useState<{
    photo: PolaroidPhoto;
    startIndex: number;
  } | null>(null);

  return (
    <section className="relative mx-auto max-w-7xl px-4 sm:px-8 py-16 sm:py-24">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
        className="relative mb-14 flex flex-col items-center text-center"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFEBF0] px-4 py-1.5 font-display text-xs font-semibold tracking-wide text-[#E11D48] uppercase">
          <Camera className="h-3.5 w-3.5" />
          珍藏回憶相簿
        </span>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[#4A3B47]">
          {birthdayConfig.polaroidTitle}
        </h2>
        <p className="mt-2 font-hand text-xl text-[#4A3B47]/75">
          {birthdayConfig.polaroidSubtitle}
        </p>

        {/* Cute Patrick Sticker peeking near the header on desktop */}
        <div className="mt-4 md:mt-0 md:absolute md:-top-4 md:right-8">
          <PatrickSticker
            variant="peek"
            size={88}
            initialQuote="哇～這些照片也太可愛了吧！📸✨"
          />
        </div>
      </motion.div>

      {/* Scattered Polaroid Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7 sm:gap-8">
        {birthdayConfig.polaroids.map((photo, index) => (
          <PolaroidCard
            key={photo.id}
            photo={photo}
            index={index}
            onOpen={(p, startIdx) =>
              setSelectedState({ photo: p, startIndex: startIdx })
            }
          />
        ))}
      </div>

      {/* Cozy Lightbox Modal */}
      <AnimatePresence>
        {selectedState && (
          <PolaroidLightbox
            photo={selectedState.photo}
            initialIndex={selectedState.startIndex}
            onClose={() => setSelectedState(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};
