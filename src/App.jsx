import './App.css'
import InteractiveCard from './InteractiveCard'
///nazwa funkcji:App
//opis funkcji: glowna funkcja aplikacji
//parametry: brak
//zwracana wartosc: JSX zawierajacy komponent InteractiveCard
//autor: Martyna Kontkiewicz
export default function App() {
  return (
    <div id="center" style={{ padding: 24 }}>
      <InteractiveCard />
    </div>
  )
}
