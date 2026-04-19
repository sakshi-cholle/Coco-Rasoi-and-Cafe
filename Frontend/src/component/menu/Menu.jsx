import React, { useState, useEffect } from "react";
import "./Menu.css";
import { useCart } from "../../context/CartContext";

import chai from "./chai.png";
import elaichi from "./elaichi chai.jpeg";
import lassi from "./lassi.png";
import doodh from "./doodh.png";
import coffee from "./coffee.png";
import jeerasoda from "./jeerasoda.png";
import jamun from "./jamun.png";
import halwa from "./halwa.png";
import moonghalwa from "./moonghalwa.png";
import besan from "./besan.png";
import modak from "./modak.png";
import shrikhand from "./shrikhand.png";
import buttermilk from "./buttermilk.jpeg";
import naralpani from "./naralpani.png";
import lemonpani from "./lemonpani.png";

import cappucino from "./cappucino.png";
import macha from "./matcha.png";
import latte from "./latte.png";
import coldcoffe from "./coldcoffe.png";
import mojito from "./mojito.png";
import latteice from "./latteice.png";
import brownie from "./brownie.png";
import cheesecake from "./cheesecake.png";
import waffle from "./waffle.png";
import donut from "./donut.png";
import croissant from "./croissant.png";
import cupcake from "./cupcake.png";
import pastry from "./pastry.png";
import macaron from "./macaron.png";
import custard from "./custard.png";

import custardGJ from "./custard GJ.png";
import samosanoodle from "./samosa noodle.png";
import dhoklaburger from "./dhokla burger.png";
import idlichaat from "./idlichaat.png";
import jelebicream from "./jelebicream.png";
import sandwichroll from "./sandwichroll.png";

const products = [
  // DESI DELIGHT
  { id: "desi-bev-1", name: "Masala Chai", price: 20, image: chai, main: "desi", category: "beverages" },
  { id: "desi-bev-2", name: "Elaichi Chai", price: 30, image: elaichi, main: "desi", category: "beverages" },
  { id: "desi-bev-3", name: "Punjabi Lassi", price: 60, image: lassi, main: "desi", category: "beverages" },
  { id: "desi-bev-4", name: "Filter Coffee", price: 40, image: coffee, main: "desi", category: "beverages" },
  { id: "desi-bev-5", name: "Masala Doodh", price: 50, image: doodh, main: "desi", category: "beverages" },
  { id: "desi-bev-6", name: "Buttermilk", price: 25, image: buttermilk, main: "desi", category: "beverages" },
  { id: "desi-bev-7", name: "Limbu Pani", price: 20, image: lemonpani, main: "desi", category: "beverages" },
  { id: "desi-bev-8", name: "Jeera Soda", price: 25, image: jeerasoda, main: "desi", category: "beverages" },
  { id: "desi-bev-9", name: "Naral Pani", price: 30, image: naralpani, main: "desi", category: "beverages" },

  { id: "desi-des-1", name: "Gulab Jamun", price: 60, image: jamun, main: "desi", category: "desserts" },
  { id: "desi-des-2", name: "Ukadiche Modak", price: 70, image: modak, main: "desi", category: "desserts" },
  { id: "desi-des-3", name: "Moong Dal Halwa", price: 80, image: moonghalwa, main: "desi", category: "desserts" },
  { id: "desi-des-4", name: "Besan Laddu", price: 90, image: besan, main: "desi", category: "desserts" },
  { id: "desi-des-5", name: "Gajar Halwa", price: 75, image: halwa, main: "desi", category: "desserts" },
  { id: "desi-des-6", name: "Kesar Shrikhand", price: 70, image: shrikhand, main: "desi", category: "desserts" },

  // CAFE CLASSICS
  { id: "cafe-bev-1", name: "Cappuccino", price: 120, image: cappucino, main: "cafe", category: "beverages" },
  { id: "cafe-bev-2", name: "Matcha", price: 150, image: macha, main: "cafe", category: "beverages" },
  { id: "cafe-bev-3", name: "Cold Coffee", price: 80, image: coldcoffe, main: "cafe", category: "beverages" },
  { id: "cafe-bev-4", name: "Latte", price: 100, image: latte, main: "cafe", category: "beverages" },
  { id: "cafe-bev-5", name: "Blue Mojito", price: 90, image: mojito, main: "cafe", category: "beverages" },
  { id: "cafe-bev-6", name: "Iced Latte", price: 110, image: latteice, main: "cafe", category: "beverages" },

  { id: "cafe-des-1", name: "Chocolate Brownie", price: 70, image: brownie, main: "cafe", category: "desserts" },
  { id: "cafe-des-2", name: "Macaron", price: 60, image: macaron, main: "cafe", category: "desserts" },
  { id: "cafe-des-3", name: "Classic Cheesecake", price: 140, image: cheesecake, main: "cafe", category: "desserts" },
  { id: "cafe-des-4", name: "Croissant", price: 55, image: croissant, main: "cafe", category: "desserts" },
  { id: "cafe-des-5", name: "Cupcake", price: 60, image: cupcake, main: "cafe", category: "desserts" },
  { id: "cafe-des-6", name: "Donut", price: 50, image: donut, main: "cafe", category: "desserts" },
  { id: "cafe-des-7", name: "Waffle", price: 120, image: waffle, main: "cafe", category: "desserts" },
  { id: "cafe-des-8", name: "Caramel Custard", price: 90, image: custard, main: "cafe", category: "desserts" },
  { id: "cafe-des-9", name: "Pastry", price: 45, image: pastry, main: "cafe", category: "desserts" },

  // FUSION FAVOURITES
  { id: "fusion-1", name: "Custard Gulab Jamun", price: 90, image: custardGJ, main: "fusion", category: "desserts" },
  { id: "fusion-2", name: "Samosa Noodles", price: 75, image: samosanoodle, main: "fusion", category: "desserts" },
  { id: "fusion-3", name: "Dhokla Burger", price: 85, image: dhoklaburger, main: "fusion", category: "desserts" },
  { id: "fusion-4", name: "Idli Chaat", price: 70, image: idlichaat, main: "fusion", category: "desserts" },
  { id: "fusion-5", name: "Jalebi Icecream", price: 95, image: jelebicream, main: "fusion", category: "desserts" },
  { id: "fusion-6", name: "Sandwich Rolls", price: 65, image: sandwichroll, main: "fusion", category: "desserts" },
];

function Menu() {
  const [mainTab, setMainTab] = useState("desi");
  const [subTab, setSubTab] = useState("beverages");
  const [added, setAdded] = useState({});
  const { addToCart } = useCart();

  useEffect(() => {
    setSubTab("beverages");
  }, [mainTab]);

  const handleAddToCart = (item) => {
    addToCart({ id: item.id, name: item.name, price: item.price });
    setAdded((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => setAdded((prev) => ({ ...prev, [item.id]: false })), 1200);
  };

  const filteredProducts = products.filter((item) =>
    mainTab === "fusion"
      ? item.main === "fusion"
      : item.main === mainTab && item.category === subTab
  );

  return (
    <main className="Product">
      <section className="page-title">
        <div className="page-title-content">
          <h1>Swaadbook</h1>
          <p>Where every sip and bite feels like home!</p>
        </div>
      </section>

      <div className="main-tabs">
        <button className={mainTab === "desi" ? "active" : ""} onClick={() => setMainTab("desi")}>
          Desi Delight
        </button>
        <button className={mainTab === "cafe" ? "active" : ""} onClick={() => setMainTab("cafe")}>
          Cafe Classics
        </button>
        <button className={mainTab === "fusion" ? "active" : ""} onClick={() => setMainTab("fusion")}>
          Fusion Favourites
        </button>
      </div>

      {(mainTab === "desi" || mainTab === "cafe") && (
        <div className="sub-tabs">
          <button className={subTab === "beverages" ? "active" : ""} onClick={() => setSubTab("beverages")}>
            ☕ Beverages
          </button>
          <button className={subTab === "desserts" ? "active" : ""} onClick={() => setSubTab("desserts")}>
            🍰 Desserts
          </button>
        </div>
      )}

      <section className="products-grid">
        {filteredProducts.map((item) => (
          <article className="product-card" key={item.id}>
            <img src={item.image} alt={item.name} />
            <h4>{item.name}</h4>
            <p className="price">₹{item.price}</p>
            <button
              className={`cart-btn${added[item.id] ? " added" : ""}`}
              onClick={() => handleAddToCart(item)}
            >
              {added[item.id] ? "Added!" : "Add to Cart"}
            </button>
          </article>
        ))}
      </section>
    </main>
  );
}

export default Menu;
