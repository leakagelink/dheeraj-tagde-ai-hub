import dsaVideo from "@/assets/demos/dsa-loan.mp4.asset.json";
import dsaPoster from "@/assets/demos/dsa-loan.jpg.asset.json";
import dsaProVideo from "@/assets/demos/dsa-loan-pro.mp4.asset.json";
import dsaProPoster from "@/assets/demos/dsa-loan-pro.jpg.asset.json";
import groceryVideo from "@/assets/demos/grocery-delivery.mp4.asset.json";
import groceryPoster from "@/assets/demos/grocery-delivery.jpg.asset.json";
import stockVideo from "@/assets/demos/stock-market-learning.mp4.asset.json";
import stockPoster from "@/assets/demos/stock-market-learning.jpg.asset.json";

export const DEMOS = [
  { id: "dsa-loan", title: "DSA Loan App", detail: "Mobile app walkthrough", duration: "4:38", video: dsaVideo.url, poster: dsaPoster.url },
  { id: "dsa-loan-pro", title: "DSA Loan App Pro", detail: "Pro version walkthrough", duration: "2:24", video: dsaProVideo.url, poster: dsaProPoster.url },
  { id: "grocery-delivery", title: "Grocery Delivery App", detail: "Customer · Rider · Vendor", duration: "6:42", video: groceryVideo.url, poster: groceryPoster.url },
  { id: "stock-market-learning", title: "Stock Market Learning App", detail: "Courses · Live Classes · Webinars", duration: "2:34", video: stockVideo.url, poster: stockPoster.url },
];