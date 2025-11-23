'use client';
import Image from "next/image";
import './styles/globals.css';
import HomeHero from "@/components/home-hero/HomeHero";
import HomeWeeklyFavorites from "@/components/home-weekly/HomeWeeklyFavorites";
import ScrollingBanner from "@/components/scrolling-banner/ScrollingBanner";
import HomeCategories from "@/components/home-categories/HomeCategories";

const HomePage = () =>{
  return (
   <>
     <HomeHero />
     <ScrollingBanner text="BÁNH TƯƠI MỖI NGÀY" />
     <HomeWeeklyFavorites />
     <HomeCategories />
   </>
  )
}
export default HomePage;