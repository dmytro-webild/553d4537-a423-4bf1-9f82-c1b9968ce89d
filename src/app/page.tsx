"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTwentyFour from '@/components/sections/feature/FeatureCardTwentyFour';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TeamCardFive from '@/components/sections/team/TeamCardFive';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import TextAbout from '@/components/sections/about/TextAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="compact"
        sizing="medium"
        background="grid"
        cardStyle="gradient-mesh"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="solid"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Menu",
          id: "#products",
        },
        {
          name: "Formation",
          id: "#pricing",
        },
        {
          name: "À Propos",
          id: "#about",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Au P’tit Plaisir"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background={{
        variant: "gradient-bars",
      }}
      title="L’Excellence Culinaires à Porto-Novo"
      description="Découvrez l’alliance parfaite entre tradition culinaire, pâtisserie artisanale et innovation technologique. Commandez votre repas en un clic."
      leftCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-desserts-with-cocoa-powder-textile_23-2148689860.jpg",
          imageAlt: "Fast Food Burger",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-yummy-cake-dessert-with-lemon-slices-coconut-candies-dark-background-pie-dessert-sweet-cake-candy-tea_140725-110308.jpg",
          imageAlt: "Fast Food Burger",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-double-cheeseburger_84443-86125.jpg",
          imageAlt: "Fast Food Burger",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/brown-tiramisu-with-berries-table_140725-7651.jpg",
          imageAlt: "Fast Food Burger",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/square-slice-chocolate-cheesecake-with-figs_114579-16572.jpg",
          imageAlt: "Fast Food Burger",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-food-phone-arrangement_23-2149177879.jpg",
          imageAlt: "Fast Food Burger",
        },
      ]}
      rightCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/golden-dyed-chocolate-volcano-served-with-vanilla-ice-cream-berries-tea_141793-2309.jpg",
          imageAlt: "Patisserie Dessert",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/profiterolesj-with-chocolate-syrop-cream-mint-cookie-chips-tea-lemon-side-view_141793-3181.jpg",
          imageAlt: "Patisserie Dessert",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-delivery-woman-red-uniform-cap-holding-pizza-boxes-looking-screen-her-smartphone-being-worried-standing-green-wall_141793-100380.jpg",
          imageAlt: "Patisserie Dessert",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-cheerful-male-courier-checks-route-customer-home-mobile-phone-holds-carton-boxes-with-pizza-dressed-casually-listens-audio-via-headphones_273609-31180.jpg",
          imageAlt: "Patisserie Dessert",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/traditional-mexican-food-world-tourism-day_23-2149114025.jpg",
          imageAlt: "Patisserie Dessert",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/half-shot-delicious-mini-cake-with-fruits-green-plate-mixed-color-background_140725-140193.jpg",
          imageAlt: "Patisserie Dessert",
        },
      ]}
      buttons={[
        {
          text: "Commander en ligne",
          href: "#products",
        },
        {
          text: "Réserver une table",
          href: "#contact",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/dessert-restaurant-table_7939-2892.jpg",
          alt: "Happy client 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-waiter-holding-plates-with-food-looking-camera-while-working-pub_637285-2415.jpg",
          alt: "Happy client 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-woman-enjoying-dining-table-while-communicating-with-her-husband_637285-3516.jpg",
          alt: "Happy client 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-smiling-pretty-waitress_1098-15705.jpg",
          alt: "Happy client 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/person-happy-woman-clanging-glasses-wine-table-cafe_23-2148016787.jpg",
          alt: "Happy client 5",
        },
      ]}
      avatarText="Rejoignez nos 500+ clients satisfaits"
      marqueeItems={[
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/delivery-scooter-with-smartphone-cardboard-boxes-location-pointer-online-delivery-ecommerce-concept-blue-background-3d-illustration_56104-1808.jpg",
          alt: "Delivery Partner",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/eco-friendly-food-packaging-delivery-concept_53876-143263.jpg",
          alt: "Eco Friendly",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/food-delivery-app_23-2151952968.jpg",
          alt: "Mobile App",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/3d-illustration-smartphone-with-door-screen-with-delivery-scooter-boxes-paper-bags-24-7-online-shopping-delivery-service-concept_58466-14624.jpg",
          alt: "Fast Delivery",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/i-m-hungry-hands-man-looking-food-delivery-app-his-smartphone-ordering-dinner-online_662251-2108.jpg",
          alt: "Easy Ordering",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      title="Plus qu'un simple restaurant"
      buttons={[
        {
          text: "Découvrir notre espace",
          href: "#contact",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyFour
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          title: "Commandes en ligne",
          author: "IA Assistance",
          description: "Commandez votre repas préféré via Mobile Money.",
          tags: [
            "Simple",
            "Rapide",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/woman-scanning-qr-code-with-phone-high-angle_23-2149357878.jpg",
        },
        {
          id: "f2",
          title: "Formation Culinaire",
          author: "Certifié",
          description: "Apprenez les secrets de la pâtisserie et cuisine.",
          tags: [
            "Éducation",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/professional-chef-researching-new-cooking-techniques-kitchen-uses-laptop_482257-121161.jpg?_wi=1",
        },
        {
          id: "f3",
          title: "IA Intelligente",
          author: "Chatbot 24/7",
          description: "Une IA pour vous conseiller les meilleurs plats.",
          tags: [
            "Moderne",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-person-taking-photo-food_23-2149304448.jpg",
        },
      ]}
      title="Plateforme Food-Tech Complète"
      description="Profitez de nos services premium digitaux"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "Burger Classique",
          price: "1 000 FCFA",
          imageSrc: "http://img.b2bpic.net/free-photo/black-cheeseburger-topped-with-sesame-seeds_140725-3709.jpg",
        },
        {
          id: "p2",
          name: "Chicken Burger",
          price: "2 000 FCFA",
          imageSrc: "http://img.b2bpic.net/free-photo/tasty-healthy-burgers-with-chicken-breast_1220-7107.jpg",
        },
        {
          id: "p3",
          name: "Tacos Poulet",
          price: "1 500 FCFA",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-delicious-tacos-arrangement_23-2150770487.jpg",
        },
        {
          id: "p4",
          name: "Croissant",
          price: "500 FCFA",
          imageSrc: "http://img.b2bpic.net/free-photo/croissant-with-chocolate-cream-flat-lay-wooden-cutting-board_176474-8150.jpg",
        },
        {
          id: "p5",
          name: "Beignet Africain",
          price: "100 FCFA",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-cakes-wooden-board-wooden-table_114579-44858.jpg",
        },
        {
          id: "p6",
          name: "Spaghetti Bolo",
          price: "2 500 FCFA",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-cheesy-pasta-white-plate_181624-24160.jpg",
        },
      ]}
      title="Notre Carte"
      description="Une sélection gourmande faite maison."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardOne
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "plan1",
          badge: "Débutant",
          price: "20 000 FCFA",
          subtitle: "Pâtisserie",
          features: [
            "Techniques de base",
            "Hygiène",
            "Certificat",
          ],
        },
        {
          id: "plan2",
          badge: "Intermédiaire",
          price: "45 000 FCFA",
          subtitle: "Cuisine Rapide",
          features: [
            "Gestions des stocks",
            "Créativité",
            "IA Management",
          ],
        },
        {
          id: "plan3",
          badge: "Professionnel",
          price: "80 000 FCFA",
          subtitle: "Masterclass",
          features: [
            "Marketing Digital",
            "Dashboards Admin",
            "Paiements",
          ],
        },
      ]}
      title="Nos Formations"
      description="Devenez un professionnel de la gastronomie."
    />
  </div>

  <div id="team" data-section="team">
      <TeamCardFive
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      team={[
        {
          id: "t1",
          name: "Toudonou Ange",
          role: "Fondateur",
          imageSrc: "http://img.b2bpic.net/free-photo/chief-cook-holds-pork-meat-fry-pan-kitchen_613910-12477.jpg",
        },
        {
          id: "t2",
          name: "Chef Marie",
          role: "Head Chef",
          imageSrc: "http://img.b2bpic.net/free-photo/chef-chopping-vegetables-cutting-board-preparing-ingredients_482257-121189.jpg",
        },
        {
          id: "t3",
          name: "Tech Officer",
          role: "Développeur",
          imageSrc: "http://img.b2bpic.net/free-photo/professional-chef-researching-new-cooking-techniques-kitchen-uses-laptop_482257-121161.jpg?_wi=2",
        },
      ]}
      title="Notre Équipe d'Experts"
      description="Passionnés par la gastronomie et la technologie."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      testimonials={[
        {
          id: "test1",
          name: "Sarah",
          imageSrc: "http://img.b2bpic.net/free-photo/confident-asian-businesswoman-showing-thumbs-up-standing-near-entrance-her-cafe-restaurant_1258-199354.jpg",
        },
        {
          id: "test2",
          name: "Marc",
          imageSrc: "http://img.b2bpic.net/free-photo/man-presents-girl-ring_1398-4220.jpg",
        },
        {
          id: "test3",
          name: "Luc",
          imageSrc: "http://img.b2bpic.net/free-photo/fashionable-hipster-guy-dressed-denim-shirt-wearing-stylish-glasses_273609-6816.jpg",
        },
        {
          id: "test4",
          name: "Emma",
          imageSrc: "http://img.b2bpic.net/free-photo/customer-experience-creative-collage_23-2149371195.jpg",
        },
        {
          id: "test5",
          name: "Jean",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-man-talking-his-girlfriend-lunch-time-restaurant_637285-1937.jpg",
        },
      ]}
      cardTitle="Ce que disent nos clients"
      cardAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "Quels sont les modes de paiement ?",
          content: "Nous acceptons MTN, Moov et Visa.",
        },
        {
          id: "q2",
          title: "Est-ce possible de réserver ?",
          content: "Oui, via notre système de réservation intelligente.",
        },
        {
          id: "q3",
          title: "Comment s'inscrire en formation ?",
          content: "Directement sur la plateforme.",
        },
      ]}
      title="Questions fréquentes"
      description="Tout savoir sur nos services."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Contactez-nous"
      description="FMQ6+559, Porto-Novo, Bénin | +229 01 62 71 25 31"
      inputs={[
        {
          name: "Nom",
          type: "text",
          placeholder: "Votre nom",
          required: true,
        },
        {
          name: "Email",
          type: "email",
          placeholder: "Votre email",
          required: true,
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/restaurant-private-room-with-table-14-persons-wooden-ceiling-brick-walls-fireplace_140725-8452.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Au P’tit Plaisir"
      leftLink={{
        text: "Accueil",
        href: "/",
      }}
      rightLink={{
        text: "Contact",
        href: "#contact",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
