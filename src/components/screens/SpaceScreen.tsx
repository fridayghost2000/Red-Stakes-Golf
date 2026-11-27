import { useState } from "react"
import { CheckCircle2, AlertCircle } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { RSG_FAQS } from "@/data/rsgData"

export function SpaceScreen() {
  const [height, setHeight] = useState("9")
  const [width, setWidth] = useState("10")
  const [depth, setDepth] = useState("12")

  const h = parseFloat(height) || 0
  const w = parseFloat(width) || 0
  const d = parseFloat(depth) || 0

  const fitsProStudio = h >= 9 && w >= 10 && d >= 12
  const fitsOneStudio = h >= 8.5 && w >= 9 && d >= 10
  const fitsStarter = h >= 8 && w >= 8 && d >= 9

  return (
    <div className="space-y-4 pb-2">
      <div>
        <h1 className="font-[Montserrat] text-lg font-extrabold tracking-tight text-[#162135]">
          Room Space Checker
        </h1>
        <p className="text-xs text-[#656B76]">
          Enter your room dimensions in feet to find your best simulator fit.
        </p>
      </div>

      {/* Calculator Card */}
      <section className="rounded-xl border border-[#E5E5E5] bg-white p-4">
        <div className="grid grid-cols-3 gap-2.5">
          <div>
            <Label
              htmlFor="room-height"
              className="text-[11px] font-semibold text-[#656B76]"
            >
              Ceiling (ft)
            </Label>
            <Input
              id="room-height"
              type="number"
              step="0.5"
              min="6"
              max="20"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="mt-1 h-9 border-[#E5E5E5] text-sm font-semibold tabular-nums"
            />
          </div>
          <div>
            <Label
              htmlFor="room-width"
              className="text-[11px] font-semibold text-[#656B76]"
            >
              Width (ft)
            </Label>
            <Input
              id="room-width"
              type="number"
              step="0.5"
              min="6"
              max="30"
              value={width}
              onChange={(e) => setWidth(e.target.value)}
              className="mt-1 h-9 border-[#E5E5E5] text-sm font-semibold tabular-nums"
            />
          </div>
          <div>
            <Label
              htmlFor="room-depth"
              className="text-[11px] font-semibold text-[#656B76]"
            >
              Depth (ft)
            </Label>
            <Input
              id="room-depth"
              type="number"
              step="0.5"
              min="6"
              max="30"
              value={depth}
              onChange={(e) => setDepth(e.target.value)}
              className="mt-1 h-9 border-[#E5E5E5] text-sm font-semibold tabular-nums"
            />
          </div>
        </div>

        {/* Verdict */}
        <div className="mt-3.5 rounded-lg border border-[#E5E5E5] bg-[#F8F8F8] p-3">
          {fitsProStudio ? (
            <div className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#518339]" />
              <div>
                <p className="font-[Montserrat] text-xs font-bold text-[#162135]">
                  Fits RSG Pro Studio & All Systems
                </p>
                <p className="mt-0.5 text-[11px] text-[#656B76]">
                  Full driver swing clearance with impact enclosure.
                </p>
              </div>
            </div>
          ) : fitsOneStudio ? (
            <div className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#518339]" />
              <div>
                <p className="font-[Montserrat] text-xs font-bold text-[#162135]">
                  Fits RSG One | Studio Edition
                </p>
                <p className="mt-0.5 text-[11px] text-[#656B76]">
                  Great for compact garages and spare rooms.
                </p>
              </div>
            </div>
          ) : fitsStarter ? (
            <div className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#518339]" />
              <div>
                <p className="font-[Montserrat] text-xs font-bold text-[#162135]">
                  Fits RSG One | Starter Edition
                </p>
                <p className="mt-0.5 text-[11px] text-[#656B76]">
                  Best suited for irons & wedges or foam-ball practice.
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-start gap-2">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C93333]" />
              <div>
                <p className="font-[Montserrat] text-xs font-bold text-[#162135]">
                  Tight Clearance
                </p>
                <p className="mt-0.5 text-[11px] text-[#656B76]">
                  Minimum 8&apos; H × 8&apos; W × 9&apos; D recommended for
                  indoor swings.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="rounded-xl border border-[#E5E5E5] bg-white px-4 py-2">
        <h2 className="py-2 font-[Montserrat] text-xs font-bold tracking-wider text-[#656B76] uppercase">
          Frequently Asked Questions
        </h2>
        <Accordion className="w-full">
          {RSG_FAQS.map((faq) => (
            <AccordionItem
              key={faq.id}
              value={faq.id}
              className="border-[#F0F0F0]"
            >
              <AccordionTrigger className="py-3 text-left text-xs font-semibold text-[#162135] hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="pb-3 text-xs leading-relaxed text-[#656B76]">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  )
}
