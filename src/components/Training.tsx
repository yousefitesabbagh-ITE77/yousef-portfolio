import { useState } from "react";
import GalleryModal from "./GalleryModal";
import type { Gallery } from "../types";
import trainersPhoto from "../assets/training/marketing360-trainers.webp";
import certificate from "../assets/training/marketing360-certificate.webp";
import certificateThumb from "../assets/training/marketing360-certificate-thumb.webp";

const photoAlt = "Yousef Sabbagh holding his Marketing 360° certificate with the course trainers";
const certificateAlt = "Marketing 360° training course certificate from the Syrian Association for AI & Entrepreneurship, issued 22 November 2026";

export default function Training() {
  const [gallery, setGallery] = useState<Gallery | null>(null);
  const open = (index: number) => setGallery({ images: [trainersPhoto, certificate], alts: [photoAlt, certificateAlt], title: "Marketing 360°", index });

  return (
    <div className="training">
      <div className="achievements-heading">
        <p className="section-label">Training</p>
        <h3 className="achievements-title">Courses</h3>
      </div>
      <article className="training-card">
        <button type="button" className="training-photo" onClick={() => open(0)} aria-label="Open the photo with the course trainers">
          <img src={trainersPhoto} alt={photoAlt} width={1080} height={810} loading="lazy" />
          <span className="training-caption">With the course trainers</span>
        </button>
        <div className="training-body">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-semibold text-blue-300">Syrian Association for AI &amp; Entrepreneurship</p>
            <span className="status-pill">Completed</span>
          </div>
          <h3>Marketing 360°</h3>
          <p className="training-meta">100-hour program · Aug – Nov 2026 · Funded by Devista</p>
          <p className="training-text">
            Marketing from the customer&apos;s side: research, positioning, go-to-market and sales. It sharpened how I decide who a product is for and how it reaches them.
          </p>
          <ul className="training-points">
            <li>Applied all 25 assignments to a real company, Devista, from competitor research and funnel planning to handling sales objections.</li>
            <li>Final project: a full marketing strategy for Devista, presented to a judging panel.</li>
          </ul>
          <button type="button" className="training-cert" onClick={() => open(1)}>
            <img src={certificateThumb} alt="" width={44} height={64} loading="lazy" />
            <span>
              <span className="block text-sm font-semibold text-white">View certificate</span>
              <span className="block text-xs text-slate-500">Issued 22 Nov 2026</span>
            </span>
          </button>
        </div>
      </article>
      {gallery && <GalleryModal gallery={gallery} setGallery={setGallery} />}
    </div>
  );
}
