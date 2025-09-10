import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { WhatsAppOrderButton } from "@/components/whatsapp-order-button"
import { Footer } from "@/components/footer"
import { Star, Clock, Users, Phone, MapPin } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const featuredPizzas = [
    {
      name: "Margherita Classic",
      description: "Fresh mozzarella, basil, and our signature tomato sauce",
      price: "Rs. 1,200",
      image: "/delicious-margherita-pizza-with-fresh-basil.jpg",
      popular: true,
    },
    {
      name: "Chicken Supreme",
      description: "Grilled chicken, bell peppers, onions, and cheese",
      price: "Rs. 1,800",
      image: "/chicken-supreme-pizza-with-vegetables.jpg",
      popular: false,
    },
    {
      name: "Veggie Delight",
      description: "Fresh vegetables, olives, and herbs on crispy crust",
      price: "Rs. 1,400",
      image: "/colorful-vegetarian-pizza.png",
      popular: true,
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">S</span>
              </div>
              <h1 className="font-heading font-black text-xl text-foreground">{"Shaheen's Pizza Corner 🍕"}</h1>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/menu" className="text-foreground hover:text-primary transition-colors">
                Menu
              </Link>
              <Link href="/about" className="text-foreground hover:text-primary transition-colors">
                About
              </Link>
              <a href="#contact" className="text-foreground hover:text-primary transition-colors">
                Contact
              </a>
              <WhatsAppOrderButton size="sm">Order Now</WhatsAppOrderButton>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 to-accent/5 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-accent text-accent-foreground">Fresh & Homemade</Badge>
              <h1 className="font-heading font-black text-4xl md:text-6xl text-foreground mb-6 text-balance">
                {"Fresh Pizza Made with Love"}
              </h1>
              <p className="text-lg text-muted-foreground mb-8 text-pretty">
                "Experience the authentic taste of homemade pizzas crafted by Shaheen. Fresh ingredients, traditional
                recipes, and delivered hot to your doorstep."
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <WhatsAppOrderButton size="lg" className="text-lg px-8" />
                <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent" asChild>
                  <Link href="/menu">View Menu</Link>
                </Button>
              </div>
              <div className="flex items-center gap-6 mt-8">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  <span className="text-sm text-muted-foreground">30-45 min delivery</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  <span className="text-sm text-muted-foreground">Family recipes</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="/delicious-homemade-pizza-with-melted-cheese-and-fr.jpg"
                alt="Fresh homemade pizza from Shaheen's Pizza Corner"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <span className="text-sm font-semibold">4.9/5</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">500+ happy customers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Pizzas */}
      <section id="menu" className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mb-4">Our Signature Pizzas</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {"Each pizza is handcrafted with the finest ingredients and baked to perfection in our traditional oven."}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPizzas.map((pizza, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
                <div className="relative">
                  <img
                    src={pizza.image || "/placeholder.svg"}
                    alt={pizza.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {pizza.popular && (
                    <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground">Popular</Badge>
                  )}
                </div>
                <CardContent className="p-6">
                  <h3 className="font-heading font-bold text-xl mb-2">{pizza.name}</h3>
                  <p className="text-muted-foreground mb-4">{pizza.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-heading font-bold text-2xl text-primary">{pizza.price}</span>
                    <Button size="sm">Add to Order</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" variant="outline" asChild>
              <Link href="/menu">View Full Menu</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/woman-chef-making-pizza-dough-in-kitchen-with-fres.jpg"
                alt="Shaheen making fresh pizza"
                className="w-full h-auto rounded-2xl shadow-xl"
              />
            </div>
            <div>
              <Badge className="mb-4 bg-primary/10 text-primary">Our Story</Badge>
              <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mb-6">
                {"Made with Love by Shaheen"}
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                {
                  "What started as a passion for cooking has grown into a mission to bring authentic, homemade pizzas to families across the city. Every pizza is made fresh to order using traditional recipes passed down through generations."
                }
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                {
                  "We believe in using only the freshest ingredients - from our hand-stretched dough made daily to locally sourced vegetables and premium cheeses. Each bite tells the story of our commitment to quality and taste."
                }
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="font-heading font-bold text-lg mb-2">Fresh Daily</h4>
                  <p className="text-sm text-muted-foreground">Dough made fresh every morning</p>
                </div>
                <div>
                  <h4 className="font-heading font-bold text-lg mb-2">Local Ingredients</h4>
                  <p className="text-sm text-muted-foreground">Sourced from trusted local suppliers</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mb-4">Get in Touch</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {
                "Ready to order? Contact us through WhatsApp for the fastest service, or reach out through any of the methods below."
              }
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* WhatsApp Order */}
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-heading font-bold text-xl mb-3">WhatsApp Order</h3>
                <p className="text-muted-foreground mb-4">
                  {"Quick and easy ordering through WhatsApp. Send us your order and we'll confirm details."}
                </p>
                <WhatsAppOrderButton className="w-full">Order via WhatsApp</WhatsAppOrderButton>
              </CardContent>
            </Card>

            {/* Phone Call */}
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-heading font-bold text-xl mb-3">Call Us</h3>
                <p className="text-muted-foreground mb-4">
                  {"Prefer to talk? Give us a call and we'll take your order over the phone."}
                </p>
                <Button variant="outline" className="w-full bg-transparent">
                  +92 370 8669509
                </Button>
              </CardContent>
            </Card>

            {/* Location */}
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-6 h-6 text-accent-foreground" />
                </div>
                <h3 className="font-heading font-bold text-xl mb-3">Visit Us</h3>
                <p className="text-muted-foreground mb-4">
                  {"Come see where the magic happens! Fresh pizzas made right in front of you."}
                </p>
                <p className="text-sm font-medium">
                  kohsar phase 2
                  <br />
                  Hyderabad, Pakistan
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Business Hours */}
          <div className="mt-12 bg-white rounded-2xl p-8">
            <div className="text-center mb-8">
              <h3 className="font-heading font-bold text-2xl mb-2">Business Hours</h3>
              <p className="text-muted-foreground">{"We're here to serve you fresh pizza throughout the week!"}</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <h4 className="font-semibold mb-2">Monday - Friday</h4>
                <p className="text-primary font-bold">11:00 AM - 11:00 PM</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Saturday</h4>
                <p className="text-primary font-bold">12:00 PM - 12:00 AM</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Sunday</h4>
                <p className="text-primary font-bold">12:00 PM - 10:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp Floating Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <WhatsAppOrderButton className="rounded-full w-14 h-14 bg-green-500
         hover:bg-green-600 text-white shadow-lg">
          <Phone className="w-6 h-6" />
        </WhatsAppOrderButton>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  )
}
