"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-10 sm:py-14 lg:py-16 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Image with animated overlapping red experience card */}
          <div className="lg:col-span-6 relative pb-5 sm:pb-7 pr-4 sm:pr-6 group reveal-fade-left">
            {/* Image Box with zoom on hover */}
            <div className="relative rounded-[3px] overflow-hidden shadow-lg aspect-[16/11] w-full bg-slate-100 border border-slate-200">
              <Image
                src="https://res.cloudinary.com/syjvx1ly/image/upload/v1791448309/trunghai_media/c85om14irbhlvkavf8qo.png"
                alt="Tập thể cán bộ công nhân viên Công ty Trung Hải"
                fill
                priority
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />
            </div>

            {/* Overlapping Solid Blue Badge with Hover Float & Glow Animation */}
            <div className="absolute bottom-0 right-0 sm:-bottom-3 sm:-right-2 bg-[#3e4095] text-white p-4 sm:p-6 rounded-[3px] shadow-xl shadow-[#3e4095]/30 min-w-[170px] sm:min-w-[200px] z-10 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[#3e4095]/50 cursor-default">
              <div className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                15+
              </div>
              <div className="text-[11px] sm:text-xs font-bold uppercase tracking-wider mt-1.5 leading-snug">
                NĂM KIẾN TẠO GIÁ TRỊ BỀN VỮNG
              </div>
            </div>
          </div>

          {/* Right Column: Company Story with balanced compact spacing */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-5 reveal-fade-right">
            {/* Tag Badge */}
            <div>
              <span className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-2.5 sm:py-3 rounded-full bg-[#3e4095] text-white text-xs sm:text-sm font-black uppercase tracking-wider shadow-md shadow-[#3e4095]/30">
                <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                <span>VỀ CHÚNG TÔI</span>
              </span>
            </div>

            {/* Main Title */}
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-tight uppercase">
              CÔNG TY CỔ PHẦN XÂY DỰNG VÀ ĐẦU TƯ TRUNG HẢI
            </h2>

            {/* Paragraph 1 */}
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
              Trung Hải là đơn vị hoạt động chuyên nghiệp trong lĩnh vực thi công xây dựng công trình, hạ tầng kỹ thuật và đầu tư dự án. Với định hướng phát triển bền vững, Trung Hải không ngừng nỗ lực nâng cao năng lực thi công, tối ưu giải pháp kỹ thuật nhằm mang lại những công trình đạt tiêu chuẩn cao về an toàn, thẩm mỹ và độ bền vững theo thời gian.
            </p>

            {/* Paragraph 2 */}
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
              Với tôn chỉ <strong className="text-slate-900 font-bold">&quot;Uy Tín – Tiến Độ – Chất Lượng&quot;</strong>, Chúng tôi đã khẳng định được vị thế và uy tín trên thị trường, trở thành đối tác tin cậy của các chủ đầu tư, ban quản lý dự án và các đối tác trong và ngoài nước.
            </p>

            {/* Vision & Mission 2-column Grid with Hover Shift & Border Thickening */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {/* Tầm nhìn (Brand Blue border with hover animation) */}
              <div className="group/item border-l-2 hover:border-l-4 border-[#3e4095] pl-4 py-1 space-y-1 hover:bg-slate-50/80 rounded-r-[3px] transition-all duration-300 hover:translate-x-1">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide group-hover/item:text-[#3e4095] transition-colors">
                  TẦM NHÌN
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  Trở thành tổng thầu xây lắp công trình giao thông uy tín hàng đầu khu vực phía Nam và cả nước.
                </p>
              </div>

              {/* Sứ mệnh (Brand Blue border with hover animation) */}
              <div className="group/item border-l-2 hover:border-l-4 border-[#3e4095] pl-4 py-1 space-y-1 hover:bg-slate-50/80 rounded-r-[3px] transition-all duration-300 hover:translate-x-1">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide group-hover/item:text-[#3e4095] transition-colors">
                  SỨ MỆNH
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  Kiến tạo những công trình kiên cố, an toàn, mang lại hiệu quả đầu tư tối ưu cho khách hàng.
                </p>
              </div>
            </div>

            {/* CTA Outline Button with Arrow animation */}
            <div className="pt-3">
              <Link
                href="/gioi-thieu"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-[#3e4095] bg-white text-[#3e4095] hover:bg-[#3e4095] hover:text-white rounded-[3px] text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 group"
              >
                <span>TÌM HIỂU THÊM VỀ TRUNG HẢI</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
