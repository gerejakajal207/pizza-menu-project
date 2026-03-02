import "./App.css";

const pizzaData = [
  {
    name: "Focaccia",
    ingredients: "Bread with italian olive oil and rosemary",
    price: 6,
    photoName: "pizzas/focaccia.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Margherita",
    ingredients: "Tomato and mozarella",
    price: 10,
    photoName: "pizzas/margherita.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Spinaci",
    ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
    price: 12,
    photoName: "pizzas/spinaci.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12,
    photoName: "pizzas/funghi.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15,
    photoName: "pizzas/salamino.jpg",
    soldOut: true,
  },
  {
    name: "Pizza Prosciutto",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18,
    photoName: "pizzas/prosciutto.jpg",
    soldOut: false,
  },
];

function App() {
  console.log(pizzaData);
  return (
    <div className="container">
      <Header />
      {pizzaData.length>0 ? <Menu/> : <h1>We are still working on Menu</h1>}
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="header">
      <h1> Fast React Pizza co.</h1>
    </header>
  );
}

function Menu() {
  return (
    <main className="menu">
      <h2>Our Menu</h2>
      <p>
        Authentic Italian cuisine. 6 creative dishes to choose from. All from
        our stone oven. all organic, all delicious
      </p>
      <div className="pizzas">
        {pizzaData.map((pizzaItem, pizzaItemIndex) => (
          <Pizza data={pizzaItem} key={pizzaItemIndex} />
        ))}
      </div>
    </main>
  );
}

function Pizza({ data }) {
  // immediate returns based on conditions
  // if(data.soldOut) return null

  return (
    <div className={`pizza ${data.soldOut && "sold-out"}`}>
      <img src={data.photoName} alt="pizza-img"></img>
      <div>
        <h3>{data.name}</h3>
        <p>{data.ingredients}</p>
        <p>{`$${data.price}`}</p>
      </div>
    </div>
  );
}

function Footer() {
  let openHour = 12;
  let closeHour = 22;
  let currentHour = new Date().getHours();
  let isOpen = currentHour < closeHour && currentHour > openHour;
  console.log(new Date().getHours());
  // return (
  //   isOpen && (
  //     <footer className="footer">
  //       We are open now!
  //     </footer>
  //   )
  // );

  return(
    <footer>
      {
        isOpen ? (
          <div className="order">
            <p>We are open now</p>
            <button className="btn">Order now</button>
          </div>
        ):(
          <p>We are happy to welcome you from {openHour}:00 to {closeHour}:00 </p>
        )
      }
    </footer>
  )


}

export default App;
