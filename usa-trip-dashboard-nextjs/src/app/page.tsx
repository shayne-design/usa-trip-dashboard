"use client";
import React, { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DollarSign, Plane, Train, Ship, Bus, Calculator } from "lucide-react";
import { motion } from "framer-motion";

export default function Page() {
  const [fxAudUsd, setFxAudUsd] = useState(0.708);

  const [nights, setNights] = useState({
    NYC: 7,
    PHL: 2,
    WAS: 4,
    MIA: 5,
    CRUISE: 0,
    MSY: 4,
    DEN: 3,
    RAIL: 1,
    SFO: 4,
    LAS: 3,
    LAX: 4,
  });

  const [budget, setBudget] = useState({
    intlFlightsAud: 5200,
    usFlightsUsd: 1200,
    trainsUsd: 600,
    cruiseUsd: 0,
    accomAudPerNight: 260,
    groundUsd: 900,
    activitiesUsd: 1600,
    bufferUsd: 1000,
  });

  const totalNights = useMemo(() => Object.values(nights).reduce((a,b)=>a+Number(b||0), 0), [nights]);

  const usd = (aud:number)=> aud * fxAudUsd;
  const aud = (usdVal:number)=> usdVal / fxAudUsd;

  const totals = useMemo(()=>{
    const flightsAud = budget.intlFlightsAud + aud(budget.usFlightsUsd);
    const trainsAud = aud(budget.trainsUsd);
    const cruiseAud = aud(budget.cruiseUsd);
    const accomAud = budget.accomAudPerNight * totalNights;
    const groundAud = aud(budget.groundUsd);
    const activitiesAud = aud(budget.activitiesUsd);
    const bufferAud = aud(budget.bufferUsd);
    const grandAud = flightsAud + trainsAud + cruiseAud + accomAud + groundAud + activitiesAud + bufferAud;
    return {
      flightsAud, trainsAud, cruiseAud, accomAud, groundAud, activitiesAud, bufferAud, grandAud,
      grandUsd: usd(grandAud)
    };
  }, [budget, fxAudUsd, totalNights]);

  const ItinRow = ({icon:Icon, label, code}:{icon:any,label:string,code:keyof typeof nights})=> (
    <div className="grid grid-cols-2 gap-2 items-center">
      <div className="flex items-center gap-2"><Icon className="w-4 h-4"/><span>{label}</span></div>
      <Input type="number" min={0} value={nights[code]} onChange={(e)=>setNights(s=>({...s,[code]: Number(e.target.value)}))}/>
    </div>
  );

  const MoneyRow = ({label, code, currency}:{label:string, code:keyof typeof budget, currency:'AUD'|'USD'})=> (
    <div className="grid grid-cols-2 gap-2 items-center">
      <span>{label}</span>
      <div className="flex items-center gap-2">
        <span className="text-xs text-muted-foreground">{currency}</span>
        <Input type="number" min={0} value={budget[code] as number} onChange={(e)=>setBudget(b=>({...b,[code]: Number(e.target.value)}))}/>
      </div>
    </div>
  );

  return (
    <div className="p-4 grid gap-4 md:grid-cols-3">
      <motion.h1 className="md:col-span-3 text-2xl font-bold" initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}}>USA Trip Dashboard (Editable)</motion.h1>

      <Card className="md:col-span-1">
        <CardContent className="p-4 grid gap-3">
          <div className="text-lg font-semibold">Itinerary Nights (total {totalNights})</div>
          <ItinRow icon={Plane} label="New York City" code="NYC"/>
          <ItinRow icon={Train} label="Philadelphia" code="PHL"/>
          <ItinRow icon={Train} label="Washington, DC" code="WAS"/>
          <ItinRow icon={Plane} label="Miami" code="MIA"/>
          <ItinRow icon={Ship} label="Cruise (optional)" code="CRUISE"/>
          <ItinRow icon={Plane} label="New Orleans" code="MSY"/>
          <ItinRow icon={Plane} label="Denver" code="DEN"/>
          <ItinRow icon={Train} label="Zephyr Overnight" code="RAIL"/>
          <ItinRow icon={Plane} label="San Francisco" code="SFO"/>
          <ItinRow icon={Plane} label="Las Vegas" code="LAS"/>
          <ItinRow icon={Bus} label="Los Angeles" code="LAX"/>
        </CardContent>
      </Card>

      <Card className="md:col-span-1">
        <CardContent className="p-4 grid gap-3">
          <div className="text-lg font-semibold flex items-center gap-2"><DollarSign className="w-4 h-4"/>Budget Inputs</div>
          <MoneyRow label="International flights (2 pax)" code="intlFlightsAud" currency="AUD"/>
          <MoneyRow label="US domestic flights (total)" code="usFlightsUsd" currency="USD"/>
          <MoneyRow label="Intercity trains (total)" code="trainsUsd" currency="USD"/>
          <MoneyRow label="Cruise (if any)" code="cruiseUsd" currency="USD"/>
          <MoneyRow label="Accommodation per night" code="accomAudPerNight" currency="AUD"/>
          <MoneyRow label="Local transport (total)" code="groundUsd" currency="USD"/>
          <MoneyRow label="Activities / tours (total)" code="activitiesUsd" currency="USD"/>
          <MoneyRow label="Contingency buffer" code="bufferUsd" currency="USD"/>
          <div className="grid grid-cols-2 gap-2 items-center pt-2">
            <span>FX AUD→USD</span>
            <div className="flex items-center gap-2">
              <Input type="number" step="0.001" min={0.4} max={1.2} value={fxAudUsd} onChange={(e)=>setFxAudUsd(Number(e.target.value))}/>
              <span className="text-xs text-muted-foreground">(mid‑market)</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="md:col-span-1">
        <CardContent className="p-4 grid gap-2">
          <div className="text-lg font-semibold flex items-center gap-2"><Calculator className="w-4 h-4"/>Totals</div>
          <div className="grid grid-cols-2 gap-2">
            <span>Flights (AUD)</span><span className="justify-self-end">{totals.flightsAud.toFixed(0)}</span>
            <span>Trains (AUD)</span><span className="justify-self-end">{totals.trainsAud.toFixed(0)}</span>
            <span>Cruise (AUD)</span><span className="justify-self-end">{totals.cruiseAud.toFixed(0)}</span>
            <span>Accommodation (AUD)</span><span className="justify-self-end">{totals.accomAud.toFixed(0)}</span>
            <span>Ground transport (AUD)</span><span className="justify-self-end">{totals.groundAud.toFixed(0)}</span>
            <span>Activities (AUD)</span><span className="justify-self-end">{totals.activitiesAud.toFixed(0)}</span>
            <span>Contingency (AUD)</span><span className="justify-self-end">{totals.bufferAud.toFixed(0)}</span>
          </div>
          <div className="border-t my-2"/>
          <div className="grid grid-cols-2 gap-2">
            <span className="font-semibold">Estimated Total (AUD)</span>
            <span className="font-semibold justify-self-end">{totals.grandAud.toFixed(0)}</span>
            <span className="text-sm text-muted-foreground">Estimated Total (USD)</span>
            <span className="text-sm text-muted-foreground justify-self-end">{totals.grandUsd.toFixed(0)}</span>
          </div>
          <div className="text-xs text-muted-foreground pt-2">Tip: Adjust nights, per‑night rate, and FX to see impact.</div>
          <Button className="mt-2" onClick={()=>alert('Export coming soon—use the Word doc for now.')}>Export summary</Button>
        </CardContent>
      </Card>

      <Card className="md:col-span-3">
        <CardContent className="p-4">
          <div className="text-lg font-semibold">Notes</div>
          <ul className="list-disc pl-6 text-sm space-y-1">
            <li>Mandatory rail: Denver → San Francisco (Emeryville) on the California Zephyr. Book early if you want a Roomette (adds comfort and meals).</li>
            <li>NEC rail: NYC→PHL→WAS on Amtrak; fastest segments ~1–2 hours city‑center to city‑center.</li>
            <li>Set CRUISE nights to 3–5 if you decide to add a short Caribbean cruise out of Miami; update the cruise budget accordingly.</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
