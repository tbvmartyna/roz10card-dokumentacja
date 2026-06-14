import { useState } from 'react'
//nazwa funkcji: InteractiveCard
//opis funkcji: komponent karty, ktory zmienia wyglad po najechaniu i wyswietla alert po kliknieciu
//parametry: title - tytul karty, description - opis karty
//zwracana wartosc: JSX zawierajacy interaktywna karte
//autor: Martyna Kontkiewicz
export default function InteractiveCard({ title = 'Interaktywna karta', description = 'Najedź lub kliknij!' }) {
  const [isHovered, setIsHovered] = useState(false)

  const handleClick = () => {
    alert(title)
  }

  const cardStyle = {
    border: '1px solid #ccc',
    borderRadius: '8px',
    padding: '20px',
    maxWidth: '320px',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease, color 0.3s ease',
    backgroundColor: isHovered ? '#3498db' : '#ffffff',
    color: isHovered ? '#ffffff' : '#000000',
    boxShadow: isHovered ? '0 6px 18px rgba(52,152,219,0.25)' : '0 2px 6px rgba(0,0,0,0.06)'
  }

  return (
    <div
      style={cardStyle}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { handleClick() } }}
    >
      <h2 style={{ marginTop: 0 }}>{title}</h2>
      <p style={{ marginBottom: 0 }}>{description}</p>
    </div>
  )
}
