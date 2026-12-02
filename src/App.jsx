import { useEffect, useState } from 'react';

// Change this, commit and push to see a new version go through approval.
const VERSION = 'Version 1';

const DRINKS = [
  ['Espresso', 'R28'],
  ['Flat white', 'R38'],
  ['Cold brew', 'R42'],
];

const PAGES = { '/': Home, '/menu': Menu, '/contact': Contact };

/** A tiny router, so page changes happen without a reload. */
export function App() {
  const [path, setPath] = useState(location.pathname);
  useEffect(() => {
    const update = () => setPath(location.pathname);
    addEventListener('popstate', update);
    return () => removeEventListener('popstate', update);
  }, []);
  const go = (event) => {
    event.preventDefault();
    history.pushState({}, '', event.currentTarget.getAttribute('href'));
    setPath(location.pathname);
  };
  const Page = PAGES[path.replace(/(.)\/$/, '$1')] ?? NotFound;

  return (
    <>
      <header>
        <strong>Test Coffee</strong>
        <nav>
          <a href="/" onClick={go}>Home</a>
          <a href="/menu" onClick={go}>Menu</a>
          <a href="/contact" onClick={go}>Contact</a>
        </nav>
      </header>
      <main>
        <Page />
      </main>
      <footer>{VERSION}</footer>
    </>
  );
}

function Home() {
  return (
    <>
      <h1>Coffee for testing deployments</h1>
      <p>Click around. Every page and button should show up in the analytics.</p>
      <div className="card" data-track="hero-card">This block has its own tracking name.</div>
    </>
  );
}

function Menu() {
  const [cart, setCart] = useState(0);
  const order = (drink) => {
    setCart(cart + 1);
    // Only exists when analytics is on for this project.
    window.platform?.track('order', { drink });
  };
  return (
    <>
      <h1>Menu</h1>
      <p>In your cart: {cart}</p>
      {DRINKS.map(([drink, price]) => (
        <div className="card" key={drink}>
          <span>{drink}, {price}</span>
          <button onClick={() => order(drink)}>Order {drink}</button>
        </div>
      ))}
    </>
  );
}

function Contact() {
  return (
    <>
      <h1>Contact</h1>
      <p>
        <a href="https://example.com/directions">Directions</a>
      </p>
    </>
  );
}

function NotFound() {
  return <h1>This page does not exist</h1>;
}
