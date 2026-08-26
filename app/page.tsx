"use client";

import { useState, type ReactNode } from "react";
import type { Journey, JourneyState } from "../lib/journey";
import { originalJourney, replacementJourney } from "../lib/journey";

const original = originalJourney;
const replacement = replacementJourney;

function BrandHeader({ urgent }: { urgent: boolean }) {
  return <header className="header"><div className="brand"><span className="brand-symbol" aria-hidden>G</span><span><b>GSRTC</b><small>Journey Protection</small></span></div><span className={`header-status ${urgent ? "urgent" : ""}`}>{urgent ? "ACTION NEEDED" : "TICKET VALID"}</span></header>;
}

function RouteLine() { return <div className="route"><b>Ahmedabad</b><span aria-hidden><i /> <em>›</em></span><b>Palanpur</b></div>; }
function BusDetails({ journey }: { journey: Journey }) { return <div className="details"><div><small>BUS</small><b>{journey.bus}</b></div><div><small>PLATFORM</small><b>{journey.platform}</b></div><div><small>SEAT</small><b>{journey.seat}</b></div></div>; }
function PrimaryButton({ children, onClick }: { children: ReactNode; onClick: () => void }) { return <button className="primary-button" onClick={onClick}>{children}<span>→</span></button>; }
function SecondaryButton({ children, onClick }: { children: ReactNode; onClick: () => void }) { return <button className="secondary-button" onClick={onClick}>{children}</button>; }

function ChangeCard() {
  return <section className="change-card" aria-label="Bus change details"><div className="change-buses"><div><small>PREVIOUS BUS</small><b>{original.bus}</b></div><span className="switch-icon" aria-hidden>↓</span><div><small>NEW BUS</small><b>{replacement.bus}</b></div></div><div className="change-rows"><p><span>Departure</span><span>7:40 PM <i>→</i> <b>7:45 PM</b></span></p><p><span>Platform</span><span>12 <i>→</i> <b>8</b></span></p><p><span>Seat</span><span>18 <i>→</i> <b>18</b></span></p></div></section>;
}

function StationMap() { return <div className="station-map" role="img" aria-label="Simple map showing a route from Platform 12 to Platform 8"><span className="map-caption">AHMEDABAD CENTRAL BUS STATION</span><div className="map-road one" /><div className="map-road two" /><div className="map-route" /><span className="platform platform-12">12<br /><small>You are here</small></span><span className="platform platform-8">8<br /><small>New bus</small></span><span className="map-person">●</span></div>; }

function BusChangeScreen({ onNavigate, onTicket }: { onNavigate: () => void; onTicket: () => void }) {
  return <><p className="eyebrow red">OPERATIONAL UPDATE</p><h1>Your bus has<br />changed</h1><p className="intro">Your journey is still confirmed.<br />We&apos;ve updated your ticket automatically.</p><ChangeCard /><p className="updated"><span>●</span> Updated 2 min ago</p><div className="actions"><PrimaryButton onClick={onNavigate}>Navigate to new bus</PrimaryButton><SecondaryButton onClick={onTicket}>View updated ticket</SecondaryButton></div></>;
}

function TicketScreen({ onNavigate }: { onNavigate: () => void }) { return <><p className="eyebrow">AUTOMATICALLY UPDATED</p><section className="ticket-card"><div className="ticket-top"><span><small>UPDATED TICKET</small><RouteLine /></span><b className="valid">VALID</b></div><strong className="ticket-time">7:45 PM</strong><BusDetails journey={replacement} /><div className="what-changed"><h2>What changed?</h2><p>Bus <b>GJ-18-1234 → GJ-18-5678</b></p><p>Platform <b>12 → 8</b></p><p>Departure <b>7:40 PM → 7:45 PM</b></p><p>Seat <b>18 → 18 (no change)</b></p></div></section><PrimaryButton onClick={onNavigate}>Navigate to Platform 8</PrimaryButton></>; }

function GuidanceScreen({ onBoard }: { onBoard: () => void }) { return <><p className="eyebrow">STATION GUIDANCE</p><h1>Get to your bus</h1><p className="station-name">Ahmedabad Central Bus Station</p><section className="direction"><b>Go to Platform 8</b><span>You are currently near Platform 12</span><strong>~2 min walk <small>350 m</small></strong></section><StationMap /><section className="bus-ready"><b>Replacement bus · GJ-18-5678</b><span>Platform 8 · Seat 18 · Departure in 6 min</span></section><PrimaryButton onClick={onBoard}>Navigate to Bus</PrimaryButton><SecondaryButton onClick={onBoard}>I&apos;m already there</SecondaryButton></>; }

function HomeScreen({ state, journey, onContinue }: { state: JourneyState; journey: Journey; onContinue: () => void }) { return <><p className="eyebrow green">{state === "LIVE" ? "LIVE JOURNEY" : "BOOKING CONFIRMED"}</p><h1>{state === "LIVE" ? "Your bus is on schedule" : "Your seat is confirmed"}</h1><section className="journey-card"><RouteLine /><strong>{journey.departure}</strong><span>Today · Departure</span><BusDetails journey={journey} /></section><section className="protection"><span>✓</span><p><b>{state === "LIVE" ? "Arriving at platform in 8 min" : "Journey Protection Active"}</b><small>{state === "LIVE" ? "We are monitoring your bus in real time." : "We’ll automatically notify you if your bus, platform or departure changes."}</small></p></section><PrimaryButton onClick={onContinue}>{state === "LIVE" ? "Track bus" : "View ticket"}</PrimaryButton></>; }

function BoardingScreen() { return <div className="boarding"><div className="check">✓</div><p className="eyebrow green">BOARDING CONFIRMED</p><h1>You&apos;re at the right bus!</h1><b className="bus-number">GJ-18-5678</b><RouteLine /><p>Seat 18 · Platform 8</p><div className="checks"><span>✓ Ticket Valid</span><span>✓ Correct Bus</span><span>✓ Correct Platform</span></div><b>Departure in 3 min</b><p>7:45 PM</p><small>Have a safe and comfortable journey!</small></div>; }

export default function Home() {
  const [state, setState] = useState<JourneyState>("CONFIRMED");
  const [changed, setChanged] = useState(false);
  const activeJourney = changed ? replacement : original;
  const simulateChange = () => { setChanged(true); setState("BUS_CHANGED"); };
  const screen = state === "BUS_CHANGED" ? <BusChangeScreen onNavigate={() => setState("NAVIGATING")} onTicket={() => setState("UPDATED")} /> : state === "UPDATED" ? <TicketScreen onNavigate={() => setState("NAVIGATING")} /> : state === "NAVIGATING" ? <GuidanceScreen onBoard={() => setState("BOARDING")} /> : state === "BOARDING" ? <BoardingScreen /> : <HomeScreen state={state} journey={activeJourney} onContinue={() => setState(state === "CONFIRMED" ? "LIVE" : "NAVIGATING")} />;
  return <main><aside className="demo-controls"><small>PROTOTYPE CONTROLS</small><button onClick={() => { setChanged(false); setState("CONFIRMED"); }}>Normal journey</button><button className="simulate" onClick={simulateChange}>Simulate bus change</button><button onClick={() => { setChanged(true); setState("NAVIGATING"); }}>Passenger at station</button><button onClick={() => { setChanged(true); setState("BUS_CHANGED"); }}>Critical 8-minute state</button><button onClick={() => { setChanged(true); setState("BOARDING"); }}>Boarding confirmed</button></aside><section className="phone"><BrandHeader urgent={state === "BUS_CHANGED"} /><div className="screen-name">{state.replace("_", " ")}</div><article className="content">{screen}</article></section></main>;
}
