import { useState } from "react"
import { Check, AlertCircle, Wifi, RefreshCw, ArrowRight, MapPin } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { RSG_COMPANY, RSG_FAQS, RSG_PRODUCTS, type RsgProduct } from "@/data/rsgData"

interface SpaceScreenProps {
  onSelectProduct: (product: RsgProduct) => void
}

export function SpaceScreen({ onSelectProduct }: SpaceScreenProps) {
  const [height, setHeight] = useState("9")
  const [width, setWidth] = useState("10")
  const [depth, setDepth] = useState("12")
  const [calibrating, setCalibrating] = useState(false)
  const [calibrated, setCalibrated] = useState(true)

  const h = parseFloat(height) || 0
  const w = parseFloat(width) || 0
  const d = parseFloat(depth) || 0

  const fitsProStudio = h >= 9 && w >= 10 && d >= 12
  const fitsOneStudio = h >= 8.5 && w >= 9 && d >= 10
  const fitsStarter = h >= 8 && w >= 8 && d >= 9

  const recommendedProduct = fitsProStudio
    ? RSG_PRODUCTS.find((p) => p.id === "rsg-pro-studio-club")
    : fitsOneStudio
      ? RSG_PRODUCTS.find((p) => p.id === "rsg-one-studio")
      : fitsStarter
        ? RSG_PRODUCTS.find((p) => p.id === "rsg-one-starter")
        : undefined

  const handleCalibrate = () => {
    setCalibrating(true)
    setCalibrated(false)
    setTimeout(() => {
      setCalibrating(false)
      setCalibrated(true)
    }, 600)
  }

  return (
    <div className="space-y-4 pb-2">
      <div>
        <h1 className="text-[18px] font-semibold tracking-tight text-[#171717]">
          Space &amp; setup
        </h1>
        <p className="mt-0.5 text-[12px] text-[#525252]">
          Room clearance calculator, hardware pairing, and support
        </p>
      </div>

      <Tabs defaultValue="room" className="w-full">
        <TabsList className="grid h-9 w-full grid-cols-3 rounded-md bg-[#F4F4F5] p-1">
          <TabsTrigger value="room" className="rounded text-[12px]">
            Room fit
          </TabsTrigger>
          <TabsTrigger value="device" className="rounded text-[12px]">
            Device
          </TabsTrigger>
          <TabsTrigger value="faq" className="rounded text-[12px]">
            FAQ &amp; HQ
          </TabsTrigger>
        </TabsList>

        {/* TAB 1: Room Fit Checker */}
        <TabsContent value="room" className="mt-3 space-y-3">
          <Card className="rounded-md border border-black/8 bg-white py-0 ring-0">
            <CardContent className="p-4">
              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <Label
                    htmlFor="room-height"
                    className="text-[12px] font-medium text-[#525252]"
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
                    className="mt-1 h-9 rounded-md border-black/8 text-[14px] font-medium tabular-nums"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="room-width"
                    className="text-[12px] font-medium text-[#525252]"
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
                    className="mt-1 h-9 rounded-md border-black/8 text-[14px] font-medium tabular-nums"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="room-depth"
                    className="text-[12px] font-medium text-[#525252]"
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
                    className="mt-1 h-9 rounded-md border-black/8 text-[14px] font-medium tabular-nums"
                  />
                </div>
              </div>

              <div className="mt-4 rounded-md border border-black/8 bg-[#F4F4F5] p-3">
                {fitsProStudio ? (
                  <div className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]"
                      strokeWidth={1.5}
                    />
                    <div>
                      <p className="text-[13px] font-medium text-[#171717]">
                        Fits RSG Pro Studio &amp; all systems
                      </p>
                      <p className="mt-0.5 text-[12px] text-[#525252]">
                        Full driver clearance. Includes 30-min studio consult
                        &amp; installation within 30 days.
                      </p>
                    </div>
                  </div>
                ) : fitsOneStudio ? (
                  <div className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]"
                      strokeWidth={1.5}
                    />
                    <div>
                      <p className="text-[13px] font-medium text-[#171717]">
                        Fits RSG One | Studio Edition
                      </p>
                      <p className="mt-0.5 text-[12px] text-[#525252]">
                        Sized for compact garages and spare rooms.
                      </p>
                    </div>
                  </div>
                ) : fitsStarter ? (
                  <div className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]"
                      strokeWidth={1.5}
                    />
                    <div>
                      <p className="text-[13px] font-medium text-[#171717]">
                        Fits RSG One | Starter Edition
                      </p>
                      <p className="mt-0.5 text-[12px] text-[#525252]">
                        Best for irons, wedges, or foam-ball practice.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start gap-2.5">
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#B82929]"
                      strokeWidth={1.5}
                    />
                    <div>
                      <p className="text-[13px] font-medium text-[#171717]">
                        Tight clearance
                      </p>
                      <p className="mt-0.5 text-[12px] text-[#525252]">
                        Minimum 8&apos; H × 8&apos; W × 9&apos; D recommended for
                        indoor swings.
                      </p>
                    </div>
                  </div>
                )}

                {recommendedProduct && (
                  <Button
                    variant="outline"
                    onClick={() => onSelectProduct(recommendedProduct)}
                    className="mt-3 h-8 w-full justify-between rounded-md border-black/8 bg-white px-3 text-[12px] font-medium text-[#171717]"
                  >
                    <span>View {recommendedProduct.name}</span>
                    <ArrowRight className="h-4 w-4 text-[#737373]" strokeWidth={1.5} />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* TAB 2: Launch Monitor Pairing & Calibration */}
        <TabsContent value="device" className="mt-3 space-y-3">
          <Card className="overflow-hidden rounded-md border border-black/8 bg-white py-0 ring-0">
            <div className="h-28 w-full overflow-hidden border-b border-black/8 bg-white p-2">
              <img
                src="/images/pro-monitor.png"
                alt="RSG Pro Launch Monitor"
                className="h-full w-full object-contain"
              />
            </div>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Wifi className="h-4 w-4 text-[#525252]" strokeWidth={1.5} />
                  <div>
                    <p className="text-[13px] font-medium text-[#171717]">
                      RSG Pro Launch Monitor
                    </p>
                    <p className="text-[12px] text-[#737373]">
                      Machine vision · USB-C &amp; Wi-Fi · v2.4.1
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[12px] text-[#16A34A]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
                  {calibrating ? "Checking" : calibrated ? "Ready" : "Standby"}
                </span>
              </div>

              <div className="mt-4 space-y-2 border-t border-black/8 pt-3 text-[12px] text-[#525252] tabular-nums">
                <div className="flex justify-between">
                  <span>Sensor alignment</span>
                  <span className="font-medium text-[#171717]">0.2° level</span>
                </div>
                <div className="flex justify-between">
                  <span>Hitting zone</span>
                  <span className="font-medium text-[#171717]">14&quot; × 10&quot; active</span>
                </div>
                <div className="flex justify-between">
                  <span>Ball mode</span>
                  <span className="font-medium text-[#171717]">Real &amp; foam</span>
                </div>
              </div>

              <Button
                variant="outline"
                onClick={handleCalibrate}
                disabled={calibrating}
                className="mt-4 h-9 w-full rounded-md border-black/8 bg-[#F4F4F5] text-[13px] font-medium text-[#171717] hover:bg-white"
              >
                <RefreshCw
                  className={`mr-1.5 h-4 w-4 text-[#525252] ${calibrating ? "animate-spin" : ""}`}
                  strokeWidth={1.5}
                />
                {calibrating ? "Running optical check..." : "Run optical calibration"}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* TAB 3: FAQ & Brighton MI HQ */}
        <TabsContent value="faq" className="mt-3 space-y-3">
          <Card className="rounded-md border border-black/8 bg-white px-4 py-1 ring-0">
            <Accordion className="w-full">
              {RSG_FAQS.map((faq) => (
                <AccordionItem
                  key={faq.id}
                  value={faq.id}
                  className="border-black/8"
                >
                  <AccordionTrigger className="py-3 text-left text-[13px] font-medium text-[#171717] hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-3 text-[12px] leading-relaxed text-[#525252]">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Card>

          <Card className="rounded-md border border-black/8 bg-white py-0 ring-0">
            <CardContent className="flex items-start gap-2.5 p-3.5 text-[12px] text-[#525252]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#737373]" strokeWidth={1.5} />
              <div>
                <p className="font-medium text-[#171717]">
                  Red Stakes Golf Headquarters
                </p>
                <p className="mt-0.5">{RSG_COMPANY.hq}</p>
                <p className="mt-0.5 text-[#737373]">
                  {RSG_COMPANY.customersServed} · {RSG_COMPANY.heritage}
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
