"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, Check, Clock, Users, X } from "lucide-react";

export interface ReservationModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ReservationModal({
  open,
  onClose,
}: ReservationModalProps) {
  const [confirmed, setConfirmed] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [date, setDate] = useState("2026-12-05");
  const [time, setTime] = useState("09:30");
  const [guests, setGuests] = useState("2 khách");

  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [open, onClose]);

  const handleClose = () => {
    setConfirmed(false);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmed(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 bg-[#1C100A]/40 backdrop-blur-xs"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Đặt bàn 0205"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[92%] max-w-[440px] rounded-2xl bg-[#F3EBDD] border border-[rgba(28,16,10,0.1)] shadow-2xl p-7"
          >
            <div className="flex justify-end pb-2">
              <button
                type="button"
                onClick={handleClose}
                aria-label="Đóng khung đặt bàn"
                className="w-8 h-8 rounded-full border border-[rgba(28,16,10,0.12)] flex items-center justify-center text-[#1C100A] hover:bg-[#1C100A] hover:text-[#FAF7F2] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.25} />
              </button>
            </div>

            {confirmed ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-11 h-11 rounded-full bg-[#4B664C]/12 text-[#4B664C] mx-auto flex items-center justify-center">
                  <Check className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <div className="space-y-1.5">
                  <p className="font-editorial font-bold italic text-2xl text-[#1C100A]">
                    Hẹn Gặp {guestName || "Bạn"} Tại 0205
                  </p>
                  <p className="text-sm text-[#594234] font-light">
                    Hai đứa đã giữ sẵn một bàn nhỏ cho {guests} vào lúc{" "}
                    <span className="text-[#1C100A] font-medium">{time}</span>{" "}
                    ngày{" "}
                    <span className="text-[#1C100A] font-medium">{date}</span>.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-2 rounded-full bg-[#1C100A] text-[#FAF7F2] px-7 py-2.5 text-xs uppercase tracking-[0.18em] cursor-pointer"
                >
                  Hoàn Tất
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="pt-2 space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-xs uppercase tracking-[0.16em] text-[#594234]">
                    Tên của bạn
                  </label>
                  <input
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Ví dụ: Minh Anh"
                    className="w-full rounded-lg border border-[rgba(28,16,10,0.14)] bg-[#EADFCB]/65 px-3.5 py-2.5 text-sm text-[#1C100A] placeholder:text-[#594234]/55 focus:outline-none focus:border-[#986231]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#594234]">
                      <Calendar className="w-3 h-3" strokeWidth={1.25} />
                      <span>Ngày</span>
                    </label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full rounded-lg border border-[rgba(28,16,10,0.14)] bg-[#EADFCB]/65 px-3 py-2 text-sm text-[#1C100A] focus:outline-none focus:border-[#986231]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#594234]">
                      <Clock className="w-3 h-3" strokeWidth={1.25} />
                      <span>Giờ</span>
                    </label>
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full rounded-lg border border-[rgba(28,16,10,0.14)] bg-[#EADFCB]/65 px-3 py-2 text-sm text-[#1C100A] focus:outline-none focus:border-[#986231]"
                    >
                      <option value="07:30">07:30</option>
                      <option value="09:30">09:30</option>
                      <option value="14:00">14:00</option>
                      <option value="16:30">16:30</option>
                      <option value="19:00">19:00</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#594234]">
                    <Users className="w-3 h-3" strokeWidth={1.25} />
                    <span>Số lượng</span>
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {["1 khách", "2 khách", "4 khách"].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setGuests(opt)}
                        className={`rounded-lg py-2 text-xs border transition-colors cursor-pointer ${
                          guests === opt
                            ? "border-[#1C100A] bg-[#1C100A] text-[#FAF7F2]"
                            : "border-[rgba(28,16,10,0.14)] bg-[#EADFCB]/55 text-[#1C100A] hover:border-[#986231]"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full mt-2 rounded-full bg-[#1C100A] text-[#FAF7F2] py-3 text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#2C1B12] transition-colors cursor-pointer"
                >
                  Xác Nhận Giữ Bàn
                </button>
              </form>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
