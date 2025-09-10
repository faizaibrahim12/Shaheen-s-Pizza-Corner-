"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { WhatsAppOrderButton } from "@/components/whatsapp-order-button"
import { Footer } from "@/components/footer"
import { useCart } from "@/hooks/use-cart"
import { ArrowLeft, Plus, ShoppingCart } from "lucide-react"
import Link from "next/link"

export default function MenuPage() {
  const { state, dispatch } = useCart()

  const pizzaCategories = {
    nonVegetarian: [
      {
        id: "chicken-supreme",
        name: "Chicken Supreme",
        description: "Grilled chicken, bell peppers, onions, and cheese",
        image: "/chicken-supreme-pizza-with-vegetables.jpg",
        prices: { small: 600, medium: 600, large: 1000 },
        popular: true,
      },
      {
        id: "bbq-chicken",
        name: "BBQ Chicken",
        description: "BBQ chicken, red onions, cilantro, and BBQ sauce",
        image: "/bbq-chicken-pizza-with-red-onions.jpg",
        prices: { small: 600, medium: 600, large: 1000 },
        popular: true,
      },
      {
        id: "chicken-tikka",
        name: "Chicken Tikka",
        description: "Spiced chicken tikka, onions, peppers, and mint chutney",
        image: "/chicken-tikka-pizza-with-spices.jpg",
        prices: { small: 600, medium: 600, large: 1000 },
        popular: false,
      },
      {
        id: "beef-pepperoni",
        name: "Beef Pepperoni",
        description: "Premium beef pepperoni with extra cheese",
        image: "/pizza-pepperoni.png",
        prices: { small: 600, medium: 600, large: 1000 },
        popular: false,
      },
      {
        id: "chicken-fajita",
        name: "Chicken Fajita Pizza",
        description: "Chicken strips, onion, capsicum, spicy sauce",
        image: "/chicken-fajita-pizza.jpg",
        prices: { small: 600, medium: 600, large: 1000 },
        popular: true,
      },
    ],
    specialty: [
      {
        id: "faiza-special",
        name: "Faiza's Special",
        description: "Chef's secret recipe with chicken, vegetables, and special sauce",
        image: "/gourmet-pizza-with-chicken-and-vegetables.jpg",
        prices: { small: 600, medium: 600, large: 1000 },
        popular: true,
      },
      {
        id: "four-cheese",
        name: "Four Cheese",
        description: "Mozzarella, cheddar, parmesan, and feta cheese blend",
        image: "/four-cheese-pizza-golden-melted.jpg",
        prices: { small: 600, medium: 600, large: 1000 },
        popular: true,
      },
      {
        id: "mediterranean",
        name: "Mediterranean",
        description: "Olives, sun-dried tomatoes, feta, and fresh herbs",
        image: "/mediterranean-pizza-with-olives-and-feta.jpg",
        prices: { small: 600, medium: 600, large: 1000 },
        popular: false,
      },
    ],
  }

  const addToCart = (pizza: any, size: "small" | "medium" | "large") => {
    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: pizza.id,
        name: pizza.name,
        size,
        price: pizza.prices[size],
        image: pizza.image,
      },
    })
  }

  const PizzaCard = ({ pizza }: { pizza: any }) => (
    <Card className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
      <div className="relative">
        <img
          src={pizza.image || "/placeholder.svg"}
          alt={`${pizza.name} - ${pizza.description}`}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {pizza.popular && <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground">Popular</Badge>}
      </div>
      <CardHeader className="pb-3">
        <CardTitle className="font-heading font-bold text-lg">{pizza.name}</CardTitle>
        <p className="text-sm text-muted-foreground">{pizza.description}</p>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2 text-sm">
            <div className="text-center">
              <p className="font-semibold">Small (4 pcs)</p>
              <p className="text-primary font-bold">Rs. {pizza.prices.small}</p>
            </div>
            <div className="text-center">
              <p className="font-semibold">Medium (8 pcs)</p>
              <p className="text-primary font-bold">Rs. {pizza.prices.medium}</p>
            </div>
            <div className="text-center">
              <p className="font-semibold">Large (12 pcs)</p>
              <p className="text-primary font-bold">Rs. {pizza.prices.large}</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <Button
              size="sm"
              variant="outline"
              className="text-xs bg-transparent"
              onClick={() => addToCart(pizza, "small")}
            >
              <Plus className="w-3 h-3 mr-1" />
              Small
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="text-xs bg-transparent"
              onClick={() => addToCart(pizza, "medium")}
            >
              <Plus className="w-3 h-3 mr-1" />
              Medium
            </Button>
            <Button size="sm" className="text-xs" onClick={() => addToCart(pizza, "large")}>
              <Plus className="w-3 h-3 mr-1" />
              Large
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
                <ArrowLeft className="w-5 h-5" />
                <span>Back to Home</span>
              </Link>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-sm">F</span>
                </div>
                <h1 className="font-heading font-black text-xl text-foreground">{"Faiza's Fresh Pizza"}</h1>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <ShoppingCart className="w-4 h-4 mr-2" />
                Cart ({state.itemCount})
              </Button>
              <WhatsAppOrderButton size="sm" />
            </div>
          </div>
        </div>
      </header>

      {/* Menu Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="font-heading font-black text-4xl md:text-5xl text-foreground mb-4">Our Menu</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {
              "Discover our delicious range of handcrafted pizzas made with the freshest ingredients and traditional recipes."
            }
          </p>
        </div>

        <Tabs defaultValue="nonVegetarian" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="nonVegetarian" className="font-semibold">
              Non-Vegetarian
            </TabsTrigger>
            <TabsTrigger value="specialty" className="font-semibold">
              Specialty
            </TabsTrigger>
          </TabsList>

          <TabsContent value="nonVegetarian">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pizzaCategories.nonVegetarian.map((pizza, index) => (
                <PizzaCard key={index} pizza={pizza} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="specialty">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pizzaCategories.specialty.map((pizza, index) => (
                <PizzaCard key={index} pizza={pizza} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Order Info */}
        <div className="mt-12 bg-card rounded-2xl p-8 text-center">
          <h3 className="font-heading font-bold text-2xl mb-4">Ready to Order?</h3>
          <p className="text-muted-foreground mb-6">
            {
              "Contact us directly via WhatsApp for the fastest service. We'll confirm your order and provide delivery details."
            }
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <WhatsAppOrderButton size="lg" className="text-lg px-8" />

            <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent">
              Call Us: +92 370 8669509
            </Button>

            {/* Card / Digital Payment Button */}
            <Button
              size="lg"
              className="text-lg px-8 bg-yellow-500 hover:bg-yellow-600 text-white"
              onClick={() => window.open("https://easypaisa.link/payment-link", "_blank")}
            >
              💳 Pay via Card / Wallet
            </Button>
          </div>

          <div className="flex items-center justify-center gap-8 mt-6 text-sm text-muted-foreground">
            <span>🕐 Delivery: 30-45 mins</span>
            <span>🚚 Free delivery over Rs. 120</span>
            <span>💰 Cash on delivery available</span>
          </div>
        </div>

        {/* WhatsApp Floating Button */}
        <div className="fixed bottom-6 right-6 z-50">
          <Button
            size="lg"
            className="rounded-full w-14 h-14 bg-green-500 hover:bg-green-600 text-white shadow-lg"
            aria-label="Order via WhatsApp"
          >
            <ShoppingCart className="w-6 h-6" />
          </Button>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}
